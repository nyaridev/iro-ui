---
paths:
  - "web/src/icons/**"
  - "web/src/components/icon/**"
  - "web/lab/pages/IconsPage.tsx"
---

# Icons

The set's design, its sizes and its weights are ADR-0008. The `icon-design` skill (`.claude/skills/icon-design/`) covers choosing a symbol, drawing
it and judging it by eye. Read it before drawing or fixing an icon. Where the two differ, this file wins.

## What the skill needs to know here

- **The host set is ours:** `src/icons/set/`. Look there for the concept first. Never add an icon package or copy
  another set's paths.
- **The source is the parts, not an SVG file:** `body`, `hole`, `cut`, `split`, `pieces`, `bold` and `slash` on the 24 px
  grid, one geometry for both drawings.
- **Every outer corner is round, also where a shape is divided.** A line that ends on the body's outline (a calendar's
  divider) is a `split`, and `pieces` draws what it leaves for the solid drawing: closed shapes 4 units apart (`block` for
  frames). A `cut` or `slash` that reaches the edge leaves square corners, so an "off" icon draws its two sides as open
  lines that end round beside `STRIKE`. No second master for 16 px and no hand-drawn filled variant: when one drawing fails, change
  the parts until both read.
- **Stroke, caps and color come from the builder and the style** (`--iro-icon-stroke`), so the skill's default weights
  don't apply. Judge an icon in all four variants (`normal`, `bold`, `fill`, `fill-bold`; the Lab's Icons page shows them
  side by side), drawing for the boldest: never set a `stroke-width` in a part, and draw dots with `dot`, so they follow
  the weight.

## The sizes

Every icon is drawn on these (ADR-0008), in units of the 24 px grid, measured on the middle of the line. What several
icons share comes from `src/icons/shapes.ts`.

| Part | Size |
|---|---|
| Round icon | radius 9 (`DISC`) |
| Wide icon | 18 × 15 (`FRAME`) |
| Square icon | 17 × 17 |
| Tall icon | 14 × 18 |
| Corners | 3 on the outside, 1.5 on parts inside or tiles, 0.5 where a frame is divided |
| Arrowhead and chevron arms | 5.5 alone, 4.5 with a tray, door or turn, 3.25 in a pair or beside bars, 2.75 inside a shape |
| Corner arrowhead (expand, external link) | legs of 6.25; 5.25 on a circular arrow |
| Plus, minus, cross, check inside or beside a shape | `plus`, `minus`, `cross`, `check` |
| Dots | 1.25 inside a shape, 1.75 alone or as a hole (in `bold`; they follow the weight) |
| "Off" strike | `STRIKE` |

- Lines that don't touch are at least 3.75 apart, 3.5 between details inside a shape. Closer, they run together at 16 px:
  drop a detail instead.
- Parts that touch share one edge. A `bold` line is thicker than the body's outline in the solid drawing, so one that runs
  along the body (a book's pages, a folder's back) steps out where they meet: draw it in `body` or `pieces` with
  `fill="none"`, or make the filled shape 0.375 larger there in `pieces` (a note's head at its stem). A line that starts
  on an outline starts on its middle, never inside it.
- A shape too small to stay open as an outline (`hole` under radius 2.5) is a `dot`.
- Leave a size only when the subject can't be drawn on it, and say why in a comment.

## Families, and what goes wrong

- **A family shares its base and its badge's place:** `file-…`, `folder-…`, `user-…`, `mail-…`, `calendar-…`. Simple
  marks (`plus`, `check`, `up`…) go inside the shape or beside it, objects (`BADGE_…`) at the lower right with the shape
  opened around them. The base keeps what makes it recognizable: a page its fold, mail its flap.
- **"Off"** is `STRIKE` when both halves still read, otherwise `cross` at the lower right with the shape opened about
  7.25 around it.
- **Judge the fill by its silhouette at 16 px.** Two dots and a line become a face, three loose blocks stop being one
  object, and a level or a share must not swap light and dark. Keep one telling detail as a `cut` or its own piece.
- **Look for its double:** compare a new icon with the whole set, in `fill` at 16 px, before keeping it. An icon that
  can't be told apart or read at 16 px in all four variants is left out.

## Brand marks

The `brands-….ts` files hold other companies' marks, one file per kind (social, code, cloud…). The sizes and variants above
aren't for them: a mark keeps its own proportions, so it's one silhouette, the same in all four variants.

- Build one with `mark(name, shape, cut, top)`, from `solid` (a filled path) and `stroke` (a line with a width of its own).
  One color, no gradient.
- It's the brand's current symbol, not its wordmark, unless the letters are the symbol.
- Round marks run from 2 to 22, square tiles from 2.5 to 21.5, the rest fill 2 to 22 on their longer side, centered.
- Gaps and lines are at least 1 unit wide. Merge or drop smaller details so the mark reads at 16 px.
- Draw it from its geometry and compare it with a picture of the real mark, laid over it. A mark that comes out wrong is left
  out: a wrong logo is worse than a missing one.
- The name is the brand's (`vs-code`, `google-drive`), starting with a letter (`one-password`). It ends in `-logo` only when
  the word also names a thing the set has or would draw (`apple-logo`, `target-logo`, `x-logo`).

## Adding or fixing an icon

1. Edit its category in `src/icons/set/`, then look at it on the Lab's Icons page beside its neighbors, small and
   large, in light and dark.
2. A new icon is a public export: `modules.md` → Public surface.

The skill's `gallery` command refuses our solid drawings (masks) and line drawings (a class): use the Icons page.

## Updating the skill

It's an unedited copy of `skills/icon-design/` from https://github.com/Jaksenc/icon-design (MIT), v0.2.0, commit
`da41f91`, with that repo's `LICENSE` and without its tests and its Codex file (`agents/`). To update, read the new
version, copy it over and change the version here. What's specific to iro-ui goes in this file, never in the copy.
