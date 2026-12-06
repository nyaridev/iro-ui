# ADR-0030: iro-ui adds the Rust Slider's double-click reset

**Status:** Accepted
**Date:** 2026-12-06

## Context

The rules keep behavior in gpui-base (ADR-0024), so hand-built behavior needs an ADR. The web `Slider` takes
`resetValue`: double-clicking the track goes back to it, a gesture BlomboUI's parameter panels rely on. gpui-base 0.12's
slider has dragging, keys, steps and its events (`SliderEvent::Change` while moving, `Release` once let go), but no
reset.

## Decision

- **iro-ui adds the reset, and nothing else.** `Slider::reset_value(v)` listens for the track's second mouse-up in a
  double click and sets the app's `SliderState` to `v`, then sends `Change(v)` and `Release(v)`, as a key step does,
  so an app that saves on `Release` saves the reset too. A disabled slider ignores it.
- It listens on mouse-up so it runs after gpui-base's press has moved the value to the pointer.
- **When gpui-base gets a reset, iro-ui switches to it** and drops its own.

## Options considered

- **Leave it out:** the Rust Slider would lack a prop the web one has. Rejected: the parameter panels need it.
- **A reset button beside the value:** visible, but the web has none, and the two libraries share one design
  (ADR-0023). Rejected.

## Consequences

- **Easier:** sliders reset as on the web, and apps hear it through the events they already handle.
- **Harder:** the gesture is iro-ui's to maintain. It has no keyboard path, as on the web.
- **Rules:** `.claude/rules/architecture/rust/components.md`.
