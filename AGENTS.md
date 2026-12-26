# AGENTS.md — Iro UI

Guide for AI agents (Claude Code, Cursor, Codex…) working in this repo. It covers only what's specific here.

## What this is

iro-ui is a React component library with swappable styles, in `web/`. Apps pick a style with one attribute:
**clean** (white and quiet, the default) or **cobalt** (deep blue-black, flat, tight corners, moving at clean's
pace), ADR-0002. It comes with a Design Lab that shows every component in every style, up to four looks side by side.
The same components for Rust apps on Rune live in `rune/`, drawn from the web CSS (ADR-0024). Public, MIT. Status:
M0–M2, R1 and R2 are done. The latest release is `v1.0.0`; later work waits under `## Unreleased` in `web/CHANGELOG.md`
and `rune/CHANGELOG.md`.

## Commands

From the root, by double-click: `start-web.bat` installs if needed and opens the Design Lab in the browser;
`start-rune.bat` syncs the web looks and opens the Rune Lab (with `watchexec` installed, each change reopens it).

From the root: `node scripts/sync-rune.ts` brings the web CSS, icons and fonts to `rune/` (`--check` reports what's
behind, `--watch` keeps syncing). From `rune/`: `cargo test --workspace`, `cargo clippy --workspace --all-targets`,
`cargo fmt`, and `cargo run -p iro-lab -- --snap <file>.png --tree <file>.json --scene <page>` to render a Rune Lab page
without a window.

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
| `pnpm check` | **typecheck + Biome + Vitest + size, CSS and Rune sync checks. Run before you finish** |
| `pnpm typecheck` / `lint` / `format` / `test` / `check:size` / `check:css` / `check:rune` | Individually |

## Layout

| Path | What |
|---|---|
| `web/` | The React library, its Design Lab, tests and `CHANGELOG.md` |
| `rune/` | The Rust crates: `style/` (the web CSS as data, and its cascade), `ui/` (the components for Rune), `lab/` (the Rune Lab) |
| `scripts/` | `sync-rune.ts`, which brings the web looks to `rune/`, and its parts in `sync/` |
| `docs/` | `adopting-web.md`, `adopting-rune.md`; `adr/`, the decisions and the milestones |
| `assets/brand/` | The README plaque (`banner-dark.svg`, `banner-light.svg`) and the app icon (`icon.svg`; `icon.ico` is the same drawing for the Rune Lab's `.exe`) |
| `.claude/launch.json` | How the Claude desktop app starts the Lab. It's read only from there; rules and skills are in `.agents/` |

The map of `web/` is `.agents/rules/architecture/web/modules.md`: what each part holds, what it may import and where new
things go.

## Architecture

Read `docs/adr/README.md` first. The rules don't load by themselves: before working on anything in the right column,
read the file beside it.

| Read | Before working on |
|---|---|
| `.agents/rules/architecture/overview.md` | everything |
| `.agents/rules/architecture/web/modules.md` | `web/**` |
| `.agents/rules/architecture/web/code-organization.md` | `web/src/**`, `web/lab/**`, `web/scripts/**`, `web/tests/**` |
| `.agents/rules/architecture/web/components.md` | `web/src/components/**`, `web/src/index.ts` |
| `.agents/rules/architecture/web/styles.md` | `web/src/styles/**`, `web/src/tailwind.css` |
| `.agents/rules/architecture/web/clean.md` | `web/src/styles/clean/**` |
| `.agents/rules/architecture/web/icons.md`, and the skill `.agents/skills/icon-design/` | `web/src/icons/**`, `web/src/components/icon/**`, `web/lab/pages/IconsPage.tsx`; choosing, drawing or fixing an icon |
| `.agents/rules/architecture/web/lab.md` | `web/lab/**`, `web/src/components/**/*.lab.tsx` |
| `.agents/rules/architecture/web/ui-checks.md` | `web/src/components/**`, `web/lab/**`, `web/scripts/check-css.ts`, `web/tests/ui/**` |
| `.agents/rules/architecture/rune.md` | `rune/**`, `scripts/**`; bringing a component over to Rune |

`.agents/skills/README.md` says which skill fits a task (motion, polish, testing, icons), where each comes from and
how to update it. Read it before using or changing one, then follow `.agents/skills/<name>/SKILL.md`. These rules win
over every skill.

## Releasing

A release is a version and a tag, `vX.Y.Z`. The `dist/` is tracked and rebuilt only for a release (ADR-0004).

1. Pick the version from the public surface (`web/modules.md` → Public surface; the Rune crates' public API counts
   too). Set it in `web/package.json`, `rune/Cargo.toml` and the tags in `docs/adopting-web.md`,
   `docs/adopting-rune.md` and `README.md`.
2. Move the `## Unreleased` lines of `web/CHANGELOG.md` and `rune/CHANGELOG.md` under `## X.Y.Z (date)`.
3. In `web/`: `pnpm build`, `pnpm check`, `pnpm test:visual` (ask first). In `rune/`: `cargo test --workspace`.
4. Commit `Release vX.Y.Z` with the new `dist/`, then tag `vX.Y.Z`.
5. Pushing the commit and the tag waits for the user's yes.

## Rules

- **Playwright runs only when the user asks for it or approves it first:** `pnpm check:ui`, `pnpm check:ui:browsers`, `pnpm check:themes`,
  `pnpm test:visual` and any `playwright test`, one page included. Wherever a rule or a step names one, ask before
  running it, saying what it would check and how long it takes. Without a yes, finish and say it wasn't run.
- Every public change (exports, props, tokens, attributes, style paths) gets a changelog line and a version decision
  (`web/modules.md` → Public surface). Pushing and tagging wait for the user's yes.
- Biome formats code but not Markdown (`web/biome.json`); Markdown tables follow the workspace style (`|---|---|`).
