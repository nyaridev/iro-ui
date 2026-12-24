# ADR-0018: High contrast and the UI font are root settings

**Status:** Accepted
**Date:** 2026-12-24

## Context

The reference's Appearance settings offer high contrast and a choice of UI font, in every theme (ADR-0015). High
contrast mixes stronger text, borders and fields from the theme's own tokens, so each theme keeps its tint. The font
choice swaps the UI text's family: Segoe UI by default, Geist, Inter, the system font, or any installed font by name.

iro-ui's looks are already attributes on `IroRoot` (style, theme, accent, motion: ADR-0002, ADR-0006). An app could
set `--iro-font-ui` itself, but high contrast has to change several tokens per theme, which only a style can do.

## Decision

- `IroRoot` takes `contrast="more"`, which sets `data-iro-contrast="more"`. Each style answers it at the end of
  `themes.css`, mixed from the theme's tokens as the reference does: `fg` to `fg-4` toward the extreme (dark `fg-4` at
  72 %, where the reference's 64 % fell under 4.5:1 on hovered fields), `line`, `line-strong`, `field` and
  `field-hover` away from the surface, and `edge` as strong as `line-strong`. Pictures and colors on fills don't
  change.
- **clean's blocks:** one on the style for its default brightness, and one with the other brightness's theme names, so
  a new theme of that brightness needs no block of its own. cobalt's blocks are its own (ADR-0020).
- `IroRoot` takes `font`, a CSS font-family list, and sets `--iro-font-ui` on the root. The app loads the font; a
  style's display face for titles stays.
- The Lab's columns get Contrast and Font pickers, and `UI_CONTRAST=more` runs the UI checks in high contrast.

## Options considered

- **The app sets the tokens:** works for the font, not for contrast, whose values differ by theme. Rejected for
  contrast; for the font, the prop is the same one line, named and typed.
- **A high-contrast theme per style:** doubles the themes and loses each theme's tint. Rejected.
- **Bundled fonts to pick from:** adds dependencies apps may not want. Rejected: the app imports the font it offers.

## Consequences

- `data-iro-contrast` is public (`web/modules.md` → Public surface).
- The contrast blocks override only the names above; a new text or border token that should follow high contrast is
  added to them too.
