// Theme switch checks (ADR-0023): every Lab page and template goes through each of its style's themes with the Lab's own
// picker, and the Lab's frame through light and dark. All of a page changes in one frame, and ends up as the same page
// opened in that theme does. `pnpm check:themes` runs these alone.

// ── Dependencies ──────────────────────────
import { expect, type Page, test } from "@playwright/test";
import { openLab, pickerOptions, showPage } from "../visual/lab";
import { install } from "./measure/page";
import { keep, lagging, seen, stale, watch } from "./measure/switch";
import { Report } from "./report";
import { type Run, runs, type Stop } from "./walk";

// ── Constants ─────────────────────────────
const COLUMN = ".lab-column";
const FRAME = ".lab-frame";
/** Two pages per view: another one to leave for, so the page checked is opened again. */
const ELSEWHERE: Record<Stop["view"], [string, string]> = {
  components: ["Tokens", "Base"],
  templates: ["Files", "Sign in"],
};

// ── Private helpers ───────────────────────
async function prepare(page: Page, run: Run) {
  await page.setViewportSize({ width: run.width, height: 900 });
  await page.addInitScript(install);
  await page.addInitScript(watch);
}

/** Waits until nothing that ends is still moving, and two frames past it. */
async function still(page: Page) {
  await page.evaluate(async () => {
    const frame = () => new Promise((done) => requestAnimationFrame(done));
    const ending = () =>
      document
        .getAnimations()
        .filter((each) => each.playState === "running" && Number.isFinite(each.effect?.getComputedTiming().endTime));
    await document.fonts.ready;
    await frame();
    await frame();
    const until = performance.now() + 2000;
    while (ending().length && performance.now() < until) await frame();
    await frame();
    await frame();
  });
}

/** Picks a theme in the first column, by keyboard: the pointer would rest on the page and light what's under it. */
async function pickTheme(page: Page, theme: string) {
  const input = page.locator(".lab-picker").nth(1).locator("input").first();
  await input.fill(theme);
  await page.locator(".iro-popup .iro-option-label").getByText(theme, { exact: true }).waitFor();
  await input.press("ArrowDown");
  await input.press("Enter");
  await expect(input).toHaveValue(theme);
}

// ── Entry point ───────────────────────────
test.describe.configure({ mode: "parallel" });

for (const run of runs((style) => [style.base], { motion: "full" })) {
  test(`switch · ${run.title}`, async ({ page }, info) => {
    info.setTimeout(Math.max(60_000, run.stops.length * 30_000));
    await prepare(page, run);
    const report = new Report(page, info, run, "switch");
    let view: Stop["view"] | null = null;
    let themes: string[] = [];
    for (const stop of run.stops) {
      if (stop.view !== view) {
        await openLab(page, { ...run.look, view: stop.view });
        view = stop.view;
        themes = await pickerOptions(page, 1);
      }
      await showPage(page, stop.name);
      const elsewhere = ELSEWHERE[stop.view].find((name) => name !== stop.name) ?? stop.name;
      // Every theme is switched to once, the one it opens in last.
      for (const theme of [...themes.slice(1), themes[0]]) {
        await still(page);
        await pickTheme(page, theme);
        await page.waitForFunction(seen);
        await still(page);
        await report.add(stop, null, [(page) => page.evaluate(lagging, theme)]);
        const kept = await page.evaluate(keep, COLUMN);
        await showPage(page, elsewhere);
        await showPage(page, stop.name);
        await still(page);
        await report.add(stop, null, [
          (page) => page.evaluate(stale, [COLUMN, theme, kept] as Parameters<typeof stale>[0]),
        ]);
      }
    }
    await report.finish();
  });
}

for (const view of ["components", "templates"] as const) {
  const stop: Stop = { name: "Frame", view };
  const run: Run = {
    title: `the Lab's header and sidebar, ${view}`,
    look: { style: "clean", theme: "light", motion: "full" },
    width: 1200,
    stops: [stop],
  };
  test(`switch · ${run.title}`, async ({ page }, info) => {
    await prepare(page, run);
    const report = new Report(page, info, run, "switch");
    await openLab(page, { ...run.look, view });
    for (const scheme of ["dark", "light"]) {
      await still(page);
      await page.locator(".lab-header-end button").last().dispatchEvent("click");
      await page.waitForFunction(seen);
      await still(page);
      await report.add(stop, null, [(page) => page.evaluate(lagging, scheme)]);
      const kept = await page.evaluate(keep, FRAME);
      await page.reload();
      await page.locator(COLUMN).first().waitFor();
      await still(page);
      await report.add(stop, null, [
        (page) => page.evaluate(stale, [FRAME, scheme, kept] as Parameters<typeof stale>[0]),
      ]);
    }
    await report.finish();
  });
}
