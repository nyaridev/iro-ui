// Brings the web library's looks to the Rune crates (ADR-0024): every style's CSS as rules for the Rust cascade, the
// icons, the fonts, and the web Lab's own CSS for the Rune Lab. The web is the source; this writes
// rune/style/src/generated/, rune/ui/src/icons.rs, rune/ui/fonts/, rune/lab/src/generated.rs and
// rune/style/untranslated.md.
//
//   node scripts/sync-rune.ts            write what changed
//   node scripts/sync-rune.ts --check    fail when something is out of date (part of `pnpm check`)
//   node scripts/sync-rune.ts --watch    write, then again on every change under web/src

// ── Dependencies ──────────────────────────
import { existsSync, mkdirSync, readFileSync, readdirSync, watch, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { TOKENS } from "../web/src/styles/contract.ts";
import { type CssFile, type Import, importOrder, readCss } from "./sync/css.ts";
import {
  type IconCategory,
  type IconData,
  generatedMod,
  iconsModule,
  labModule,
  report,
  runeIconsModule,
  sharedModule,
  styleModule,
} from "./sync/rust.ts";

// ── Constants ─────────────────────────────
const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const WEB = join(ROOT, "web");
const SRC = join(WEB, "src");
const LAB = join(WEB, "lab");
const RUNE = join(ROOT, "rune");
/** The fonts the styles name, in the scripts they cover (Latin and its extension). */
const FONTS: [string, string][] = [
  ["geist", "geist-latin-wght-normal.woff2"],
  ["geist", "geist-latin-ext-wght-normal.woff2"],
  ["geist-mono", "geist-mono-latin-wght-normal.woff2"],
  ["geist-mono", "geist-mono-latin-ext-wght-normal.woff2"],
];

// ── Private helpers ───────────────────────
const styles = () =>
  readdirSync(join(SRC, "styles"), { withFileTypes: true })
    .filter((e) => e.isDirectory())
    .map((e) => e.name)
    .sort();

/** Loads the icon set as the web builds it, through Vite (its imports have no extensions). */
async function loadIcons(): Promise<{ icons: IconData[]; categories: IconCategory[] }> {
  const vite = await import(pathToFileURL(createRequire(join(WEB, "package.json")).resolve("vite")).href);
  const { module } = await vite.runnerImport(join(SRC, "icons", "all.ts"), { root: WEB, logLevel: "silent" });
  const all = module.allIcons as Record<string, IconData>;
  const categories = (module.iconCategories as { name: string; icons: IconData[] }[]).map(({ name, icons }) => ({
    name,
    icons: icons.map((i) => i.name),
  }));
  return { icons: Object.values(all).sort((a, b) => a.name.localeCompare(b.name)), categories };
}

/** Every file this writes, by path, with its content. */
async function build(): Promise<{ outputs: Map<string, string | Buffer>; summary: string }> {
  const outputs = new Map<string, string | Buffer>();
  const names = styles();
  const orders = new Map<string, Import[]>(names.map((s) => [s, importOrder(SRC, s)]));
  // A file every style imports, into the same layer, is shared; the rest belong to their style.
  const layerOf = new Map<string, string>();
  const count = new Map<string, number>();
  for (const order of orders.values()) {
    for (const one of order) {
      const seen = layerOf.get(one.path);
      if (seen && seen !== one.layer) throw new Error(`${one.path} is imported into ${seen} and ${one.layer}`);
      layerOf.set(one.path, one.layer);
      count.set(one.path, (count.get(one.path) ?? 0) + 1);
    }
  }
  const shared = new Set([...count].filter(([, n]) => n === names.length).map(([p]) => p));
  const files = new Map<string, CssFile>([...layerOf.keys()].map((p) => [p, readCss(WEB, p)]));
  const sharedFiles = [...shared].map((p) => files.get(p) as CssFile);

  const gen = join(RUNE, "style", "src", "generated");
  outputs.set(join(gen, "mod.rs"), generatedMod(names));
  outputs.set(join(gen, "shared.rs"), sharedModule(sharedFiles));
  for (const style of names) {
    const order = orders.get(style) as Import[];
    const own = order.filter((one) => !shared.has(one.path)).map((one) => files.get(one.path) as CssFile);
    outputs.set(join(gen, `${style}.rs`), styleModule(style, own, order, shared));
  }

  const { icons, categories } = await loadIcons();
  outputs.set(join(gen, "icons.rs"), iconsModule(icons));
  outputs.set(join(RUNE, "ui", "src", "icons.rs"), runeIconsModule(icons, categories));

  const fontDir = join(WEB, "node_modules", "@fontsource-variable");
  for (const [pkg, file] of FONTS) outputs.set(join(RUNE, "ui", "fonts", file), readFileSync(join(fontDir, pkg, "files", file)));
  outputs.set(join(RUNE, "ui", "fonts", "LICENSE"), readFileSync(join(fontDir, "geist", "LICENSE")));

  // The Lab's own CSS, in lab.css's order; the Templates' and fullscreen's aren't the Rune Lab's.
  const labFiles = [...readFileSync(join(LAB, "lab.css"), "utf8").matchAll(/@import\s+"\.\/([^"]+)"/g)]
    .map((m) => m[1])
    .filter((path) => !/fullscreen|templates/.test(path))
    .map((path) => readCss(WEB, path, "lab"));
  outputs.set(join(RUNE, "lab", "src", "generated.rs"), labModule(labFiles, TOKENS));

  const all = [...files.values(), ...labFiles];
  outputs.set(join(RUNE, "style", "untranslated.md"), report(all));
  const rules = all.reduce((n, f) => n + f.rules.length, 0);
  const gaps = all.reduce((n, f) => n + f.gaps.length, 0);
  return { outputs, summary: `${names.length} styles, ${all.length} CSS files, ${rules} rules, ${icons.length} icons, ${gaps} parts not taken` };
}

const same = (path: string, content: string | Buffer) =>
  existsSync(path) && Buffer.compare(readFileSync(path), Buffer.from(content)) === 0;

/** Writes what changed; returns the paths written. */
function write(outputs: Map<string, string | Buffer>): string[] {
  const changed = [...outputs].filter(([path, content]) => !same(path, content));
  for (const [path, content] of changed) {
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, content);
  }
  return changed.map(([path]) => path);
}

// ── Public API ────────────────────────────
const mode = process.argv[2] ?? "";
if (mode === "--check") {
  const { outputs } = await build();
  const stale = [...outputs].filter(([path, content]) => !same(path, content)).map(([path]) => path);
  if (stale.length > 0) {
    console.error(`The Rune crates are behind the web: run \`node scripts/sync-rune.ts\`.\n${stale.join("\n")}`);
    process.exit(1);
  }
  console.log("Rune sync: up to date");
} else {
  const run = async () => {
    try {
      const { outputs, summary } = await build();
      const changed = write(outputs);
      console.log(`Rune sync: ${changed.length} files written (${summary})`);
    } catch (error) {
      console.error(`Rune sync failed: ${(error as Error).message}`);
      if (mode !== "--watch") process.exit(1);
    }
  };
  await run();
  if (mode === "--watch") {
    let timer: NodeJS.Timeout | undefined;
    const changed = (_: unknown, file: string | null) => {
      if (!file || !/\.(css|ts)$/.test(file)) return;
      clearTimeout(timer);
      timer = setTimeout(run, 150);
    };
    watch(SRC, { recursive: true }, changed);
    // The Lab's own CSS too.
    watch(LAB, { recursive: true }, (e, file) => file?.endsWith(".css") && changed(e, file));
    console.log("Rune sync: watching web/src and web/lab");
  }
}
