# ADR-0031: iro-ui keeps the Rust Slider's typed value in step

**Status:** Accepted
**Date:** 2026-12-06

## Context

The rules keep behavior in gpui-base (ADR-0024), so hand-built behavior needs an ADR. The web `Slider` lets
someone type its value: clicking the value in the label row opens a box (Enter or leaving it commits, Escape
cancels), and `field` shows a NumberField with steppers instead. BlomboUI's parameter panels rely on both. gpui-base
0.12 has the slider and the number input, but nothing that joins them: a slider's value and a text box are two states.

## Decision

- **iro-ui joins them, and adds nothing else.** Each labelled `Slider` keeps one `InputState` of its own (under the
  slider's id) for the box, and listens to it:
  - **Enter or leaving the box** reads the text as the web's `parseTyped` does (a decimal comma counts, snapped to
    the step from the least, kept in the range) and moves the slider, sending `Change` then `Release` as a key step
    does; text that isn't a number changes nothing.
  - **Escape** puts the slider's value back in the box and closes it.
  - **The number box's steppers and arrow keys:** the box's state has no step of its own, so gpui-base's
    `NumberInput` sends `NumberInputEvent::Step`, and iro-ui steps the slider by its step, inside its range.
  - **The box follows the slider** while nobody is typing in it, comparing numbers rather than text, so moving the
    slider updates the box without sending anything back.
- `Slider::field(true)` shows the number box; without it the value is a button that opens the typing box.
- **When gpui-base joins a slider to a text box, iro-ui switches to it** and drops its own.

## Options considered

- **Leave the value as text:** the Rust Slider would lack the typing and `field` the web one has. Rejected: the
  parameter panels need exact values.
- **The app keeps the box's state and wires it:** no hand-built behavior in iro-ui, but every app would write the
  same glue, and the web Slider needs none. Rejected.

## Consequences

- **Easier:** a slider takes a typed or stepped value as on the web, and apps hear it through the `SliderEvent`s they
  already handle.
- **Harder:** the glue is iro-ui's to maintain: each labelled slider holds a text state and two listeners. Rust has
  no `SliderDefaults` (there's no context to pass it down), so each slider sets `field` and its size itself.
- **Rules:** `.claude/rules/architecture/rust/components.md`.
