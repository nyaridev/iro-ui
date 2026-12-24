# ADR-0002: Two styles, each a complete token set

**Status:** Accepted
**Date:** 2026-12-24

## Context

iro-ui has two styles. **clean**, the default, is white and quiet, for desktop apps: hairlines, gray text, a near-black
pill button, fine line icons, smooth motion. **cobalt** is deep blue-black, with flat fills and tight corners: the look
of a web app of Nari's (ADR-0015). They differ in far more than color. Apps must switch style without touching
component code, and each style keeps its own themes and accents.

## Decision

- **A style is a complete set of `--iro-*` values:** color, type, radius, spacing, control heights, shadows and
  motion. `src/styles/contract.ts` lists every name; each style must define all of them.
- **Two styles:** clean (themes light, dark and oled; graphite and six colors as accents) and cobalt (themes dark,
  slate, midnight, ember, moss and light; eight accents). A change that brings them closer together is wrong.
- **Three attributes choose the look:** `data-iro-style`, `data-iro-theme` (that style's themes) and
  `data-iro-accent` (that style's accents), on one element, where selectors combine them
  (`[data-iro-style="cobalt"][data-iro-theme="light"]`). Apps set them on `<html>` or with `IroRoot`, which also works
  on a subtree (a theme picker, the Lab's columns).
- **Defaults have names:** with no theme or accent attribute a style shows its defaults. The default theme is named
  after its `color-scheme` (clean's `light`, cobalt's `dark`), and that name works as `data-iro-theme` too; the default
  accent is the first in `accents.css`.
- **A style lives in one folder:** `src/styles/<name>/` holds `index.css` (the layer order, the fonts and the other
  files), `tokens.css`, `themes.css`, `accents.css`, and `components.css` with the component files of ADR-0021. Each
  `index.css` imports `src/components.css`, so an app imports `iro-ui/styles/<name>.css` once for each style it offers.
- **Components never know which style is on.** No style names in TypeScript and no per-style props.
- **An app that wants another value sets the token on its root.** An app's differences from a style are tuned tokens,
  never a style of its own.
- **Controls stay flat along the bottom:** no darker band under a button, and no line under what's picked in a group.
  A `Tabs` line is the one exception, since the line is the tab.
- **Fonts are bundled** with `@fontsource-variable`, so nothing loads from the network.

## Options considered

- **Colors-only themes with one fixed shape:** can't express the styles' radii, fonts and motion.
- **A JS theme object passed through context:** works only in React and costs a re-render to switch; CSS variables
  switch instantly and work in portals and plain HTML.
- **A separate component set per style:** doubles the work for every component and lets the styles drift apart.
- **More styles:** each must earn its place beside these two, and every change is made once per style.

## Consequences

- **Easier:** a new style is a new folder; every component and the Lab pick it up with no other change.
- **Harder:** the contract has to name everything a style might change; a component that needs a new value adds it
  to the contract and to every style in the same change.
- **Rules:** `.claude/rules/architecture/web/styles.md`, `web/clean.md`.
