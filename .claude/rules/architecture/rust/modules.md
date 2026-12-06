---
paths:
  - "rust/**"
---

# The Rust library's modules

A Cargo workspace in `rust/` (ADR-0024). Behavior comes from gpui-base; iro-ui draws every control from its tokens,
which are exported from the web CSS (ADR-0025). Paths below are inside `rust/`.

## Modules

| Module | May depend on |
|---|---|
| `iro-ui/design/` | nothing: exported data (`tokens.json`, `icons/`), never edited by hand |
| `iro-ui/build.rs` | `design/tokens.json`, `design/icons/`, `serde_json` (it checks the export and writes `Tokens` and `IconName`) |
| `iro-ui/src/tokens/` | the generated `Tokens`; gpui's color and length types; `serde_json` to read the embedded `design/tokens.json` |
| `iro-ui/src/root/` | `tokens/`, `fonts/`; gpui-base's init, reduced-motion setting, `Root` and `TooltipOverlay`: `init`, the `Iro` global (style, theme, accent, motion, contrast), `set_look`, `cx.tokens()`, the window's tooltip layer |
| `iro-ui/src/icons/` | the generated `IconName` and `design/icons/`, gpui's `AssetSource`: `Assets` serves the drawings |
| `iro-ui/src/fonts/` | the TTF files beside it, gpui's text system: registers them, turns a CSS font list into `Fonts` |
| `iro-ui/src/components/<name>.rs` | gpui-base controls, `root/`, `icons/`, `components/shared/`, another component's file |
| `iro-ui/src/components/shared/` | `root/`, `icons/` |
| `iro-ui/src/lib.rs` | anything in `src/`: re-exports only |
| `iro-lab/` | only `iro_ui`'s public API (as an app would) |

- gpui comes only through `gpui-kit` (default features off, `gpui-pre` on), and `iro_ui` re-exports it as
  `iro_ui::gpui`. Never add `gpui` or `gpui-component` directly.
- gpui's `test-support` feature is only for `[dev-dependencies]` and the Lab's capture mode, never for the library.
- Items are `pub(crate)` unless `lib.rs` exports them.

## Where new things go

| New thing | Goes in |
|---|---|
| A component | `iro-ui/src/components/<snake_name>.rs` (a folder when it needs several files), exported from `lib.rs`, a page in `iro-lab/` |
| A token, style, theme or accent | the web CSS (`web/styles.md`), then `pnpm export:design` in `web/` |
| An icon | the web icon set (`web/src/icons/`), then the export |
| A font | the web style's font list first; then the upright variable TTF in `iro-ui/src/fonts/` with its OFL licence, listed in `FONTS` in `fonts/mod.rs` (ADR-0027) |
| A Lab page | `iro-lab/src/pages/<name>.rs`, listed in `pages/mod.rs` |
| A check | a test in `iro-ui/tests/` or `iro-lab/tests/`; `check.ps1` runs them all |

## Public surface

- Public: `lib.rs` exports and their builder methods, the components' modules and their enums (`button::Variant`),
  the `Iro` global and its settings, `Tokens` field names (the contract's names in snake case), icon names.
- Adding is a minor version. Renaming or removing is a major: keep the old name with `#[deprecated]` for at least one
  minor first.
- Every public change gets a line under `## Unreleased` in `rust/CHANGELOG.md`.
