# ADR-0005: The Design Lab finds its pages, and compares looks side by side

**Status:** Accepted
**Date:** 2026-12-24

## Context

The Design Lab is a small web app for seeing every component in every style, theme and accent, and example screens
built from the library. An app's own Lab, about 2,000 lines with pages registered by hand, let new components go
missing. iro-ui's Lab must show something new the moment it's added, and a template is only a fair test of the library
if it's built the way an app builds with it.

## Decision

- **The Lab is `web/lab/`**, a Vite app (`pnpm lab`, port 4400). It imports the library's source directly, so changes
  show with hot reload. It isn't part of the package.
- **Nothing is registered by hand.** Styles are found from `src/styles/*/index.css`, component pages from
  `src/components/**/*.lab.tsx`, templates from `lab/templates/*/<Name>.template.tsx` (`import.meta.glob`). A page's
  default export shows every variant, size and state, and it's named after its file; a template is named after its
  folder (`sign-in/` is "Sign in", `page=sign-in` in the URL).
- **Layout.** `lab/shell/` is the frame: `App`, `Header`, `Sidebar`, `ColumnHead`, the columns' looks, discovery and
  their CSS. `lab/pages/` holds the Lab's own pages (Tokens, Base, Motion, Effects, Icons), `lab/templates/<name>/` one
  example screen each, `lab/kit.css` the helpers component pages use. `lab/lab.css` only imports these files.
- **The frame** (header, sidebar, column headers) is drawn in clean and follows the system's light or dark; the
  header's sun/moon overrides it per browser, and picking the system's own scheme follows the system again. The frame's
  scheme never changes a column.
- **Columns:** each is an `IroRoot` with its own style, theme, accent, motion, contrast and font, up to four; the URL
  keeps them as comma lists.
- **Views:** the header's tabs pick **Components** or **Templates**. Both share the columns; the sidebar lists the
  view's pages, each view remembers its page, and the URL keeps the view.
- **Templates import only the public entries** (`src/index.ts`, `src/icons/index.ts`, `src/effects/index.ts`), and
  their CSS takes every value a style decides from `--iro-*` tokens. Biome fails on any other `src/` import in a
  template, and on `src/` importing `lab/`. Templates aren't exported; apps may copy their code.

## Options considered

- **Storybook:** a large dependency with its own config and conventions, for what about 100 lines of Vite do here.
- **A hand-written page list:** that is what lets components go missing.
- **Templates in a second app (`examples/`):** another Vite app and another set of pickers, for a view the Lab's columns
  already give.
- **Templates in the package (`iro-ui/templates`):** a public surface to keep stable for screens meant to change.
- **A neutral frame of its own:** one more look to keep up, when the library already has a plain one.

## Consequences

- **Easier:** a new component, style or template is in the Lab as soon as its files exist, and frame code has one home.
- **Harder:** Lab files must keep their one shape (a default-exported component) or they won't render; templates can't
  reach component internals, so a piece they lack is written in the template, or added as a component first.
- **Later:** a "View code" button reads a template's source (`?raw`); a playground is one more view.
- **Rules:** `.claude/rules/architecture/web/lab.md`.
