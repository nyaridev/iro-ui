# ADR-0026: What the Rust library promises

**Status:** Accepted (a subset of ADR-0014)
**Date:** 2026-12-06

## Context

ADR-0014 promises readable, accessible components in every current browser, from phones up, and the web UI checks
prove it in the browser. The Rust library runs in a native window on desktops, so some promises don't apply, and the
browser checks can't run against it.

## Decision

The Rust library keeps these, in every style:

- **Contrast:** it draws the token pairs the web library checks, from the same exported values (ADR-0025).
- **Targets:** every control is at least 24 × 24 px, from the same size tokens.
- **Focus:** every focusable control shows focus with the style's ring; everything works from the keyboard.
- **Semantics:** every control declares its role, name and state through gpui-base, and tests check them. gpui hands
  them to screen readers through AccessKit when one connects; no screen reader is tested.
- **Motion:** durations and easings are motion tokens; reduced motion (the `Iro` global, or the system's setting
  where gpui-base reads it) stops movement.

Phones, browsers, container widths and touch-only rules don't apply.

## Options considered

- **The whole of ADR-0014:** half of it is about browsers and phones.
- **No promises until a screen reader is tested:** the semantics are already declared and testable.

## Consequences

- **Checks:** one `cargo test` run walks the Lab's pages headless: each control's role, name and state, its target
  size and its focus. Captures in each style are compared with the web Lab's.
- **Later:** testing with Narrator or NVDA, once an app needs it.
- **Rules:** `.claude/rules/architecture/rust/components.md`.
