# Architecture

iro-ui is a component library with swappable styles (clean, cobalt): **`web/`**, the React package, where styles
are CSS files of `--iro-*` values, components read only those values, and Base UI supplies the behavior; and
**`rune/`**, the same components for Rust apps on Rune, drawn from the web CSS (ADR-0024).

## Shape

```text
web/                   the React package
├─ src/                the library: styles, components, effects, icons, the editor
├─ lab/                the Design Lab
├─ tests/, scripts/    the checks
└─ dist/               the built package, rebuilt only for releases (ADR-0004)
rune/                  the Rust crates (a Cargo workspace)
├─ style/              iro-style: the web CSS as data, and the cascade that reads it
├─ ui/                 iro-ui: the components for Rune
└─ lab/                the Rune Design Lab
scripts/               sync-rune.ts: brings the web CSS, icons and fonts to rune/
docs/                  adopting-web.md, adopting-rune.md; adr/ (this overview and the decisions)
start-web.bat          opens the Design Lab
start-rune.bat         syncs and opens the Rune Design Lab
assets/brand/          the README plaque and the app icon
```

What each part of `web/` holds and may import is in
[`web/modules.md`](../../.agents/rules/architecture/web/modules.md).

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
| [0024](0024-rune-crates-read-the-web-css.md) | Rune crates read the web CSS | Accepted |
| [0025](0025-rune-shaders.md) | Native shaders in the Rune Lab | Accepted |
| [0026](0026-rune-feedback-has-its-own-look.md) | Rune's feedback has its own look | Accepted |

## Milestones

| Milestone | Goal | Status |
|---|---|---|
| M0 | Project setup and scaffolding: the package, build, Design Lab, checks, decisions and rules | done |
| M1 | clean style: the default look, its themes and accents, and every component shaped for it | done |
| M2 | cobalt style: the reference's look, its themes and accents, and its controls in iro-ui | done |

The Rune crates are a track of their own (ADR-0024):

| Milestone | Goal | Status |
|---|---|---|
| R1 | The sync, the cascade, every icon, the Rune Lab, and Button, Switch, TextField and Select | done |
| R2 | Every everyday component: controls, menus, dialogs, display, layout, navigation and dates | done |
| R3 | Tables, charts, chat and media | planned |
| R4 | Effects: feedback, window effects and the backdrop | planned |

### Later

- An app that offers both styles bundles the component CSS twice (about 15 kB), because each style's `index.css`
  imports `components.css`. A shared `iro-ui/components.css` import would fix it at the cost of a second import line.
- Moving the other apps onto iro-ui: separate tasks in those apps (ADR-0015).
- Bigger pieces, each worth its own decision when an app needs it: a workflow canvas (nodes and edges with pan and
  zoom), heatmap and scatter charts, long lists that render only what's on screen, lists reordered by dragging, a
  kanban board, and right-to-left text across every component.

## Rules

`.agents/rules/architecture/`:

- `overview.md`: where top-level things go, how a component is changed, versions (read for every task).
- `web/modules.md`: the web package's modules, where new things go and its public surface (`web/**`).
- `web/code-organization.md`: file size, section order and dividers for `web/src/`, `lab/`, `scripts/`, `tests/`.
- `web/components.md`: how a component is built and added (`web/src/components/**`).
- `web/styles.md`: the token contract and how to add a style, theme, accent or token (`web/src/styles/**`).
- `web/clean.md`: what makes clean clean, how it moves, and its files (`web/src/styles/clean/**`).
- `web/icons.md`: the icon set's sizes, weights and how to add an icon (`web/src/icons/**`).
- `web/lab.md`: the Design Lab's layout, imports and how to add a Lab page, template or frame feature (`web/lab/**`).
- `web/ui-checks.md`: the promises and the checkers (`web/src/components/**`, `web/lab/**`, `web/tests/ui/**`).
- `rune.md`: how the Rune crates follow the web, and how a component comes over (`rune/**`, `scripts/**`).
