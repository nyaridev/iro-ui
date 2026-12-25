# ADR-0008: One icon set, drawn two ways on shared sizes

**Status:** Accepted
**Date:** 2026-12-24

## Context

Each app iro-ui is for has its own icons. One hand-drew about 140 line icons (24 px grid, round caps). Another uses about
60 filled icons from Phosphor. A third has about 20 small line icons and six chunky filled brand icons. The same idea (a
folder, a refresh) looks different in each. A set gathered from several sources also ends up with many sizes for the
same part (arrowheads from 3 to 6 units, five sizes of dot), so side by side some icons look smaller, thinner or more
crowded than others.

## Decision

- **One set, over 1,500 icons, named by what they show** (`cube`, `braces`, `chip-down`), not by what one app used
  them for. About 540 of them are brand marks.
- **One file per category** in `src/icons/set/` (arrows, status, files, media…). `all.ts` lists the categories in
  order, and the Lab's Icons page groups the set by them, so a new icon's file is also where people look for it.
- **Each icon is one geometry on a 24 px grid, split into parts by role:** `body` (closed outlines), `hole` (openings
  in the body), `cut` (detail lines on the body), `bold` (lines that stand alone), `slash` (a strike across the icon),
  and for a divided shape `split` (its dividers in the line drawing) and `pieces` (the shapes they leave in the solid
  one). From it come two drawings:
  - **line:** every part stroked at `--iro-icon-stroke`;
  - **solid:** the body filled, holes and cuts knocked out of it, bold lines stroked heavier. Both drawings always show
    the same picture.
  - A slash clears a gap around itself in both drawings (its own mask), so it stays readable across a filled body.
- **Shared sizes:** every icon is drawn on one set of sizes (`web/icons.md` → The sizes), and the shapes many icons share
  are in `src/icons/shapes.ts`, so they can't drift apart. Every outer corner is round.
- **Weights:** clean strokes at 1.8 and cobalt at 2. In the solid drawing, lines are 0.5 over that, and cuts and the
  body's outline 0.25 under it. Four variants, `normal`, `bold`, `fill` and `fill-bold`, are either drawing at a stroke
  of 1.75 or 2.25; an `Icon` takes one or shows its style's look, so `icon-stroke` sets both.
- **The style picks the drawing through tokens** (ADR-0002): `--iro-icon-line` and `--iro-icon-solid` are the
  `display` of each drawing. clean shows the solid drawing and cobalt the line one; `variant` picks either. No code looks at
  the style.
- **A third entry, `iro-ui/icons`,** exports each icon as plain data (`FolderIcon`: its name and both drawings as SVG
  markup), so apps bundle only the icons they import and non-React apps can use them. React apps draw one with
  `<Icon icon={FolderIcon} />` from `iro-ui`. The solid drawing's mask needs an id unique on the page; it's written as
  `__ID__` in the markup and `Icon` fills it in.
- **The components' own glyphs** (check, close, chevrons, status icons) are icons from the set.

## Options considered

- **Phosphor's fill set:** polished and quick, but not ours, and the two drawings would show different pictures for
  the same name.
- **Two hand-drawn sets:** the most freedom for each look, but twice the drawing, and the sets would drift apart.
- **A name prop with a lookup table** (`<Icon name="folder" />`): shorter to write, but every app would bundle every
  icon. `allIcons` is exported for the few places that need a lookup.
- **A heavier weight** (2.5, and 3 in the solid drawing): at 16 px a folder's plus and a gear's center fill in.

## Consequences

- **Easier:** any app gets the same icons in its style's look, and a new icon starts from sizes already decided.
- **Harder:** a new icon needs its parts sorted by role, and both drawings checked in the Lab.
- **Public surface:** the `iro-ui/icons` path and its exports, `Icon` and its variants, and the tokens `icon-line`,
  `icon-solid`, `icon-stroke`.
- **Rules:** `.agents/rules/architecture/web/icons.md` and the `icon-design` skill, `web/components.md` (icons in
  components).
