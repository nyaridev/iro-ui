# ADR-0029: iro-ui wires Rust tooltip triggers to gpui-base's overlay

**Status:** Proposed
**Date:** 2026-12-06

## Context

The rules keep behavior in gpui-base (ADR-0024, as ADR-0003 does on the web), so hand-built behavior needs an ADR.
R5 found that gpui-base 0.12 has most of a tooltip but not all of it:

- **gpui-base has:** `TooltipOverlay` (one per window: the show delay, the grace period between triggers, placement
  that flips when a side doesn't fit, the enter animation) and `Tooltip`, the popup with the tooltip role.
- **gpui-base lacks:** a trigger, the part that tells the overlay when a control is hovered and where it is. Only
  gpui-component has one, and the rules keep gpui-component out (`rust/modules.md`).

## Decision

- **iro-ui adds the trigger, and nothing else.** `Tip::attach` adds a hover listener and a canvas that records the
  trigger's bounds while painting. On hover it sends `TooltipRequest` (bounds, side, the 6 px offset, the 500 ms delay)
  to the overlay; on leave it asks the overlay to hide, and on a press it hides it. Timing, placement and the popup's
  role stay gpui-base's.
- **`init` registers the overlay on gpui-base's `Root`** through a small `RootPlugin` (`root/tooltips.rs`), so every
  window with a `Root` has one.
- **The same wiring serves the public `Tooltip`** (a box around any trigger) and controls with a tooltip of their own
  (IconButton), which attach it to the control itself so its tree and styles don't change.
- **When gpui-base gets a trigger, iro-ui switches to it** and drops its own.

## Options considered

- **gpui-component's `Tooltip`:** a complete trigger, but it brings gpui-component's theme and widgets, which
  iro-ui replaces. Rejected.
- **GPUI's own `.tooltip()`:** built in, but it doesn't use gpui-base's overlay, so there's no shared delay, grace
  period or placement, and no tooltip role. Rejected.

## Consequences

- **Easier:** any element can have a tooltip in the style's look today, with gpui-base's timing and placement.
- **Harder:** the trigger is iro-ui's to maintain. It doesn't open on keyboard focus yet, where the web's does; a
  keyboard user hears an IconButton's label as its name but doesn't see the tooltip.
- **Rules:** `.claude/rules/architecture/rust/components.md`, `rust/modules.md`.
