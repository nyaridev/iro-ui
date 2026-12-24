// The page's web fonts for a window's picture: an SVG image can't load anything, so the faces its text uses go in as
// data. Each file is read once and kept for the next picture.

// ── Types ─────────────────────────────────
interface Face {
  family: string;
  /** The rule without its `src`. */
  descriptors: string;
  url: string;
  /** The characters it holds, as pairs of first and last; none means all. */
  ranges: [number, number][];
}

// ── State ─────────────────────────────────
const files = new Map<string, Promise<string>>();

// ── Private helpers ───────────────────────
export const familyOf = (name: string) => name.trim().replace(/^["']|["']$/g, "");

function rangesOf(text: string): [number, number][] {
  return [...text.matchAll(/U\+([0-9A-F?]+)(?:-([0-9A-F]+))?/gi)].map(([, first, last]) => [
    Number.parseInt(first.replaceAll("?", "0"), 16),
    Number.parseInt(last ?? first.replaceAll("?", "F"), 16),
  ]);
}

/** Every `@font-face` under `rules`, in layers, imports and conditions too. */
function* facesIn(rules: CSSRuleList, base: string): Generator<Face> {
  for (const rule of rules) {
    if (rule instanceof CSSFontFaceRule) {
      const { style } = rule;
      const url = /url\(["']?([^"')]+)["']?\)/.exec(style.getPropertyValue("src"))?.[1];
      if (!url) continue;
      const range = style.getPropertyValue("unicode-range");
      const kept = ["font-family", "font-style", "font-weight", "font-stretch", "unicode-range"];
      yield {
        family: familyOf(style.getPropertyValue("font-family")),
        descriptors: kept
          .map((name) => [name, style.getPropertyValue(name)])
          .flatMap(([name, value]) => (value ? `${name}:${value};` : []))
          .join(""),
        url: new URL(url, base).href,
        ranges: rangesOf(range),
      };
    } else if (rule instanceof CSSImportRule) {
      if (rule.styleSheet) yield* facesOf(rule.styleSheet);
    } else if ("cssRules" in rule) yield* facesIn(rule.cssRules as CSSRuleList, base);
  }
}

function* facesOf(sheet: CSSStyleSheet): Generator<Face> {
  try {
    yield* facesIn(sheet.cssRules, sheet.href ?? document.baseURI);
  } catch {
    // Another origin's sheet can't be read: its text falls back to the next family.
  }
}

// ── Public API ────────────────────────────
/** Any file as a `data:` URL, read once. */
export function dataUrl(url: string): Promise<string> {
  let file = files.get(url);
  if (!file) {
    file = fetch(url)
      .then((response) => (response.ok ? response.blob() : Promise.reject(new Error(url))))
      .then(
        (blob) =>
          new Promise<string>((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => resolve(reader.result as string);
            reader.onerror = () => reject(reader.error);
            reader.readAsDataURL(blob);
          }),
      );
    file.catch(() => files.delete(url));
    files.set(url, file);
  }
  return file;
}

/** The `@font-face` rules for `used`, a font family → the characters set in it, with their files inside. */
export async function fontRules(used: Map<string, Set<number>>): Promise<string> {
  const needed: Face[] = [];
  for (const sheet of [...document.styleSheets, ...document.adoptedStyleSheets])
    for (const face of facesOf(sheet)) {
      const characters = used.get(face.family);
      if (!characters) continue;
      const holds = (code: number) => face.ranges.some(([first, last]) => code >= first && code <= last);
      if (!face.ranges.length || [...characters].some(holds)) needed.push(face);
    }
  const rules = needed.map(async ({ descriptors, url }) =>
    dataUrl(url).then(
      (data) => `@font-face{${descriptors}src:url(${data})}`,
      () => "",
    ),
  );
  return (await Promise.all(rules)).join("");
}
