# AGENTS.md — Iro UI

Guide for AI agents (Claude Code, Cursor, Codex…) working in this repo. In Claude Code, the workspace and category
rules load from the `CLAUDE.md` files above this folder; this file covers only what's specific here.

## What this is

iro-ui is Nari's component library with swappable styles, in two libraries that share one design (ADR-0023): a React
library in `web/` and a native Rust library on GPUI in `rust/` (ADR-0024). Apps pick a style with one attribute:
**kami** (light and plain, for simple apps that should read easily), **sumi** (the game-forge look of UmeSync and
PrepKit) or **kon** (BlomboUI's look). It comes with a Design Lab that shows every component in every style, up to four looks side by side. Public, MIT. Status:
the web library's M0–M45 are done and M46 moves it into `web/`; its latest release is `v1.8.0`, and later work waits
under `## Unreleased` in `web/CHANGELOG.md`. The Rust library's R0 to R8 are done; R9 makes its first release. No app uses
either yet.

## Commands

The web library's commands run from `web/`:

| Command | What |
|---|---|
| `pnpm install` | Install |
| `start.bat` | Install if needed, start the Design Lab and open it in the browser |
| `pnpm lab` | The Design Lab at http://localhost:4400, with hot reload |
| `pnpm build` | `dist/index.js` (Vite library mode) and `dist/types/` (tsc); only when releasing |
| `pnpm test:visual` | Screenshots of every Lab page and template (Playwright); `--update-snapshots` after an intended change, then look at the new images. The images are git-ignored and match only the machine that made them, so a new clone runs `--update-snapshots` first |
| `pnpm check:ui` | Measures every Lab page and template against ADR-0014 (contrast, spacing, alignment, accessibility, phones, motion); `UI_PAGE=<Name>` for one page; findings with pictures in `pnpm exec playwright show-report` |
| `pnpm check:ui:browsers` | The same in Firefox and WebKit |
| `pnpm check` | **typecheck + Biome + Vitest + size and CSS checks. Run before you finish** |
| `pnpm typecheck` / `lint` / `format` / `test` / `check:size` / `check:css` | Individually |
| `pnpm export:design` | Every token in every look, read in Chromium, to `../rust/iro-ui/design/tokens.json`, and every icon's two drawings to `design/icons/` (ADR-0025); after any change in `src/styles/` or `src/icons/` |

The Rust library's run from `rust/`, on the Rust pinned in `rust/rust-toolchain.toml` (1.100.1):

| Command | What |
|---|---|
| `pwsh -NoProfile -File check.ps1` | **fmt, clippy, every test and the size limit in one run: the failures, then one summary line. Run before you finish** |
| `cargo run -p iro-lab` | The Rust Design Lab in a window |
| `cargo run -p iro-lab --features capture -- --capture target/captures` | Every Lab page in each style to `<page>-<style>.png`, without showing a window |

## Layout

| Path | What |
|---|---|
| `web/` | The React library; every path below is inside it |
| `rust/` | The Rust library (ADR-0024): `iro-ui/` the crate, `iro-lab/` its Lab, `check.ps1`, `rust-toolchain.toml` |
| `docs/` | `adopting-web.md`, `adopting-rust.md`; `adr/`, the decisions and the tracker for both libraries |
| `assets/brand/` | The README plaque (`banner-dark.svg`, `banner-light.svg`) and the app icon (`icon.svg`) |
| `src/index.ts` | The public API, the only entry apps import |
| `src/styles/<style>/` | One style's values, themes, accents, fonts (`kami/`, `sumi/`, `kon/`) |
| `src/styles/contract.ts` | Every `--iro-*` token name, with what it's for |
| `src/root/IroRoot.tsx` | Sets style, theme, accent and motion on a subtree; `useIroLayer()` for popups |
| `src/components/<name>/` | One component with its CSS and Lab page (142) |
| `src/components/shared/` | Internal helpers: `cx()`, the small glyphs, `popup.css` |
| `src/components/chart/` | The charts' shared parts: tick math, paths, frame, legend, readout, data table (ADR-0011); never exported |
| `src/components.css` | Imports every component's CSS; each style imports it |
| `src/base.css`, `src/motion.css`, `src/animations.css` | Scrollbars, selection and focus ring; motion modes; shared animations (ADR-0007) |
| `src/icons/` | `iro-ui/icons` (ADR-0009): `icon.ts` (the builder: one geometry, two drawings), `set/` (one file per category), `all.ts` (the categories in order, `allIcons`) |
| `src/editor/` | `iro-ui/editor` (ADR-0021): the entry for `SyntaxEditor`, on CodeMirror (an optional peer dependency); never re-exported from `src/index.ts` |
| `src/effects/` | `iro-ui/effects` (ADR-0008, ADR-0016): `index.ts` (the second entry); `backdrop/` (the backdrop, `shader.ts` that runs every shader, liquid, `layers.ts` that joins the layers into one shader and applies their settings, `pointer.ts`, `glsl/` with one file per layer: its GLSL, settings and colors); `window/` (each window effect as a `closeX`/`openX` pair, `state.ts` with the state and `transition()` they share, `stage.ts` for the copies shatter and fold draw on); `feedback/` (shake, pulse, flash, success, bounce, wiggle, heartbeat, tap, burst, and `animate.ts` they share); `options.ts` (the option types), `color.ts`, `motion.ts` (`motionOf`), `effects.css` |
| `src/tailwind.css` | Tailwind 4 names for the tokens |
| `lab/` | The Design Lab (ADR-0010): `shell/` the kami frame (header, sidebar, columns, discovery), `pages/` its own pages (Tokens, Base, Motion, Effects, Icons), `templates/` example screens, `kit.css` helpers for pages; `lab.css` only imports |
| `tests/` | Contract, API snapshot and tooling tests; `visual/` screenshots; `ui/` the UI checks (ADR-0015) |
| `scripts/check-size.ts` | Fails on source files over 1200 lines |

## Architecture

Two libraries, one design: the web library's CSS is the source of every value, and `pnpm export:design` carries it to
the Rust library (ADR-0025). Read `docs/adr/README.md` first.

| Rules | Applies to |
|---|---|
| `.claude/rules/architecture/overview.md` | everything |
| `.claude/rules/architecture/web/modules.md` | `web/**` |
| `.claude/rules/architecture/web/code-organization.md` | `web/src/**`, `web/lab/**`, `web/scripts/**`, `web/tests/**` |
| `.claude/rules/architecture/web/components.md` | `web/src/components/**`, `web/src/index.ts` |
| `.claude/rules/architecture/web/styles.md` | `web/src/styles/**`, `web/src/tailwind.css` |
| `.claude/rules/architecture/web/lab.md` | `web/lab/**`, `web/src/components/**/*.lab.tsx` |
| `.claude/rules/architecture/web/ui-checks.md` | `web/src/components/**`, `web/lab/**`, `web/scripts/check-css.ts`, `web/tests/ui/**` |
| `.claude/rules/architecture/rust/modules.md` | `rust/**` |
| `.claude/rules/architecture/rust/components.md` | `rust/iro-ui/src/components/**`, `rust/iro-lab/**` |
| `.claude/rules/architecture/rust/code-organization.md` | `rust/**/*.rs` |

## Releasing

The web library, from `web/`. `dist/` is tracked and rebuilt only for a release (ADR-0006):

1. Move the `## Unreleased` lines in `web/CHANGELOG.md` under `## X.Y.Z (date)` and set `version` in `package.json`
   (semver on the public surface: `web/modules.md` → Public surface).
2. `pnpm build`, `pnpm check`, `pnpm test:visual`, `pnpm export:design` (ADR-0025).
3. Commit `Release vX.Y.Z` with the new `dist/`, then tag `vX.Y.Z`.
4. Pushing the commit and the tag waits for Nari's yes.

The Rust library, from `rust/`. Apps build it from the tag (ADR-0033), so nothing is built ahead:

1. Move the `## Unreleased` lines in `rust/CHANGELOG.md` under `## X.Y.Z (date)`, set `version` in `Cargo.toml`'s
   `[workspace.package]` (semver: `rust/modules.md` → Public surface) and the tag in `docs/adopting-rust.md`.
2. `pwsh -NoProfile -File check.ps1`, and the Lab captures compared with the web Lab's.
3. Commit `Release rust-vX.Y.Z`, then tag `rust-vX.Y.Z`.
4. Pushing the commit and the tag waits for Nari's yes.

## Rules

- Every public change (exports, props, tokens, attributes, style paths) gets a changelog line and a version decision
  (`web/modules.md` or `rust/modules.md` → Public surface). The web library tags `v*`, the Rust library `rust-v*`;
  pushing and tagging wait for Nari's yes.
- Biome formats code but not Markdown (`web/biome.json`); Markdown tables follow the workspace style (`|---|---|`).
