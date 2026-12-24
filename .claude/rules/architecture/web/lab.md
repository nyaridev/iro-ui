---
paths:
  - "web/lab/**"
  - "web/src/components/**/*.lab.tsx"
---

# The Design Lab

## Layout

| Path | Holds |
|---|---|
| `lab/main.tsx`, `index.html`, `vite.config.ts` | the entry |
| `lab/lab.css` | only `@import`s: the shell's CSS, `kit.css`, each page's CSS, each template's CSS |
| `lab/kit.css` | helpers component pages and templates may use (`lab-row`, `lab-stack`, `lab-hint`…) |
| `lab/shell/` | the frame: `App.tsx`, `Header.tsx`, `Sidebar.tsx`, `ColumnHead.tsx`, `FullscreenBar.tsx`, `useFullscreen.ts`, `looks.ts`, `scheme.ts`, `closedSections.ts`, `timing.ts`, `glide.ts`, `mirror.ts` and `twin.ts` (what you do in one column happens in the others), `discover.ts`, `groups.ts`, and a CSS file per part |
| `lab/pages/` | the Lab's own pages: `<Name>Page.tsx`, and `<name>.css` when it needs one |
| `lab/templates/<name>/` | one example screen: `<Name>.template.tsx` and `<name>.css` |
| `lab/templates/Harbor.tsx`, `harbor.css` | what the screens of Harbor, the made-up product, share: its mark and a deploy's route line |
| `lab/templates/KilnLane.tsx`, `kilnOrders.ts` | the mark of Kiln Lane, the made-up pottery studio, and its shop's orders (Orders and Inbox show the same ones) |
| `lab/templates/shop/` (`data.ts`, `cart.ts`, `pots.ts`) | the shop's pieces, cart and drawn pots, which Checkout and Order tracking show too |
| `lab/templates/calendar/` (`company.ts`, `PromptCorner.tsx`) | the people, scenes and dates of Tin Moon, the made-up theatre company, and its planner's top bar, which Notes and Contacts show too |
| `lab/templates/link.css` | `tpl-link`, the look of a link in a template's text or facts |
| `lab/templates/glide.ts`, `glide.css` | how templates answer a click: the smooth scroll, the arrival of what it swapped in, the tint that slides to a picked row |
| `lab/templates/harborPhoto.ts`, `potPhoto.ts` | the drawn photos templates show, so the Lab ships no image files |
| `src/components/<name>/<Name>.lab.tsx` | a component's page, next to the component |

## Imports

- `lab/shell/` and `lab/pages/` may import anything in `src/`.
- Templates import only the public entries: `src/index.ts`, `src/icons/index.ts`, `src/effects/index.ts`. Biome
  fails on anything else.
- Component pages (`*.lab.tsx`) import their component and its neighbours, never `lab/`.
- Demos are as wide as a phone allows: `maxWidth`, never a fixed `width`, so every page fits 320 px.
- An element that opens an overlay carries `data-lab-state` (`"click"`, `"hover"` or `"contextmenu"`), or a wrapper
  around it does when the component keeps its trigger inside, so the UI checks open it (`ui-checks.md`).

## The frame

- The frame is drawn in clean, the style pages open in too (`DEFAULT_STYLE` in `shell/looks.ts`). Its light or dark
  comes from `shell/scheme.ts`, never from a column.
- The frame's parts are IroRoots beside the columns, never around them: a style's component rules (clean's
  `components/`, a `flourish.css`) reach every root inside it.
- Each column is its own IroRoot; nothing in a page reads another column's look.
- What's done in one column is repeated in the others (`mirror.ts`), on the element at the same place (`twin.ts`). So a page
  draws the same elements in every style, and starts the same each time: no random or clock-made content. A check for a
  press outside uses `event.composedPath()`, never `contains(event.target)`: the path holds every column's twin.
- With two columns or more, a column's popups, dialogs and toasts stay inside it (`columns.css`).
- The page really resizes with the sidebar and into fullscreen, laid out on every frame: it never jumps to a size and
  slides after. So a page must be quick to lay out (a few milliseconds in four columns), or draw only what's near.
- In fullscreen (`useFullscreen.ts`) a column scrolls by itself, outside `.lab-stage`. A template finds its scroller with
  `scrollIntoView`, never by the stage's class, and calls `preventDefault` on an Escape or an arrow key it uses.
- The sidebar's rows all stay in the page and fold away (`data-gone`) when they aren't wanted; never leave them out, or
  the list jumps.
- A page is drawn right after the click that picks it, so the sidebar answers at once: `.lab-stage` is `aria-busy` until
  then, and tests wait for that.
- Lab CSS goes in the file of the part it styles, never in `lab.css` itself. Colors, fonts, radii, shadows and
  motion come from `--iro-*` tokens.
- Per-browser preferences (sidebar, scheme) use `localStorage` inside `try`/`catch`; the view and the looks go in the
  URL.

## How to add a Lab page

1. Create `lab/pages/<Name>Page.tsx`: a `<section className="lab-page">` with an `h2`.
2. Put its CSS in `lab/pages/<name>.css` and import it from `lab/lab.css`.
3. Add it to `LAB_PAGES` in `lab/shell/App.tsx`.
4. A page of thousands of elements opens with its first screen and brings the rest in piece by piece, a few per frame
   and animated, each piece holding its size until then. What's out of sight waits (`useNear`). It carries
   `data-lab-busy` until it's done: tests wait for that. `IconShelf` does all of it.

## How to add a template

1. Create `lab/templates/<kebab-name>/<Name>.template.tsx` whose default export is the whole screen, built from the
   public entries. The Lab finds it.
2. Put its CSS in `<kebab-name>.css` (classes `tpl-<name>-*`) and import it from `lab/lab.css`.
3. Add its folder's name to a section in `TEMPLATE_GROUPS` (`lab/shell/groups.ts`), by what the screen is for; until
   then the sidebar shows it under "Other".
4. Check it in every style and theme, in one column and in two, then offer to update the screenshots
   (ask first).

## What a template must be

- **It passes for the real thing.** Someone who uses such a page or app every day finds what they expect, where they
  expect it. A clever idea never stands in for the usual way: a shop sells from a clear grid of products.
- **Every element earns its place.** For each control and line of text, say who needs it and when. What most people never
  need goes away, or behind a Filters button, a menu or a details panel. Never ask for what the page can know itself (the
  time zone).
- **Clicks glide, the same way in every template,** as fast as the Lab's sidebar (`dur`). A click that scrolls uses
  `glideTo` or `pace` (`lab/templates/glide.ts`). What a click swaps in (a page, a record, a view, a filter's results)
  has `tpl-turn` and a `key` of what it shows; a list to pick from has `tpl-slides`, whose tint slides to the picked row
  (`glide.css`). Typing in a search moves nothing. A page of figures whose charts draw themselves needs no `tpl-turn`.
- **Two rows that light up are 4px apart** (`--iro-space-1`), so their fills never touch; `ListItem`s bring their own room.
- **A site page's header sticks:** `top: var(--lab-head, 0px)`, the height of the Lab's own pickers above it, and the
  parts it links to clear both with `scroll-margin-top`.
- **A screen that fills the window,** with parts that scroll on their own, has `max-height: var(--lab-room, 100dvh)`: the
  room under the Lab's pickers, which its column fills anyway.
- **Pointing is steady.** A highlight never flickers or jumps back between two rows, and nothing moves under the pointer.

## How to add a frame feature

- A header control goes in `shell/Header.tsx`, a column control in `shell/ColumnHead.tsx`.
- State the URL keeps goes through `shell/looks.ts`; a per-browser preference gets its own small module, like
  `shell/scheme.ts`.
