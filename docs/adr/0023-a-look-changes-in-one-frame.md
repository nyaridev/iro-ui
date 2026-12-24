# ADR-0023: A look changes in one frame

**Status:** Accepted
**Date:** 2026-12-24

## Context

A theme switch swaps the tokens on the root, and everything that reads them takes the new color at once. Parts that fade
on hover have a CSS transition on their color, and CSS can't tell a hover from a theme switch: left alone, they glide
to the new colors over 140, 240 or 420 ms while the page around them is already there. A settings screen has hundreds
of elements, and dozens of them would lag behind, in every style.

## Decision

- **Everything inside a root changes in the same frame** when its style, theme, accent or contrast changes.
- **`IroRoot` holds every transition for that instant.** It sets `data-iro-switching` on itself, reads its size so the
  browser takes in the new colors, and removes the attribute, all before the paint. `base.css` turns transitions off
  under it, from the lowest layer with `!important`, so no component has to know.
- **`pnpm check:themes` proves it:** every Lab page and template, through every theme of its style, and the Lab's frame.
  No color may still be fading in the first frame or change after it, and a switched page has the colors of the same page
  opened in that theme.

## Options considered

- **One shared fade:** the root's tokens registered as colors and transitioned together. Shadows, gradients and rules
  written per theme can't take part, so some parts would still jump, and the whole page restyles on every frame.
- **A crossfade of the whole page** (view transitions): even, but it covers the document, not one root, holds clicks
  while it plays, and has to start before React changes the page, so only the app can do it.
- **The same duration on every component:** an element inherits its color from one that is fading too, so nested ones
  still arrive later, and everything without a transition jumps.

## Consequences

- **Easier:** a component can fade what it likes on hover, and a theme switch stays even.
- **Harder:** a transition that runs at the moment of a switch jumps to its end.
- **Without React,** an app that sets `data-iro-theme` itself does the same three steps (`adopting-web.md`).
- **Rules:** `web/components.md` (Motion), `web/ui-checks.md`.
