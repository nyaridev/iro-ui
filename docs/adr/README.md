# Architecture

iro-ui is Nari's component library with swappable styles (kami, sumi, kon), in two libraries that share one design
(ADR-0023): **`web/`**, the React package, where styles are CSS files of `--iro-*` values, components read only those
values, and Base UI supplies the behavior; and **`rust/`**, the same looks drawn natively on GPUI, where gpui-base
supplies the behavior (ADR-0024) and the values are exported from the web CSS (ADR-0025).

## Shape

```text
web/                   the React package (paths below in Shape and Modules are inside web/)
rust/                  Cargo workspace: iro-ui/ (the crate), iro-lab/ (its Lab), check.ps1, rust-toolchain.toml
docs/                  adopting-web.md, adopting-rust.md; adr/ (this overview and the decisions, both libraries)
assets/brand/          the README plaque and the app icon
```

### web/

```text
src/
├─ styles/<style>/     one style: tokens, themes, accents, fonts, flourishes (kami, kon, sumi)
├─ styles/contract.ts  the token names every style defines
├─ root/               IroRoot: data-iro-* attributes and the layer floating parts portal into
├─ components/<name>/  one component: <Name>.tsx, <name>.css, <Name>.lab.tsx, tests
├─ components/shared/  internal helpers: cx(), the small glyphs, popup.css (floating surfaces and option rows)
├─ components/chart/   internal chart parts: tick math, paths, the frame, legend, readout, data table (ADR-0011)
├─ components.css      imports every component's CSS; each style's index.css imports it
├─ base.css            scrollbars, selection, focus ring, the motion `off` switch (iro.base layer)
├─ motion.css          motion modes: `data-iro-motion` turns any style's motion tokens down
├─ animations.css      shared animations: `data-iro-animate`, `data-iro-shine`
├─ tailwind.css        bridge for Tailwind apps
└─ index.ts            the public API: the only entry apps import
lab/                   Design Lab (Vite, `pnpm lab`, ADR-0010): shell/ the kami frame, pages/ its own pages,
                       templates/ example screens; every component in every style, up to four side by side
tests/                 contract, API snapshot and tooling tests; visual/ (Playwright screenshots, contrast)
scripts/               repo checks (check-size.ts, check-css.ts)
dist/                  the built package, rebuilt only for releases (ADR-0006)
```

### rust/

Planned in R1 to R3 (ADR-0024): `iro-ui/` holds `tokens/` (the `Tokens` struct `build.rs` makes from
`design/tokens.json`), `root/` (the `Iro` global), `components/`, `icons/`, `fonts/` and `design/` (exported by
`pnpm export:design`, never edited by hand); `iro-lab/` is the Lab app with a capture mode for checks.

## Modules (web/)

| Module | Owns | May depend on |
|---|---|---|
| `src/styles/<style>/` | one style's raw values, themes, accents, fonts, flourishes | its `@fontsource-variable` fonts |
| `src/styles/contract.ts` | the list of `--iro-*` names | nothing |
| `src/root/` | `IroRoot`, the portal container | React |
| `src/components/<name>/` | one component's markup, behavior and CSS | React, Base UI, `src/root/`, `src/effects/`, `components/shared/`, other components' `<Name>.tsx` and helpers |
| `src/components/shared/` | internal helpers (`cx`, glyphs); never exported | React, `src/icons/`, `components/icon/` |
| `src/components/chart/` | the charts' shared parts (ADR-0011); never exported | React, `components/shared/` |
| `src/components.css` | the list of component CSS files | `src/root/`, `src/components/` |
| `src/base.css`, `src/motion.css`, `src/animations.css` | base styles, motion modes, shared animations (ADR-0007) | the contract |
| `src/effects/` | `iro-ui/effects`: the backdrop (`backdrop/`: shader runner, liquid, GLSL layers, pointer tracking), window effects in close and open pairs (`window/`), feedback (`feedback/`), `motionOf`, and their CSS (ADR-0008, ADR-0016) | the DOM only, no React |
| `src/icons/` | `iro-ui/icons`: the icon set and its builder (ADR-0009) | nothing |
| `src/index.ts` | re-exports of the public API | everything in `src/` |
| `src/tailwind.css` | Tailwind names for the tokens | the contract |
| `lab/shell/`, `lab/pages/` | the Design Lab's frame and its own pages (ADR-0010) | anything in `src/` |
| `lab/templates/` | example screens built like an app would build them | `src/index.ts`, `src/icons/index.ts`, `src/effects/index.ts` only |
| `tests/`, `scripts/` | checks | `src/`, `scripts/`, Node |

Nothing in `src/` imports from `lab/`, `tests/` or `scripts/`.

## Decisions

| ADR | Title | Status |
|---|---|---|
| [0001](0001-one-package-css-first.md) | One package, CSS-first | Accepted |
| [0002](0002-styles-as-token-sets.md) | Styles are complete token sets | Accepted |
| [0003](0003-base-ui-for-behavior.md) | Base UI for behavior | Accepted (trees: ADR-0013; rates: ADR-0018; picture tools: ADR-0019; the prompt editor: ADR-0021) |
| [0004](0004-releases-and-compatibility.md) | Releases that don't break apps | Accepted; install step superseded by 0006 |
| [0005](0005-design-lab-discovery.md) | The Design Lab finds styles and pages itself | Accepted; neutral frame superseded by 0010 |
| [0006](0006-releases-carry-their-build.md) | Release tags carry the built package | Accepted (install line in `web/`: ADR-0023) |
| [0007](0007-motion-modes-and-shared-base.md) | Motion modes, shared animations and a base layer | Accepted |
| [0008](0008-effects-entry.md) | Effects as a second entry, `iro-ui/effects` | Accepted |
| [0009](0009-icons.md) | One icon set, drawn two ways | Accepted |
| [0010](0010-lab-frame-columns-views.md) | The Design Lab: a kami frame, look columns and two views | Accepted |
| [0011](0011-charts.md) | Charts drawn in SVG, with their own colors | Accepted |
| [0012](0012-chat.md) | Chat parts that know nothing of where the words come from | Accepted |
| [0013](0013-tree-keyboard.md) | Trees get their keys by hand, the one exception to Base UI for behavior | Accepted |
| [0014](0014-what-iro-ui-promises.md) | What iro-ui promises: readable, accessible, in every current browser, from phones up | Accepted (kon: in high contrast, ADR-0022) |
| [0015](0015-ui-checks.md) | Two checkers prove the promises: one reads the CSS, one measures the Lab | Accepted |
| [0016](0016-more-backdrop-layers-and-window-effects.md) | More backdrop layers and window effects | Accepted |
| [0017](0017-kon-is-blomboui.md) | kon is BlomboUI's look, and iro-ui holds every BlomboUI control | Accepted |
| [0018](0018-rates-keep-their-own-input.md) | A rate field keeps its own input, a second exception to Base UI for behavior | Accepted |
| [0019](0019-picture-tools-handle-their-own-gestures.md) | Picture tools handle their own pointer and keys, a third exception to Base UI for behavior | Accepted |
| [0020](0020-contrast-and-font-are-root-settings.md) | High contrast and the UI font are root settings | Accepted (kon's blocks: ADR-0022) |
| [0021](0021-the-prompt-editor-runs-on-codemirror.md) | The prompt editor runs on CodeMirror, in its own entry | Accepted |
| [0022](0022-kon-keeps-its-promises-in-high-contrast.md) | kon keeps ADR-0014's contrast promises in high contrast | Accepted |
| [0023](0023-one-repo-two-libraries.md) | One repo, two libraries: `web/` and `rust/` | Accepted (versions and tags: ADR-0033) |
| [0024](0024-rust-on-gpui-base.md) | The Rust library draws on gpui-base, with gpui pinned through gpui-kit | Accepted (one dependency more: ADR-0027) |
| [0025](0025-the-design-is-exported-from-web.md) | The design is exported from the web library | Accepted (what Rust reads, and the fonts folder: ADR-0027; literals: ADR-0028) |
| [0026](0026-what-the-rust-library-promises.md) | What the Rust library promises | Accepted (a subset of ADR-0014) |
| [0027](0027-how-rust-reads-the-design.md) | How the Rust library reads the design | Accepted |
| [0028](0028-css-literals-are-rust-constants.md) | The CSS's literal values are constants in Rust | Accepted |
| [0029](0029-rust-tooltip-triggers.md) | iro-ui wires Rust tooltip triggers to gpui-base's overlay | Accepted |
| [0030](0030-rust-slider-reset.md) | iro-ui adds the Rust Slider's double-click reset | Accepted |
| [0031](0031-rust-slider-typed-value.md) | iro-ui keeps the Rust Slider's typed value in step | Accepted |
| [0032](0032-rust-overlays-glue.md) | iro-ui adds what gpui-base's overlays leave out | Accepted |
| [0033](0033-one-version-one-tag.md) | One version and one tag for both libraries, and Rust apps install from it | Accepted |

## Milestones

| Milestone | Goal | Status |
|---|---|---|
| M0 | Scaffold: repo, build, Lab shell, ADRs, rules, size check | done |
| M1 | Styles: contract, kon and sumi, IroRoot, Tailwind bridge, Lab pickers and Tokens page | done |
| M2 | Basic controls: Button, IconButton, fields, toggles, Segmented, Chip, Badge, Spinner, Progress, Notice, EmptyState | done |
| M3 | Floating layers on Base UI: Tooltip, Popover, Menu, Select, Dialog, Sheet, Toast | done |
| M4 | Layout and data: Tabs, Slider, Splitter, Collapsible, PropertyList | done |
| M5 | v1.0: Lab screenshot tests per style, changelog, adoption guide, first tag | in progress: only the tag left |
| M6 | Base and motion: scrollbars, selection, focus ring, motion modes, shared animations (ADR-0007) | done |
| M7 | Inputs: TextArea grip and auto-grow, ResizeGrip, Select icons and hints, more tab looks, file drops | done |
| M8 | Small widgets: Skeleton, StatusDot, Meter, ProgressRing, Counter, Avatar, CommandPalette, Tour… | done |
| M9 | Effects (`iro-ui/effects`, ADR-0008): backdrop glows and grain, liquid background, open/close reveal, black hole, burst | done |
| M10 | Icons (`iro-ui/icons`, ADR-0009): BlomboUI's, UmeSync's and PrepKit's icons in one set, line in kon, solid in sumi | done |
| M11 | kami, a plain light style, and a Lab that compares up to four looks side by side | done |
| M12 | Lab structure and header: `shell/`, `pages/`, CSS by part, the header at the edge, sun/moon (ADR-0010) | done |
| M13 | Views and templates: Components and Templates tabs, four example screens (ADR-0010) | done |
| M14 | Charts (ADR-0011): line, bar, donut, split bar, sparkline, segmented progress; an Analytics template | done |
| M15 | Tables: DataTable (sorting, selection, nested rows, totals) and Pagination | done |
| M16 | Display: Trend, Stat, AvatarGroup, Breadcrumbs, Timeline, ListItem, Accordion, Stepper, Banner, CodeBlock, Prose (rendered Markdown) | done |
| M17 | Inputs: RadioGroup, Combobox, Autocomplete, DatePicker and a one-day Calendar, TimeField, OtpField, TagInput, ColorPicker, ButtonGroup, Toggle and ToggleGroup, NativeSelect | done |
| M18 | Navigation and overlays: AppSidebar, Menubar, NavigationMenu, HoverCard, AlertDialog, Drawer (from the bottom, drag to close), Toolbar, Carousel, ScrollArea | done |
| M19 | Chat (ADR-0012): Message and Bubble, Conversation (stays at the bottom while text streams in), PromptInput, Attachment, Suggestion, Reasoning and tool steps, Sources and citations, Plan and Queue, Confirmation, Shimmer, Marker, Questionnaire, a usage meter | done |
| M20 | Developer views: Terminal, Snippet, StackTrace, TestResults, FileTree, Commit, PackageInfo, EnvironmentVariables, SchemaView, WebPreview | done |
| M21 | Media and voice: AudioPlayer, SpeechInput, Transcription, Image (loading and failed states), Lightbox | done |
| M22 | Gaps: FileTree keys (ADR-0013), BranchPicker, AlertDialog async confirm, WebPreview back and forward, EnvironmentVariables editing | done |
| M23 | UI checks (ADR-0014, ADR-0015): the walker, report and exceptions; static CSS rules; layout and contrast checks, reporting | done |
| M24 | Accessibility (axe-core, focus, targets, names) and responsive (320, 768, 1200 px, touch) checks, reporting | done |
| M25 | Motion checks: settled state, reduced motion, layout shift on hover and press, runtime timings, clean exits | done |
| M26 | Fix the contrast, spacing and alignment findings; those checks turn strict | done |
| M27 | Fix phones and accessibility: container queries, 24 px targets, nothing hover-only on touch; strict | done |
| M28 | Fix the motion findings; Firefox and WebKit runs; every check strict | done |
| M29 | More templates (Issues, Deploys, Onboarding); every template works and keeps its navigation on phones | done |
| M30 | Avatar per style: kami's plain tint, sumi's emblem, kon's lit gradient | done |
| M31 | kon = BlomboUI (ADR-0017), foundation and buttons: control and tint tokens, Button, IconButton | done |
| M32 | kon = BlomboUI, inputs: TextField, TextArea, Field, ResizeGrip, Select, MultiSelect, RangeCalendar, PickerField | done |
| M33 | kon = BlomboUI, numbers: NumberField (`exp`), Slider (looks, field, marks), ScrubField | done |
| M34 | kon = BlomboUI, toggles: Switch, Checkbox, Segmented, MultiSegmented, Chip | done |
| M35 | kon = BlomboUI, navigation: Tabs (nav, folder, line, chip), stage tabs | done |
| M36 | kon = BlomboUI, overlays: Tooltip, Popover, Menu, ContextMenu, CommandPalette, Dialog, Sheet, toasts | done |
| M37 | kon = BlomboUI, feedback: Badge, CountBubble, Kbd, StatusDot, Spinner, Skeleton, Meter, ProgressRing, ProgressBar, a run bar | done |
| M38 | kon = BlomboUI, charts: LineChart as a learning curve (smoothing, raw values, log axis) | done |
| M39 | kon = BlomboUI, surfaces: Panel, Collapsible, an inherited-value row, Divider, SectionTitle, Notice (BlomboUI's 8 % wash), EmptyState | done |
| M40 | kon = BlomboUI, library: Splitter, CopyButton, InlineInput, PropertyList, a stat strip, TreeRow, DropZone, a floating bar, Veil, StarRating, Tour | done |
| M41 | kon = BlomboUI, pictures: Image, Carousel, an image strip, the image viewer, image compare, placeholder art | done |
| M42 | kon = BlomboUI, image tools: crop box, image framer, mask painter | done |
| M43 | kon = BlomboUI, cards: the model card and its empty face, Avatar as a card | done |
| M44 | kon = BlomboUI, app-bound: a main-action tone (the Generate orange), high contrast, the font choice, prompt syntax colors and the prompt editor, the batch view | done |
| M45 | kon = BlomboUI, contrast: BlomboUI's exact look at normal contrast in every theme, ADR-0014's promises in high contrast (ADR-0022) | done |
| M46 | Two libraries in one repo: the web package moves into `web/` (ADR-0023) | done |

The Rust library is its own track (ADR-0024):

| Milestone | Goal | Status |
|---|---|---|
| R0 | GPUI spike: builds here, hidden capture, gpui-base input and semantics, AccessKit in the pin | done |
| R1 | Scaffold: the workspace, `iro-ui` and `iro-lab`, Rust 1.100.1, `check.ps1` with a size test | done |
| R2 | Tokens: `pnpm export:design`, `Tokens` from `build.rs`, the `Iro` global, fonts, a Tokens page | done |
| R3 | Icons: both drawings, `Icon`, an Icons page | done |
| R4 | First controls: Button, IconButton, Badge, Chip in all three styles, beside the web Lab; then Nari's call | done |
| R5 | Surfaces and feedback: Panel, Divider, SectionTitle, Notice, EmptyState, Spinner, Kbd, Tooltip | done |
| R6 | Toggles: Checkbox, Switch, RadioGroup, Segmented, Slider | done |
| R7 | Text fields: TextField, TextArea, NumberField | done |
| R8 | Overlays: Popover, Menu, Select, Dialog, Toast | done |
| R9 | First release, with the web library: `adopting-rust.md`, changelog, tag `v2.0.0` | in progress |

### M5: v1.0

- [x] 1. Screenshot tests: every Lab page in each style's default and light themes, the Tokens page in every theme
  (`pnpm test:visual`, 128 images in `tests/visual/screenshots/`).
- [x] 2. Contrast check in the same run; sumi's violet fill and four light-theme values were darkened to pass AA.
- [x] 3. `docs/adopting.md`.
- [x] 4. README, `CHANGELOG.md` → `1.0.0`, version `1.0.0`.
- [x] 5. Install tested from a git tag in a scratch app: it led to ADR-0006 (`dist/` ships in the tag).
- [x] 6. Tag `v1.0.0` and push it (2026-11-10).

### M6: Base and motion

What BlomboUI, PrepKit and UmeSync share beyond controls, found by reading them; M7–M9 bring the rest.

- [x] 1. ADR-0007: motion modes (`data-iro-motion`), shared animations as attributes, a base layer.
- [x] 2. Tokens: `selection`, `ease-bounce`, `travel`, `stagger`, the scrollbar set; the `--iro-index` hook. kon's
  values come from BlomboUI (its `bouncy` spring sampled as `linear()`), sumi's from UmeSync and PrepKit.
- [x] 3. `src/base.css`: scrollbars (kon thin and always shown, sumi a slim pill shown on hover), selection, focus
  ring, the `off` switch.
- [x] 4. `src/animations.css`: pop, reward, fade-up, vanish, flash, pulse, the hover shine, stagger. Dialog,
  popups, toasts, sheets and the checkbox now scale their movement by `travel`, so reduced motion only fades.
- [x] 5. Lab: Base and Motion pages, a Motion picker in the header.
- [x] 6. Tests, screenshots, changelog, docs.

### M7: Inputs

From BlomboUI's `ui/` and PrepKit's file panel.

- [x] 1. ResizeGrip (drag, arrow keys, double-click or Enter to fit; sumi's glows when grabbed) and TextArea on it:
  grows with its text up to `maxRows`, keeps a dragged size until a fit, `mono`, `resizable`.
- [x] 2. Select and MultiSelect options take `icon` and `hint`; a picked option's icon shows in the Select field.
- [x] 3. Tabs: `nav` (BlomboUI's header), `chip` and `folder` looks next to `line` and `pill` (PrepKit's header); a
  tab can carry a `badge`, an on/off checkbox and a menu chevron.
- [x] 4. DropZone (drop or click to pick) and WindowDrop (a full-window overlay while files are dragged over it).
- [x] 5. ScrubField (drag sideways, click to type), MultiSegmented, InlineInput, CopyButton (PropertyList uses it).
  The Slider's number parsing moved to `shared/number.ts` for both.
- [x] 6. Lab pages, tests, screenshots, changelog. The screenshot check now allows 20 differing pixels instead of
  0.2% of each image, which had let a changed Select label pass.

### M8: Small widgets

From BlomboUI's `ui/` and UmeSync's components.

- [x] 1. Skeleton (the shared `pulse`), StatusDot (rings ripple at three paces; sumi adds UmeSync's glossy core and
  heartbeat), CountBubble.
- [x] 2. Meter (Base UI's meter, warning and danger as it fills), ProgressRing, Counter (counts to new values with a
  bump; `shared/motion.ts` reads the motion mode for it).
- [x] 3. Panel, SectionTitle, Divider (Base UI's separator), Veil.
- [x] 4. Avatar (Base UI's avatar, initials on a palette color, ring), StarRating (Base UI's radio group), TreeRow.
- [x] 5. CommandPalette (a Base UI dialog with an inline autocomplete), RangeCalendar (hand-built: Base UI has no
  calendar; day math in `calendar.ts` with a test), Tour (a modal Base UI dialog with a spotlight).
- [x] 6. Lab pages, a batched Playwright check of the new behavior, screenshots, changelog. Components may now use
  another component's helpers (`select/options.ts`), not only its `<Name>.tsx`.

### M9: Effects

UmeSync's and PrepKit's effects, ported from their TypeScript so they and new apps can share one copy.

- [x] 1. ADR-0008: a second entry, `iro-ui/effects`, of plain functions on DOM elements (no React), following the
  motion mode. `motionOf` moved there from `components/shared/`. Tokens: `glow-1`, `glow-2`, `glow-3`,
  `glow-strength`, `grain`, `spark`.
- [x] 2. Backdrop: `mountBackdrop(layer)` (glows, grain, vignette) and the React `<Backdrop>`.
- [x] 3. Liquid: the WebGL2 shader at half resolution and about 30 fps, repainting on a style, theme or accent change;
  left out without WebGL.
- [x] 4. Reveal: `openReveal`, `closeReveal`, `hideForReveal` (circle, rim, liquid warp, invert flash).
- [x] 5. `blackHole` (particles spiralling into a hole, then a flash; the next open unfurls) and `burst` (full motion
  only).
- [x] 6. Lab Effects page, a Playwright check of every effect in every motion mode, screenshots (the liquid masked),
  docs and changelog.

### M10: Icons

BlomboUI's 140 line icons, plus what UmeSync and PrepKit use that BlomboUI lacked, in one set of 191 in 23
categories.

- [x] 1. ADR-0009: one geometry per icon, split by role, drawn two ways; tokens `icon-line`, `icon-solid`,
  `icon-stroke`; a third entry, `iro-ui/icons`, of plain data.
- [x] 2. The builder (`src/icons/icon.ts`) and `<Icon>`, with a unique mask id per use.
- [x] 3. BlomboUI's icons, renamed by what they show (`cube`, `braces`, `chip-down`).
- [x] 4. New in the same hand: branch, plug, robot, wrench, monitor, server, gamepad, droplet, rocket, cursor, chat,
  flag, volume, pixel and more.
- [x] 5. The internal glyphs are icons from the set, so sumi's are solid.
- [x] 6. Lab Icons page (filter, sizes, both drawings side by side), tests for the set's rules, an export snapshot,
  screenshots; one icon bundles alone (4.4 kB).
- [x] 7. Review: one file per category, grouped on the Icons page with a category picker; a `slash` role for
  eye-off and dividers; rows, mosaic, stack, store, compare and broom redrawn so the solid drawing reads; 35 common
  icons added (menu, mail, send, share, key, shield, bookmark, loader, cloud, wifi, map-pin, table, bug…).

### M11: kami and comparison columns

- [x] 1. **kami** (`src/styles/kami/`): the system font a size up, high-contrast neutrals, clear borders, 6 px
  corners, flat cards, one soft shadow under popups, no glows, grain or flourish, line icons at stroke 2, short fades
  with no overshoot or press squash. Default light, a `dark` theme, kon's eight accents.
- [x] 2. The Lab shell (header, sidebar, column headers) is always drawn in kami, and pages open in kami.
- [x] 3. Columns: each has its own Style, Theme, Accent and Motion pickers and its own IroRoot; **+** adds one (up to
  four, starting on a style not shown yet), × removes one. They scroll together, and the URL keeps them as
  comma lists (`?style=kami,sumi&theme=default,light`), so single-style links still work.
- [x] 4. Pages that act on the whole window: the first command palette takes Ctrl K; with several columns, toasts
  and the file-drop overlay stay in their own column.
- [x] 5. Contrast and screenshot tests read the first column and cover dark themes; docs, changelog, banner.

### M12: Lab structure and header

- [x] 1. Move the frame into `lab/shell/` and the Lab's own pages into `lab/pages/`; the header gets its own file.
- [x] 2. Split `lab.css` by part (`shell/*.css`, `kit.css`, one per page); `lab.css` only imports them. Screenshots
  stay the same. On narrow windows each column's padding shrinks (the stage's leftover padding from M11 is gone).
- [x] 3. Header: the left side at the edge, in line with the sidebar; a sun/moon on the right that follows the
  system until clicked, remembered per browser, and forgotten when clicked back to the system's own scheme
  (`shell/scheme.ts`).
- [x] 4. Biome fails on a template importing past the public entries, and on `src/` importing `lab/`.
- [x] 5. Done checks.

### M13: Views and templates

- [x] 1. Views: **Components | Templates** tabs in the middle of the header; the view goes in the URL
  (`?view=templates&page=dashboard`), and each view remembers its page.
- [x] 2. Templates are found from `lab/templates/*/*.template.tsx`; the sidebar lists the current view's pages, with
  the same filter.
- [x] 3. Four templates, from the public entries only: **Dashboard** (stat tiles, activity, usage, notices),
  **Settings** (a section list, profile and preference fields, a danger zone with a dialog), **Files** (a folder tree,
  a toolbar, item tiles, a drop zone, a status bar) and **Sign in** (a centered card).
- [x] 4. A template fills its column's height and still works in two columns.
- [x] 5. Screenshots of every template in each style's default and light or dark theme (24 images); README; done
  checks.

### M14: Charts

- [x] 1. ADR-0011, chart tokens `chart-1` to `chart-8` in every style (checked for color-blind separation and
  contrast on each surface), and the shared parts in `src/components/chart/`.
- [x] 2. `LineChart` (lines or areas, smooth or straight, dashed series, points), `BarChart` (vertical or horizontal,
  grouped or stacked) and `Sparkline`.
- [x] 3. `DonutChart` (center label, legend with values and shares), `ShareBar`, and `ProgressBar`'s `segments`.
- [x] 4. Lab pages, a Charts group, and an **Analytics** template; the Dashboard template's bars fixed (they were
  given percentages where `ProgressBar` takes 0 to 1).
- [x] 5. Screenshots, the chart colors in the contrast check, changelog, done checks.

### M15: Tables

- [x] 1. `DataTable`: columns (header, cell, alignment, width), sorting by header with `aria-sort`, row checkboxes
  with select-all, a header that stays put when the table has a height.
- [x] 2. Nested rows that expand (a run tree), a totals footer, an empty state and loading rows.
- [x] 3. `Pagination`: rows per page, page numbers with gaps, previous and next, "1–5 of 13".
- [x] 4. Lab pages in a Data group, and the Files template's list view on `DataTable`.
- [x] 5. Screenshots, changelog, done checks.

### M16: Display

- [x] 1. `Stat` and `Trend`; the Analytics and Dashboard templates' stat tiles use them.
- [x] 2. `AvatarGroup`, `Breadcrumbs` (the Files template's path) and `Stepper`.
- [x] 3. `Timeline` and `ListItem`.
- [x] 4. `Accordion` and `Banner`.
- [x] 5. `CodeBlock` (no coloring of its own; apps pass colored lines) and `Prose` (styles only, no parser).
- [x] 6. Lab pages in the Display, Content, Navigation and Layout groups; screenshots, changelog, done checks.

### M17: Inputs

- [x] 1. `RadioGroup` (Base UI's radio group), `Autocomplete` (Base UI's autocomplete, any text) and `NativeSelect`.
- [x] 2. `Calendar` and `DatePicker`, sharing RangeCalendar's day math and styles; `TimeField` on the browser's
  time input.
- [x] 3. `OtpField` (Base UI's OTP field), `TagInput` and `ButtonGroup`.
- [x] 4. `ColorPicker`, hand-built (Base UI has none), with its color math tested.
- [x] 5. Combobox, Toggle and ToggleGroup need nothing new: `Select` filters as you type, `Button` has `pressed`,
  `IconButton` has `active`, `Segmented` and `MultiSegmented` pick one or many.
- [x] 6. Lab pages in the Inputs group and a new Dates group; screenshots, changelog, done checks.

### M18: Navigation and overlays

- [x] 1. `AppSidebar` (folds to icons with tooltips), `Menubar` (Base UI's menubar with Menu's rows),
  `NavigationMenu` (Base UI's navigation menu) and `Toolbar` with its button and separator.
- [x] 2. `AlertDialog` (Base UI's alert dialog on Dialog's window), `Drawer` (Base UI's drawer, swipe down) and
  `HoverCard` (Base UI's preview card).
- [x] 3. `Carousel` on CSS scroll snap, `ScrollArea` on Base UI's scroll area.
- [x] 4. Fixed in passing: the dialog backdrop's class clashed with the effects' `Backdrop`; it's
  `iro-dialog-backdrop` now.
- [x] 5. Lab pages in the Navigation, Overlays and Layout groups; screenshots, changelog, done checks.

### M19: Chat

- [x] 1. ADR-0012 and a Chat section in `components.md`.
- [x] 2. `Message`, `Conversation` (hand-built scroll-follow), `PromptInput` (on TextArea), `Attachment`,
  `Suggestions`.
- [x] 3. `Reasoning` and `ToolCall` (Base UI's collapsible), `Sources` and `Citation` (on HoverCard), `Plan`,
  `Queue`.
- [x] 4. `Confirmation`, `Questionnaire` (on RadioGroup and Checkbox), `Shimmer`, `Marker`, `UsageMeter`.
- [x] 5. A Chat template with a fake answer that thinks, then streams; messages sent meanwhile queue.
- [x] 6. Lab pages in a Chat group; screenshots, changelog, done checks.

### M20: Developer views

- [x] 1. `Terminal` (follows new lines unless scrolled up) and `Snippet`, both with CopyButton.
- [x] 2. `StackTrace` with `parseStack` (V8 and Firefox/Safari traces, tested); internal frames fold.
- [x] 3. `TestResults` and `Commit` (Base UI's collapsible), `PackageInfo` (on Snippet, PropertyList and Badge).
- [x] 4. `FileTree` on TreeRow. Base UI has no tree, so rows are buttons in reading order and Tab walks them; no
  arrow-key moves.
- [x] 5. `EnvironmentVariables` (read-only), `SchemaView`, `WebPreview` (sandboxed: scripts run, the app's origin
  stays out of reach).
- [x] 6. Lab pages in a Developer group; screenshots, changelog, done checks.

### M21: Media and voice

- [x] 1. `AudioPlayer` (on the audio element and Slider) with a tested `clock` helper; `audioRef` reaches the element.
- [x] 2. `Transcription`: the segment being heard follows `currentTime`; times seek through `onSeek`.
- [x] 3. `SpeechInput` on the browser's speech recognition (typed locally: TypeScript's DOM types lack it); a fixed
  ring pulses while listening, as an attention cue.
- [x] 4. `Image` (Skeleton while loading, alt text on failure) and `Lightbox` (Base UI's dialog; empty space passes
  clicks to the backdrop, which closes it).
- [x] 5. Lab pages in a Media group, with a generated tune and drawn pictures so they need no files or network;
  screenshots, changelog, done checks.

### M22: Gaps

- [x] 1. ADR-0013 and the exception in `components.md` → Behavior.
- [x] 2. FileTree keys (`file-tree/keys.ts`, tested); TreeRow takes the tree's roles through `buttonProps`.
- [x] 3. `BranchPicker`; the Chat template's first answer has two versions. Message keeps a picker visible among
  actions that wait for hover.
- [x] 4. AlertDialog waits for an async `onConfirm`: busy, Escape and Cancel held, open again on failure.
- [x] 5. WebPreview back and forward, through the addresses it has shown (not links inside the page).
- [x] 6. EnvironmentVariables editing (`nameProblem`, tested); secrets stay masked in their fields, with the eye
  inside.
- [x] 7. Lab pages, screenshots, changelog, done checks.

### M23: UI checks, part one

- [x] 1. ADR-0014 and ADR-0015, `ui-checks.md`, and lines in `components.md`, `lab.md`, `overview.md`, `AGENTS.md`.
- [x] 2. `tests/ui/`: the walker, report and exceptions; `pnpm check:ui` with `UI_PAGE` and `UI_STYLE`. Overlay
  openers in 22 Lab pages carry `data-lab-state`; a finding's crop lands in the HTML report and in
  `test-results/<test>/crops/`, its list in `findings.json`.
- [x] 3. `scripts/check-css.ts` with tests: spacing, motion tokens, travel, layout-property transitions, Baseline.
- [x] 4. Layout checks: end-of-box gaps, centered labels (cap height), icon and label alignment, clipping, text
  outside its box, near-miss alignment in stacked text.
- [x] 5. Contrast checks: the token pairs moved from `tests/visual/` (`tests/ui/tokens.spec.ts`), rendered text
  through axe-core's color-contrast rule (brought forward from M24), placeholders, icon-only controls, control edges.
- [x] 6. A first full report, triaged below; one exception (the palette's search row). Docs and done checks.

**First report** (2026-11-09; a full run takes about a minute): `pnpm check:css` 45 findings, `pnpm check:ui` 688
(one per page, look and element), from these causes. Each is fixed in the milestone named, or becomes an exception
with its reason.

- M26, contrast: the muted text color fails 4.5:1 on raised surfaces, fields and menus (Calendar days, TreeRow meta,
  menu shortcuts, CommandPalette hints, Tour count, TestResults, Terminal comments, Transcription times, InlineInput,
  DatePicker and MultiSelect placeholders); every placeholder sits at 3.95:1 to 4.2:1; success text on its soft fill
  at 4.49:1; danger button text in kon and sumi light at 4.01:1; CountBubble's white on its dark-theme fill at 2.5:1;
  kon light's selected rows (Chip count, ListItem meta) near 3.7:1; SchemaView methods 4.16:1; the Base page's plain
  input placeholder 2.43:1; the Icons page count 4.26:1.
- M26, control edges: field frames (TextField, Select, TextArea, NumberField, OtpField, ScrubField, Segmented,
  MultiSelect, TagInput) reach 1.3:1 to 1.43:1; Checkbox, Radio and Switch when off 2.0:1 to 2.2:1; InlineInput has
  none at rest; WebPreview's address bar and EnvironmentVariables rows 1.36:1. Tabs' overflow menu icon 2.91:1 in
  the light themes.
- M26, layout: Select and MultiSelect check marks sit 2 to 3 px high; Plan's marks 2 px high; Notice's icon and text
  in sumi 2.5 px apart; CodeBlock's copy button off centre in a one-line block; StackTrace's header text sits at the
  top of a taller header; a Dashboard list in sumi starts 2.8 px off its column. Static: three raw spacing values.
- M27: `field-sizing` and `background-clip: text` without `@supports` fallbacks (and the rest of the Baseline
  findings).
- M28: 12 raw motion timings, 7 movements that ignore `--iro-travel`, 20 transitions or keyframes on layout
  properties.

### M24: UI checks, part two

- [x] 1. `a11y.spec.ts`: axe-core's WCAG 2.2 A and AA rules, each its own check (`a11y.<rule>`); target size is
  axe's `target-size` (24 px, or spaced apart), so there's no second implementation.
- [x] 2. Focus: every element Tab reaches changes how it, its parent, grandparent or a child looks (`a11y.focus`),
  and a ring (outline or box-shadow) reaches 3:1 (`a11y.focus-contrast`). Visually hidden elements don't count: an
  outline nobody sees isn't focus.
- [x] 3. `responsive.spec.ts` at 320 and 768 px on a touch screen: nothing runs past the screen's edge
  (`responsive.overflow`), nothing invisible until hovered (`responsive.hover-only`). The Lab's frame no longer grows
  wider than a phone (its header keeps the sidebar button and the view tabs below 600 px).
- [x] 4. `check-css` rule `container`: component CSS follows its container at 30rem and 48rem, never the window.
- [x] 5. A first report, triaged below. Docs and done checks.

**First report** (2026-11-09; about 40 seconds for both): `a11y` 127 findings, `responsive` 58, from these causes.

- M27, accessibility: Slider (and AudioPlayer, Transcription) shows no keyboard focus: its ring targets the thumb,
  but focus lands on the hidden input inside it. Tabs' panels and ColorPicker's selected swatch show nothing on
  focus; MultiSelect's options and the CommandPalette input need a look. OtpField's boxes and TagInput's input have
  no label; DatePicker's trigger and Veil's cover name themselves differently from their text. Tabs' list holds its
  disabled overflow button where only tabs may be. Carousel's dots (20 × 8), Tabs' overflow button (20 × 20),
  StackTrace's frame links and Sources' links are under 24 px. Carousel's track, Snippet's code and the Base page's
  scroll box scroll without being focusable. Select, Autocomplete and NavigationMenu put focusable parts inside
  `aria-hidden` (Base UI's hidden inputs and guards: fix or exception, with a reason).
- M27, phones: Message's actions are invisible on touch screens; at 320 px MultiSegmented, NavigationMenu, Tour,
  OtpField, Image and Analytics' data table run past the edge, and so do the Lab's demo rows on the Divider,
  SectionTitle, Skeleton, Tour and Base pages (fixed widths where a maximum would do).

### M25: UI checks, part three

- [x] 1. `motion.spec.ts` with full motion: every finite animation lasts a duration token (`motion.timing`; a
  transition is held to its declared duration, since one reversed midway runs shorter); once animations end,
  everything sits where it does with motion off (`motion.settled`; loops left out); hover, press (released away, so
  nothing is clicked) and focus don't change the layout around a control (`motion.shift`).
- [x] 2. With the system asking for reduced motion (motion `system`): nothing that animates changes place, size or
  transform (`motion.reduced`, sampled 60 ms apart).
- [x] 3. Clean exits: once an overlay closes, nothing of it stays (`motion.exit`; a tooltip focus brings back and
  toasts, which leave on their own time, aside). The walker takes measures to run after each close.
- [x] 4. A first report, triaged below. Docs and done checks.

**First report** (2026-11-09; about 80 seconds): `motion` 101 findings, from these causes.

- M28, timings: the chart reveals (`iro-chart-draw`, `iro-bar-chart-grow`, `iro-donut-chart-in`, 480 ms in LineChart,
  Sparkline, Stat, ShareBar, BarChart, DonutChart) aren't tokens; the liquid backdrop's `iro-liquid-in` (1200 ms) and
  the shared `iro-flash` (1100 ms) are fixed timings that need their exception.
- M28, reduced motion: spinners (Spinner, Button, IconButton, Plan, Chat) and the indeterminate ProgressBar keep
  moving, StatusDot's ring keeps scaling, Select's and MultiSelect's chevrons and NavigationMenu's icon turn,
  Segmented's thumb slides.
- M28, the rest: a MultiSelect option moves 1 px when focused; MultiSelect leaves part of its popup behind after
  closing; WindowDrop stays open on Escape (its overlay follows a drag: likely an exception).

### M26: Contrast, spacing and alignment

- [x] 1. The `--iro-edge` token for the resting edge of fields and toggles (3:1 on every surface, in every style and
  theme), used by every field and toggle, with `--iro-fg-4` under the pointer. `tests/ui/tokens.spec.ts` checks it.
- [x] 2. `--iro-fg-4` at 4.5:1 on every surface (kon and sumi: `var(--iro-fg-3)`); kon's `--iro-fg-3` a step
  lighter; palette inks fitted to wells and their tints; placeholders in the base layer. The token test now covers
  `fg-4` and the hovered and sunken surfaces.
- [x] 3. Component fixes: CountBubble, muted text on tints (Chip, ListItem, Trend), the option check, Plan, Notice,
  StackTrace, CodeBlock; spacing as tokens in CountBubble, Reasoning and Terminal.
- [x] 4. The checks learned from the fixes: an edge belongs to the closest box that draws itself, a checked toggle
  is judged by its mark, a star by its icon; centred initials don't start a line.
- [x] 5. Exceptions: InlineInput's resting edge, the Base page's plain input. `layout`, `contrast` and the CSS
  `spacing` rule are strict. Screenshots updated, docs, done checks.

### M27: Phones and accessibility

- [x] 1. Focus: Slider's thumb shows the focus of the input inside it; Tabs' panels, the picked ColorPicker swatch
  and focused options show it; the focus check measures a ring against what surrounds it.
- [x] 2. Names: OtpField's boxes (the first through a hidden label, as Base UI asks), TagInput through Base UI's
  input, DatePicker's and Veil's names include their text.
- [x] 3. Targets and scrolling: Carousel's dots, Tabs' chevron, StackTrace's and Sources' links at 24 px;
  Carousel's track, Snippet's code and the Base page's box reachable by keyboard.
- [x] 4. Phones: Message's actions on touch, MultiSegmented and NavigationMenu wrap, OtpField and Tour fit 320 px,
  the chart table hides in a box; Lab demos take `maxWidth`. Baseline: Shimmer and InlineInput behind `@supports`.
- [x] 5. Exceptions: Base UI's hidden siblings and focus guards (Select, Autocomplete, NavigationMenu), Tabs' checkbox
  and chevron inside the tab list, the CommandPalette input. `a11y`, `responsive` and the CSS `container` and
  `baseline` rules are strict. Screenshots, docs, done checks.

### M28: Motion, and Firefox and WebKit

- [x] 1. The `--iro-move` token (1, or 0 when motion only fades). What slides, turns or resizes on a state change
  scales its duration by it, so it snaps under reduced motion: chevrons, Switch's thumb, Segmented's and Tabs'
  indicators, opening panels, ProgressBar and Meter fills, AppSidebar, Carousel's dots, Tour, NavigationMenu. The CSS
  `layout-transition` rule now asks for that instead of transforms.
- [x] 2. Loops and cues keep their fixed timings, marked in the CSS, and move only by `--iro-move`: with it at 0
  Spinner, the indeterminate ProgressBar (full width) and Shimmer pulse in place, StatusDot's ring only fades, and
  `data-iro-shine` drops its sweep without a media query of its own. A `fixed timing` note no longer excuses movement.
- [x] 3. The checks learned: a parent that turns positioned isn't a shift, a closed list Base UI keeps mounted but
  hidden isn't a leftover, and an exception goes stale only in runs that make its check. Exceptions: the chart
  reveals (three slow durations), flash and the liquid backdrop (fixed timings), WindowDrop (no close on Escape).
- [x] 4. WebKit: the checks read the same there. An identity transform isn't movement, focus is checked as Tab shows
  it (`focusVisible`), the settled check waits for transitions to start, the shift check hands focus back, and an
  overlay still entering isn't hover-only. Exceptions can name engines (`browsers`): WebKit's own button on the Base
  page. The token tests get two minutes. Firefox isn't checked yet: Playwright's Firefox 159 build doesn't start on
  Windows 11 build 26200 (a side-by-side error on `mozglue`, the same after a clean reinstall).
- [x] 5. Every UI check and CSS rule strict. Tokens screenshots updated, docs, done checks.

### M29: Templates that work

- [x] 1. Three templates: **Issues** (saved views, a board whose cards move by menu, a sortable paged list, label and
  assignee filters, an edit Sheet, a new-issue Dialog), **Deploys** (recent deployments, a build Timeline beside a
  Terminal log that streams on Redeploy, TestResults with a StackTrace, EnvironmentVariables, Rollback behind an
  AlertDialog) and **Onboarding** (a five-step wizard: OtpField, fields, a workspace address check, TagInput invites,
  a summary).
- [x] 2. Every template's controls work: Dashboard's pages, search, notifications and new project; Analytics' ranges
  and CSV export; Sign in's checks, reset and sign-up; Files' folders, history, search, upload, rename and Trash;
  Settings' section jump and scroll-follow, Security and Billing, Save and Cancel; Chat's copy, retry and attachments.
- [x] 3. Phones: an app's side navigation moves into a left Sheet behind a menu button (AppSidebar's own advice);
  search, details and section pickers stay reachable. Saves and actions confirm with `toast()`.
- [x] 4. The walker opens only the markers shown at its width (a phone-only menu button is the narrow runs' job), and
  a mounted Toaster's resting container no longer counts as an open overlay (`iroUi.overlay()`): before, every
  overlay on a page with a Toaster "opened" at once and each close waited out its timeout. A repeated opener is
  marked once. The reduced-motion check no longer counts an element that left between its samples (a tooltip the
  next click dismissed) as moving.
- [x] 5. Fixed: a selected ListItem's description and the current AppSidebar item's count step up to `--iro-fg-2`.
- [x] 6. UI checks on every template, screenshots updated, docs, done checks.

### M30: Avatar per style

- [x] 1. The base Avatar is plain: the initials in its color on an opaque pale tint (badges' mix) with a thin edge,
  for kami and any style without its own.
- [x] 2. kon's new `flourish.css` keeps the lit gradient with white initials. sumi's flourish makes it an emblem: a
  dark tint lit from the top, Cinzel initials set on the middle, a double ring as pseudo-elements (it frames pictures
  and leaves AvatarGroup's separating shadow alone), one frame line when `ring` is on.
- [x] 3. UI checks, screenshots, changelog, done checks.

M16 to M21 come from comparing iro-ui with shadcn/ui's components and AI Elements (2026-11-09): what an app of any
kind is likely to need and iro-ui doesn't have. Example content stays generic: no model or product names.

### M31 to M44: kon = BlomboUI

ADR-0017. One group of BlomboUI's Design Lab at a time, in the order above. For each control: measure it in both Labs
(dark, light, a dark-text accent), list what differs, bring kon to BlomboUI's values through tokens (kami and sumi
keep theirs), add what's missing, give its Lab page BlomboUI's rows, then `UI_PAGE=… pnpm check:ui`, `pnpm check`
and the screenshots (only kon and the changed Lab pages move). Where BlomboUI uses several values for one role, kon
takes the most common.

Since M45, every color the "Kept on purpose" notes below keep for contrast is BlomboUI's at normal contrast, and
kon's value stays for high contrast (ADR-0022).

### M31: Foundation and buttons

- [x] 1. ADR-0017, these milestones, the rules.
- [x] 2. Tokens: `control-gap`, `control-pad-sm`/`-md`/`-lg`, `control-icon-sm`/`-md`/`-lg`, `icon-end`,
  `shadow-control`, `danger-fill`, `disabled-danger`, `image-scrim`, `on-image`. kon's tints mixed from the palette
  fills at 15 % (BlomboUI's badges and pressed buttons).
- [x] 3. Button: kon's gap, padding, icon sizes, danger and disabled danger; `invalid`; a pressed button keeps its
  tint under the pointer.
- [x] 4. IconButton: `xs` and `tall` sizes, `overlay` and `scrim` variants, `badge`.
- [x] 5. Lab pages with BlomboUI's rows; UI checks, screenshots, changelog, done checks. The layout check no longer
  takes a corner badge for an icon's label; a `scrim` icon button's focus ring is light, like its icon.

Kept on purpose: every button has a 1 px edge (BlomboUI's primary and ghost have none, so they're 2 px narrower
than a secondary with the same text); the icon after the text isn't pulled 2 px into the padding; IconButton icons
are 1.15em (within 0.4 px of BlomboUI's whole pixels); an active IconButton shows the accent icon BlomboUI meant to
(its class order leaves it grey); the danger tint is 15 % like BlomboUI's badges (its button uses 12 %).

### M32: Inputs

- [x] 1. Tokens in a new `controls` group (field padding, gaps and label column, the text area's height, the input's
  hover and disabled look, list rows, group headings, picks) and `weight-strong`.
- [x] 2. TextField: `valid`, `mono`, `onClear`; the control height (it was 2 px taller in every style). Field:
  `labelWidth`, `action`. TextArea: kon's height and padding.
- [x] 3. Select: opening empties the field with the pick as its placeholder and a search icon, a click toggles it.
  MultiSelect rebuilt on the combobox: it filters, stays open while picking, green picks, `clearLabel`.
- [x] 4. PickerField (new). RangeCalendar: medium labels. ResizeGrip: BlomboUI's three boxes on its page.
- [x] 5. Lab pages with BlomboUI's rows; measured in dark, light and the yellow accent, both Selects driven step by
  step; UI checks, screenshots, changelog. The motion check reads a shorthand's reversed transition by its declared
  duration.

Kept on purpose until M45 (now kon's high contrast only): kon's fields keep `--iro-edge` at rest, a brighter edge under the pointer, and the full-strength
danger and success outlines (BlomboUI's 70 % fills would sit under the 3:1 edge); the focus ring stays a solid 1 px
accent ring (BlomboUI's 25 % halo fails 3:1); a Select's chevron is a button; the clear button is 24 px (BlomboUI's
is 20); a disabled list row fades to `fg-4` as well as dimming.

The main-action tone (M44) lands with the first control that needs it: the Slider and Button in M33, Switch in M34,
and Badge and Kbd in M37.

### M33: Numbers

- [x] 1. Tokens: the main-action colors (`action`, `action-hi`, `action-ink`, `on-action`; BlomboUI's Generate orange
  in kon, the accent in kami and sumi), the slider's label weight, value ink and row height, thumb growth and marks,
  and the number field's stepper grid.
- [x] 2. Slider: `size`, `field` (a number box), `unit`, `tone="action"`, `SliderDefaults`.
- [x] 3. NumberField: steppers laid out by the style (kon stacks arrows at the end), `unit`, no thousands separators
  by default, the control height (it was 2 px taller in every style); `exp` for rates (ADR-0018).
- [x] 4. ScrubField: kon's padding; a double-click resets even after its first click opened typing. Button:
  `variant="action"` and `tone="action"` (BlomboUI's Generate button and its loop toggle).
- [x] 5. Lab pages with BlomboUI's rows; measured, the rate field and ScrubField driven step by step; UI checks,
  screenshots, changelog.

Kept on purpose: kon's action fill is a shade darker than BlomboUI's Generate orange (#d44200, light #c05418) so white
text reads at 4.5:1, and its light ink is kon's orange ink; slider marks and the track use kon's lighter `fg-4` and
`fg-3`; the thumb's focus ring is the full focus color; the slider thumb still centers on the track's ends (BlomboUI
keeps it inside); a small ScrubField has small text (BlomboUI keeps 13 px); a rate field shows each step in its box
while focused.

### M34: Toggles

- [x] 1. Tokens: the checkbox's box, check and gap, the chip's padding, × and picked edge, the segments' weight, gap
  and small height, a switch knob's shadow, and `action-solid` for the action color as a bare fill.
- [x] 2. Switch: `tone="action"`. Segmented and MultiSegmented: icon-only options with a `title`. Chip: centered when
  stretched, BlomboUI's gap before the ×.
- [x] 3. A small MultiSegmented is small (it was as tall as a medium one in every style), and its rows wrap.
- [x] 4. Lab pages with BlomboUI's rows; measured, the switch, segments, multi segments and chips driven step by
  step; UI checks, screenshots, changelog.

Kept on purpose until M45 (now kon's high contrast only): kon's toggles keep `--iro-edge` at rest and step up to `fg-3` under the pointer; an unpicked chip's
count, a segment's and a description's text use kon's lighter `fg-3`, and a picked chip's count steps up to `fg-2` for
4.5:1 on the tint; a chip with no `onClick` is plain text, not a button, so it has no pointer cursor; Segmented also
moves with ↑ and ↓ (Base UI's radio group); an icon-only segment has no side padding (BlomboUI's 8 px squeezes its
icon); the small chip's × sits a pixel from its edges, as in BlomboUI (an exception in `tests/ui/allow.ts`).

### M35: Navigation

- [x] 1. Tokens: a tab's height, weight and icon, the line tab's underline inset and ink, chip tabs' padding and gap,
  where a tab's checkbox and menu chevron sit.
- [x] 2. Tabs: `problem` (BlomboUI's stage chips: a red chip and its tooltip); ← → pick as they move; a row too
  wide scrolls sideways.
- [x] 3. Lab page with BlomboUI's rows (header, book tabs on a panel, line tabs with a badge and with checkboxes, stage
  chips with a menu, checkboxes and a problem); measured, the rows driven step by step; UI checks, screenshots,
  changelog.

Kept on purpose: a tab's menu chevron is a 24 px target (BlomboUI's is 20), centered where BlomboUI's is, so a tab with
one is 2 px wider; a chip tab's checkbox keeps the 6 px gap to its text that line tabs have (BlomboUI's chips use 4);
the light theme's problem red is kon's darker danger ink; a click on the chevron moves focus into its menu.

### M36: Overlays

- [x] 1. Tooltip and Popover: the distance from the trigger, the tooltip's weight and corner.
- [x] 2. Menu and ContextMenu: checked items, hints, headings, `header`, `width`; the width, item padding and icons,
  separators and key-cap shortcuts; the right-click menu's spot under the pointer.
- [x] 3. Dialog and Sheet: the ruled header with the description in it, the fills, padding and width; `width`,
  `bare` and an optional title on Dialog, `bare` and an optional title on Sheet.
- [x] 4. CommandPalette and toasts: the palette's spacing, its active-row arrow and `thumb`; toasts in BlomboUI's
  corner, order, size and timing, the action as a link, the error's cross.
- [x] 5. Lab pages with BlomboUI's rows; measured open, menus and right-click menus driven step by step; UI checks,
  screenshots, changelog.

Kept on purpose: a highlighted menu row's text turns full `fg` (BlomboUI's stays `fg-2`, a class-order accident); a
click on a menu's trigger moves focus into the menu; the palette's placeholder and hints use kon's lighter `fg-4`; a
dialog's × is IconButton's 3 px corner (BlomboUI's 4); a toast's message is a pixel taller (kon's line height).

Moving BlomboUI over, these defaults differ, so its calls pass them: a Tooltip opens `side="bottom"` after
`delay={380}`; a Menu opens `align="end"`; a Sheet comes from `side="left"`; a menu's `placement` becomes `side` and
`align`.

### M37: Feedback

- [x] 1. Tokens: a badge's padding, height, gap, tint and where it mixes from; a key cap's height, weight and edge; the
  spinner's size; a full meter's fills. The meter takes the field padding and the caps-label size.
- [x] 2. `RunBar` (BlomboUI's generation strip); Badge `tone="action"`, Kbd `onFill`, Meter `width`.
- [x] 3. Lab pages with BlomboUI's rows; measured; UI checks, screenshots, changelog. CountBubble, StatusDot,
  Skeleton, ProgressRing and ProgressBar already matched.

Kept on purpose: a key cap on a filled button has no tint of its own (BlomboUI's white 15 % drops its text under
4.5:1); the light action badge uses kon's darker orange ink.

### M38: Charts

- [x] 1. `CurveChart`, BlomboUI's learning curve on the chart parts (ADR-0011): steps placed by their value, not as
  even labels, so it's its own chart rather than more `LineChart` props (whose `smooth` already means bent lines).
  Its maths (the debiased moving average, round and log ticks, values in 3 digits) is BlomboUI's, tested.
- [x] 2. Shift moves every chart's readout 10 points; a chart can show its last point on focus.
- [x] 3. Lab page with BlomboUI's data and controls; measured in dark, light, log and the yellow accent (same ticks,
  lines and caption to the pixel), driven by pointer and keys (same step, place and values); UI checks, screenshots,
  changelog.

Kept on purpose: the readout is the charts' shared one (the step on top, a key per line) instead of three plain
lines; focus shows the latest step at once (BlomboUI waits for a key), and ↑ ↓ move like ← → as in the other charts;
tick labels sit centred on their gridline (BlomboUI's are 1.7 px high).

Moving BlomboUI over: its `LineChart` becomes `CurveChart`, and `title` becomes `label`.

### M39: Surfaces

- [x] 1. Tokens for the collapsible's header, chevron, summary, body and on/off looks, the notice's spacing and tints,
  the empty state's tile and spacing, and the section title's height. A title in a collapsible or a notice takes
  `weight-strong`.
- [x] 2. Collapsible `icon`, `actions`, `base` and `info` tones; Panel `tone="info"`; `InheritField` (new), a Field
  with a Base / Custom link.
- [x] 3. Lab pages with BlomboUI's rows; measured in dark, light and the yellow accent; open, close, the switch and
  the link driven step by step in both; UI checks, screenshots, changelog. Divider and the panel already matched.

Kept on purpose: InheritField is a Field, so its label is medium weight with the field's 6 px gap (BlomboUI's row
uses 400 and 4 px, unlike its other fields); a collapsible's button reaches the card's edge and its focus ring sits
inside the card; a warning notice keeps the warning triangle (BlomboUI shows the info icon); the summary's and the
empty state's title line heights are kon's (1 px taller).

Moving BlomboUI over: a Collapsible's `subtitle` becomes `summary` and its switch's label `enabledLabel`;
`tone="civitai"` becomes `tone="info"`; `InheritRow` becomes `InheritField`, with `onOverride` as
`onOverriddenChange`; icons are passed as elements.

### M40: Library

- [x] 1. Tokens for the drop zone, inline input, property list, tree row, veil and stars.
- [x] 2. `StatStrip` and `FloatingBar` (new); InlineInput `bar`, DropZone `iconOnly`, PropertyList `labelWidth`,
  CopyButton `xs`, StarRating `scrim`.
- [x] 3. Lab pages with BlomboUI's rows; measured in dark, light and the yellow accent; the splitter, copy button,
  property copy, tree rows, veil and stars driven step by step in both; UI checks, screenshots, changelog. Splitter,
  CopyButton, FloatingBar and Tour already matched.

Kept on purpose: the splitter shows focus by its line (BlomboUI adds a ring); an inline input's focus edge is the
solid ring; stars take arrow keys as a radio group, and empty stars on a scrim are 40 % white (35 % is under 3:1);
a selected tree row's meta is `fg-2` (`fg-4` is under 4.5:1 on the tint); 2xs text keeps kon's line height (1 px
taller in the veil and tree meta).

Moving BlomboUI over: `CopyButton` defaults to `sm`, so its calls pass `size="xs"`; PropertyList's `items` are
`properties`; DropZone's `busy` is `disabled` and `onFile` is `onFiles`; StarRating's `onChange` is `onValueChange`; Splitter's `onChange`, `minLeft` and `minRight` are `onShareChange`,
`minStart` and `minEnd`.

### M41: Pictures

- [x] 1. ADR-0019 for the picture tools' own pointer and keys; `FloatingBar` floats in the root's layer.
- [x] 2. `PlaceholderArt`, `ImageStrip`, `ImageCarousel`, `ImageCompare` and `ImageCompareDialog` (new); `Image`
  `preview`; `Lightbox` zoom, wheel stepping, previews, video, actions and kon tokens.
- [x] 3. Lab pages with BlomboUI's rows; the art's strings, the small-first images, both strips, the carousel, the
  viewer and image compare measured and driven step by step in both; kami's and sumi's lightbox measured the same
  before and after; UI checks, screenshots, changelog.

Kept on purpose: the carousel fades the new picture in rather than cross-fading two (no motion library), and its side
buttons show on hover (BlomboUI's never showed: the button's own `relative` beat `absolute`, so they sat under the
clipped stage); the viewer's narrow margins start under 48rem (BlomboUI: 1024 px), focus starts in its top bar
(BlomboUI: on Previous), one Escape closes it while a tooltip is open (BlomboUI's first closes the tooltip), and its
close icon is kon's lighter `fg-3`. Improvements: kon's light theme gives the viewer's step buttons its own light
colors (BlomboUI's white on the light backdrop reads at 2.2:1); image compare's flip button is named by its tags, so
its name holds the text on screen.

Moving BlomboUI over: `Art` is `PlaceholderArt`; `SharpImage` is `Image` with `preview` (`fit="width"` is no
`ratio`); `Carousel` is `ImageCarousel`; ImageStrip's `onIndex` is `onIndexChange` and `prevLabel` is
`previousLabel`; `ImageViewer` is `Lightbox` (`open` and `onOpenChange` in place of mounting it and `onClose`, `onIndex`
is `onIndexChange`, and `previousLabel="Previous image"`, `nextLabel="Next image"` keep its names);
ImageCompareDialog's `onClose` is `onOpenChange`; `CompareMode` and `CompareSide` are `ImageCompareMode` and
`ImageCompareSide`, and `CarouselImage` is `ImageCarouselImage`. `useSharp` and `useZoomPan` stay in the app for the gallery's own
lightbox and the Civitai carousel (ADR-0019).

### M42: Image tools

- [x] 1. ADR-0019 states each picture tool's keys; `CropBox` on its tested geometry.
- [x] 2. `ImageFramer` on its tested frame placement; `ContrastIcon` in the icon set.
- [x] 3. `MaskPainter` on its tested mask pixels.
- [x] 4. Lab pages with BlomboUI's demos, each measured and driven step by step in both: the crop box's moves,
  resizes, drawing, keys and hold; the framer's drags, keys, zoom and fits; the painter's strokes, keys, undo, invert,
  clear, zoom, pan and palette, with the saved mask byte for byte the same and its tint right in every style and theme
  (Chromium and WebKit); UI checks, screenshots, changelog.

Kept on purpose: the brush slider's thumb centers on the track's ends (M33); a read-only crop box says "Cropped to
w × h px" (BlomboUI adds "for training"); the mask colors are toggle buttons (BlomboUI's radios took no arrow keys);
the painter's keys pause while another overlay is open. Improvement: the crop box's under-size chip writes in the
background color (white is under 3:1 on a dark theme's light red).

Moving BlomboUI over: `Rect` is `CropRect`, and `fullRect(size)` is `{ x: 0, y: 0, w: size.width, h: size.height }`
(`fitRatio`, `turnRect` and `MIN_CROP` stay in the app if it needs them); ImageFramer's `SourceFrame` is `ImageFrame`,
a plain object (the app keeps its schema and `frameSteps`, which must place the picture as `framePlacement` does, and
`ZOOM_MAX`, 4, for its zoom slider); MaskPainter's `ref` is `painterRef`, `onDisplay` is `onDisplayChange`, and
`MaskDisplay` is a plain object with a `MaskColor`. A `Slider` shows `String(value)`; BlomboUI's sliders show the
step's decimals (1.00×), so those calls pass `format={(v) => v.toFixed(2)}`.

### M43: Cards

- [x] 1. Tokens for a selected card's glow and the empty face's second square.
- [x] 2. `MediaCard` and `FallbackFace` (new); Avatar `shape="card"`.
- [x] 3. Lab pages with BlomboUI's cards; measured in dark, light and the yellow accent; hover, focus, the heart, the
  veil, picking and touch screens driven step by step in both; UI checks, screenshots, changelog.

Kept on purpose: no zoom on hover (BlomboUI zooms only its Lab's placeholder art, never a real picture); the corner
buttons are overlay icon buttons on BlomboUI's 75 % backing, a little darker while pointed at; the filled heart is pink
mixed toward white, so it holds 3:1 over a white picture in light themes too; the heart's name stays "Favorite" with
its pressed state (BlomboUI renames it); the card's button is named by its text (title, type, meta, tag, mark) and
the veil by its own; focus rings sit inside the card, which clips anything outside; the title's and type line's line
heights are kon's (under 1 px apart). Fixes: a marked card's buttons sit under the mark's pill (BlomboUI's covered it),
and above the veil's cover, so a veiled card's info and heart still work (BlomboUI's sat under it); the Lab's last card
shows both.

Moving BlomboUI over: `ModelCard` is `MediaCard`: `name` is `title`, `baseModel` is `tag`, `thumb` is `src`, and the
kind becomes `typeLabel`, `icon` (an element) and `color`, read from the app's `KIND_STYLE`, which stays in the app;
`typeLabel` replaces the kind's label when a source names the type. An `art:` thumb is
`picture={<PlaceholderArt seed="…" />}`; `infoLabel` defaults to "Info", so the app passes "Model info". `onContextMenu`
goes on the card as any prop. `FallbackFace` takes `icon` and `color` in place of `kind`. Avatar's `accent` is `color`.

### M44: App-bound

- [x] 1. The main-action tone landed with its controls in M33 to M37.
- [x] 2. ADR-0020: `contrast="more"` on `IroRoot`, a high-contrast block per style for its dark and light themes,
  mixed from the theme's tokens as BlomboUI does (kon's later became its own, ADR-0022); `font` on
  `IroRoot`. The Lab's columns get Contrast and Font pickers, and `UI_CONTRAST=more` runs the UI checks in it.
- [x] 3. `SyntaxText` on the ported tokenizer and its tests; the `syntax` tokens (kami and sumi take the palette's
  inks).
- [x] 4. ADR-0021: `SyntaxEditor` in the `iro-ui/editor` entry, on CodeMirror 6 as an optional peer dependency, with
  the app's `extensions`.
- [x] 5. The Batch template: BlomboUI's batch stage from public parts only (RunBar, ImageStrip, Notice, CopyButton,
  Spinner); its info tiles are template CSS, since they're an app panel's, not a control.
- [x] 6. Measured and driven step by step in both Labs: high contrast's colors, the editor's typing, error reasons,
  undo and Ctrl+Enter, the batch's picks and arrow keys; UI checks (also in high contrast), screenshots, changelog.

Kept on purpose: in high contrast a field's edge is as strong as the strong line (BlomboUI's fields only get the
stronger line); the editor's frame is TextArea's, with the edge at rest and the solid focus ring (M32); its text is
13.5 px in kon only (`--iro-syntax-editor-size`); kon light's weight, LoRA and wildcard inks are the palette's (BlomboUI's
sit under 4.5:1 on their tints); SyntaxText draws its marks like the editor's (a LoRA's ring and 4 px corners, BREAK a
step smaller), where BlomboUI's read-only copy differed; the batch's name pill sits on 60 % (55 % leaves its text at
4.45:1 over a light box); a font choice leaves a style's display face (sumi's Cinzel) on titles. Fixes: a LoRA tag stays on
one line, so one left open no longer marks every line after it as an error (BlomboUI's shared tokenizer still does;
its compiler would want the same change); high contrast's faintest text is 72 % of the way to the text color in dark
themes, where BlomboUI's 64 % fell under 4.5:1 on hovered fields; kon's escape ink is `fg-3`, so high contrast
strengthens it too. The token test checks text in high contrast as well.

Moving BlomboUI over: `data-contrast="high"` on `<html>` becomes `contrast="more"` on its `IroRoot` (kon's own high
contrast since ADR-0022, lighter than BlomboUI's), and `data-font`
becomes `font` with the stack the app picks (Inter stays the app's own import); `PromptEditor` is `SyntaxEditor` from
`iro-ui/editor` (`handle` is `editorRef`; `promptAssist(...)` goes in `extensions`, so autocomplete, the weight keys
and the token counter stay in the app); `SyntaxText` keeps its name and props; the `--syn-*` colors are
`--iro-syntax-*` (the unused `--syn-comment` isn't carried over). The batch stage stays in the app, built from these
parts as the template shows.

### M45: Contrast

- [x] 1. ADR-0022. Tokens `edge-hover`, `toggle-edge`, `field-focus-edge`, `field-focus-ring`, `field-invalid-edge`,
  `field-invalid-ring`, `field-valid-edge`, `field-valid-ring`, `select-focus-ring` and `switch-edge-hover`, used by every field and toggle; kami and sumi set the
  values they had.
- [x] 2. kon at normal contrast, in every theme: `edge` is the line, `fg-3` and `fg-4` and the escape ink are
  BlomboUI's, fields take `line-strong` under the pointer and BlomboUI's 70 % edges and 2 px rings, toggles rest on
  `line-strong`. kon's high-contrast blocks hold its old normal values per theme.
- [x] 3. The checks hold kon in high contrast (`HELD_IN_MORE`); the allow list's `kon normal` and `kon dark normal`
  looks. Measured in both Labs, dark and light: text fields, text areas, Select, toggles, sliders and steppers at
  rest, hovered and focused; the text drawn in `fg-4` on every component page (dark, overlays closed) is disabled
  text or BlomboUI's own `text-fg-4`.
- [x] 4. The rest, the same way: the light theme's palette, action and syntax inks; slate's, midnight's, ember's
  and moss's red, purple and pink inks; the action fill (`#e04800`, light `#d06020`); and tokens for the spots the
  shared CSS had lifted: `thumb-focus-ring`, `scrub-focus-edge`, `scrub-focus-ring`, `scrub-focus-outline`,
  `inline-focus-edge`, `chip-picked-count-ink`, `kbd-on-fill-tint`, `star-scrim-empty`, `tree-selected-meta-ink`,
  `crop-under-ink`, `card-heart-ink`. The light viewer's step buttons are BlomboUI's dark ones, and its thumb shadow
  BlomboUI's. Every kon token equals BlomboUI's in every theme and accent.

Kept on purpose: the Batch template's name pill stays on 60 % (Lab demo CSS, the same in every style).

### M46: Two libraries in one repo

- [x] 1. Baseline: `pnpm check` and `pnpm test:visual` pass before anything moves.
- [x] 2. ADR-0023 to ADR-0026, this overview, the rules in `architecture/web/` and `architecture/rust/`.
- [x] 3. `git mv` the package into `web/`; `.gitignore`, `launch.json` and the rules' `paths:` follow.
- [x] 4. The screenshot baselines move with it; `node_modules` is installed fresh in `web/`.
- [x] 5. README, `docs/adopting-web.md` (the `path:/web` install), `web/CHANGELOG.md`, `AGENTS.md`, `.workstation`.
- [x] 6. Checks: `pnpm check`, the screenshots unchanged, `UI_PAGE=Button pnpm check:ui`, and an install from a local
  git URL with `&path:/web` in a scratch app (pnpm 11.14): `dist/`, `src/` and `LICENSE` arrive, nothing builds.
  Biome now reads `.gitignore` from the repo root (`vcs.root`).

### R9: First release

- [x] 1. One version and one tag for both libraries, `2.0.0` first; Rust apps install from it with a git
  dependency, Rust 1.100 or newer, not on crates.io (ADR-0033).
- [x] 2. `docs/adopting-rust.md`: install, a new app (assets, `init`, `Root`, the page from the tokens, a
  `Toaster`, text in the app), switching looks, motion and contrast, icons, what's here, an existing GPUI app,
  updating. Its code builds in a fresh app that installs iro-ui from git, with its own lock and toolchain.
- [x] 3. The Rust release steps in `AGENTS.md` → Releasing.
- [ ] 4. Release `v2.0.0` with the web library (`AGENTS.md` → Releasing): both changelogs under `## 2.0.0`, the
  README and `.workstation` say released, tag `v2.0.0`.

Found on the way:

- Cargo finds `rust/iro-ui/` in the repo by itself, and the `*.workspace = true` fields, `build.rs`'s design export
  and the fonts all resolve from the checkout. A fresh lock builds gpui-kit 0.12.0 as the workspace's does.
- The guide's example is checked by hand in a scratch app, not by `check.ps1`.

### R8: Overlays

- [x] 1. `Popover` (`iro_ui::popover::{Side, Align}`, a title, open by itself or by the app) over gpui-base's
  Popover, on the shared popup surface (`components/shared/popup.rs`).
- [x] 2. `Menu` with `MenuItem` (icons, shortcuts, hints, headings, separators, danger, disabled and checked items, a
  header, `width`) and `ContextMenu` (the same list at the pointer, or Shift+F10): a Popover holding iro-ui's list
  and keys (ADR-0032).
- [x] 3. `Select` with `SelectOption` (`iro_ui::select::Size`, groups, icons, hints, disabled options, `invalid`,
  `disabled`, `empty_text`) over gpui-base's Select root, its list in gpui-base's Popup (ADR-0032).
- [x] 4. `Dialog` (`iro_ui::dialog::Size`, `width`, `bare`, a title and ×, a description, footer actions) over
  gpui-base's Dialog, opened by the app; focus moves in and back, Enter stays with the controls (ADR-0032).
- [x] 5. Toasts: `toast(Toast, cx)`, `dismiss_toast`, a `Toaster` per window (`iro_ui::toast::Tone`, an action, a
  description, `timeout`), kept by one gpui-base ToastManager per app (ADR-0032).
- [x] 6. The Lab: Popover, Menu, ContextMenu, Select, Dialog and Toaster pages with the web pages' rows, captured
  open in each style beside the web Lab; a Select's list over a Dialog checked in a capture.
- [x] 7. Tests (`tests/overlays.rs`): each overlay opened from the keyboard and the mouse, its roles and names, keys
  moving through items past disabled ones, Escape and a press outside closing it, focus given back; the Select
  filtering by typed words and picking by Enter and click; the Dialog keeping Enter and closing a Select's list
  before itself; toasts closing on time on gpui's test clock, held under the pointer, four at a time.

Found on the way:

- gpui-kit's test lookup sees only elements marked `.test_support()`; hand-built rows, lists and areas need it.
- gpui-base's Popover focuses its panel when it opens, where the web focuses the first field. A right-side popover
  is centered beside its trigger: `Anchor` has no side-and-start corner.
- A single-line input keeps Up and Down for itself, so the Select catches them with `capture_action`. Its `Focus`
  event didn't arrive in test windows, so the Select notices focus as it draws. `set_value` sends no `Change`.
- `on_next_frame` doesn't run in test windows; `window.defer` runs once the frame is drawn, which is when the
  Dialog's controls are in the tab order.
- The Dialog's first control gets focus through a Tab, so the × shows the keyboard ring even when a click opened it;
  the web shows none then.
- `dialog-max-height` was frozen at a 720 px page (R2); the Dialog moves it by the window's extra height, exact for
  kami and sumi and near for kon's `min(88vh, 900px)`.
- gpui's executor clock (`now`, `advance_clock`) runs the toasts' timeouts in a test without waiting. The Lab's
  captures share one app, so a toast from one style's picture still shows in the next.
- The manager keeps toasts oldest first and the web's list is newest first, so each `toaster-flow` runs the other
  way in Rust. Only the captures caught the first, reversed version.
- A disabled Select's text is fainter than the web's, as a disabled text field's is (R7).
- Not checked by a test: hover looks and the focus rings outside the captures, a Select's list scrolling, the toasts' order, a
  Dialog opened from a Menu item (where focus returns), the toast ×'s size (21 px in kami and sumi, as on the web).
- Not yet: open and close motion for every overlay (they appear and go at once), a Select that scrolls to its
  highlighted option and its separate open button (`openLabel`), a Menu's minimum width from its trigger and
  typeahead past one letter, disabled menu items marked for screen readers, a Dialog `trigger`, submenus, Sheet,
  AlertDialog, Combobox and MultiSelect.

### R7: Text fields

- [x] 1. `Field` (`iro_ui::field::Layout`: on top or a settings row in the style's label column or `label_width`, a
  hint, an error with its icon, an action beside the label, `disabled`). It only lays out: the app names the control
  and sets its `invalid`.
- [x] 2. `TextField` (`iro_ui::text_field::Size`, start and end content or icons, `invalid`, `valid`, `mono`, a
  clear button) over the app's `InputState`, its look shared in `components/shared/field.rs`; `InputState` and
  `InputEvent` re-exported from `iro_ui::text_field`.
- [x] 3. `TextArea` (growing up to `max_rows`, or a fixed height; `mono`, `invalid`) over the app's
  `TextareaState`.
- [x] 4. `NumberField` (`iro_ui::number_field::Size`, a unit, the style's steppers: − and + at the ends, or arrows
  stacked after the unit) over gpui-base's `NumberInput`, which clamps to the state's range and steps by its step.
- [x] 5. The Slider's value can be typed, and `field` shows a number box (ADR-0031); RadioGroup's second row sits in
  a Field.
- [x] 6. The Lab: Field, TextField, TextArea and NumberField pages, and the Slider's number-box rows, captured in
  each style beside the web Lab; a focused field's edge, ring and caret checked in a capture.
- [x] 7. Tests: each field named, reached by Tab and edited by keys, a disabled field taking no typing, the clear
  button, a text area growing with its lines and Tab leaving it, a number field stepping by keys and its + inside
  its limits and ignoring clicks when disabled, no redraw loop from setting the editor each frame; the slider's typed
  value (Enter commits once, snapped; Escape keeps it) and its number box's arrows; the label column's and the
  steppers' widths read from the tokens.

Found on the way:

- gpui-base's `Input` and `Textarea` add their own name to the element path, which hides the editor from its frame's
  `semantic_owner`; iro-ui draws the state itself, as they do.
- A disabled editor halves its own text, so disabled fields read fainter than the web's.
- gpui-base's editor doesn't tell accessibility it's disabled; it only ignores typing.
- `set_auto_grow` and `set_rows` always ask for a redraw, so TextArea applies them only when they change; the other
  setters it calls each frame (`set_disabled`, `set_text_align`) return early when nothing changes.
- A number box steps through `NumberInputEvent::Step` when its state has no step of its own, which is how the
  Slider's box moves the slider.
- gpui's `ch_width` measures the bundled mono fonts at 0.44 em, though their '0' is 0.6 em; the number's `6ch` uses
  0.6 em.
- GPUI takes one hover style per element, so NumberField's edge-only hover is a flag on the shared field look.
- The web's number box with a unit (`field` with `unit`) is too narrow in kami and sumi: "px" runs into the number.
  Rust draws it the same way.
- Not checked by a test: hover looks, the invalid ring and disabled fade in captures beyond kami's focused rows,
  target sizes (kon's stacked arrows are 20 × 16, as on the web).
- Not yet: the web TextArea's resize grip (ResizeGrip has no Rust twin), the token row's Backspace, NumberField's
  rate mode (`exp`), `format` (percent) and `largeStep`, wheel scrubbing, `SliderDefaults`. A number field with a
  unit is narrower than the web's.
- Nari approved R7 with ADR-0031.

### R6: Toggles

- [x] 1. `Checkbox` (a label and description that click it too, `indeterminate`) and `Switch`
  (`iro_ui::switch::{Size, Tone}`) over gpui-base's, each the whole row so the text clicks it; `on_change` sends
  the next value.
- [x] 2. `RadioGroup` (`RadioOption`, `iro_ui::radio_group::Orientation`) and `Segmented` (`SegmentedOption`,
  `iro_ui::segmented::Size`, `full`, icon-only options named and tipped by their `title`) over gpui-base's
  RadioGroup: one tab stop, arrows move the pick, values are `SharedString`s.
- [x] 3. `Slider` (`iro_ui::slider::{Size, Tone}`, a label row with the value, `format`, `unit`, `marks`,
  `reset_value`) over the app's `SliderState`, re-exported with `SliderEvent` and `SliderValue` from
  `iro_ui::slider`; the double-click reset is iro-ui's (ADR-0030).
- [x] 4. The Lab: a page for each of the five with the web page's rows (a `heading` helper for the web's `h3`),
  captured in each style beside the web Lab.
- [x] 5. Tests: role, name and state of checkboxes, switches, radios and segments, clicks sending the next value,
  disabled ones ignoring them, Tab and Space checking a box in `Root`; the slider's name, width and value text,
  Tab and an arrow stepping it, a press on the track moving it there, and a double click resetting it with one
  `Change` and one `Release`.

Found on the way:

- gpui-base's RadioGroup collects every `Radio` drawn inside it during layout, so an option can be a whole row.
- gpui-base maps the pointer through `SliderIndicator`'s bounds, so in iro-ui that is the whole 4 px bar; the fill
  and thumb sit inside it at the state's `percentage()`, which keeps a mapping the app set.
- gpui-base's Slider takes the caller's focus handle as it is, so Tab skipped it until the handle was made a tab
  stop; its Checkbox, Switch and Radio set their own.
- A toggle checks on Space's release: a test sends the key down and up, since `simulate_keystrokes` didn't.
- GPUI's spread shadow keeps its element's corners, so the thumb's 3 px ring is a round box behind it.
- On the web a hovered label lights a checked box's edge too (the label rule outranks the checked one); Rust does
  the same.
- The disabled look (`opacity: 0.45`) is one constant in `components/shared/` for the four toggles.
- Not checked by a test: target sizes, focus rings in captures, a Segmented option's tooltip, and the Lab's linked
  sliders while dragged. The thumb lights while pressed on it, not in a drag that starts on the track.
- Nari approved R6 with ADR-0030.
- Not yet: the knob, thumb and pop motions (GPUI can't move or scale an element by a transform, so they jump), the
  thumb growing under the pointer (kon's `thumb-grow`), the value's fixed `7ch` width, typing a value and `field`
  (NumberField, R7), `SliderDefaults`, and RadioGroup inside a Field (R7). The Lab's sliders that share a value
  follow each other through their states, since one `SliderState` can't drive two sliders.

### R5: Surfaces and feedback

- [x] 1. `Spinner` (the web arc, served by `Assets`): sized by `spinner-size` at the surrounding text size, in its
  color; it turns, or only pulses when motion is reduced, and stands still with `Motion::Off`. A label makes it a
  status.
- [x] 2. `Kbd` (with `on_fill`), `Divider` (`iro_ui::divider::Orientation`), `SectionTitle` (an icon, a heading
  level, actions).
- [x] 3. `Panel` (`iro_ui::panel::Tone`), `Notice` (`iro_ui::notice::Tone`: the style's icon for errors, title,
  text as children, actions), `EmptyState` (`iro_ui::empty_state::Tone`), with CSS's `color-mix()` in oklab and
  srgb (`components/shared/color.rs`, checked against CSS Color 4's formulas).
- [x] 4. `Tooltip` (`iro_ui::tooltip::Side`, a shortcut, a delay, `disabled`) over gpui-base's `TooltipOverlay`,
  which `init` registers on `Root`; IconButton shows its label as a tooltip with `shortcut`, and Button and
  IconButton take `loading`.
- [x] 5. The Lab: a page for each of the eight with the web page's rows, Button's loading row and IconButton's
  shortcut and loading, captured in each style beside the web Lab; the tooltip on hover, top and bottom.
- [x] 6. Tests: the color mixes (against the browser's, from the export), the spinner's fade, every surface drawn in one window, a loading button ignoring
  clicks, a tooltip hovered past its delay with its trigger still clickable.

Found on the way:

- gpui-base has the tooltip's overlay, timing and placement but no trigger; iro-ui wires hover to it and reads
  the trigger's bounds while painting (ADR-0029). IconButton attaches it to the button itself, so its
  tree and styles stay the same when it's disabled. It doesn't open on keyboard focus yet.
- An absolute child without insets sits where it would flow, not at its parent's corner: the bounds the tooltip
  first read were one trigger lower.
- The test harness finds only elements with listeners, so roles on plain elements (a notice's alert, a heading)
  and the tooltip's popup are checked in captures.
- Not yet: letter spacing (SectionTitle's caps; GPUI's text has none), `text-wrap: balance` (EmptyState),
  Panel's landmark element, and a role for Divider (an id per divider would be needed). Notice's progress row
  waits for ProgressBar. The Lab's 960 px window wraps sumi's third empty state onto its own line.
- Nari approved R5 with ADR-0029.

### R4: First controls

- [x] 1. `Button` (`iro_ui::button`): six variants, three sizes, icons before and after the text, `pressed`
  toggles in the accent or action tone, `invalid`, `disabled`; `Styled` overrides its size (the Lab's Generate).
- [x] 2. `IconButton` (`iro_ui::icon_button`): six variants with `Overlay` and `Scrim`, five sizes with
  `ExtraSmall` and `Tall`, `active`.
- [x] 3. `Badge` (`iro_ui::badge`): seven tones and an icon.
- [x] 4. `Chip` (`iro_ui::chip`): three sizes, an icon, a count, `selected` filter toggles, a named × (`on_remove`).
- [x] 5. `components/shared/`: `control()` draws every clickable part over gpui-base's Button (colors, hover,
  edge, corners) with the keyboard focus ring: 2 px with a see-through gap, its corners following, since GPUI has
  no outline. A control's icons follow its hover color.
- [x] 6. The Lab: a sidebar of pages and style, theme and accent pickers built from Button, in gpui-base's
  `Root`; captures leave them out. A page for each of the four with the web page's rows, captured in each style
  beside the web Lab.
- [x] 7. Tests: role, name and toggled state, heights and 24 px targets, clicks, a disabled button ignoring them,
  the chip's × with its name.
- [x] 8. Nari's call on the four: approved, with the CSS's literals as Rust constants (ADR-0028).

Found on the way:

- gpui-base's Button already drops hover and active styles while disabled.
- Tab and Shift-Tab between controls come from gpui-base's `Root`: a window without it moves no focus. Apps
  need it (`adopting-rust.md`, R9).
- gpui-base's snapshot reports a toggle's pressed state as `checked`; test windows build no accessibility tree.
- Values the web CSS writes as literals (the 35, 22 and 60 % mixes, `brightness(1.1)`, weights 500 and 600, the
  ring's 2 px) are named constants beside the code that uses them, each citing its CSS file (ADR-0028).
- `badge-fill-mix` is 0 or 1 in every style, so Badge picks ink or fill instead of mixing in oklab.
- Medium (500) text in kon's Segoe UI Variable Text measures within a pixel of the web's.
- Not yet: the press scale (GPUI can't transform an element), color transitions (instant), the overlay's 2 px
  backdrop blur, `loading` (Spinner, R5), IconButton's tooltip, shortcut and badge (Tooltip and Kbd, R5;
  CountBubble), and an invalid flag for screen readers (GPUI's accessibility has none).

### R3: Icons

- [x] 1. `pnpm export:design` also writes `rust/iro-ui/design/icons/`: each of the 193 icons as
  `<name>.line.svg` and `<name>.solid.svg`, and `index.json` with the categories (`web/scripts/export-icons.ts`).
- [x] 2. `build.rs` writes `IconName` (one variant per icon), its drawings and `ICON_CATEGORIES`, and fails on an
  icon missing a drawing.
- [x] 3. `iro_ui::Assets`, the asset source an app hands to GPUI (`Assets::with(app_assets)` keeps the app's
  own); it serves `iro-ui/icons/<name>/<line|solid>/<stroke>.svg`, with the style's `icon-stroke` in the line
  drawing.
- [x] 4. `Icon::new(IconName::Search)`: the style's drawing (line in kami and kon, solid in sumi), `.size`,
  `.color`, `.stroke`, `.label`. Tests: every icon loads in both drawings; each style picks its drawing and stroke.
- [x] 5. The Lab's Icons page, captured in each style; the drawings match the web Lab's shape for shape.

Found on the way:

- The web set's files import each other without extensions, so the export loads them through Vite
  (`ssrLoadModule`), with no browser.
- resvg draws the solid drawings' masks (cut-outs, slashes) as the web does.
- A GPUI svg takes no color from its parent, so `Icon` defaults to `fg`; a component passes its own.
- gpui-kit's test lookup sees only gpui-base controls, so `Icon`'s label (role `Image`) isn't checked by a test.
- Not yet in the Lab: the web page's filter, size and both-drawings controls; they need the first controls (R4).

### R2: Tokens

- [x] 1. `pnpm export:design` in `web/`: 388 tokens in 140 looks, plus each style's `smooth` and `reduced` motion
  modes, to `rust/iro-ui/design/tokens.json` in about 4 s; two runs give the same bytes.
- [x] 2. `build.rs` writes `Tokens` (one field per contract token, its description as the doc) and fails on a
  missing or unknown name or kind; `src/tokens/` reads each kind into gpui types.
- [x] 3. The `Iro` global: `Look` (style, theme, accent, `Motion`, `Contrast`), `set_look`, `cx.tokens()`, and
  gpui-base's reduced motion set to match. A test walks every look in every motion mode.
- [x] 4. The Lab draws from the tokens; a Tokens page; captures of every page in each style.
- [x] 5. Fonts: Geist, Geist Mono, JetBrains Mono, Nunito Sans and Cinzel (OFL, upright variable TTF, 1.2 MB) in
  `iro-ui/src/fonts/`, registered by `init`; `Fonts` picks each look's families; the Lab draws in them, with
  400, 500 and 600 shown for each font token.
- [x] 6. Done checks: `check.ps1` and `pnpm check` pass; captures of the Tokens page in each style; ADR-0027.

Found on the way:

- Font-relative lengths (`1.15em`, `calc(1.6em + 2px)`) are read at two font sizes and kept as `px` plus `em`
  (`EmLength`). Window-relative lengths fail the export, except `dialog-max-height` and `sheet-width`, frozen at
  the export's 1280 × 720 page until the Rust Dialog and Sheet need them (R8).
- Checked against the CSS by hand: durations, radii, shadows, paddings and sizes in all three styles.
- `motion="off"` sets the same tokens as `reduced` and also kills transitions in CSS; Rust reads `Motion::Off`
  in code.
- Easings come out structured (`Bezier`, `Linear` stops), so no CSS parsing in Rust.
- gpui quits when its last window closes, so the capture keeps one hidden window and swaps the page and look in
  it.
- Left as text for now: the one gradient (`scrollbar-grab`) and layout keywords (`auto`, grid templates).
- DirectWrite names Nunito Sans (width axis) "Nunito Sans Normal"; the variable fonts' weights draw correctly.
  Geist sans is only reached where Segoe UI is missing, so it isn't checked on Windows.

### R1: Scaffold

- [x] 1. `rust/rust-toolchain.toml`: Rust 1.100.1 (minimal, clippy, rustfmt) beside the PC's default.
- [x] 2. The workspace: `gpui-kit =0.12.0` (`gpui-pre`), `Cargo.lock` committed.
- [x] 3. `iro-ui`: `init`, `iro_ui::gpui`; a test that gpui-base controls work after `init`.
- [x] 4. `iro-lab`: one placeholder page; `--capture <dir>` behind the `capture` feature.
- [x] 5. `rust/check.ps1`: fmt, clippy, tests and sizes in one run.
- [x] 6. `rust/CHANGELOG.md`, the Rust commands in `AGENTS.md`, this tracker.
- [x] 7. Done checks: `check.ps1` passes (5 s once built; the first build on 1.100.1 took 1 min 15 s), and a capture
  of every page takes 5 s with no window on screen. The visible Lab (`cargo run -p iro-lab`) is Nari's to open.

### R0: GPUI spike

Done in a scratch crate, nothing in the repo. gpui-kit 0.12 (`gpui-pre` 0.3.15) builds with nightly 1.102 but not
stable 1.97 (a newer standard-library function), hence the pin in R1. A hidden window draws into an image in about
1.6 s once resized and drawn by hand (ADR-0024 → Capturing). gpui-base's Input passes typing, Backspace and set_value
headless; its Checkbox reports `CheckBox`, its name and checked state, and a click flips it. AccessKit is in the pin
on Windows (`accesskit_windows` under `gpui-pre-windows`).

### Later

- An app that offers both styles bundles the component CSS twice (about 15 kB), because each style's `index.css`
  imports `components.css`. A shared `iro-ui/components.css` import would fix it at the cost of a second import line.
- Moving PrepKit, then BlomboUI, onto iro-ui: separate tasks in those apps. BlomboUI's own controls come into
  iro-ui first (ADR-0017, M31 to M44).
- UmeSync (Svelte) could use the CSS layer and `iro-ui/effects` in place of its own copies; it follows the ume
  family's rules, so that's its own decision there.
- Bigger pieces, each worth its own decision when an app needs it: a workflow canvas (nodes and edges with pan and
  zoom), heatmap and scatter charts, long lists that render only what's on screen, lists reordered by dragging, a
  kanban board, and right-to-left text across every component.

## Rules

`.claude/rules/architecture/`:

- `overview.md`: the two libraries, the design export, where top-level things go (always loaded).
- `web/modules.md`: the web package's modules, where new things go and its public surface (`web/**`).
- `web/code-organization.md`: file size, section order and dividers for `web/src/`, `lab/`, `scripts/`, `tests/`.
- `web/components.md`: how a component is built and added (`web/src/components/**`).
- `web/styles.md`: the token contract and how to add a style, theme, accent or token (`web/src/styles/**`).
- `web/lab.md`: the Design Lab's layout, imports and how to add a Lab page, template or frame feature (`web/lab/**`).
- `web/ui-checks.md`: the promises and the checkers (always loaded).
- `rust/modules.md`: the Rust crates' modules, where new things go and their public surface (`rust/**`).
- `rust/components.md`: how a Rust component is built and added (`rust/iro-ui/src/components/**`, `rust/iro-lab/**`).
- `rust/code-organization.md`: file size, section order and dividers for Rust files.
