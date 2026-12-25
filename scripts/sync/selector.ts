// Selectors: parses the selectors iro-ui's CSS uses into steps the Rust cascade matches (rune/style/src/sheet.rs),
// with each selector's specificity. A part the cascade can't match yet becomes a `never` condition, so the rule never
// applies there and the report names it instead.

// ── Types ─────────────────────────────────
export type Cond =
  | { kind: "attr"; name: string; value?: string }
  | { kind: "state"; name: string }
  | { kind: "nth"; a: number; b: number; last: boolean }
  | { kind: "is"; of: Compound[] }
  | { kind: "not"; of: Compound[] }
  | { kind: "has"; of: Compound[] }
  | { kind: "never"; why: string };

export interface Compound {
  /** Classes and the tag name. */
  names: string[];
  conds: Cond[];
  pseudo?: string;
}

/** Rightmost first; `comb` is how a step relates to the next one, to its left. */
export interface Step {
  comb: "descendant" | "child" | "next" | "later" | "none";
  compound: Compound;
}

export interface Selector {
  text: string;
  spec: number;
  steps: Step[];
  /** Why parts of it never match in Rust, empty when it all does. */
  gaps: string[];
}

// ── Constants ─────────────────────────────
/** The states a Rune element can report, by their CSS names. */
const STATES = new Set([
  "hover",
  "active",
  "focus",
  "focus-visible",
  "focus-within",
  "disabled",
  "enabled",
  "checked",
  "read-only",
  "placeholder-shown",
  "root",
]);

const NTH: Record<string, [number, number, boolean]> = {
  "first-child": [0, 1, false],
  "last-child": [0, 1, true],
};

// ── Private helpers ───────────────────────
/** Splits on commas outside brackets and parentheses. */
export function splitList(text: string): string[] {
  const out: string[] = [];
  let depth = 0;
  let quote = "";
  let start = 0;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (quote) {
      if (ch === quote) quote = "";
    } else if (ch === '"' || ch === "'") quote = ch;
    else if (ch === "(" || ch === "[") depth++;
    else if (ch === ")" || ch === "]") depth--;
    else if (ch === "," && depth === 0) {
      out.push(text.slice(start, i).trim());
      start = i + 1;
    }
  }
  out.push(text.slice(start).trim());
  return out.filter(Boolean);
}

/** Reads up to the matching close bracket from `i` (just past the open one). */
function readGroup(text: string, i: number, close: string): [string, number] {
  const open = close === ")" ? "(" : "[";
  let depth = 1;
  let quote = "";
  const start = i;
  for (; i < text.length; i++) {
    const ch = text[i];
    if (quote) {
      if (ch === quote) quote = "";
    } else if (ch === '"' || ch === "'") quote = ch;
    else if (ch === open) depth++;
    else if (ch === close && --depth === 0) return [text.slice(start, i), i + 1];
  }
  throw new Error(`unclosed ${open} in ${text}`);
}

function parseNth(arg: string): [number, number] | null {
  const s = arg.replace(/\s+/g, "");
  if (s === "odd") return [2, 1];
  if (s === "even") return [2, 0];
  const m = s.match(/^([+-]?\d*)n([+-]\d+)?$/);
  if (m) {
    const a = m[1] === "" || m[1] === "+" ? 1 : m[1] === "-" ? -1 : Number(m[1]);
    return [a, Number(m[2] ?? 0)];
  }
  return /^[+-]?\d+$/.test(s) ? [0, Number(s)] : null;
}

/** Parses one compound (no combinators) starting at `i`; returns it, its specificity and where it ended. */
function parseCompound(text: string, i: number, gaps: string[]): [Compound, number, number] {
  const c: Compound = { names: [], conds: [] };
  let spec = 0;
  while (i < text.length && !/[\s>+~]/.test(text[i])) {
    const ch = text[i];
    if (ch === ".") {
      const m = text.slice(i + 1).match(/^[\w-]+/);
      if (!m) throw new Error(`bad class in ${text}`);
      c.names.push(m[0]);
      spec += 100;
      i += 1 + m[0].length;
    } else if (ch === "[") {
      const [body, next] = readGroup(text, i + 1, "]");
      const m = body.match(/^\s*([\w-]+)\s*(?:([~|^$*]?=)\s*["']?([^"']*)["']?)?\s*$/);
      if (!m) throw new Error(`bad attribute [${body}] in ${text}`);
      if (m[2] && m[2] !== "=") {
        c.conds.push({ kind: "never", why: `[${body}]` });
        gaps.push(`[${body}]`);
      } else c.conds.push({ kind: "attr", name: m[1], value: m[2] ? m[3] : undefined });
      spec += 100;
      i = next;
    } else if (ch === ":" && text[i + 1] === ":") {
      const m = text.slice(i + 2).match(/^[\w-]+/);
      if (!m) throw new Error(`bad pseudo-element in ${text}`);
      c.pseudo = m[0];
      spec += 1;
      i += 2 + m[0].length;
      if (text[i] === "(") i = readGroup(text, i + 1, ")")[1];
    } else if (ch === ":") {
      const m = text.slice(i + 1).match(/^[\w-]+/);
      if (!m) throw new Error(`bad pseudo-class in ${text}`);
      const name = m[0];
      i += 1 + name.length;
      let arg: string | null = null;
      if (text[i] === "(") [arg, i] = readGroup(text, i + 1, ")");
      if (arg !== null && name === "has") {
        // `:has(> .part[attr])` or `:has(:disabled)`: one compound, which the element's own children must hold.
        const parts = splitList(arg).map((one) => {
          const child = one.startsWith(">");
          const text = child ? one.slice(1).trim() : one;
          const [inner, innerSpec, end] = parseCompound(text, 0, gaps);
          return end < text.length ? null : ([inner, innerSpec, child] as const);
        });
        if (parts.some((p) => p === null)) {
          c.conds.push({ kind: "never", why: `:has(${arg})` });
          gaps.push(`:has(${arg})`);
          spec += 100;
        } else {
          const ok = parts as (readonly [Compound, number, boolean])[];
          spec += Math.max(...ok.map(([, s]) => s));
          c.conds.push({ kind: "has", of: ok.map(([p]) => p) });
        }
      } else if (arg !== null && (name === "is" || name === "not" || name === "where")) {
        const parts = splitList(arg).map((one) => {
          const [inner, innerSpec, end] = parseCompound(one, 0, gaps);
          if (end < one.length) {
            gaps.push(`:${name}(${one})`);
            return [{ names: [], conds: [{ kind: "never", why: one }] } as Compound, innerSpec] as const;
          }
          return [inner, innerSpec] as const;
        });
        if (name !== "where") spec += Math.max(...parts.map(([, s]) => s));
        c.conds.push({ kind: name === "not" ? "not" : "is", of: parts.map(([p]) => p) });
      } else if (STATES.has(name) && arg === null) {
        c.conds.push({ kind: "state", name });
        spec += 100;
      } else if (name in NTH || name === "only-child") {
        if (name === "only-child") c.conds.push(...[false, true].map((last) => ({ kind: "nth", a: 0, b: 1, last }) as Cond));
        else {
          const [a, b, last] = NTH[name];
          c.conds.push({ kind: "nth", a, b, last });
        }
        spec += 100;
      } else if ((name === "nth-child" || name === "nth-last-child") && arg !== null && parseNth(arg)) {
        const [a, b] = parseNth(arg) as [number, number];
        c.conds.push({ kind: "nth", a, b, last: name === "nth-last-child" });
        spec += 100;
      } else {
        const why = `:${name}${arg === null ? "" : `(${arg})`}`;
        c.conds.push({ kind: "never", why });
        gaps.push(why);
        spec += 100;
      }
    } else if (ch === "*") {
      i++;
    } else if (ch === "&") {
      throw new Error(`nested CSS isn't supported: ${text}`);
    } else if (ch === "#") {
      // An id names one page's element (the Lab's `#root`): a Rune view has none.
      const id = text.slice(i).match(/^#[\w-]+/)?.[0] ?? "#";
      c.conds.push({ kind: "never", why: id });
      gaps.push(id);
      spec += 10000;
      i += id.length;
    } else {
      const m = text.slice(i).match(/^[a-zA-Z][\w-]*/);
      if (!m) throw new Error(`unexpected "${ch}" in ${text}`);
      c.names.push(m[0].toLowerCase());
      spec += 1;
      i += m[0].length;
    }
  }
  return [c, spec, i];
}

// ── Public API ────────────────────────────
/** Parses one selector of a list. */
export function parseSelector(text: string): Selector {
  const gaps: string[] = [];
  const steps: Step[] = [];
  let spec = 0;
  let i = 0;
  let comb: Step["comb"] = "none";
  while (i < text.length) {
    const space = text.slice(i).match(/^\s*([>+~])?\s*/);
    if (space && space[0].length > 0) {
      if (steps.length > 0) comb = space[1] === ">" ? "child" : space[1] === "+" ? "next" : space[1] === "~" ? "later" : "descendant";
      i += space[0].length;
      continue;
    }
    const [compound, s, end] = parseCompound(text, i, gaps);
    if (end === i) throw new Error(`stuck at ${i} in ${text}`);
    spec += s;
    // The combinator read since the last compound joins this one to it, its left neighbour.
    steps.unshift({ comb: steps.length > 0 ? comb : "none", compound });
    comb = "none";
    i = end;
  }
  // Siblings aren't known to the cascade yet.
  for (const step of steps) {
    if (step.comb === "next" || step.comb === "later") gaps.push(step.comb === "next" ? "+ sibling" : "~ sibling");
  }
  return { text, spec, steps, gaps };
}
