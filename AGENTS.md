# AGENTS.md — Iro UI

Guide for AI agents (Claude Code, Cursor, Codex…) working in this repo. In Claude Code, the workspace and category
rules load from the `CLAUDE.md` files above this folder; this file covers only what's specific here.

## What this is

iro-ui is Nari's React component library with swappable styles, in `web/`. Apps pick a style with one attribute:
**clean** (white and quiet, the default) or **cobalt** (deep blue-black, flat, tight corners, moving at clean's
pace), ADR-0002. It comes with a Design Lab that shows every component in every style, up to four looks side by side.
Public, MIT. Status: M0–M2 are done. The latest release is `v1.0.0`; later work waits under `## Unreleased` in
`web/CHANGELOG.md`.

## Commands

From the root, by double-click: `start-web.bat` installs if needed and opens the Design Lab in the browser.

The commands run from `web/`:

| Command | What |
|---|---|
| `pnpm install` | Install |
| `pnpm lab` | The Design Lab at http://localhost:4400, with hot reload |
| `pnpm build` | `dist/index.js` (Vite library mode) and `dist/types/` (tsc); only when releasing |
| `pnpm test:visual` | **Ask first (Rules).** Screenshots of every Lab page and template (Playwright), about half a minute. Close `pnpm lab` first: Vite runs one server per project; `--update-snapshots` after an intended change, then look at the new images. The images are git-ignored and match only the machine that made them, so a new clone runs `--update-snapshots` first |
| `pnpm check:ui` | **Ask first (Rules).** Measures every Lab page and template against ADR-0012 (contrast, spacing, alignment, accessibility, phones, motion); `UI_PAGE=<Name>` for one page; findings with pictures in `pnpm exec playwright show-report` |
| `pnpm check:ui:browsers` | **Ask first (Rules).** The same in Firefox and WebKit |
| `pnpm check:themes` | **Ask first (Rules).** Switches every Lab page, template and the Lab's frame through every theme: all of it changes in one frame, to the colors that theme opens in (ADR-0023). Part of `check:ui`. With `pnpm lab` open: `LAB_URL=http://localhost:4400 pnpm check:themes` |
| `pnpm check` | **typecheck + Biome + Vitest + size and CSS checks. Run before you finish** |
| `pnpm typecheck` / `lint` / `format` / `test` / `check:size` / `check:css` | Individually |

## Layout

| Path | What |
|---|---|
| `web/` | The React library; every path below is inside it |
| `docs/` | `adopting-web.md`; `adr/`, the decisions and the milestones |
| `assets/brand/` | The README plaque (`banner-dark.svg`, `banner-light.svg`) and the app icon (`icon.svg`) |
| `src/index.ts` | The public API, the only entry apps import |
| `src/styles/<style>/` | One style's values, themes, accents, fonts (`clean/`, `cobalt/`), and how it shapes each component in its `components/` (ADR-0002) |
| `src/styles/contract.ts` | Every `--iro-*` token name, with what it's for |
| `src/root/IroRoot.tsx` | Sets style, theme, accent and motion on a subtree; `useIroLayer()` for popups |
| `src/components/<name>/` | One component with its CSS and Lab page (141) |
| `src/components/shared/` | Internal helpers: `cx()`, the small glyphs, `popup.css` |
| `src/components/chart/` | The charts' shared parts: tick math, paths, frame, legend, readout, data table (ADR-0009); never exported |
| `src/components.css` | Imports every component's CSS; each style imports it |
| `src/base.css`, `src/motion.css`, `src/animations.css` | Scrollbars, selection and focus ring; motion modes; shared animations (ADR-0006) |
| `src/icons/` | `iro-ui/icons` (ADR-0008): `icon.ts` (the builder: one geometry, two drawings), `set/` (one file per category), `all.ts` (the categories in order, `allIcons`) |
| `src/editor/` | `iro-ui/editor` (ADR-0019): the entry for `SyntaxEditor`, on CodeMirror (an optional peer dependency); never re-exported from `src/index.ts` |
| `src/effects/` | `iro-ui/effects` (ADR-0007, ADR-0014): `index.ts` (the second entry); `noise.ts` (the noise every shader shares); `backdrop/` (the backdrop, `shader.ts` that runs every shader, liquid, `layers.ts` that joins the layers into one shader and applies their settings, `pointer.ts`, `glsl/` with one file per layer: its GLSL, settings and colors); `window/` (each window effect as a `closeX`/`openX` pair, `state.ts` with the state and `transition()` they share, `picture/` that pictures the window, `surface.ts` that plays shaders on it, ADR-0022); `feedback/` (shake, pulse, flash, success, bounce, wiggle, heartbeat, tap, burst, confetti, and what they share: `animate.ts` and `light.ts`); `options.ts` (the option types), `color.ts`, `motion.ts` (`motionOf`), `effects.css` |
| `src/tailwind.css` | Tailwind 4 names for the tokens |
| `lab/` | The Design Lab (ADR-0005): `shell/` the clean frame (header, sidebar, columns, discovery), `pages/` its own pages (Tokens, Base, Motion, Effects, Icons), `templates/` example screens, `kit.css` helpers for pages; `lab.css` only imports |
| `tests/` | Contract, API snapshot and tooling tests; `visual/` screenshots; `ui/` the UI checks (ADR-0013) |
| `scripts/check-size.ts` | Fails on source files over 1200 lines |

## Architecture

Read `docs/adr/README.md` first.

| Rules | Applies to |
|---|---|
| `.claude/rules/architecture/overview.md` | everything |
| `.claude/rules/architecture/web/modules.md` | `web/**` |
| `.claude/rules/architecture/web/code-organization.md` | `web/src/**`, `web/lab/**`, `web/scripts/**`, `web/tests/**` |
| `.claude/rules/architecture/web/components.md` | `web/src/components/**`, `web/src/index.ts` |
| `.claude/rules/architecture/web/styles.md` | `web/src/styles/**`, `web/src/tailwind.css` |
| `.claude/rules/architecture/web/clean.md` | `web/src/styles/clean/**` |
| `.claude/rules/architecture/web/icons.md`, and the skill `.claude/skills/icon-design/` | `web/src/icons/**`, `web/src/components/icon/**`; choosing, drawing or fixing an icon |
| `.claude/rules/architecture/web/lab.md` | `web/lab/**`, `web/src/components/**/*.lab.tsx` |
| `.claude/rules/architecture/web/ui-checks.md` | `web/src/components/**`, `web/lab/**`, `web/scripts/check-css.ts`, `web/tests/ui/**` |

`.claude/skills/README.md` says which skill fits a task (motion, polish, testing, icons), where each comes from and
how to update it. Read it before using or changing one. These rules win over every skill.

## Releasing

A release is a version and a tag, `vX.Y.Z`. The `dist/` is tracked and rebuilt only for a release (ADR-0004).

1. Pick the version from the public surface (`web/modules.md` → Public surface). Set it in `web/package.json` and the
   tags in `docs/adopting-web.md` and `README.md`.
2. Move the `## Unreleased` lines of `web/CHANGELOG.md` under `## X.Y.Z (date)`.
3. In `web/`: `pnpm build`, `pnpm check`, `pnpm test:visual` (ask first).
4. Commit `Release vX.Y.Z` with the new `dist/`, then tag `vX.Y.Z`.
5. Pushing the commit and the tag waits for Nari's yes.

## Rules

- **Playwright runs only when Nari asks for it or approves it first:** `pnpm check:ui`, `pnpm check:ui:browsers`, `pnpm check:themes`,
  `pnpm test:visual` and any `playwright test`, one page included. Wherever a rule or a step names one, ask before
  running it, saying what it would check and how long it takes. Without a yes, finish and say it wasn't run.
- Every public change (exports, props, tokens, attributes, style paths) gets a changelog line and a version decision
  (`web/modules.md` → Public surface). Pushing and tagging wait for Nari's yes.
- Biome formats code but not Markdown (`web/biome.json`); Markdown tables follow the workspace style (`|---|---|`).
