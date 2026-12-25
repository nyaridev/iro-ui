# The web library's modules

The web library is one React package in `web/`. Styles are CSS files of `--iro-*` values, components read only those
values, and Base UI supplies the behavior. Paths below are inside `web/`.

## Modules

| Module | Holds | May depend on |
|---|---|---|
| `src/index.ts` | the public API, the main entry apps import | anything in `src/` but `src/editor/` |
| `src/styles/<style>/` | one style's values, themes, accents and fonts, and how it shapes each component in its `components/` (ADR-0002, ADR-0021) | its `@fontsource-variable` fonts |
| `src/styles/contract.ts` | every `--iro-*` token name, with what it's for | nothing |
| `src/root/` | `IroRoot`, which sets style, theme, accent and motion on a subtree; `useIroLayer()`, where popups portal | React |
| `src/components/<name>/` | one component: `<Name>.tsx`, its CSS, its Lab page, its tests | React, `react-dom`, `@base-ui/react`, `src/root/`, `src/effects/`, `src/icons/`, `src/components/shared/`, another component's `<Name>.tsx` and its helpers (`select/options.ts`) |
| `src/components/shared/` | internal helpers, never exported: `cx()`, the small glyphs, `popup.css` (floating surfaces and option rows) | React, `src/icons/`, `src/components/icon/` |
| `src/components/chart/` | the charts' shared parts, never exported: tick math, paths, frame, legend, readout, data table (ADR-0009) | React, `src/components/shared/` |
| `src/components/syntax-editor/` | `SyntaxEditor` (ADR-0019), exported only from `src/editor/` | what a component may, and `@codemirror/*` |
| `src/editor/` | the `iro-ui/editor` entry; CodeMirror is an optional peer dependency | `src/components/syntax-editor/` |
| `src/components.css` | the list of component CSS files; each style's `index.css` imports it | `src/root/root.css`, the component CSS files |
| `src/base.css`, `src/motion.css`, `src/animations.css` | scrollbars, selection, focus ring and the motion `off` switch; motion modes (`data-iro-motion`); shared animations (`data-iro-animate`, `data-iro-shine`) (ADR-0006) | the contract's tokens |
| `src/effects/` | the `iro-ui/effects` entry (ADR-0007), in the parts below | the DOM and the contract's tokens; never React |
| `src/icons/` | the `iro-ui/icons` entry (ADR-0008): `icon.ts` (the builder: one geometry, two drawings), `set/` (one file per category), `all.ts` (the categories in order, `allIcons`) | nothing: plain strings |
| `src/tailwind.css` | Tailwind 4 names for the tokens | the contract's tokens |
| `lab/shell/`, `lab/pages/` | the Design Lab's frame and its own pages (ADR-0005, `lab.md`) | anything in `src/` |
| `lab/templates/` | example screens, built as an app would build them | only `src/index.ts`, `src/icons/index.ts`, `src/effects/index.ts` (Biome enforces it) |
| `tests/` | contract, API snapshot and tooling tests; `visual/` screenshots; `ui/` the UI checks (ADR-0013) | `src/`, `lab/`, `scripts/`, Node |
| `tests/ui/measure/` | the UI checks' measurements | nothing: plain functions that run in the page |
| `scripts/` | the repo checks: `check-size.ts`, `check-css.ts` | `src/`, Node |
| `dist/` | the built package, rebuilt only for a release (ADR-0004) | — |

Inside `src/effects/`:

| Part | Holds |
|---|---|
| `backdrop/` | the backdrop: `shader.ts` runs every shader, `layers.ts` joins the layers into one shader and applies their settings, `glsl/` has one file per layer, then `liquid.ts` and `pointer.ts` (ADR-0014) |
| `window/` | each window effect as a `closeX`/`openX` pair: `state.ts` has the state and `transition()` they share, `picture/` pictures the window, `surface.ts` plays shaders on it (ADR-0022) |
| `feedback/` | shake, burst, confetti and the rest, on `animate.ts` and `light.ts` |
| `noise.ts`, `options.ts`, `color.ts`, `motion.ts`, `effects.css` | the noise every shader shares, the option types, colors, `motionOf`, their CSS |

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
