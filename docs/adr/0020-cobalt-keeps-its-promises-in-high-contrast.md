# ADR-0020: cobalt keeps ADR-0012's contrast promises in high contrast

**Status:** Accepted
**Date:** 2026-12-24

## Context

cobalt is the reference's look (ADR-0015), so moving the reference onto iro-ui should change nothing on screen. The
reference doesn't keep all of ADR-0012's promises: fields and toggles rest on its plain line, not a 3:1 edge; its muted
text and hints are darker; a focused field draws its accent ink at 70 % with a soft 2 px ring; invalid and valid fields
use red and green at 70 %. Nari wants cobalt to match the reference exactly at normal contrast in every theme, and an
app on cobalt to still have a setting that keeps every promise.

## Decision

- **cobalt at normal contrast is the reference's look,** in every theme:
  - `edge` is the line;
  - `fg-3` and `fg-4` are the reference's;
  - a hovered field takes `line-strong`;
  - a focused, invalid or valid field takes the reference's 70 % edge and 2 px ring at 25 %;
  - a resting checkbox, radio or switch takes `line-strong`.
- **cobalt's `contrast="more"` keeps the promises:** each theme's 3:1 `edge` and lighter `fg-3`, `fg-4` equal to
  `fg-3`, a solid 1 px focus ring, full-strength invalid and valid edges, and every other color that contrast needs
  (the light theme's inks, the other themes' red, purple and pink inks, the action fill, and the marks listed below).
  One block holds the values every theme shares, then one per theme holds its edge and muted text. It changes only
  these; it isn't the reference's own high contrast, which lifts every text step, line and field.
- **Contract tokens for these,** so no component branches on the style:
  - `edge-hover` and `toggle-edge`;
  - `field-focus-edge` and `field-focus-ring`;
  - `field-invalid-edge` and `field-invalid-ring`;
  - `field-valid-edge` and `field-valid-ring`;
  - `select-focus-ring` (the reference rings a Select only while it's open) and `switch-edge-hover`;
  - for spots the shared CSS lifts: `thumb-focus-ring`, `scrub-focus-edge`, `scrub-focus-ring`,
    `scrub-focus-outline`, `inline-focus-edge`, `chip-picked-count-ink`, `kbd-on-fill-tint`, `star-scrim-empty`,
    `tree-selected-meta-ink`, `crop-under-ink` and `card-heart-ink`.

  A ring token is a whole `box-shadow`. clean sets each to the value its own look wants.
- **The checks hold cobalt in high contrast** (`HELD_IN_MORE` in `tests/ui/walk.ts`):
  - the contrast walk runs cobalt with `contrast="more"`;
  - the token test checks cobalt's muted text and edges there, and its other text at both contrasts;
  - the allow list's `cobalt normal` look excuses the soft field ring from `a11y.focus-contrast` at normal contrast.

## Options considered

- **3:1 edges in cobalt's normal look:** keeps the promises, but cobalt then isn't the reference, which ADR-0015 is
  for. Rejected at Nari's call.
- **The reference's own high contrast for cobalt's `more`:** lifts every text step, line and field, more than the
  promises need. Rejected.
- **No promises for cobalt at all:** an app moving off the reference would have no accessible setting left. Rejected.

## Consequences

- An app that uses cobalt and needs ADR-0012's promises sets `contrast="more"` on its `IroRoot`, as it would offer high
  contrast in the reference's Appearance settings.
- cobalt at normal contrast is measured against the reference, not against ADR-0012. A new cobalt value takes the
  reference's, and if that value falls under a promise, the high-contrast block gets one that keeps it.
- Another style made to match an app could join `HELD_IN_MORE`, but only with its own ADR.
