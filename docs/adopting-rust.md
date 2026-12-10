# Using iro-ui in a Rust app

How to start a GPUI app on iro-ui's Rust library, how to bring an existing GPUI app over, and how to update. The
decisions behind it are in [adr/](adr/README.md) (ADR-0024, ADR-0033).

## Install

iro-ui is installed from a release tag, never from a path on disk or from `main`. The web and Rust libraries share
one version and one tag (ADR-0033); the Rust library is in tags from `v2.0.0` on:

```toml
[dependencies]
iro-ui = { git = "https://github.com/nyaridev/iro-ui", tag = "v2.2.0" }
```

- **Rust 1.100 or newer.** Pin it in the app's own `rust-toolchain.toml` (`channel = "1.100.1"`); iro-ui's pin
  doesn't reach the app.
- **GPUI comes from iro-ui,** as `iro_ui::gpui` (gpui-kit 0.12, `gpui-pre`). Don't add `gpui` or `gpui-kit` to the
  app's dependencies: two GPUIs can't share a window. Tests that need gpui's `test-support` name gpui-kit in
  `[dev-dependencies]` at iro-ui's exact version (`=0.12.0`), as the Lab does.
- The first build clones the repo and builds GPUI, which takes several minutes. It's been checked on Windows only so
  far; macOS and Linux build through GPUI but haven't been tried.

## A new app

1. Hand GPUI iro-ui's assets, call `init`, and pick a look before the first window opens.
2. Make gpui-base's `Root` each window's root view: it owns Tab and Shift-Tab between controls, and `init` gives it
   the tooltip layer. A window without it moves no focus.
3. There's no `IroRoot`: the app's own view draws the page from the tokens (`cx.tokens()`) and the look's fonts
   (`cx.iro().fonts()`), and puts a `Toaster` in each window that shows toasts.
4. Text lives in the app: a `TextField`, `TextArea` or `NumberField` draws an `InputState` the app makes and keeps.

```rust
use iro_ui::gpui::base::Root;
use iro_ui::gpui::prelude::*;
use iro_ui::gpui::{App, Context, Entity, IntoElement, Render, Window, WindowOptions, div};
use iro_ui::text_field::InputState;
use iro_ui::{Button, Field, IroExt, Look, TextField, Toast, Toaster, set_look, toast};

struct Home {
    name: Entity<InputState>,
}

impl Render for Home {
    fn render(&mut self, _: &mut Window, cx: &mut Context<Self>) -> impl IntoElement {
        let t = cx.tokens();
        div()
            .size_full()
            .flex()
            .flex_col()
            .gap(t.space_3)
            .p(t.space_5)
            .bg(t.bg)
            .text_color(t.fg)
            .text_size(t.text_sm)
            .font_family(cx.iro().fonts().ui.clone())
            .child(Field::new("Name").child(TextField::new(&self.name)))
            .child(Button::new("hello", "Say hello").on_click(|_, _, cx| {
                toast(Toast::new("Hello"), cx);
            }))
            .child(Toaster::new())
    }
}

fn main() {
    iro_ui::gpui::application()
        .with_assets(iro_ui::Assets::default())
        .run(|cx: &mut App| {
            iro_ui::init(cx);
            set_look(Look::new("kon").theme("light"), cx).expect("kon has a light theme");
            cx.open_window(WindowOptions::default(), |window, cx| {
                let name = cx.new(|cx| InputState::new(window, cx).placeholder("Your name"));
                let home = cx.new(|_| Home { name });
                cx.new(|cx| Root::new(home, window, cx))
            })
            .expect("open a window");
        });
}
```

For the app's own drawing, use the tokens, never raw values, so it follows the style and theme too. `Tokens` has
every token of the web contract in snake case (`surface_2`, `radius_md`, `shadow_pop`); `Tokens::each` lists them
with what each is for, and the Rust Lab's Tokens page draws them.

## Letting people switch the look

A look is a style, a theme and an accent, plus motion and contrast. Keep them in the app's settings and pass them to
`set_look`; every window redraws in the new look.

```rust
let look = Look::new("sumi").theme("light").accent("teal").motion(Motion::Smooth);
set_look(look, cx)?; // UnknownLook names a style, theme or accent the design doesn't have
```

A theme or accent left out is the style's default: kami is `light` and `blue`, sumi `dark` and `violet`, kon `dark`
and `blue`. `styles()` lists every style with its themes and accents, as the web Lab's pickers do.

- **Motion:** `System` (the default, following the system's reduced-motion setting), `Full`, `Smooth` (no
  overshoot), `Reduced` (fades only) or `Off`.
- **Contrast:** `Normal`, or `More` for stronger text, borders and fields in any theme.

## Icons

`Icon` draws one of the web set's icons in the style's drawing: line in kami and kon, solid in sumi. Give it the
color of the text beside it, since a GPUI svg doesn't inherit one.

```rust
Icon::new(IconName::Folder).size(px(20.)).color(t.fg_3)
```

The drawings come from `iro_ui::Assets`. An app with assets of its own puts iro-ui's in front of them:
`with_assets(iro_ui::Assets::with(MyAssets))`. `ICON_CATEGORIES` lists the icons by category, as the Lab's Icons page
does.

## What's here

- **Controls:** Button, IconButton, Checkbox, Switch, RadioGroup, Segmented, Slider, Field, TextField, TextArea,
  NumberField, Select
- **Display:** Badge, Chip, Kbd, Spinner, Notice, EmptyState, Icon
- **Layout:** Panel, Divider, SectionTitle
- **Floating:** Tooltip, Popover, Menu, ContextMenu, Dialog, toasts (`toast`, `dismiss_toast`, `Toaster`)

The rest of the web library (Sheet, Combobox, MultiSelect, Tabs, charts, tables, chat, effects…) isn't drawn in Rust
yet, and the overlays open and close without motion. The Rust Lab shows every component in one look at a time:
`cargo run -p iro-lab` in this repo's `rust/`.

## An existing GPUI app

1. Take GPUI from iro-ui: remove the app's own `gpui` or `gpui-kit` and import from `iro_ui::gpui`. An app on
   another GPUI version moves to gpui-kit 0.12's first.
2. Put `iro_ui::Assets::with(..)` in front of the app's assets, call `iro_ui::init`, and make `Root` the root of each
   window (above). Check that nothing moved.
3. Point the app's own colors at the tokens, so old and new parts match while both exist.
4. Replace the app's controls screen by screen: buttons, fields and toggles first, then menus and dialogs. Remove
   the app's own version once nothing uses it.
5. Values and components only that app has stay in the app, drawn from the tokens.

## Updating

Change the tag in `Cargo.toml` and build. Read `rust/CHANGELOG.md` first: it lists every change and, for anything
renamed or removed, how to update. A renamed item keeps its old name, marked `#[deprecated]`, for at least one
version, so the compiler's warnings show what to change.
