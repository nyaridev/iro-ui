# ADR-0025: The design is exported from the web library

**Status:** Accepted (what Rust reads, and the fonts folder: ADR-0027; the CSS's literals: ADR-0028)
**Date:** 2026-12-06

## Context

Both libraries must draw the same values in every look (style × theme × accent × contrast). The web library's CSS
already holds them, measured by its UI checks (ADR-0015): contrast, targets, focus rings. Many values aren't plain:
`color-mix()`, `light-dark()`, `calc()`, whole box-shadows, `linear()` easings. Parsing CSS in Rust would mean
reimplementing those functions.

## Decision

- **The CSS stays the one source.** A value changes in `web/src/styles/`, never in Rust.
- **`pnpm export:design`** (in `web/`) opens the Lab in Chromium once, walks every look, and reads each contract token
  through a probe element by its kind (a color through `color`, a length through `width`, a shadow through
  `box-shadow`, durations and easings through `transition`), as `tests/ui/tokens.spec.ts` already reads colors. It
  writes `rust/iro-ui/design/tokens.json` (the contract's names, groups and descriptions, and every look's resolved
  values) and `rust/iro-ui/design/icons/` (each icon's two drawings as SVG).
- **`build.rs`** in `iro-ui` turns `tokens.json` into a typed `Tokens` struct; a contract name with no value in some
  look fails the build.
- **Releasing either library** reruns the export; a diff in `rust/iro-ui/design/` means the Rust library is behind.

## Options considered

- **A neutral token file (JSON) that generates the CSS too:** rewrites the web styles that the UI checks already
  prove. Rejected for now.
- **Parsing the CSS in Rust:** would need `color-mix()`, `light-dark()` and `calc()` in Rust.
- **Hand-copying values:** drifts.

## Consequences

- **Easier:** a value checked on the web is the same value in Rust; a new style or theme reaches Rust with no Rust
  code.
- **Harder:** the export needs Chromium (Playwright, already installed); the Rust library can't change a value alone.
- **Later:** fonts stay per library (fontsource on the web, TTF files in `rust/iro-ui/fonts/`).
- **Rules:** `.claude/rules/architecture/overview.md`, `rust/modules.md`.
