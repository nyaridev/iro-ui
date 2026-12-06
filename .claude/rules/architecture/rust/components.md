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
   from `cx.tokens()`, never a literal, and text in `cx.iro().fonts()`. Icons are `Icon`, given the component's
   text color (a GPUI svg doesn't inherit it).
3. Export it from `lib.rs`; add a Lab page in `iro-lab/src/pages/` with the web page's rows.
4. Add a test: role, name and state through gpui-base's snapshots, a click or key that changes it, and its target
   size.
5. Compare its capture in kami, sumi and kon with the web Lab's, and say what differs.

## Behavior

- Behavior is gpui-base's. Hand-built behavior needs an ADR first, as on the web (ADR-0003).
- gpui-base can't drop `hover` and `active` styles while disabled: guard them with `when(!disabled, ..)`.
- Stateful parts (an input's text, an open menu) live in the app's entity, passed in; the component stays
  `RenderOnce` where gpui-base allows it.

## Promises (ADR-0026)

- Targets at least 24 × 24 px; focus shows the style's ring; everything works from the keyboard.
- Every control has a name (`.accessibility_label`) when its text doesn't say it.
- Durations and easings are motion tokens; reduced motion stops movement.
