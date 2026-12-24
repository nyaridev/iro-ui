// Screenshot tests: every Lab page and every template in each style's light and dark themes (one is its default),
// and the Tokens page in every other theme (themes only change colors, which the Tokens page shows). A change that isn't meant shows up
// as a diff.
// After a change that is meant: `pnpm test:visual --update-snapshots`, then look at the new images. They're git-ignored.

import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { expect, test } from "@playwright/test";
import { openLab, pageNames, showPage } from "./lab";

const STYLES = join(import.meta.dirname, "../../src/styles");
// Only the page scrolls in the Lab; let it grow instead, so a page taller than the window is shot whole. The column
// headers then stop sticking, or they'd cover the page's top.
const UNSCROLL =
  "html, body, #root, .lab, .lab-stage { height: auto !important; overflow: visible !important; } " +
  ".lab-column-head { position: static !important; }";
// The shader backdrops keep moving, so they never look the same twice.
const MOVING = ".iro-backdrop-liquid, .iro-backdrop-layers";
/** How many parts a look's pages are split in, so they're shot side by side. */
const PARTS = 4;

/** A style's themes beside light and dark, from its CSS. */
function otherThemes(style: string): string[] {
  const css = readFileSync(join(STYLES, style, "themes.css"), "utf8");
  const names = [...css.matchAll(/data-iro-theme="([\w-]+)"/g)].map(([, name]) => name);
  return [...new Set(names)].filter((name) => name !== "light" && name !== "dark");
}

test.describe.configure({ mode: "parallel", timeout: 240_000 });
// The sidebar hidden, so pages are as wide as before it existed.
test.beforeEach(({ page }) => page.addInitScript(() => localStorage.setItem("iro-lab-nav", "closed")));

for (const entry of readdirSync(STYLES, { withFileTypes: true })) {
  if (!entry.isDirectory()) continue;
  const style = entry.name;
  for (const theme of ["light", "dark"]) {
    for (let part = 0; part < PARTS; part++) {
      test(`${style} ${theme}, pages ${part + 1}/${PARTS}`, async ({ page }) => {
        await openLab(page, { style, theme });
        await page.addStyleTag({ content: UNSCROLL });
        const names = (await pageNames(page)).filter((_, i) => i % PARTS === part);
        for (const name of names) {
          await showPage(page, name);
          await expect.soft(page.locator(".lab-page")).toHaveScreenshot(`${style}-${theme}-${name}.png`, {
            mask: [page.locator(MOVING)],
          });
        }
      });
    }

    test(`${style} ${theme}, templates`, async ({ page }) => {
      // Templates fill the column, so the whole column is shot.
      await openLab(page, { style, theme, view: "templates" });
      await page.addStyleTag({ content: UNSCROLL });
      for (const name of await pageNames(page)) {
        await showPage(page, name);
        await expect
          .soft(page.locator(".lab-column"))
          .toHaveScreenshot(`${style}-${theme}-template-${name.replaceAll(" ", "-")}.png`);
      }
    });
  }

  for (const theme of otherThemes(style)) {
    test(`${style} ${theme}, tokens`, async ({ page }) => {
      await openLab(page, { style, theme });
      await page.addStyleTag({ content: UNSCROLL });
      await showPage(page, "Tokens");
      await expect(page.locator(".lab-page")).toHaveScreenshot(`${style}-${theme}-Tokens.png`);
    });
  }
}
