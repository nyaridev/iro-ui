# Changelog

The Rust library's changes. The web library has its own `web/CHANGELOG.md`.

## Unreleased

- The `iro-ui` crate: `init` and `iro_ui::gpui` (gpui-kit 0.12, `gpui-pre`), so apps take GPUI from iro-ui (ADR-0024).
- The `iro-lab` app, with a `capture` feature that draws every page to a PNG without showing a window.
- `Tokens`: every design token of a look, typed (`Hsla`, `Pixels`, `Vec<BoxShadow>`, `Duration`, `EmLength`,
  `Measure`, `Paint`, `Easing`…), read from the web library's CSS by `pnpm export:design` (ADR-0025);
  `Tokens::each` lists them with their contract entries.
- Looks: `Look`, `Motion`, `Contrast`, `set_look`, the `Iro` global and `cx.tokens()` (through `IroExt`);
  `styles()` lists each style's themes and accents. `init` starts in kami.
- Fonts: Geist, Geist Mono, JetBrains Mono, Nunito Sans and Cinzel are built in and registered by `init`;
  `cx.iro().fonts()` gives the look's families (`Fonts`: `ui`, `mono`, `display`) (ADR-0027).
- Icons: `Icon` and `IconName` (the web set's 193 icons), drawn in the style's drawing; `ICON_CATEGORIES`;
  `iro_ui::Assets`, the asset source that serves them (`application().with_assets(iro_ui::Assets::default())`, or
  `Assets::with(app_assets)`).
- The Lab's Tokens and Icons pages, captured in each style.
