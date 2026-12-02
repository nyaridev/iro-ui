# ADR-0022: kon keeps ADR-0014's contrast promises in high contrast

**Status:** Accepted (narrows ADR-0014 for kon; replaces kon's high-contrast blocks from ADR-0020)
**Date:** 2026-12-02

## Context

kon is BlomboUI's look (ADR-0017), so moving BlomboUI onto iro-ui should change nothing on screen. To keep ADR-0014's
promises, kon had moved away from BlomboUI in a few places:

- fields and toggles rested on a 3:1 edge, where BlomboUI uses its plain line;
- muted text and hints were lighter, with `fg-4` equal to `fg-3`;
- a focused field had a solid 1 px ring, where BlomboUI draws its accent ink at 70 % with a soft 2 px ring;
- invalid and valid fields had full-strength edges, where BlomboUI uses red and green at 70 %.

Side by side, BlomboUI's fields looked different in iro-ui. Nari asked for kon to match BlomboUI exactly at normal
contrast in every theme, and for high contrast to look like kon's old normal.

## Decision

- **kon at normal contrast is BlomboUI's look,** in every theme:
  - `edge` is the line;
  - `fg-3` and `fg-4` are BlomboUI's;
  - a hovered field takes `line-strong`;
  - a focused, invalid or valid field takes BlomboUI's 70 % edge and 2 px ring at 25 %;
  - a resting checkbox, radio or switch takes `line-strong`.
- **kon's `contrast="more"`** brings back the old normal values: each theme's 3:1 `edge` and lighter `fg-3`,
  `fg-4` equal to `fg-3`, a solid 1 px focus ring, full-strength invalid and valid edges, and every other color kon
  had moved for contrast (the light theme's inks, the other themes' red, purple and pink inks, the action fill, and
  the marks listed below). These replace the blocks
  from ADR-0020 that were mixed the way BlomboUI's high contrast is.
- **New contract tokens,** so no component branches on the style:
  - `edge-hover` and `toggle-edge`;
  - `field-focus-edge` and `field-focus-ring`;
  - `field-invalid-edge` and `field-invalid-ring`;
  - `field-valid-edge` and `field-valid-ring`;
  - `select-focus-ring` (BlomboUI rings a Select only while it's open) and `switch-edge-hover`;
  - for spots the shared CSS lifted: `thumb-focus-ring`, `scrub-focus-edge`, `scrub-focus-ring`,
    `scrub-focus-outline`, `inline-focus-edge`, `chip-picked-count-ink`, `kbd-on-fill-tint`, `star-scrim-empty`,
    `tree-selected-meta-ink`, `crop-under-ink` and `card-heart-ink`.

  A ring token is a whole `box-shadow`. kami and sumi set the values they had, so they look the same.
- **The checks hold kon in high contrast** (`HELD_IN_MORE` in `tests/ui/walk.ts`):
  - the contrast walk runs kon with `contrast="more"`;
  - the token test checks kon's muted text and edges there, and its other text at both contrasts;
  - the allow list's `kon normal` look excuses the soft field ring from `a11y.focus-contrast` at normal contrast.

## Options considered

- **Keep the 3:1 edges in kon's normal look:** keeps the promises, but kon then isn't BlomboUI, which ADR-0017 is
  for. Rejected at Nari's call.
- **Keep BlomboUI's own high contrast for kon's `more`:** BlomboUI's high contrast lifts every text step, line and
  field. Nari asked for the old normal instead, which changes only the edges, muted text and rings. So kon's `more`
  no longer equals BlomboUI's high contrast.
- **Drop the promises for kon entirely:** an app moving off BlomboUI would have no accessible setting left. Rejected.

## Consequences

- An app that uses kon and needs ADR-0014's promises sets `contrast="more"` on its `IroRoot`, as it would offer high
  contrast in BlomboUI's Appearance settings.
- kon at normal contrast is measured against BlomboUI, not against ADR-0014. A new kon value takes BlomboUI's, and
  if that value falls under a promise, the high-contrast block gets one that keeps it.
- Another style made to match an app could join `HELD_IN_MORE`, but only with its own ADR.
