// Design export (ADR-0025): reads every contract token in every look (style × theme × accent × contrast) from the
// browser, so mixed, calculated and inherited values arrive resolved, and writes them for the Rust library to
// `../rust/iro-ui/design/tokens.json`, with the icons in `design/icons/` (export-icons.ts). Run with
// `pnpm export:design`.

// ── Dependencies ──────────────────────────
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { chromium } from "@playwright/test";
import { createServer } from "vite";
import { TOKENS } from "../src/styles/contract.ts";
import { exportIcons } from "./export-icons.ts";

// ── Constants ─────────────────────────────
const STYLES = "src/styles";
const OUT_DIR = "../rust/iro-ui/design";
const PORT = 4420;
const CONTRASTS = ["normal", "more"];
/** Motion modes that change tokens (src/motion.css). `full` is the style's own values; `off` sets what `reduced` sets and
 *  also stops every transition (base.css), which the Rust library does in code. */
const MOTIONS = ["smooth", "reduced"];
/** Lengths that depend on the window (vw, dvh…), read at the export's 1280 × 720 px page.
 *  shortcut: frozen at that size; give them their own kind when the Rust Dialog and Sheet need them (R8). */
const FROZEN = ["dialog-max-height", "sheet-width"];

// ── Types ─────────────────────────────────
/** What a token holds. `paint` is a color or a gradient; `edges` a padding (top, right, bottom, left); `em-length` a
 *  length that grows with the font (`{ px, em }`); `easing` `{ bezier }` or `{ linear }` (output, progress in %); `size`
 *  a token whose values differ in kind between looks: `{ px }` (with `em` when it grows with the font), `{ n }`,
 *  `{ pct }` or `{ text }` per look. */
type Kind =
  | "color"
  | "gradient"
  | "paint"
  | "shadow"
  | "length"
  | "em-length"
  | "percent"
  | "number"
  | "edges"
  | "size"
  | "duration"
  | "easing"
  | "text";
interface Shadow {
  color: string;
  x: number;
  y: number;
  blur: number;
  spread: number;
  inset: boolean;
}
type Value = string | number | number[] | Shadow[] | Record<string, string | number | number[] | number[][]>;
interface Read {
  kind: Kind;
  value: Value;
}
interface Look {
  style: string;
  theme: string;
  accent: string;
  contrast: string;
  motion?: string;
}

// ── Private helpers ───────────────────────
/** A style's themes (its default first, named by its `color-scheme`) and accents, as the Lab's discover.ts finds them. */
function looksOf(style: string): { themes: string[]; accents: string[] } {
  const dir = join(STYLES, style);
  const css = readdirSync(dir)
    .filter((file) => file.endsWith(".css"))
    .map((file) => [file, readFileSync(join(dir, file), "utf8")] as const);
  const valuesOf = (attribute: string) => {
    const pattern = new RegExp(`data-iro-${attribute}="([\\w-]+)"`, "g");
    return [...new Set(css.flatMap(([, text]) => Array.from(text.matchAll(pattern), (match) => match[1])))];
  };
  const tokens = css.find(([file]) => file === "tokens.css")?.[1] ?? "";
  const defaultTheme = tokens.match(/color-scheme:\s*(light|dark)/)?.[1] ?? "default";
  return { themes: [...new Set([defaultTheme, ...valuesOf("theme")])], accents: valuesOf("accent") };
}

/** Reads every token in every look. Runs in the page, where every style's CSS is loaded. */
function readLooks([looks, names, frozen]: [Look[], string[], string[]]): Record<string, Read>[] {
  const SENTINEL = "rgb(1, 2, 3)";
  const canvas = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
  if (!canvas) throw new Error("No 2D canvas");
  const hex = (color: string) => {
    canvas.clearRect(0, 0, 1, 1);
    // fillStyle keeps its old value when it can't parse the new one, so a parse failure would pass for a color.
    canvas.fillStyle = "#010203";
    canvas.fillStyle = color;
    if (canvas.fillStyle === "#010203" && !/^#010203/i.test(color)) throw new Error(`Can't read the color ${color}`);
    canvas.fillRect(0, 0, 1, 1);
    return `#${Array.from(canvas.getImageData(0, 0, 1, 1).data, (byte) => byte.toString(16).padStart(2, "0")).join("")}`;
  };
  // Color functions as the browser writes them (rgb, oklab, color(srgb …)…), each turned into #rrggbbaa.
  const COLOR = /\b(?:rgba?|hsla?|oklab|oklch|lab|lch|color)\([^()]*\)|#[0-9a-f]{3,8}\b|\btransparent\b/gi;
  const hexAll = (text: string) => text.replace(COLOR, hex);
  const shadows = (text: string) =>
    text.split(/,(?![^()]*\))/).map((part) => {
      const color = part.match(COLOR)?.[0] ?? "transparent";
      const [x = 0, y = 0, blur = 0, spread = 0] = (part.replace(COLOR, "").match(/-?[\d.]+px/g) ?? []).map(parseFloat);
      return { color: hex(color), x, y, blur, spread, inset: /\binset\b/.test(part) };
    });
  const KEYWORD_EASINGS: Record<string, number[]> = {
    ease: [0.25, 0.1, 0.25, 1],
    linear: [0, 0, 1, 1],
    "ease-in": [0.42, 0, 1, 1],
    "ease-out": [0, 0, 0.58, 1],
    "ease-in-out": [0.42, 0, 0.58, 1],
  };
  const easing = (text: string): Record<string, number[] | number[][]> => {
    if (text in KEYWORD_EASINGS) return { bezier: KEYWORD_EASINGS[text] };
    const bezier = text.match(/^cubic-bezier\(([^)]*)\)$/);
    if (bezier) return { bezier: bezier[1].split(",").map(parseFloat) };
    const linear = text.match(/^linear\((.*)\)$/);
    // The browser writes every linear() stop as "<output> <progress>%".
    if (linear) return { linear: linear[1].split(",").map((stop) => stop.trim().split(/\s+/).map(parseFloat)) };
    throw new Error(`Can't read the easing ${text}`);
  };

  const host = document.createElement("div");
  host.style.cssText = "position: absolute; left: -10000px; top: 0; width: 100px;";
  document.body.append(host);
  const result = looks.map((look) => {
    const root = document.createElement("div");
    root.dataset.iroStyle = look.style;
    root.dataset.iroTheme = look.theme;
    root.dataset.iroAccent = look.accent;
    if (look.contrast === "more") root.dataset.iroContrast = "more";
    if (look.motion) root.dataset.iroMotion = look.motion;
    // An invalid color falls back to the inherited sentinel, so it can't be mistaken for a real one.
    root.style.color = SENTINEL;
    host.append(root);
    const probes = names.map((name) => {
      const probe = document.createElement("div");
      const value = `var(--iro-${name})`;
      probe.style.cssText = `font-size: 100px; color: ${value}; background-image: ${value}; box-shadow: ${value};
        max-width: ${value}; margin-left: ${value}; padding: ${value}; transition-duration: ${value};
        transition-timing-function: ${value};`;
      // The same length at twice the font size: what changes is its em part.
      const twice = document.createElement("div");
      twice.style.cssText = `font-size: 200px; margin-left: ${value};`;
      probe.append(twice);
      root.append(probe);
      return probe;
    });
    const raws = getComputedStyle(root);
    const reads: Record<string, Read> = {};
    names.forEach((name, i) => {
      const raw = raws.getPropertyValue(`--iro-${name}`).trim();
      const probed = getComputedStyle(probes[i]);
      if (raw === "") throw new Error(`--iro-${name} has no value in ${JSON.stringify(look)}`);
      let read: Read;
      if (probed.color !== SENTINEL) read = { kind: "color", value: hex(probed.color) };
      else if (raw.includes("gradient(")) read = { kind: "gradient", value: hexAll(probed.backgroundImage) };
      // Two to four lengths are a valid shadow too; a shadow with no color of its own is a padding.
      else if (probed.boxShadow !== "none" && !probed.boxShadow.includes(SENTINEL))
        read = { kind: "shadow", value: shadows(probed.boxShadow) };
      else if (/^-?[\d.]+$/.test(raw)) read = { kind: "number", value: parseFloat(raw) };
      // outline-offset takes one length, negative ones included, and nothing else; margin-left reads it unrounded.
      else if (CSS.supports("outline-offset", raw)) {
        // Units the probe can't separate out (the window's, the container's, the font's x-height) would be frozen.
        if (/[\d.](vw|vh|vmin|vmax|[dsl]v[hw]|ch|ex|lh|cq[whib])\b/.test(raw) && !frozen.includes(name))
          throw new Error(`--iro-${name} is ${raw}: a length relative to the window or container can't be exported`);
        const at100 = parseFloat(probed.marginLeft);
        const twice = parseFloat(getComputedStyle(probes[i].firstElementChild as Element).marginLeft);
        const em = Math.round((twice - at100) * 100) / 10000;
        const px = Math.round((at100 - 100 * em) * 100) / 100;
        read = em === 0 ? { kind: "length", value: at100 } : { kind: "em-length", value: { px, em } };
      } else if (/%$/.test(probed.maxWidth)) read = { kind: "percent", value: parseFloat(probed.maxWidth) };
      else if (probed.boxShadow.includes(SENTINEL)) {
        const sides = [probed.paddingTop, probed.paddingRight, probed.paddingBottom, probed.paddingLeft];
        read = { kind: "edges", value: sides.map(parseFloat) };
      } else if (probed.transitionDuration !== "0s" || /^0m?s$/.test(raw))
        read = { kind: "duration", value: Math.round(parseFloat(probed.transitionDuration) * 1000) };
      else if (/^(linear|ease|cubic-bezier|steps)/.test(raw))
        read = { kind: "easing", value: easing(probed.transitionTimingFunction) };
      else read = { kind: "text", value: raw };
      reads[name] = read;
    });
    root.remove();
    return reads;
  });
  host.remove();
  return result;
}

/** One kind per token across every look: `none` is an empty shadow, a lone length even edges, a plain `0` a zero
 *  length; any other mix of lengths, numbers, percentages and keywords is a `size`. */
function settleKind(name: string, reads: Read[]): Kind {
  const kinds = new Set(reads.map(({ kind }) => kind));
  const only = (...these: Kind[]) => [...kinds].every((kind) => these.includes(kind));
  const zeros = reads.every(({ kind, value }) => kind !== "number" || value === 0);
  if (kinds.size === 1) return [...kinds][0];
  if (only("shadow", "text") && reads.every(({ kind, value }) => kind !== "text" || value === "none")) return "shadow";
  if (only("color", "gradient")) return "paint";
  if (only("edges", "length")) return "edges";
  if (only("length", "number") && zeros) return "length";
  if (only("length", "em-length") || (only("length", "em-length", "number") && zeros)) return "em-length";
  if (only("length", "em-length", "number", "percent", "text")) return "size";
  throw new Error(`--iro-${name} mixes kinds that don't fit one type: ${[...kinds].join(", ")}`);
}

/** A value in its token's settled kind. */
function asKind(kind: Kind, { kind: read, value }: Read): Value {
  if (kind === read) return value;
  if (kind === "shadow") return [];
  if (kind === "paint") return read === "color" ? { color: value as string } : { css: value as string };
  if (kind === "edges") return [value, value, value, value] as number[];
  if (kind === "length") return value;
  if (kind === "em-length") return { px: value as number, em: 0 };
  // size
  if (read === "em-length") return value;
  const key = { length: "px", number: "n", percent: "pct" }[read as string] ?? "text";
  return { [key]: value as string | number };
}

// ── Entry point ───────────────────────────
const contract = Object.entries(TOKENS).flatMap(([group, tokens]) =>
  Object.entries(tokens).map(([name, description]) => ({ name, group, description })),
);
const names = contract.map(({ name }) => name);
const styles = readdirSync(STYLES, { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map(({ name }) => ({ name, ...looksOf(name) }));
const looks: Look[] = styles.flatMap(({ name, themes, accents }) =>
  themes.flatMap((theme) =>
    accents.flatMap((accent) => CONTRASTS.map((contrast) => ({ style: name, theme, accent, contrast }))),
  ),
);
// Each style's first look in every motion mode; the modes set the same tokens in every look (checked below).
const motionLooks: Look[] = styles.flatMap(({ name }) => {
  const first = looks.find((look) => look.style === name) as Look;
  return MOTIONS.map((motion) => ({ ...first, motion }));
});

const server = await createServer({ configFile: "lab/vite.config.ts", server: { port: PORT, strictPort: false } });
await server.listen();
const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  await page.goto(server.resolvedUrls?.local[0] ?? `http://localhost:${PORT}/`);
  await page.locator(".lab-column").first().waitFor();
  const reads = await page.evaluate(readLooks, [[...looks, ...motionLooks], names, FROZEN] as [
    Look[],
    string[],
    string[],
  ]);

  const kinds = new Map(
    names.map((name) => [
      name,
      settleKind(
        name,
        reads.map((each) => each[name]),
      ),
    ]),
  );
  const valuesOf = (i: number) =>
    Object.fromEntries(names.map((name) => [name, asKind(kinds.get(name) as Kind, reads[i][name])]));
  const delta = (values: Record<string, Value>, base: Record<string, Value>) =>
    Object.fromEntries(
      names
        .filter((token) => JSON.stringify(values[token]) !== JSON.stringify(base[token]))
        .map((token) => [token, values[token]]),
    );
  const out = {
    note: "Exported by `pnpm export:design` in web/ (ADR-0025). Never edit by hand.",
    contract: contract.map((token) => ({ ...token, kind: kinds.get(token.name) })),
    styles: styles.map(({ name, themes, accents }) => {
      const first = looks.findIndex((look) => look.style === name);
      const base = valuesOf(first);
      const deltas: Record<string, Record<string, Value>> = {};
      looks.forEach((look, i) => {
        if (look.style !== name || i === first) return;
        deltas[`${look.theme}/${look.accent}/${look.contrast}`] = delta(valuesOf(i), base);
      });
      const motions = Object.fromEntries(
        MOTIONS.map((motion) => {
          const i = looks.length + motionLooks.findIndex((look) => look.style === name && look.motion === motion);
          return [motion, delta(valuesOf(i), base)];
        }),
      );
      return { name, themes, accents, contrasts: CONTRASTS, base, looks: deltas, motions };
    }),
  };
  // A motion delta is laid over any look, so no look may change a token any style's modes set, or `ease` they copy.
  const moved = new Set(["ease", ...out.styles.flatMap(({ motions }) => Object.values(motions).flatMap(Object.keys))]);
  for (const style of out.styles)
    for (const [key, values] of Object.entries(style.looks)) {
      const clash = Object.keys(values).filter((token) => moved.has(token));
      if (clash.length) throw new Error(`${style.name} ${key} changes motion tokens: ${clash.join(", ")}`);
    }
  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(join(OUT_DIR, "tokens.json"), `${JSON.stringify(out, null, 1)}\n`);
  const counts = [...kinds.values()].reduce<Record<string, number>>((all, kind) => {
    all[kind] = (all[kind] ?? 0) + 1;
    return all;
  }, {});
  console.log(`export: ${names.length} tokens in ${looks.length} looks → ${OUT_DIR}/tokens.json`, counts);
  const icons = await exportIcons(server, join(OUT_DIR, "icons"));
  console.log(`export: ${icons} icons, two drawings each → ${OUT_DIR}/icons/`);
} finally {
  await browser.close();
  await server.close();
}
