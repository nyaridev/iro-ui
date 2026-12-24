# ADR-0021: A style may shape each component in a file of its own

**Status:** Accepted
**Date:** 2026-12-24

## Context

clean, the default style, is drawn from a picture of a light macOS app: hairlines, gray text, one near-black pill
button, smooth motion. Values alone (ADR-0002) don't reach that look. A pill button, sentence-case headings, a status
without a box, a row that lights up at once and fades slowly: none of these is a token, and a token for each would grow
the contract by a hundred names the other style sets to what it already has. cobalt meets the same limit where the
reference does something a value can't say (ADR-0015).

## Decision

- **A style may have a file per component,** `src/styles/<style>/components/<name>.css`, for what its values can't
  say. Its `components.css` imports them into `iro.flourish`, which comes after the shared CSS, so they win without
  `!important`, and they may change layout and sizes. Tokens still hold every color, size and timing they can.
- **clean shapes most components this way;** cobalt only the few where the reference needs it.
- **The shared component CSS stays the same for every style,** and no component knows its style.
- **clean keeps text contrast at normal contrast;** its hairline edges reach 3:1 in high contrast only (ADR-0012): the
  picture's edges are the look.
- **The solid icon drawing stays** for `variant="fill"`; both styles show the line drawing (ADR-0008).

## Options considered

- **A token for each difference:** the contract doubles, and each style carries names it doesn't use. Rejected.
- **Change the shared CSS toward clean:** every app on cobalt changes. Rejected.
- **Values only:** clean becomes cobalt with other colors, not the picture. Rejected.

## Consequences

- **Easier:** a style can be as particular as it needs, and touching it can't break the other.
- **Harder:** a change to a component's markup or class names has to be carried to each style's file for it too.
- **Rules:** `.claude/rules/architecture/web/clean.md`, `web/styles.md`.
