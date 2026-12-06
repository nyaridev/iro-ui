# ADR-0027: How the Rust library reads the design

**Status:** Accepted (amends ADR-0024's one dependency and ADR-0025's fonts folder)
**Date:** 2026-12-06

## Context

R2 built the design export (ADR-0025) and the Rust side that reads it. On the way, several things came up that the
earlier ADRs didn't settle:

- ADR-0024 gave the library one dependency, gpui-kit, but the export is JSON.
- The CSS has more axes than style × theme × accent × contrast: motion modes change tokens too (ADR-0007), some
  lengths grow with the font (`1.15em`), and two depend on the window (`100vw`, `100dvh`).
- Fonts: GPUI draws TTF and OTF files, while the web library's fontsource packages ship WOFF2. Variable fonts with a
  width axis get the width added to their family name in DirectWrite ("Nunito Sans Normal").

## Decision

- **`serde_json`, a second dependency.** `build.rs` uses it to check `design/tokens.json` and write `Tokens`.
  `src/tokens/` uses it to read the JSON, which is built into the library, once, and to resolve a look when the app
  sets one. It was already in the lockfile through gpui.
- **Motion modes are exported** for each style: `smooth` and `reduced`, laid over any look. `off` sets what `reduced`
  sets, and stops transitions in code. The export fails if a look changes a token that a motion mode sets.
- **Font-relative lengths** are read at two font sizes and kept as `px` plus `em` (`EmLength`). **Window-relative
  lengths** fail the export, except those it lists, which are frozen at its 1280 × 720 page until a component needs
  them.
- **Easings are exported structured**: a cubic Bézier or `linear()` stops. Rust never parses CSS.
- **Fonts** are the upright variable TTFs under the OFL, from the fonts' own repositories, in
  `rust/iro-ui/src/fonts/` with their licences. They're built into the library, and `init` registers them. A look's
  `font-ui`, `font-mono` and `font-display` lists become gpui families (`Fonts`): the first family available, its
  fontsource ` Variable` suffix dropped, or its `Normal` width name. When none is available, the platform's UI font is
  used.

## Options considered

- **Generate the whole design as Rust code** (no JSON at runtime): one `Tokens` per look is about 140 copies of 388
  fields, and recompiling them slows every build. Rejected.
- **Hand-write the motion overrides in Rust:** a value would change outside the web CSS. Rejected.
- **Static font files per weight:** more files and more bytes. The variable fonts draw 400, 500 and 600 correctly on
  Windows (checked on the Tokens page).
- **Leave fonts to the app:** every app would have to find and load the same files. Rejected; an app can still load
  its own fonts.

## Consequences

- **Easier:** every token comes typed, in every look and motion mode, with no CSS in Rust, and the styles draw in
  their own fonts with no app setup.
- **Harder:** about 1.2 MB of fonts and about 0.6 MB of design JSON go into every app binary, even when it uses one
  style.
- **Later:** a feature per style could leave out the fonts an app doesn't use. Window-relative tokens get a kind of
  their own when the Rust Dialog and Sheet need them (R8).
- **Rules:** `.claude/rules/architecture/rust/modules.md`, `rust/components.md`.
