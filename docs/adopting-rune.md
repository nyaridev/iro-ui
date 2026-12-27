# Using iro-ui in a Rust app

How to start a Rust app on Rune with iro-ui's components, pick one style or both, and update. The decision behind it
is [ADR-0024](adr/0024-rune-crates-read-the-web-css.md).

- The crates draw the same components as the web package, from the same CSS, so a Rust app looks like its web twin.
- An app names the styles it offers as features; a style left out isn't compiled in.
- Rune comes with iro-ui at the revision iro-ui is tested on: use it through `iro_ui::rune`.

## Install

Add the crate from a release tag, with the styles the app offers:

```toml
[dependencies]
iro-ui = { git = "https://github.com/nyaridev/iro-ui", tag = "v1.1.4", features = ["clean"] }
```

`features = ["cobalt"]` offers cobalt alone, `["clean", "cobalt"]` both. One of them must be on. Rune needs Rust 1.99
or newer. With an older one Cargo stops at "no matching package named `rune` found": run `rustup update`, or copy
[rune/rust-toolchain.toml](../rune/rust-toolchain.toml) into the app.

Don't add `rune` as a dependency of its own: two pins of Rune build two copies of it. Import it from iro-ui:

```rust
use iro_ui::rune::{self, AppSpec, Cx, El, col};
```

## A new app

1. Pick a look and build the view inside its root. `iro_ui::look` keeps a look between frames, so the view can ask
   for it each time:

   ```rust
   use iro_ui::{Button, Settings, Style, Variant};

   fn view(s: &App, _: &mut Cx<App>) -> El {
       let look = iro_ui::look(Style::Clean, &Settings::default());
       let mut layer = Vec::new();
       let save = Button::new("Save").variant(Variant::Primary).on_press(|s: &mut App| s.saved = true);
       iro_ui::root(&look, col().padding(24.0).child(save.build(&*look)), layer)
   }
   ```

2. Bundle the fonts, so nothing loads from the network:

   ```rust
   rune::run(AppSpec::<App> {
       fonts: iro_ui::fonts::FILES,
       families: iro_ui::fonts::FAMILIES,
       ..AppSpec::new("My app", (960.0, 640.0), App::default, view)
   });
   ```

3. A theme or an accent goes in `Settings`: `Settings { theme: Some("dark".into()), ..Settings::default() }`.
   `Style::Clean.names("data-iro-theme")` lists a style's themes, and `"data-iro-accent"` its accents.

Popups (a Select's list, a Menu, a Popover, a Dialog) open in the `layer` the root takes, so pass the same `Vec` to
every component that opens one. A Dialog has no place in the page: its `build` only adds it to the layer while it's
open. The app keeps whether each one is open, and its handlers set it.

### Smooth window resizing

- Turn on Rune's synced resizing, so what's inside keeps step with the edge being dragged on Windows:
  `App::new(spec).resize_sync(iro_ui::rune::ResizeSync::On)`. `RUNE_RESIZE_SYNC=0` turns it off, to compare.
- A view that reads `cx.window_size()` runs again on every step of the drag; without it Rune only lays out what's
  there. For a layout that changes at a few widths, read `cx.layout_with("page", |[_, _, w, _]| w < 800.0)`, which runs
  the view only when the answer changes.
- Some popups are measured by the window (`100vw - 32px`). Call `iro_ui::set_viewport(w, h)` as the view starts, and
  read `cx.window_size()` only while `iro_ui::sized_by_viewport()` is true at its end, as the
  [Lab's view](../rune/lab/src/main.rs) does.
- An `on_layout_tx` handler that changes nothing the view draws ends with `tx.live_only()`.

## Components

The [Rune changelog](../rune/CHANGELOG.md) lists the controls, layouts, charts, chat, media and effects.
Run `cargo doc -p iro-ui --open` to see what each takes.

Components that remember something between frames take a state the app keeps: a Select's `ComboboxState`, a
DatePicker's `DatePickerState`, a Carousel's `CarouselState`, the Toaster's `Toasts`, and so on. Each one's rustdoc
names it. A CopyButton's check and a toast close on a timer, so an app that has them passes a `poll` in its `AppSpec`
that calls `CopyState::poll` and `Toasts::poll`.

Tooltips are Rune's own (`El::help`) in the style's look: set it once per view with
`cx.help_look(iro_ui::help_look(&*look))`, then `iro_ui::tooltip(el, "Save the file")`. A window has one tooltip look.

A Field builds its control inside its body and hands it the label, so the control is named for screen readers:

```rust
Field::new("Project name").hint("Shown on the project card.").build(&*look, &["span", "iro-text-field"], |body, name| {
    TextField::new("name", &s.name).on_edit(|s: &mut App| &mut s.name).label(name).build(body)
})
```

A Select keeps its open state and what's typed in a `ComboboxState` (`iro_ui::headless::ComboboxState`) in the app's
state.

## Shaders

Open **Shaders** in the Rune Lab, pick a page and scroll to the effect. Use **Show original** in one column to compare a picture with the result in
another. Each setting there is a method of the effect.

```rust
use iro_ui::{ScreenColors, Screentone};

let background = Screentone::new()
    .mask(ScreenColors::Cool, 0.78)
    .pitch(6.0)
    .fade(0.58)
    .build(image);
```

This prints dots on cool colors below 78% brightness. The lower 58% of the picture fades to transparent.
For glass, use `Frost::new().height(0.55).blur(28.0).tint(0.78).build(look, image)`. Keep controls above the
filtered picture so they stay sharp.

For every `WindowEffect` and `Feedback`, give each play a new positive round number. Advance a `rune::Live<f32>`
from 0 to 1 over the effect's `seconds` and pass it to `.progress(&progress)`. When the duration is zero, apply
the final state immediately. A feedback without `progress` shows only an outline that fades. Tell it the element's
`size` and corner `radius`, and leave room around it: Burst, Confetti and Sakura fly well past its edge, and Heartbeat,
Echo, Whoosh, Shred, Unlock and LevelUp some way above or below it. Both take the look's colors unless you give them
one with `.color(…)`.
The [Lab previews](../rune/lab/src/pages/shaders/motion.rs)
show both calls. The [playback code](../rune/lab/src/pages/shaders/playback.rs) handles timing and reversing a window
midway.

Each shader compiles the first time it draws, which can hold up that frame. To compile them all in the background
once your first frame is up, pass them to the app:

```rust
App::new(state).prewarm_shaders(iro_ui::shader_specs())
```

## Updating

Change the tag. Before a new minor, read the `Breaking:` lines of [rune/CHANGELOG.md](../rune/CHANGELOG.md). A new tag
may bring a new Rune revision with it; iro-ui is tested on that one.
