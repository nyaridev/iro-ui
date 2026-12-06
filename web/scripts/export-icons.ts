// Icon export (ADR-0025): writes each icon's two drawings as whole SVG files, and the categories, for the Rust
// library. Called by export-design.ts, which owns the Vite server it loads the icon set through.

// ── Dependencies ──────────────────────────
import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import type { ViteDevServer } from "vite";

// ── Constants ─────────────────────────────
/** The attributes the web `Icon` puts on its svg. */
const SVG_OPEN =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
  'stroke-linecap="round" stroke-linejoin="round">';
/** Wraps the line drawing; the Rust library swaps its stroke width for the style's `icon-stroke`. */
export const LINE_OPEN = '<g class="iro-line" stroke-width="1.75">';
/** Each svg is its own document, so one mask id serves every icon. */
const MASK_ID = "iro";

// ── Public API ────────────────────────────
/** Writes `<dir>/<name>.line.svg`, `<dir>/<name>.solid.svg` and `<dir>/index.json` (the categories in the Lab's order,
 *  their icons sorted by name); the folder is written afresh, so a removed icon leaves no file. */
export async function exportIcons(server: ViteDevServer, dir: string): Promise<number> {
  // Through Vite, because the set's files import each other without extensions, as a bundler allows.
  const { iconCategories } = (await server.ssrLoadModule(
    resolve("src/icons/all.ts"),
  )) as typeof import("../src/icons/all.ts");
  const { iconMarkup } = (await server.ssrLoadModule(
    resolve("src/icons/icon.ts"),
  )) as typeof import("../src/icons/icon.ts");
  rmSync(dir, { recursive: true, force: true });
  mkdirSync(dir, { recursive: true });
  let count = 0;
  for (const { icons } of iconCategories)
    for (const icon of icons) {
      const { line, solid } = iconMarkup(icon, MASK_ID);
      writeFileSync(join(dir, `${icon.name}.line.svg`), `${SVG_OPEN}${LINE_OPEN}${line}</g></svg>\n`);
      writeFileSync(join(dir, `${icon.name}.solid.svg`), `${SVG_OPEN}${solid}</svg>\n`);
      count++;
    }
  const index = iconCategories.map(({ name, icons }) => ({ category: name, icons: icons.map((icon) => icon.name) }));
  writeFileSync(join(dir, "index.json"), `${JSON.stringify(index, null, 1)}\n`);
  return count;
}
