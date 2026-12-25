// Shorthands: splits `border`, `padding`, `background` and the rest into the longhands the Rust cascade reads, so a
// later `border-color` overrides a `border` the way it does in the browser. Values stay as written, `var()` included.
// shortcut: logical properties map to physical ones for left-to-right text only; upgrade with right-to-left support.

// ── Types ─────────────────────────────────
export type Longhand = [string, string];

// ── Constants ─────────────────────────────
const SIDES = ["top", "right", "bottom", "left"];
const CORNERS = ["top-left", "top-right", "bottom-right", "bottom-left"];
const BORDER_STYLES = new Set(["none", "solid", "dashed", "dotted", "double", "hidden"]);
const LOGICAL: Record<string, string> = {
  "padding-inline-start": "padding-left",
  "padding-inline-end": "padding-right",
  "padding-block-start": "padding-top",
  "padding-block-end": "padding-bottom",
  "margin-inline-start": "margin-left",
  "margin-inline-end": "margin-right",
  "margin-block-start": "margin-top",
  "margin-block-end": "margin-bottom",
  "inset-inline-start": "left",
  "inset-inline-end": "right",
  "inset-block-start": "top",
  "inset-block-end": "bottom",
  "border-start-start-radius": "border-top-left-radius",
  "border-start-end-radius": "border-top-right-radius",
  "border-end-start-radius": "border-bottom-left-radius",
  "border-end-end-radius": "border-bottom-right-radius",
  "border-inline-start": "border-left",
  "border-inline-end": "border-right",
  "border-block-start": "border-top",
  "border-block-end": "border-bottom",
};

// ── Private helpers ───────────────────────
/** Splits on whitespace outside parentheses and quotes. */
export function words(value: string): string[] {
  const out: string[] = [];
  let depth = 0;
  let quote = "";
  let cur = "";
  for (const ch of value) {
    if (quote) {
      if (ch === quote) quote = "";
    } else if (ch === '"' || ch === "'") quote = ch;
    else if (ch === "(") depth++;
    else if (ch === ")") depth--;
    else if (/\s/.test(ch) && depth === 0) {
      if (cur) out.push(cur);
      cur = "";
      continue;
    }
    cur += ch;
  }
  if (cur) out.push(cur);
  return out;
}

/** One to four values onto four sides, as CSS spreads them. A single `var()` may hold all four, so each side picks
 *  its own once it's resolved (`-iro-side(1, var(--x))`, read in rune/style's cascade). */
function four(parts: string[]): string[] | null {
  if (parts.length === 1 && isVar(parts[0])) return [0, 1, 2, 3].map((i) => `-iro-side(${i}, ${parts[0]})`);
  if (parts.length === 1) return [parts[0], parts[0], parts[0], parts[0]];
  if (parts.length === 2) return [parts[0], parts[1], parts[0], parts[1]];
  if (parts.length === 3) return [parts[0], parts[1], parts[2], parts[1]];
  if (parts.length === 4) return parts;
  return null;
}

const isLength = (w: string) => /^-?(\d*\.?\d+)(px|rem|em|%)?$|^(calc|min|max|clamp)\(|^thin$|^medium$|^thick$/.test(w);
const isVar = (w: string) => w.startsWith("var(");

/** `border: 1px solid var(--iro-edge)` as width, style and color; null when it can't tell which is which. */
function border(value: string): [string, string, string] | null {
  const ws = words(value);
  if (ws.length === 1 && (ws[0] === "0" || ws[0] === "none")) return ["0", "none", "currentColor"];
  let width = "medium";
  let style = "none";
  let color = "currentColor";
  const rest: string[] = [];
  for (const w of ws) {
    if (BORDER_STYLES.has(w)) style = w;
    else rest.push(w);
  }
  if (rest.length === 2) [width, color] = rest;
  else if (rest.length === 1) {
    if (isLength(rest[0])) width = rest[0];
    else if (isVar(rest[0]) && style !== "none" && ws.indexOf(rest[0]) < ws.indexOf(style)) width = rest[0];
    else color = rest[0];
  } else if (rest.length > 2) return null;
  return [width, style, color];
}

// ── Public API ────────────────────────────
/** The longhands of `prop: value`, or null when it isn't a shorthand this splits (kept as it is). A thrown error
 *  means a shorthand that can't be split, for the report. */
export function expand(prop: string, value: string): Longhand[] | null {
  if (prop.startsWith("--")) return null;
  if (prop in LOGICAL) return [[LOGICAL[prop], value]];
  const ws = words(value);
  switch (prop) {
    case "padding":
    case "margin": {
      const v = four(ws);
      if (!v) throw new Error(`${prop}: ${value}`);
      return SIDES.map((s, i) => [`${prop}-${s}`, v[i]]);
    }
    case "inset": {
      const v = four(ws);
      if (!v) throw new Error(`${prop}: ${value}`);
      return SIDES.map((s, i) => [s, v[i]]);
    }
    case "padding-inline":
    case "margin-inline":
    case "padding-block":
    case "margin-block":
    case "inset-inline":
    case "inset-block": {
      const [a, b = a] = ws;
      const base = prop.split("-")[0];
      const [x, y] = prop.endsWith("inline") ? ["left", "right"] : ["top", "bottom"];
      return base === "inset"
        ? [
            [x, a],
            [y, b],
          ]
        : [
            [`${base}-${x}`, a],
            [`${base}-${y}`, b],
          ];
    }
    case "border-radius": {
      // Only a `/` between the values splits the corners' two radii; one inside `calc()` is a division.
      if (ws.includes("/")) throw new Error(`${prop}: ${value}`);
      const v = four(ws);
      if (!v) throw new Error(`${prop}: ${value}`);
      return CORNERS.map((c, i) => [`border-${c}-radius`, v[i]]);
    }
    case "border-width":
    case "border-style":
    case "border-color": {
      const v = four(ws);
      if (!v) throw new Error(`${prop}: ${value}`);
      const part = prop.split("-")[1];
      return SIDES.map((s, i) => [`border-${s}-${part}`, v[i]]);
    }
    case "border":
    case "border-top":
    case "border-right":
    case "border-bottom":
    case "border-left":
    case "outline": {
      const b = border(value);
      if (!b) throw new Error(`${prop}: ${value}`);
      if (prop === "outline")
        return [
          ["outline-width", b[0]],
          ["outline-style", b[1]],
          ["outline-color", b[2]],
        ];
      const sides = prop === "border" ? SIDES : [prop.slice(7)];
      return sides.flatMap((s) => [
        [`border-${s}-width`, b[0]],
        [`border-${s}-style`, b[1]],
        [`border-${s}-color`, b[2]],
      ]) as Longhand[];
    }
    case "background": {
      if (ws.length !== 1) throw new Error(`${prop}: ${value}`);
      const image = /gradient\(|^url\(/.test(ws[0]) || ws[0] === "none";
      return image
        ? [
            ["background-color", "transparent"],
            ["background-image", ws[0]],
          ]
        : [
            ["background-color", ws[0]],
            ["background-image", "none"],
          ];
    }
    case "gap": {
      const [r, c = r] = ws;
      return [
        ["row-gap", r],
        ["column-gap", c],
      ];
    }
    case "place-items":
    case "place-content":
    case "place-self": {
      const [a, b = a] = ws;
      const kind = prop.split("-")[1];
      return [
        [`align-${kind}`, a],
        [`justify-${kind}`, b],
      ];
    }
    case "overflow": {
      const [x, y = x] = ws;
      return [
        ["overflow-x", x],
        ["overflow-y", y],
      ];
    }
    case "flex": {
      if (ws.length === 1 && ws[0] === "none") return [["flex-grow", "0"], ["flex-shrink", "0"], ["flex-basis", "auto"]];
      if (ws.length === 1 && ws[0] === "auto") return [["flex-grow", "1"], ["flex-shrink", "1"], ["flex-basis", "auto"]];
      if (ws.length === 1 && /^\d*\.?\d+$/.test(ws[0])) return [["flex-grow", ws[0]], ["flex-shrink", "1"], ["flex-basis", "0%"]];
      if (ws.length === 3) return [["flex-grow", ws[0]], ["flex-shrink", ws[1]], ["flex-basis", ws[2]]];
      throw new Error(`${prop}: ${value}`);
    }
    case "font": {
      if (value === "inherit") return ["font-family", "font-size", "font-weight", "line-height", "font-style"].map((p) => [p, "inherit"]);
      throw new Error(`${prop}: ${value}`);
    }
    default:
      return null;
  }
}
