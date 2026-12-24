# Architecture

iro-ui is Nari's component library with swappable styles (clean, cobalt): **`web/`**, the React package, where styles
are CSS files of `--iro-*` values, components read only those values, and Base UI supplies the behavior.

## Shape

```text
web/                   the React package (paths below in Shape and Modules are inside web/)
docs/                  adopting-web.md; adr/ (this overview and the decisions)
start-web.bat          opens the Design Lab
assets/brand/          the README plaque and the app icon
```

### web/

```text
src/
├─ styles/<style>/     one style: tokens, themes, accents, fonts, its component files (clean, cobalt)
├─ styles/contract.ts  the token names every style defines
├─ root/               IroRoot: data-iro-* attributes and the layer floating parts portal into
├─ components/<name>/  one component: <Name>.tsx, <name>.css, <Name>.lab.tsx, tests
├─ components/shared/  internal helpers: cx(), the small glyphs, popup.css (floating surfaces and option rows)
├─ components/chart/   internal chart parts: tick math, paths, the frame, legend, readout, data table (ADR-0009)
├─ components.css      imports every component's CSS; each style's index.css imports it
├─ base.css            scrollbars, selection, focus ring, the motion `off` switch (iro.base layer)
├─ motion.css          motion modes: `data-iro-motion` turns any style's motion tokens down
├─ animations.css      shared animations: `data-iro-animate`, `data-iro-shine`
├─ effects/            iro-ui/effects: the backdrop, window effects, feedback (ADR-0007)
├─ icons/              iro-ui/icons: the icon set (ADR-0008)
├─ editor/             iro-ui/editor: SyntaxEditor on CodeMirror (ADR-0019)
├─ tailwind.css        bridge for Tailwind apps
└─ index.ts            the public API: the main entry apps import
lab/                   Design Lab (Vite, `pnpm lab`, ADR-0005): shell/ the clean frame, pages/ its own pages,
                       templates/ example screens; every component in every style, up to four side by side
tests/                 contract, API snapshot and tooling tests; visual/ (Playwright screenshots); ui/ (UI checks)
scripts/               repo checks (check-size.ts, check-css.ts)
dist/                  the built package, rebuilt only for releases (ADR-0004)
```

## Modules (web/)

| Module | Owns | May depend on |
|---|---|---|
| `src/styles/<style>/` | one style's raw values, themes, accents, fonts, component files | its `@fontsource-variable` fonts |
| `src/styles/contract.ts` | the list of `--iro-*` names | nothing |
| `src/root/` | `IroRoot`, the portal container | React |
| `src/components/<name>/` | one component's markup, behavior and CSS | React, Base UI, `src/root/`, `src/effects/`, `components/shared/`, other components' `<Name>.tsx` and helpers |
| `src/components/shared/` | internal helpers (`cx`, glyphs); never exported | React, `src/icons/`, `components/icon/` |
| `src/components/chart/` | the charts' shared parts (ADR-0009); never exported | React, `components/shared/` |
| `src/components.css` | the list of component CSS files | `src/root/`, `src/components/` |
| `src/base.css`, `src/motion.css`, `src/animations.css` | base styles, motion modes, shared animations (ADR-0006) | the contract |
| `src/effects/` | `iro-ui/effects`: the backdrop (`backdrop/`: shader runner, liquid, GLSL layers, pointer tracking), window effects in close and open pairs (`window/`), feedback (`feedback/`), `motionOf`, and their CSS (ADR-0007, ADR-0014, ADR-0022) | the DOM only, no React |
| `src/icons/` | `iro-ui/icons`: the icon set and its builder (ADR-0008) | nothing |
| `src/editor/` | `iro-ui/editor`: `SyntaxEditor` (ADR-0019) | `src/components/`, CodeMirror |
| `src/index.ts` | re-exports of the public API | everything in `src/` but `src/editor/` |
| `src/tailwind.css` | Tailwind names for the tokens | the contract |
| `lab/shell/`, `lab/pages/` | the Design Lab's frame and its own pages (ADR-0005) | anything in `src/` |
| `lab/templates/` | example screens built like an app would build them | `src/index.ts`, `src/icons/index.ts`, `src/effects/index.ts` only |
| `tests/`, `scripts/` | checks | `src/`, `scripts/`, Node |

Nothing in `src/` imports from `lab/`, `tests/` or `scripts/`.

## Decisions

| ADR | Title | Status |
|---|---|---|
| [0001](0001-one-package-css-first.md) | One package, CSS-first | Accepted |
| [0002](0002-two-styles-each-a-token-set.md) | Two styles, each a complete token set | Accepted |
| [0003](0003-base-ui-for-behavior.md) | Base UI for behavior | Accepted |
| [0004](0004-releases.md) | Releases are tags that carry their build, and the version stays 1.x | Accepted |
| [0005](0005-design-lab.md) | The Design Lab finds its pages, and compares looks side by side | Accepted |
| [0006](0006-motion-modes-and-shared-base.md) | Motion modes, shared animations and a base layer | Accepted |
| [0007](0007-effects-entry.md) | Effects as a second entry, `iro-ui/effects` | Accepted |
| [0008](0008-icons.md) | One icon set, drawn two ways on shared sizes | Accepted |
| [0009](0009-charts.md) | Charts drawn in SVG, with their own colors | Accepted |
| [0010](0010-chat.md) | Chat parts that know nothing of where the words come from | Accepted |
| [0011](0011-tree-keyboard.md) | Trees get their keys by hand | Accepted |
| [0012](0012-what-iro-ui-promises.md) | What iro-ui promises: readable, accessible, in every current browser, from phones up | Accepted |
| [0013](0013-ui-checks.md) | Two checkers prove the promises | Accepted |
| [0014](0014-backdrop-layers-on-the-gpu.md) | The backdrop's layers draw on the GPU | Accepted |
| [0015](0015-cobalt-follows-a-reference.md) | cobalt follows a reference app, and iro-ui holds every control it has | Accepted |
| [0016](0016-rates-keep-their-own-input.md) | A rate field keeps its own input | Accepted |
| [0017](0017-picture-tools-handle-their-own-gestures.md) | Picture tools handle their own pointer and keys | Accepted |
| [0018](0018-contrast-and-font-are-root-settings.md) | High contrast and the UI font are root settings | Accepted |
| [0019](0019-the-prompt-editor-runs-on-codemirror.md) | The prompt editor runs on CodeMirror, in its own entry | Accepted |
| [0020](0020-cobalt-keeps-its-promises-in-high-contrast.md) | cobalt keeps the contrast promises in high contrast | Accepted |
| [0021](0021-styles-shape-their-components.md) | A style may shape each component in a file of its own | Accepted |
| [0022](0022-window-effects-play-on-a-picture.md) | Window effects close and open in pairs, played on a picture of the window | Accepted |
| [0023](0023-a-look-changes-in-one-frame.md) | A look changes in one frame | Accepted |

## Milestones

| Milestone | Goal | Status |
|---|---|---|
| M0 | Project setup and scaffolding: the package, build, Design Lab, checks, decisions and rules | done |
| M1 | clean style: the default look, its themes and accents, and every component shaped for it | done |
| M2 | cobalt style: the reference's look, its themes and accents, and its controls in iro-ui | done |

### Later

- An app that offers both styles bundles the component CSS twice (about 15 kB), because each style's `index.css`
  imports `components.css`. A shared `iro-ui/components.css` import would fix it at the cost of a second import line.
- Moving Nari's other apps onto iro-ui: separate tasks in those apps (ADR-0015).
- Bigger pieces, each worth its own decision when an app needs it: a workflow canvas (nodes and edges with pan and
  zoom), heatmap and scatter charts, long lists that render only what's on screen, lists reordered by dragging, a
  kanban board, and right-to-left text across every component.

## Rules

`.claude/rules/architecture/`:

- `overview.md`: where top-level things go, how a component is changed, versions (always loaded).
- `web/modules.md`: the web package's modules, where new things go and its public surface (`web/**`).
- `web/code-organization.md`: file size, section order and dividers for `web/src/`, `lab/`, `scripts/`, `tests/`.
- `web/components.md`: how a component is built and added (`web/src/components/**`).
- `web/styles.md`: the token contract and how to add a style, theme, accent or token (`web/src/styles/**`).
- `web/clean.md`: what makes clean clean, how it moves, and its files (`web/src/styles/clean/**`).
- `web/icons.md`: the icon set's sizes, weights and how to add an icon (`web/src/icons/**`).
- `web/lab.md`: the Design Lab's layout, imports and how to add a Lab page, template or frame feature (`web/lab/**`).
- `web/ui-checks.md`: the promises and the checkers (`web/src/components/**`, `web/lab/**`, `web/tests/ui/**`).
