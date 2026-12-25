// CSS reading: follows a style's index.css imports in order, with the cascade layer each one lands in, and reads
// every file's rules as selectors, conditions and declarations, values exactly as written.

// ── Dependencies ──────────────────────────
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join, relative, resolve } from "node:path";
import { type Selector, parseSelector, splitList } from "./selector.ts";
import { expand } from "./shorthand.ts";

// ── Types ─────────────────────────────────
export interface Decl {
  prop: string;
  value: string;
  important: boolean;
}

export interface Rule {
  selectors: Selector[];
  decls: Decl[];
  /** `@media`, `@container` and `@supports` around it, outermost first, as `media (pointer: coarse)`. */
  at: string[];
  line: number;
}

export interface CssFile {
  /** Path inside `web/src`, with forward slashes. */
  path: string;
  rules: Rule[];
  /** What the Rust side doesn't take yet, for the report. */
  gaps: string[];
}

/** A file in a style's import order and the layer it lands in. */
export interface Import {
  path: string;
  layer: string;
}

// ── Constants ─────────────────────────────
export const LAYERS = ["iro.base", "iro.tokens", "iro.components", "iro.flourish"];

// ── Private helpers ───────────────────────
/** postcss ships with Vite, which the web package already installs. */
function postcss(web: string) {
  const fromVite = createRequire(createRequire(join(web, "package.json")).resolve("vite"));
  return fromVite("postcss") as typeof import("postcss");
}

const IMPORT = /@import\s+["']([^"']+)["']\s*(?:layer\(([\w.]+)\))?\s*;/g;

// ── Public API ────────────────────────────
/** Every local file a style's index.css pulls in, in cascade order. Package imports (the fonts) are skipped. */
export function importOrder(src: string, style: string): Import[] {
  const out: Import[] = [];
  const walk = (file: string, layer: string) => {
    const css = readFileSync(file, "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
    let found = false;
    for (const [, target, own] of css.matchAll(IMPORT)) {
      found = true;
      if (!target.startsWith(".")) continue;
      walk(resolve(dirname(file), target), own ?? layer);
    }
    // An import list holds no rules of its own; anything else is a file of rules.
    if (!found || /\{/.test(css)) out.push({ path: relative(src, file).replaceAll("\\", "/"), layer });
  };
  walk(join(src, "styles", style, "index.css"), "");
  return out.filter((one) => !one.path.endsWith("/index.css"));
}

/** Reads one file's rules: `path` from `web/src`, or from another folder of `web`. */
export function readCss(web: string, path: string, dir = "src"): CssFile {
  const css = readFileSync(join(web, dir, path), "utf8");
  const root = postcss(web).parse(css, { from: path });
  const rules: Rule[] = [];
  const gaps: string[] = [];
  root.walk((node) => {
    if (node.type === "atrule" && node.name === "keyframes") gaps.push(`@keyframes ${node.params}`);
    if (node.type !== "rule") return;
    const at: string[] = [];
    let inKeyframes = false;
    for (let p = node.parent; p && p.type !== "root"; p = p.parent) {
      if (p.type === "atrule") {
        const a = p as import("postcss").AtRule;
        if (a.name === "keyframes") inKeyframes = true;
        else if (a.name === "media" || a.name === "container" || a.name === "supports") at.unshift(`${a.name} ${a.params}`);
        else if (a.name !== "layer") gaps.push(`@${a.name} ${a.params}`);
      } else if (p.type === "rule") throw new Error(`${path}:${node.source?.start?.line}: nested rules aren't supported`);
    }
    if (inKeyframes) return;
    const line = node.source?.start?.line ?? 0;
    const selectors = splitList(node.selector.replace(/\/\*[\s\S]*?\*\//g, "")).map(parseSelector);
    for (const s of selectors) for (const gap of s.gaps) gaps.push(`${gap} (line ${line})`);
    const decls: Decl[] = [];
    for (const child of node.nodes) {
      if (child.type !== "decl") continue;
      const value = child.value.replace(/\s+/g, " ").trim();
      try {
        const longhands = expand(child.prop, value) ?? [[child.prop, value]];
        for (const [prop, v] of longhands) decls.push({ prop, value: v, important: child.important === true });
      } catch (error) {
        gaps.push(`${(error as Error).message} (line ${child.source?.start?.line}): kept as one value`);
        decls.push({ prop: child.prop, value, important: child.important === true });
      }
    }
    rules.push({ selectors, decls, at, line });
  });
  return { path, rules, gaps };
}
