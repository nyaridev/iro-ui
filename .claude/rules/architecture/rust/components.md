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
   size. The harness finds only elements with listeners; check the rest in the Lab's captures. Keys need
   gpui-base's `Root` in the test window (`add_window_view`), and a key that acts on release (Space on a toggle)
   needs a `KeyDownEvent` and a `KeyUpEvent`.
5. Compare its capture in kami, sumi and kon with the web Lab's, and say what differs.

## Behavior

- Behavior is gpui-base's. Hand-built behavior needs an ADR first, as on the web (ADR-0003): so far the tooltip
  trigger (ADR-0029), the Slider's reset (ADR-0030) and its typed value (ADR-0031).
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
- Stateful parts (an input's text, an open menu) live in the app's entity, passed in; the component stays
  `RenderOnce` where gpui-base allows it.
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
