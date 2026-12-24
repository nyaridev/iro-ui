---
paths:
  - "web/src/styles/clean/**"
---

# The clean style

White, quiet and modern, the default for Nari's desktop apps. Its reference is a light macOS app window: hairlines, gray
text, one near-black pill button, fine line icons, a soft gray behind what's picked, and a tiny sky-blue dot.

## What makes it clean

1. **Few edges.** White on white, parted by space first, a `--iro-line` hairline second, a shadow only when something
   floats. Never an edge and a fill and a shadow on one part.
2. **Gray ranks, not weight or size.** Titles `--iro-fg`, text `--iro-fg-2`, secondary `--iro-fg-3`, captions and icons
   at rest `--iro-fg-4`. Weights: 400 for text, 450 for controls, 500 for titles and emphasis, 600 only at 20 px and up,
   with `letter-spacing: -0.015em`. Never capitals or wide tracking.
3. **One graphite thing per view:** the primary button, a checked box, a filled track. Everything else is gray.
4. **Color only says something.** `--clean-dot` marks what's new, live or unread; `--iro-focus` rings what has the
   keyboard, and a focused field's edge and glow take the accent; status colors tell a status, on its icon or a small
   mark. Never color a surface, a heading or a large area.
5. **Corners nest.** An inner corner is the outer one less the padding between them:
   `calc(var(--iro-radius-lg) - var(--iro-space-1))`. Text buttons, badges, chips and tracks are pills, a
   button's corner growing no further than `--clean-pill` (a tall one is a rounded box); rows and fields 8 px; menus and
   small cards 12; panels and dialogs 16.
6. **Dense but calm.** 13 px text, 28 to 32 px controls, rows 30 px; the calm comes from the space between groups.
7. **Dots are the one ornament.** `--clean-dots`, faded out by a mask, behind what's empty or waiting: a wide, faint field
   with no edge to see. Never behind text people read; only an empty state's fades out behind its few words.
8. **Dark isn't the negative.** Each layer is lighter than the one below; floating ones have a thin light along the top.
   `oled` is dark on true black: a rule for dark names both themes. Mix a faint opaque tint into `--clean-base`, never
   `--iro-bg`: a few percent into black is still black.

## How it moves

- **Quick in, slow out.** A hover or highlight shows at once (`0s` or `--iro-dur-fast`) and leaves over `--iro-dur` or
  `--iro-dur-slow`: the resting rule holds the slow transition, the lit one the quick.
- **Arrivals come into focus:** from a `blur(calc(6px * var(--iro-travel)))`, a little smaller or lower, to sharp. The
  blur ends first, the place settles last. Exits take half the time and move half as far.
- **Nothing bounces.** `--iro-ease` for responses, `--iro-ease-pop` for arrivals and parts that slide (it barely passes
  its place). `--iro-ease-bounce` only for a reward (a like, a finished task).
- **What changes place slides there:** a picked mark, a thumb, a height. What changes meaning crossfades.
- **Lists arrive in order** with `--iro-stagger`, eight items at most.
- Everything follows the motion modes: movement and blur times `--iro-travel`, sliding durations times `--iro-move`.

## Where it's written

- A value: `tokens.css`, and `themes.css` for dark. Shared by several components but not in the contract: `--clean-*` at
  the top of `tokens.css`.
- What a value can't say: `components/<name>.css`, one file per component, imported by `components.css` into
  `iro.flourish`, so it wins over the shared CSS without `!important`. Every selector starts with
  `[data-iro-style="clean"]`. It may change layout and sizes, which other styles' `flourish.css` may not (ADR-0021).
- The rules for component CSS hold there too (`components.md`): tokens for colors and timings, container queries,
  24 px targets, a visible focus ring, nothing hover-only on touch.
- Normal contrast keeps text at 4.5:1. Hairline edges of fields and toggles reach 3:1 in high contrast only.
