// The Lab's URL and columns: the view, the look each column shows (style, theme, accent, motion, contrast, font), read
// from and written to the URL, and the look a new column starts in.

// ── Dependencies ──────────────────────────
import { styles } from "./discover";

// ── Constants ─────────────────────────────
/** The style pages open in, and the one the Lab itself is drawn in. */
export const DEFAULT_STYLE = "clean";
export const MAX_COLUMNS = 4;
/** `system` leaves the root's motion out, so it follows the OS setting. */
export const MOTIONS = ["system", "full", "smooth", "reduced", "off"];
export const CONTRASTS = ["normal", "more"];
/** The Font picker's choices: the style's own, or a font family list for IroRoot's `font`. */
export const FONTS: Record<string, string | undefined> = {
  style: undefined,
  "Segoe UI": '"Segoe UI Variable Text", "Segoe UI", system-ui, sans-serif',
  Geist: '"Geist Variable", system-ui, sans-serif',
  System: 'system-ui, -apple-system, "Segoe UI", sans-serif',
};
/** The Style picker's list: the default style first, then the rest as found. */
export const STYLE_NAMES = styles
  .map(({ name }) => name)
  .sort((a, b) => Number(b === DEFAULT_STYLE) - Number(a === DEFAULT_STYLE));
const KEYS = ["style", "theme", "accent", "motion", "contrast", "font"] as const;
/** The accents closest to one a style doesn't have, the closest first. */
const ALIKE: Record<string, string[]> = {
  graphite: ["steel"],
  steel: ["graphite", "blue"],
  blue: ["steel"],
  cyan: ["teal", "blue"],
  teal: ["cyan", "green"],
  green: ["teal"],
  yellow: ["orange"],
  purple: ["violet"],
  violet: ["purple"],
  pink: ["purple", "violet"],
};

// ── Types ─────────────────────────────────
/** What the Lab lists: component pages (and its own), or example screens. */
export type View = "components" | "templates";

/** One column's look; `id` keeps a column's page state when a column before it is removed. */
export interface Look {
  id: number;
  style: string;
  theme: string;
  accent: string;
  motion: string;
  contrast: string;
  font: string;
  /** The theme and accent last picked. A style without them shows the closest it has, and the next one gets them back. */
  picked: { theme: string; accent: string };
}

// ── Private helpers ───────────────────────
const styleOf = (name: string) => styles.find((each) => each.name === name);

/** A look with every value checked against what the style offers; anything else gets the style's default. */
function look(id: number, style: string, theme = "", accent = "", motion = "system", contrast = "", font = ""): Look {
  const { themes = [], accents = [] } = styleOf(style) ?? {};
  const picked = {
    theme: themes.includes(theme) ? theme : (themes[0] ?? ""),
    accent: accents.includes(accent) ? accent : (accents[0] ?? ""),
  };
  return {
    id,
    style,
    ...picked,
    picked,
    motion: MOTIONS.includes(motion) ? motion : "system",
    contrast: CONTRASTS.includes(contrast) ? contrast : "normal",
    font: font in FONTS ? font : "style",
  };
}

// ── Public API ────────────────────────────
/** The columns a URL names, one per comma-separated value: `?style=clean,cobalt&theme=light,light`. */
export function looksFrom(params: URLSearchParams): Look[] {
  const [names, themes, accents, motions, contrasts, fonts] = KEYS.map((key) => params.get(key)?.split(",") ?? []);
  const shown = names.filter((name) => STYLE_NAMES.includes(name)).slice(0, MAX_COLUMNS);
  if (shown.length === 0) return [look(0, DEFAULT_STYLE, themes[0], accents[0], motions[0], contrasts[0], fonts[0])];
  return shown.map((name, i) => look(i, name, themes[i], accents[i], motions[i], contrasts[i], fonts[i]));
}

/** The view a URL names; Components unless it says `view=templates`. */
export const viewFrom = (params: URLSearchParams): View =>
  params.get("view") === "templates" ? "templates" : "components";

/** The URL query for the columns, the view and its page, commas left readable. */
export function queryOf(looks: Look[], view: View, page: string): string {
  const pairs = KEYS.map((key) => `${key}=${looks.map((each) => encodeURIComponent(each[key])).join(",")}`);
  return `?${pairs.join("&")}&view=${view}&page=${encodeURIComponent(page)}`;
}

/** The look with another theme or accent picked. */
export const withPick = (look: Look, pick: Partial<Look["picked"]>): Look => ({
  ...look,
  ...pick,
  picked: { ...look.picked, ...pick },
});

/** The look in another style, with the theme and accent picked: by name, else the first theme as light or dark and the
 *  closest accent, else the style's defaults. */
export function withStyle(look: Look, name: string): Look {
  const { themes = [], dark = [], accents = [] } = styleOf(name) ?? {};
  const { theme, accent } = look.picked;
  // The theme picked may be one only an earlier style has; what's on screen now is as light or dark as it.
  const isDark = styleOf(look.style)?.dark.includes(look.theme) ?? false;
  return {
    ...look,
    style: name,
    theme:
      themes.find((each) => each === theme) ?? themes.find((each) => dark.includes(each) === isDark) ?? themes[0] ?? "",
    accent: [accent, ...(ALIKE[accent] ?? [])].find((each) => accents.includes(each)) ?? accents[0] ?? "",
  };
}

/** A new column: the first style no column shows yet, or the last column's style once every style is shown, in the last
 *  column's theme or the closest as light or dark. Its id comes from the columns there are: a counter in this file starts
 *  over on a hot reload, and two columns with one id change together. */
export function nextLook(looks: Look[]): Look {
  const unused = STYLE_NAMES.find((name) => !looks.some((each) => each.style === name));
  const last = looks.at(-1);
  const added = look(Math.max(-1, ...looks.map(({ id }) => id)) + 1, unused ?? last?.style ?? DEFAULT_STYLE);
  return last ? withPick(added, { theme: withStyle(last, added.style).theme }) : added;
}
