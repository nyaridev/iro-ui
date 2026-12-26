# ADR-0026: Rune's feedback has its own look

**Status:** Accepted
**Date:** 2026-12-26

## Context

The Rune crates follow the web (ADR-0024), and `Feedback` did too: it replayed the web's keyframes with shadows,
gradients and small elements. A browser can't bend or light an element's own picture there, so the effects stayed flat:
a gray ring for a press, a gray band in clean's graphite accent, sparks lost over a photograph. Rune can run a shader
over a live element, as its window effects do (ADR-0025).

## Decision

- **A feedback keeps its name and meaning on both sides, and Rune draws its own look for it.** A change to the web's
  drawing is not carried over; a new feedback, or a new meaning, is.
- **Each one is a shader over the live element,** in `rune/ui/src/feedback/effects/<name>.rs` and `.wgsl`, on the window
  effects' holder and `head.wgsl`. The element keeps its place, its size and its clicks.
- **It draws exactly the element's picture at the start and at the end,** and works out everything between from
  `progress`, which the app drives.
- **Reduced motion has no shader:** a still outline, glow or wash in `light.rs`. The outline also shows when an app
  passes no `progress`.

## Options considered

- **Polish the web's version in place:** both sides keep one look, but the flatness comes from what a shadow and a
  gradient can do. Rejected.
- **Bring the shaders to the web too:** the web would have to draw a picture of the live element first, which it does
  only to close a window (ADR-0022). Left for a decision of its own.

## Consequences

- **Easier:** an effect can bend, light and move the element; each is two files that share nothing with the others.
- **Harder:** an app must step `progress` for every feedback. While one plays, the element is drawn through a texture,
  and a hop or a tilt moves its picture and not where it's clicked.
- **Rules:** `.agents/rules/architecture/rune.md` → Native shaders.
