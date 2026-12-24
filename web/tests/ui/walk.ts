// The UI checks' walker (ADR-0013): splits the Lab's pages and templates into runs per look, shows each page, opens
// each overlay the page marks with `data-lab-state`, and hands every state to the measures.

// ── Dependencies ──────────────────────────
import { readdirSync, readFileSync } from "node:fs";
import type { Page, TestInfo } from "@playwright/test";
import { openLab, showPage } from "../visual/lab";
import { install, type RawFinding } from "./measure/page";
import { Report } from "./report";

// ── Constants ─────────────────────────────
const SRC = new URL("../../src/", import.meta.url);
const LAB = new URL("../../lab/", import.meta.url);
/** Pages per test, so a full run spreads over the workers. */
const CHUNK = 30;
/** What the walker may press to open an overlay, when the marked element is a wrapper. */
const CONTROL = "button, a[href], input, textarea, [role='combobox'], [tabindex]:not([tabindex='-1'])";

// ── Types ─────────────────────────────────
/** How the Lab is opened for a run. */
export interface Look {
  style: string;
  theme: string;
  /** The Lab's motion mode; `off` unless the run is about motion. */
  motion: string;
  /** `more` in high contrast; normal when left out. */
  contrast?: string;
}

/** One Lab page: what the sidebar calls it, and its view. */
export interface Stop {
  name: string;
  view: "components" | "templates";
}

/** One test's share: a look, a window width and the pages it walks. */
export interface Run {
  title: string;
  look: Look;
  /** The window's width in px; 1200 unless the run is about narrow screens. */
  width: number;
  stops: Stop[];
}

/** A measure: everything it finds in the page as it stands. */
export type Measure = (page: Page) => Promise<RawFinding[]>;

// ── Private helpers ───────────────────────
/** `UI_CONTRAST=more` runs every look in high contrast. */
const CONTRAST = process.env.UI_CONTRAST === "more" ? "more" : undefined;

/** `UI_PAGE=TreeRow,Chip` and `UI_STYLE=cobalt`, lowercased; empty when unset. */
const filter = (name: string) =>
  (process.env[name] ?? "")
    .split(",")
    .map((value) => value.trim().toLowerCase())
    .filter(Boolean);

/** Every Lab page in sidebar terms, read from the files the Lab discovers them from (`lab/shell/discover.ts`). */
function stops(): Stop[] {
  const own = readdirSync(new URL("pages/", LAB))
    .filter((file) => file.endsWith("Page.tsx"))
    .map((file) => file.replace("Page.tsx", ""));
  const components = readdirSync(new URL("components/", SRC), { recursive: true, encoding: "utf8" })
    .filter((file) => file.endsWith(".lab.tsx"))
    .map((file) => (file.split(/[\\/]/).at(-1) ?? file).replace(".lab.tsx", ""))
    .sort();
  // Only folders are templates; what several share sits beside them as files.
  const templates = readdirSync(new URL("templates/", LAB), { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map(({ name: id }) => `${id[0].toUpperCase()}${id.slice(1).replaceAll("-", " ")}`);
  const only = filter("UI_PAGE");
  return [
    ...[...own, ...components].map((name): Stop => ({ name, view: "components" })),
    ...templates.map((name): Stop => ({ name, view: "templates" })),
  ].filter((stop) => only.length === 0 || only.includes(stop.name.toLowerCase()));
}

/** Each style with its default theme (its tokens' `color-scheme`) and every theme its CSS defines. */
function styles(): { name: string; base: string; themes: string[] }[] {
  const only = filter("UI_STYLE");
  return readdirSync(new URL("styles/", SRC), { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && (only.length === 0 || only.includes(entry.name)))
    .map(({ name }) => {
      const read = (file: string) => readFileSync(new URL(`styles/${name}/${file}`, SRC), "utf8");
      const base = read("tokens.css").match(/color-scheme:\s*(light|dark)/)?.[1] ?? "light";
      const named = Array.from(read("themes.css").matchAll(/data-iro-theme="([\w-]+)"/g), (match) => match[1]);
      return { name, base, themes: [...new Set([base, ...named])] };
    });
}

/** Waits until the page has drawn: fonts loaded and two frames past the last change. */
async function settle(page: Page) {
  await page.evaluate(
    () =>
      new Promise<void>((done) => {
        document.fonts.ready.then(() => requestAnimationFrame(() => requestAnimationFrame(() => done())));
      }),
  );
}

/** The `data-lab-state` elements shown at this width; a phone-only menu button is opened by the narrow runs. */
const shownMarkers = (page: Page) => page.locator(".lab-column [data-lab-state]").filter({ visible: true });

/** Opens the overlay behind one `data-lab-state` element; returns what to call that state, or null if it didn't open. */
async function open(page: Page, index: number): Promise<string | null> {
  // One that went away (below) leaves fewer than were counted.
  if ((await shownMarkers(page).count()) <= index) return null;
  const marked = shownMarkers(page).nth(index);
  const state = (await marked.getAttribute("data-lab-state")) || "click";
  const isControl = await marked.evaluate((node, control) => node.matches(control), CONTROL);
  const target = isControl || state === "contextmenu" ? marked : marked.locator(CONTROL).first();
  const label = await target.evaluate(
    (node) =>
      (node.getAttribute("aria-label") || (node instanceof HTMLInputElement ? node.value : node.textContent) || "")
        .trim()
        .slice(0, 30) || node.tagName,
  );
  if (state === "hover") await target.hover();
  else if (state === "contextmenu") await target.click({ button: "right" });
  else if (await target.evaluate((node) => node.matches("input, textarea"))) {
    await target.focus();
    await page.keyboard.press("ArrowDown");
  } else {
    // At exactly a breakpoint WebKit can draw the narrower layout until the pointer comes: a phone-only button then goes.
    const button = await target.elementHandle();
    const gone = await target.click({ timeout: 5000 }).then(
      () => false,
      async (error) => {
        if (await button?.isVisible()) throw error;
        return true;
      },
    );
    if (gone) return null;
  }
  const opened = await page
    .waitForFunction(() => iroUi.overlay(), null, {
      timeout: 2000,
    })
    .then(() => true)
    .catch(() => false);
  await settle(page);
  return opened ? `${state}: ${label}` : null;
}

/** Closes whatever is open, the way a person would. */
async function close(page: Page) {
  await page.keyboard.press("Escape");
  await page.mouse.move(0, 0);
  await page
    .waitForFunction(() => !iroUi.overlay(), null, {
      timeout: 2000,
    })
    .catch(() => undefined);
}

// ── Public API ────────────────────────────
/** Styles whose normal look is softer than ADR-0012 allows (ADR-0020): their muted text and edges keep the
 *  contrast promises in high contrast only, so the contrast checks walk them there. */
export const HELD_IN_MORE = new Set(["cobalt"]);
/** Styles whose field and toggle edges reach 3:1 in high contrast only: those, and clean's hairlines (ADR-0021). */
export const EDGES_IN_MORE = new Set([...HELD_IN_MORE, "clean"]);

/** The runs for a check area: each look (`themes` picks a style's themes from its list) and width, times each chunk
 *  of pages. */
export function runs(
  themes: (style: { base: string; themes: string[] }) => string[],
  { motion = "off", widths = [1200], held = false }: { motion?: string; widths?: number[]; held?: boolean } = {},
): Run[] {
  const all = stops();
  const chunks = Array.from({ length: Math.ceil(all.length / CHUNK) }, (_, index) =>
    all.slice(index * CHUNK, (index + 1) * CHUNK),
  );
  return styles().flatMap((style) => {
    const contrast = CONTRAST ?? (held && HELD_IN_MORE.has(style.name) ? "more" : undefined);
    return themes(style).flatMap((theme) =>
      widths.flatMap((width) =>
        chunks.map((chunk) => ({
          title: `${style.name} ${theme}${contrast ? ", more contrast" : ""}${width === 1200 ? "" : ` at ${width} px`}: ${chunk[0].name} to ${chunk.at(-1)?.name}`,
          look: { style: style.name, theme, motion, contrast },
          width,
          stops: chunk,
        })),
      ),
    );
  });
}

/** Walks a run: every page in it, then each of its overlays opened in turn, measured and reported; `closed` measures
 *  what each overlay leaves once closed. */
export async function walk(
  page: Page,
  info: TestInfo,
  run: Run,
  area: string,
  measures: Measure[],
  closed: Measure[] = [],
) {
  // A chunk's pages share its time; a run of one heavy page (UI_PAGE=Effects, a dozen shaders) has none to borrow.
  info.setTimeout(Math.max(60_000, run.stops.length * 20_000));
  await page.setViewportSize({ width: run.width, height: 900 });
  await page.addInitScript(install);
  await page.addInitScript(() => {
    try {
      localStorage.setItem("iro-lab-nav", "closed");
    } catch {}
  });
  const report = new Report(page, info, run, area);
  let view: Stop["view"] | null = null;
  for (const stop of run.stops) {
    if (stop.view !== view) {
      await openLab(page, { ...run.look, view: stop.view });
      view = stop.view;
    }
    await showPage(page, stop.name);
    await settle(page);
    await report.add(stop, null, measures);
    const count = await shownMarkers(page).count();
    for (let index = 0; index < count; index++) {
      const overlay = await open(page, index);
      if (overlay) await report.add(stop, overlay, measures);
      else report.note(`${stop.name}: overlay ${index + 1} didn't open`);
      await close(page);
      if (overlay) await report.add(stop, overlay, closed);
    }
  }
  await report.finish();
}
