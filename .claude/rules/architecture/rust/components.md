---
paths:
  - "rust/iro-ui/src/components/**"
  - "rust/iro-lab/**"
---

# Rust components

## How to add a component

1. Find its web twin in `web/src/components/<name>/`: its props, variants, sizes and states are the spec. Keep its
   name (`TextField`) and props as builder methods (`.size(Size::Small)`, `.disabled(true)`).
2. Create `iro-ui/src/components/<snake_name>.rs`: a `RenderOnce` element over the gpui-base control that has its
   behavior (Button, Checkbox, Switch, Input, Select, Dialog…). Draw every color, size, corner, shadow and timing
   from `cx.tokens()`, and text in `cx.iro().fonts()`. A value the web CSS writes as a literal (a mix percentage,
   `brightness(1.1)`, a weight) is a named constant in the file's Constants, citing the CSS file (ADR-0028). Icons
   are `Icon`, given the component's text color (a GPUI svg doesn't inherit it).
3. Export it from `lib.rs`; add a Lab page in `iro-lab/src/pages/` with the web page's rows.
4. Add a test: role, name and state through gpui-base's snapshots, a click or key that changes it, and its target
   size. The harness finds only gpui-base controls and elements marked `.test_support()`; check the rest in the
   Lab's captures. Keys need gpui-base's `Root` in the test window (`add_window_view`), and a key that acts on
   release (Space on a toggle) needs a `KeyDownEvent` and a `KeyUpEvent`.
5. Compare its capture in kami, sumi and kon with the web Lab's, and say what differs.

## Behavior

- Behavior is gpui-base's. Hand-built behavior needs an ADR first, as on the web (ADR-0003): so far the tooltip
  trigger (ADR-0029), the Slider's reset (ADR-0030) and its typed value (ADR-0031), and the overlays' menus, Select
  list, Dialog focus and toast clock (ADR-0032).
- A clickable part is `shared::control()`: gpui-base's Button with the colors, hover, edge, corners and keyboard
  focus ring. gpui-base drops its hover and active styles while disabled.
- Variants and sizes are enums in the component's public module (`iro_ui::button::{Variant, Size}`); the component
  is also at the crate's root. It implements `Styled`, refined over its own style last, so an app can resize it.
- Keyboard focus and tooltips need gpui-base's `Root` as the window's root view: it owns Tab and Shift-Tab, and
  `init` gives it the tooltip layer (`root/tooltips.rs`). A control with a tooltip of its own attaches it to
  itself (`Tip::attach`, ADR-0029), never a box around it, so its tree and styles don't change with its state.
- A role on a plain element (a status, a heading, an alert) needs an id: take one from the component's text
  (`SectionTitle`, a labelled `Spinner`), or an `id` argument when it has none to use (`Notice`).
- An absolute child sits where it would flow unless it has insets: pin overlays and measuring canvases with
  `.top_0().left_0()`.
- A box with text beside it (Checkbox, Switch, a radio) is one gpui-base control holding both, so the text clicks
  it; `shared::label_text` and `box_drop` draw the text and line the box up with its first line.
- A pick-one group (RadioGroup, Segmented) is gpui-base's `RadioGroup` with a `Radio` per option; options are
  `<Name>Option` builders and values are `SharedString`s.
- Text a component shows is its children (`ParentElement`) where the web takes `children`; extra controls are
  `.action(..)`.
- An input's text lives in the app's entity, passed in. A component's own UI state (a popover that's open, a
  highlight, a Select's query) is keyed element state under its id (`window.use_keyed_state`), as gpui-base's
  Popover keeps it; `open` and `on_open_change` let the app hold it instead. The component stays `RenderOnce`.
- Hand-built interactive parts (a list, its rows, a right-click area) call `.test_support()`: gpui-kit's test
  lookup finds nothing else.
- A popup's panel (a popover, a menu, a Select's list) is `shared::surface`, placed by gpui-base's `Popover` or `Popup`
  `shared::gap` from its trigger. It opens through `shared::opening`. It closes through `shared::closing`: gpui-base
  drops a closed panel at once, so the component keeps a `closing_state`, notes where `on_position` placed the panel,
  and draws a copy there while it fades that takes no input: a list drawn without handlers, roles or focus, or a
  Popover's children under a cover. Something drawn over the whole window is `deferred` with a priority above
  gpui-base's dialogs (10 and up), as the toaster's 60. Work that needs the frame just drawn (focus into a new panel)
  goes in `window.defer`: `on_next_frame` never runs in test windows.
- A text control (TextField, TextArea, NumberField) draws the app's state entity itself inside gpui-base's
  `InputBase` frame, linked with `semantic_owner`; gpui-base's `Input` and `Textarea` wrappers add their own name to
  the element path and break that link. `shared::field_box` draws the box and `shared::project` gives the editor
  its colors, name and the component's `disabled` every frame. The state keeps the text, placeholder, read-only,
  range and step. A state setter that always redraws (`set_auto_grow`, `set_rows`) is applied only when it changes.
- `Field` only lays out a label, a hint or error and its control: the app names the control and sets its `invalid`.

## Promises (ADR-0026)

- Targets at least 24 × 24 px; focus shows the style's ring; everything works from the keyboard.
- Every control has a name (`.accessibility_label`) when its text doesn't say it.
- Durations and easings are motion tokens; reduced motion stops movement.
