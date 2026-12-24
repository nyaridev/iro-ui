---
paths:
  - "web/**"
---

# The web library's modules

The web library is one React package in `web/`. Styles are CSS files of `--iro-*` values, components read only those
values, and Base UI supplies the behavior. Paths below are inside `web/`.

## Modules

| Module | May depend on |
|---|---|
| `src/styles/<style>/` | its `@fontsource-variable` fonts |
| `src/styles/contract.ts` | nothing |
| `src/root/` | React |
| `src/components/<name>/` | React, `@base-ui/react`, `src/root/`, `src/effects/`, `src/icons/`, `src/components/shared/`, another component's `<Name>.tsx` and its helpers (`select/options.ts`) |
| `src/components/shared/` | React, `src/icons/`, `src/components/icon/` |
| `src/components/chart/` | React, `src/components/shared/` (the charts' shared parts, ADR-0009; never exported) |
| `src/components/syntax-editor/` | what a component may, and `@codemirror/*` (ADR-0019); exported only from `src/editor/` |
| `src/editor/` | `src/components/syntax-editor/` (the `iro-ui/editor` entry) |
| `src/base.css`, `src/motion.css`, `src/animations.css` | the contract's tokens |
| `src/effects/` | the DOM and the contract's tokens; never React |
| `src/icons/` | nothing: plain strings |
| `src/components.css` | the component CSS files |
| `src/index.ts`, `src/tailwind.css` | anything in `src/` |
| `lab/shell/`, `lab/pages/` | anything in `src/` |
| `lab/templates/` | only `src/index.ts`, `src/icons/index.ts`, `src/effects/index.ts` (Biome enforces it) |
| `tests/`, `scripts/` | `src/`, `scripts/`, Node |
| `tests/ui/measure/` | nothing: plain functions that run in the page |

- Nothing in `src/` imports from `lab/`, `tests/` or `scripts/`.
- Apps import only `iro-ui`, `iro-ui/effects`, `iro-ui/icons`, `iro-ui/editor`, `iro-ui/styles/<name>.css` and
  `iro-ui/tailwind.css`. Export components from `src/index.ts`, effects from `src/effects/index.ts`, icons from
  `src/icons/index.ts`, and the prompt editor from `src/editor/index.ts` (never from `src/index.ts`, so CodeMirror
  stays optional).

## Where new things go

| New thing | Goes in | Recipe |
|---|---|---|
| A component | `src/components/<kebab-name>/` + a line in `src/components.css` | `components.md` → How to add a component |
| A chart | `src/components/<kebab-name>/`, built on `src/components/chart/` | `components.md` → Charts |
| A style | `src/styles/<name>/` | `styles.md` → How to add a style |
| A theme or accent | the style's `themes.css` / `accents.css` | `styles.md` |
| A token | `src/styles/contract.ts` + every style | `styles.md` → How to add a token |
| A shared animation | `src/animations.css`, as a `data-iro-animate` value | `components.md` → Motion |
| A base style (scrollbars, selection) | `src/base.css` | — |
| An icon | `src/icons/set/<category>.ts`: its parts by role (`body`, `hole`, `cut`, `split`, `pieces`, `bold`, `slash`) on the 24 px grid, or a brand's `mark` in `brands-<kind>.ts`; check both drawings on the Lab's Icons page. A new category is a new file, listed in `all.ts` and exported from `index.ts` | `icons.md` → Adding or fixing an icon |
| A window effect | `src/effects/window/<name>.ts`: a `closeX`/`openX(node, options)` pair inside `transition()` from `state.ts`, drawing the window's picture with `surface.ts`: `shaded()` for one fragment shader, `played()` for geometry of its own. Shared GLSL is in `glsl.ts` and `../noise.ts`, what flies off in `sparks.ts`. Its options in `options.ts` (with `speed`), exports in `src/effects/index.ts`, buttons on the Lab's Effects page. Never a duration of 700 ms: checks take it for the picture's time limit | ADR-0022 |
| A feedback effect | `src/effects/feedback/<name>.ts` on `animate()` from `animate.ts` (follows `motionOf`, takes `speed`, keeps a window's movement to a few pixels with `within`, adds parts with `addPart`) and `light.ts` (light on its edge and a sheen across it), its options in `options.ts`, an export in `src/effects/index.ts`, a button on the Lab's Effects page | ADR-0007 |
| A backdrop layer | `src/effects/backdrop/glsl/<name>.ts` (a `Layer`: its GLSL function, settings with defaults and ranges, and colors), listed in `src/effects/backdrop/layers.ts`, its options type in `options.ts` (an option of `BackdropOptions`, so a prop of `Backdrop`), a demo on the Lab's Effects page | ADR-0014 |
| A Lab page for a component | `<Name>.lab.tsx` next to it | `components.md` |
| A Lab page of its own (Tokens, Icons…) | `lab/pages/` | `lab.md` → How to add a Lab page |
| An example screen | `lab/templates/<name>/` | `lab.md` → How to add a template |
| A Lab frame feature (header, sidebar, columns) | `lab/shell/` | `lab.md` → How to add a frame feature |
| A repo check | `scripts/` + a test in `tests/` | — |
| A static CSS rule | `scripts/check-css.ts` + a case in `tests/check-css.test.ts` | `ui-checks.md` |
| A check on what the Lab renders | `tests/ui/measure/<area>.ts`, called from that area's spec | `ui-checks.md` |

A component only one app uses stays in that app, except those of cobalt's reference app: every control it has comes
into iro-ui under a generic name, and cobalt matches its look (ADR-0015). A value cobalt needs that the shared CSS
doesn't have becomes a contract token, and clean sets the value it wants. A bug found in a reference control is fixed
in iro-ui, never copied.

## Public surface

- Public: `src/index.ts`, `src/effects/index.ts`, `src/icons/index.ts` and `src/editor/index.ts` exports and their
  props (icon names included), `--iro-*` names (tokens and hooks), `data-iro-*` attributes and values (`style`, `theme`, `accent`,
  `motion`, `contrast`, `switching`, `animate`, `shine`, `scroll`, and the `reveal` state effects set), the `iro-ui/effects`, `iro-ui/icons`
  `iro-ui/editor` and `iro-ui/styles/*` paths. Class names and file paths are internal.
- The major stays 1 (ADR-0004). Adding is a minor version, and so is renaming or removing: its changelog line starts
  with `Breaking:` and says how apps update. Keep the old name as an alias for at least one minor first (a dev-only
  `console.warn` for props and exports, `--iro-old: var(--iro-new)` for tokens).
- Every public change gets a line under `## Unreleased` in `CHANGELOG.md`.
