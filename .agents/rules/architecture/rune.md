# The Rune crates

The Rust crates in `rune/` follow the web: its CSS is the source, and `scripts/sync-rune.ts` writes it as data the
Rust cascade reads (ADR-0024). Paths below are inside the repo.

## Crates

| Crate | Holds | May depend on |
|---|---|---|
| `rune/style/` (`iro-style`) | the cascade (`cascade.rs`, `value.rs`, `color.rs`), the looks (`look.rs`), the browser's defaults (`agent.rs`), and `src/generated/` | nothing: no UI framework |
| `rune/ui/` (`iro-ui`) | `paint.rs` (a computed box onto a Rune element), `components/<name>.rs`, `fonts.rs`, the generated `icons.rs` | `iro-style`, `rune`, `rune-headless` |
| `rune/lab/` | the Rune Design Lab: `header.rs` (also the window's title bar), `sidebar.rs`, `frame.rs` (the columns), `pages/<name>.rs`, and `generated.rs` (the web Lab's CSS, synced) | `iro-ui` |

- **Never edit `generated/`, `ui/src/icons.rs`, `ui/fonts/` or `style/untranslated.md`:** change the web and run
  `node scripts/sync-rune.ts`. `pnpm check` fails while they're behind.
- **Apps reach Rune through `iro_ui::rune`** and `iro_ui::headless`, so a Rune bump is one line in
  `rune/Cargo.toml`, both pins at once. Bump only after the Lab and the tests pass on the new commit.
- **Each style is a feature,** behind `#[cfg(feature = "…")]` wherever the code names one, so an app builds with one
  style alone. Check each alone after touching `look.rs`.

## Bringing a component over

1. Read its `<Name>.tsx` and CSS. The Rust file builds the same tree with the same classes, tag and attributes
   (`Node::new(&["button", "iro-button"]).attr("data-variant", …)`), because the selectors match on them. A
   `data-*` attribute Base UI sets on the web (`data-checked`, `data-highlighted`) is set here by hand.
2. Paint each part with `Looks::of` or `part`, then `decorate`. Children that `:has()` looks at go in `Node::has`.
3. Behavior comes from `rune-headless` (its `Button`, `Switch`, `Select`, `Combobox`…), as Base UI does on the web;
   never hand-roll keys or focus.
4. Add `lab/src/pages/<name>.rs` with what the web page shows, and render it in both styles:
   `cargo run -p iro-lab -- --snap <file>.png --tree <file>.json --scene <page>`. Compare it with the web Lab's page
   in the built-in browser (boxes and colors from both, not only the picture).
5. A selector the component needs that `untranslated.md` lists: teach the cascade (`selector.ts` and `cascade.rs`),
   or draw it in the component with a `shortcut:` comment.

## Native shaders

Keep picture filters in `ui/src/shaders/`, window transitions in `ui/src/window_effect/` and feedback in
`ui/src/feedback/effects/` (ADR-0025). A feedback keeps the web's name and meaning with a look of its own
(ADR-0026), and at progress 0 and 1 it draws exactly `picture(px)`. Added light vanishes on white: give it pigment
there. On a dark look add it (`lit()`), since a yellow blended toward slate turns khaki.

Every backdrop, window effect, feedback and picture filter is on one of the Shaders pages: list it in `GROUPS`
(`lab/src/pages/shaders/mod.rs`) and give every setting it takes a control, keyed with `Effect::key` since many
share a page. A page builds only the effects near the screen, so a scene goes to one with `shaders::show`. A new
shader also goes in its module's `specs()`, so `iro_ui::shader_specs()` prewarms it. Check both styles, a
reduced-motion run, the first play and a repeat play: `--scene feedback` shows clean, a dark cobalt and smooth motion
side by side.

## Speed

A window being dragged draws inside the resize itself, so a slow frame holds the edge back. Aim for 6 ms a step (a
164 Hz screen) in the optimized build.

- **Parse CSS once per element:** read what a component needs from its CSS inside `Computed::kept`, as `paint.rs` does,
  never with `get` and a parser on each view.
- **A size comes from `rune::memo::layout_with`** (`chart::width_of`, the carousel): it settles in the frame that
  changed it. A size kept from `on_layout` draws one frame late, and the content shakes during a drag.
- **`on_layout_tx` handlers end with `tx.live_only()`** unless the view draws what changed. A view reads
  `cx.window_size()` only while `sized_by_viewport()` says so (`lab/src/main.rs`).
- **Patterns and fills go in a shader,** not a picture drawn at the element's size. A line of thousands of points goes
  through `chart::trace`: a stroke's outline costs far more than its points.
- **Hundreds of parts scroll in `virtual_rows`** (the Icons page).
- Measure with a scripted drag, no window: `--script` with
  `[{"t": 0.3, "type": "resize", "dw": -700, "dh": -250, "dur": 0.5}]` and `--trace <file>.jsonl`. The picture after it
  must match one opened at that size.

## Commands

From `rune/`: `cargo test --workspace`, `cargo clippy --workspace --all-targets`, `cargo fmt`. Snapshots render
without a window, so they never show on screen; `cargo run -p iro-lab` alone opens one. Judge motion and speed in the
optimized build (`--release`, what `start-rune.bat` opens): a debug frame takes about 14 ms of the 16.7 a 60 Hz screen
allows, so it drops frames. `--trace <file>.jsonl --frames 120` records frame times without a window.

Record anything that moves or changes in one run, never one run per moment: `--script <file>.json --start 0.5
--frames 60 --every 6 --strip <file>.png --cols 5 --crop x,y,w,h` tiles the frames into one contact sheet; `--out <dir>`
dumps every frame, `--video <file>.mp4` makes a video, and `--tree-at 0.5,1` writes the tree at several times.
