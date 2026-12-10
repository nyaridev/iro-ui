# Changelog

The web library's changes. The Rust library has its own `rust/CHANGELOG.md`.

## Unreleased

## 2.2.0 (2026-12-10)

No changes.

## 2.1.0 (2026-12-10)

- `Toaster` takes `offset`: how much further in, in px, the toasts sit from the bottom and their corner's side,
  for a window that draws its body inside a see-through margin.

## 2.0.0 (2026-12-06)

- **Breaking, install only:** the package moved into the repo's `web/` folder (ADR-0023), so installs name it:
  `pnpm add "github:nyaridev/iro-ui#v2.0.0&path:/web"`. Imports, props and tokens are unchanged. This release is
  `2.0.0`.
- The web and Rust libraries now share one version and one `vX.Y.Z` tag (ADR-0033). From here on a release can
  leave the web library unchanged, or be a major for a break in the Rust library; this changelog says so.

## 1.8.0 (2026-12-02)

- New tokens (ADR-0022): `--iro-edge-hover`, `--iro-toggle-edge`, `--iro-field-focus-edge`, `--iro-field-focus-ring`,
  `--iro-field-invalid-edge`, `--iro-field-invalid-ring`, `--iro-field-valid-edge`, `--iro-field-valid-ring` (a ring
  is a whole `box-shadow`), `--iro-select-focus-ring`, `--iro-switch-edge-hover`, `--iro-thumb-focus-ring`, `--iro-scrub-focus-edge`,
  `--iro-scrub-focus-ring`, `--iro-scrub-focus-outline`, `--iro-inline-focus-edge`, `--iro-chip-picked-count-ink`,
  `--iro-kbd-on-fill-tint`, `--iro-star-scrim-empty`, `--iro-tree-selected-meta-ink`, `--iro-crop-under-ink` and
  `--iro-card-heart-ink`. Every field and toggle uses them; kami and sumi set the values they had.
- Change: kon at normal contrast is BlomboUI's exact look in every theme: fields rest on the line and take the strong
  line under the pointer; focused, invalid and valid fields get BlomboUI's 70 % edge and soft 2 px ring; toggles rest
  on the strong line, and an off switch keeps it under the pointer; a focused Select is ringed only while open; `fg-3`, `fg-4` and the prompt's escape ink are BlomboUI's. So are the light theme's palette, action and syntax
  inks, the other themes' red, purple and pink inks, the action fill, a focused slider thumb's and inline input's
  60 % ring, a scrub field's focus outline, a picked chip's count, a key cap's tint on a filled button, empty stars on
  a picture, a selected tree row's meta, a too-small crop's chip, a pressed heart, the light viewer's step buttons and
  the light thumb shadow. kon's `contrast="more"` now holds
  kon's former normal values (3:1 edges, lighter muted text, solid rings) in place of BlomboUI's stronger high
  contrast, and keeps ADR-0014's promises there.
- New tokens (ADR-0017): `--iro-control-gap`, `--iro-control-pad-sm`/`-md`/`-lg` and `--iro-control-icon-sm`/`-md`/`-lg`
  for text controls; `--iro-icon-end` (the opacity of an icon after a control's text); `--iro-shadow-control`;
  `--iro-danger-fill` (the hue danger tints and edges mix from) and `--iro-disabled-danger`; `--iro-image-scrim` and
  `--iro-on-image` for controls over pictures. kami and sumi set the values they had, so they look the same. Tailwind
  names: `danger-fill`, `disabled-danger`, `image-scrim`, `on-image`, `shadow-control`.
- Change: kon's buttons match BlomboUI's: a 6 px icon gap, 10 px padding on small ones, 14/15/17 px icons, an icon
  after the text at 70 %, no shadow on secondary ones, the danger tint and edge mixed from the red fill, and a dark
  red fill on a disabled danger button.
- Change: kon's tints (`accent-soft`, `success-soft`, `warning-soft`, `danger-soft`, `info-soft`) are mixed like
  BlomboUI's badges and pressed buttons: the palette fill at 15 %.
- New: `invalid` on `Button`: a red outline on a red tint, kept while disabled, for something wrong it shows (a picked
  file that's gone).
- New: `IconButton` sizes `xs` (24 px) and `tall` (as tall as its row), variants `overlay` (over a picture) and
  `scrim` (on a dark backdrop), and `badge` (a `CountBubble` on its corner).
- Fix: a pressed `Button` took its variant's hover fill and edge under the pointer, so it looked unpressed; it keeps
  its edge and a stronger tint now.
- Fix: disabled outline and ghost `Button`s and disabled `IconButton`s lit up under the pointer; hover looks now skip
  disabled buttons.
- Fix: a `scrim` `IconButton`'s focus ring is light like its icon, so it shows on the dark backdrop in light themes.
- New tokens (ADR-0017, M32), in a new `controls` group: `--iro-field-pad`, `--iro-field-gap`,
  `--iro-field-label-width`, `--iro-field-label-gap`, `--iro-field-label-leading`, `--iro-text-area-min`,
  `--iro-input-hover`, `--iro-input-disabled`, `--iro-input-disabled-ink`, `--iro-disabled-opacity`; list rows:
  `--iro-option-height`, `--iro-option-ink`, `--iro-option-active`, `--iro-option-cursor`, `--iro-option-check-order`,
  `--iro-option-hint-size`, `--iro-group-label-size`, `--iro-group-ink`, `--iro-group-indent`, `--iro-group-gap`,
  `--iro-group-rule`; picks: `--iro-picked`, `--iro-picked-active`, `--iro-picked-ink`, `--iro-picked-gap`. And
  `--iro-weight-strong` in `type`. kami and sumi set the values they had.
- Change: kon's fields, lists and calendar match BlomboUI's: 10 px padding, a 6 px gap between label, control and
  message, no fill change under the pointer, disabled fields dimmed whole, a 180 px settings-row label column, 32 px
  list rows that are quiet until highlighted, the check at a row's end, accent group headings split by a line, green
  picks in a MultiSelect, and medium-weight calendar labels.
- Change: `Select` and `MultiSelect` open like a search box: opening empties the field (the pick stays as its
  placeholder) and shows a search icon, typing filters, and a click on the field opens or closes it.
- Change: `MultiSelect` takes typing to filter, like `Select`, and stays open while picking; new `clearLabel` (a first
  row that clears every pick), `emptyText`, `invalid` and `openLabel`.
- New: `PickerField`, a field that shows the picked item's picture, name and path and opens a picker.
- New: `valid`, `mono`, `onClear` and `clearLabel` on `TextField`; `labelWidth` and `action` on `Field`.
- Fix: `TextField` was 2 px taller than the other controls of its size; it's the control height now.
- New tokens (M33): `--iro-action`, `--iro-action-hi`, `--iro-action-ink`, `--iro-on-action` (a screen's main action;
  the accent in kami and sumi, BlomboUI's Generate orange in kon), with Tailwind names; in `controls`:
  `--iro-control-label-weight`, `--iro-slider-value-ink`, `--iro-slider-value-leading`, `--iro-thumb-grow`,
  `--iro-mark-width`, `--iro-mark-height`, and the number field's `--iro-stepper-columns`, `-rows`, `-areas`, `-align`,
  `-inset`, `-rule`, `-sign`, `-arrow`, `-icon`.
- New: `Slider` `size`, `field` (a number box beside the label), `unit` and `tone="action"`; `SliderDefaults` sets the
  size and number box for every slider inside.
- New: `NumberField` `unit` and `exp` (rates: written out in full with their e-notation beside them, stepped by the
  leading digit, typed e-notation read).
- New: `Button` `variant="action"` (the button that starts a screen's job) and `tone="action"` for a pressed toggle
  that belongs to it.
- Change: kon's number controls match BlomboUI's: a number field's arrows stacked at its end after the number, a
  slider's regular-weight label, its value in full text, thumbs that grow under the pointer, hairline marks.
- Change: `NumberField` shows no thousands separators unless `format` asks for them (1024, like the Slider and
  ScrubField).
- Fix: `NumberField` was 2 px taller than the other controls of its size.
- Fix: double-clicking a `ScrubField` resets it; its first click used to open typing and block the reset.
- New tokens (M34): `--iro-action-solid` (the action color as a fill with nothing on it) and `--iro-shadow-knob` (a
  switch's knob; `--iro-shadow-thumb` is the slider's now), with the Tailwind name `action-solid`; in `controls`:
  `--iro-check-box`, `--iro-check-mark`, `--iro-check-gap`, `--iro-chip-pad`, `--iro-chip-remove`,
  `--iro-selected-edge`, `--iro-segment-weight`, `--iro-segment-gap`, `--iro-segmented-sm`. kami and sumi set the
  values they had.
- New: `Switch` `tone="action"`; `title` on `Segmented` and `MultiSegmented` options, and `label` is optional, for
  icon-only options.
- Change: kon's toggles match BlomboUI's: 18 px checkboxes with a 13 px check and a 10 px gap, medium-weight segments
  2 px apart, a 30 px small segmented control, roomier chips (12 px, 10 px when small) with a 20 px × and a 60 %
  accent edge when picked, and BlomboUI's knob shadow.
- Change: a chip's text sits in its middle when the chip is stretched (a grid of chips).
- Fix: a small `MultiSegmented` was as tall as a medium one; it's the small height now, and a row that wraps grows.
- New tokens (M35), in `controls`: `--iro-tab-height`, `--iro-tab-weight`, `--iro-tab-icon`, `--iro-tab-line-inset`,
  `--iro-tab-line-ink`, `--iro-tab-chip-pad`, `--iro-tab-chip-gap`, `--iro-tab-check-left`, `--iro-tab-check-gap`,
  `--iro-tab-menu-end`. kami and sumi set the values they had.
- New: `problem` on a tab: its tooltip, and a chip tab turns red (a pass that can't run yet).
- Change: kon's tabs match BlomboUI's: medium-weight text, 16 px icons, 36 px line and folder tabs, a line tab's
  underline in the accent ink and 8 px in from its sides, 10 px chip tabs 6 px apart, a tab's checkbox 12 px in.
- Change: ← → pick the tab they reach (they used to move focus only, and Enter picked it); a click still picks on
  release.
- Change: a row of tabs too wide for its space scrolls sideways (chip tabs wrap, as before).
- New tokens (M36), in `controls`: `--iro-popup-nudge`, `--iro-tooltip-weight`, `--iro-tooltip-radius`; menus:
  `--iro-menu-width`, `--iro-menu-item-pad`, `--iro-menu-item-gap`, `--iro-menu-icon`, `--iro-menu-icon-ink`,
  `--iro-menu-rule-inset`, `--iro-shortcut-text`, `--iro-shortcut-key`, `--iro-context-menu-width`,
  `--iro-context-menu-drop`; dialogs: `--iro-dialog-width`, `-max-height`, `-fill`, `-foot-fill`, `-head-pad`,
  `-head-rule`, `-title-font`, `-title-size`, `-title-leading`, `-desc-columns`, `-desc-gap`, `-desc-end`, `-body-pad`;
  `--iro-sheet-width`, `--iro-sheet-edge`; the palette's `--iro-palette-search-icon`, `-list-pad`, `-row-pad`,
  `-arrow`; toasts: `--iro-toaster-inset`, `--iro-toaster-flow`, `--iro-toaster-width`, `--iro-toast-pad`, `-gap`,
  `-icon`, `-text-pad`, `-title-weight`, `-close`, `-action-side`, `-action-below`, `-enter-x`, `-enter-y`, `-exit-x`;
  `--iro-error-alert` and `--iro-error-cross`, which of an error's marks shows (toasts, and notices since M39). kami and sumi set the values they had.
- New: `checked` (one mode of several, with a check), `hint` and `{ heading }` entries in menus; `header` and `width`
  on `Menu`.
- New: `width`, `bare` and `aria-label` on `Dialog`, whose `title` is optional now; `bare` and `aria-label` on
  `Sheet`, whose `title` is optional too.
- New: `thumb` on a `PaletteItem`, a picture in place of its icon.
- Change: kon's overlays match BlomboUI's: tooltips, popovers and menus 2 px further out, medium-weight tooltips,
  240 px menus (230 px right-click menus, opened just below the pointer) with 16 px icons and key caps for shortcuts,
  dialogs with the description in a ruled header, BlomboUI's sheet width and edge, the palette's spacing and the
  arrow on its active row, and toasts in the bottom-left corner, newest at the bottom, with the action as a link under
  the message.
- Change: a toast stays 3.8 s, an error 7 s (Base UI's 5 s before), and four show at once.
- Fix: a menu's icons sat at the end of their rows in kon, where a list puts its check.
- New tokens (M37), in `controls`: `--iro-badge-pad`, `--iro-badge-height`, `--iro-badge-gap`, `--iro-badge-tint`,
  `--iro-badge-fill-mix`, `--iro-kbd-height`, `--iro-kbd-weight`, `--iro-kbd-edge`, `--iro-spinner-size`,
  `--iro-meter-warning`, `--iro-meter-danger`. kami and sumi set the values they had.
- New: `RunBar`, a run's progress as a strip with its text in the fill, split into its stages.
- New: `tone="action"` on `Badge`; `onFill` on `Kbd` (a key cap on a filled button); `width` on `Meter`.
- Change: kon's feedback matches BlomboUI's: 20 px medium-weight badges tinted from the palette fill, 18 px key caps
  with a stronger edge, 16 px spinners, and the meter's padding, caps label and yellow and red fills.
- New: `CurveChart` (M38), a learning curve: one measure over steps, its raw values faint under a smoothed line
  (`smoothing`), on a linear or log axis (`log`) fitted to the data, with the latest value in its caption and a well
  while it has none.
- Change: Shift with the arrow keys moves a chart's readout 10 points at a time.
- New tokens (M39), in `controls`: a collapsible's header, chevron, title and summary, body and on/off looks
  (`--iro-collapsible-head`, `-gap`, `-trigger-end`, `-end`, `-shadow`, `-chevron`, `-chevron-order`, `-turn`,
  `-turn-open`, `-text-flow`, `-text-align`, `-text-gap`, `-summary-size`, `-body-pad`, `-body-rule`, `-on-edge`,
  `-off-title`, `-off-body`); a notice's spacing and tints (`--iro-notice-pad`, `-gap`, `-leading`, `-icon`,
  `-fill-mix`, `-wash-under`, `-edge`, `-edge-under`, `-info-wash`, `-info-edge`, `-info-ink`, `-actions-gap`,
  `-actions-top`); an empty state's spacing and icon tile (`--iro-empty-pad`, `-gap`, `-icon-gap`, `-action-gap`,
  `-icon`, `-glyph`, `-icon-radius`, `-icon-fill`, `-icon-ink`, `-icon-shadow`, `-title-size`, `-warning-fill`,
  `-warning-edge`); `--iro-section-title-height`. kami and sumi set the values they had.
- New: `InheritField`, a setting that follows a base value until it's given its own, with a Base / Custom link.
- New: `icon` and `actions` on `Collapsible`, and its `base` and `info` tones; `tone="info"` on `Panel`.
- Change: kon's surfaces match BlomboUI's: a collapsible's 44 px header with its chevron at the end and the summary
  under the title, a line over its body, an accent edge and icon tile while its switch is on; notices washed from
  the palette fill with an untinted info notice; a 56 px empty-state tile in the accent ink.
- Change: a collapsible's title stays on one line and ends in an ellipsis when it doesn't fit.
- Fix: a switched-off collapsible's title in kami and sumi dims to 65 % (50 % put it under 4.5:1).
- New tokens (M40), in `controls`: a drop zone's padding, corners, tile and drag-over looks (`--iro-drop-pad`,
  `-pad-compact`, `-radius`, `-tile`, `-tile-compact`, `-tile-gap-compact`, `-tile-radius`, `-glyph`,
  `-glyph-compact`, `-lift`, `-over-fill`, `-over-edge`, `-over-tile`); `--iro-inline-mono-size`,
  `--iro-inline-hover-edge`; a property list's rows and copy button (`--iro-props-label-column`, `-label-gap`,
  `-row-height`, `-row-pad`, `-row-gap`, `-rule`, `-copy-place`, `-copy-size`, `-copy-margin`, `-copy-rest`,
  `-mono-leading`); a tree row's height, gap, chevron and icon (`--iro-tree-row-height`, `-gap`, `-chevron-slot`,
  `-chevron-slot-lg`, `-chevron-size-lg`, `-icon-size`, `-icon-size-lg`, `-icon-slot`, `-meta-size-lg`); a veil's
  cover and tag (`--iro-veil-cover`, `-gap`, `-tag-fill`, `-tag-pad`, `-tag-spacing`, `-tag-icon`); a rating's stars
  (`--iro-star-size`, `--iro-star-pad-sm`, `--iro-stars-pad`, `--iro-star-pad-static`). kami and sumi set the values
  they had.
- New: `StatStrip`, headline numbers in one strip of cells; `FloatingBar`, the bar of actions for picked things,
  floating in the root's layer over the page.
- New: `variant="bar"` on `InlineInput`; `iconOnly` on `DropZone`; `labelWidth` on `PropertyList`; `size="xs"` on
  `CopyButton`; `tone="scrim"` on `StarRating`.
- Change: kon's library pieces match BlomboUI's: 40 px drop zones with a 48 px tile, 28 px tree rows with 14 px icons,
  tight property rows whose copy button shows on hover, inline inputs in 12.5 px mono with a quiet hover edge, a veil
  tag with its eye mark, 17 px stars.
- Fix: a rating's stars show the pointer and grow under it (the rules targeted buttons; Base UI's radios are spans).
- Fix: a selected tree row's meta text reads at 4.5:1 (it's `fg-2` on the selected tint).
- New tokens (M41), in `controls`: a lightbox's backdrop and margins (`--iro-lightbox-backdrop`, `-blur`, `-pad`,
  `-pad-narrow`), its top bar (`-bar-position`, `-bar-pad`, `-count-display`, `-close-fill`), its picture (`-gap`,
  `-img-radius`, `-img-shadow`) and its step buttons (`-step-fill`, `-step-fill-hover`, `-step-ink`, `-step-ink-hover`,
  `-step-radius`, `-step-inset-narrow`). kami and sumi set the values they had.
- New: `PlaceholderArt`, a seeded made-up picture; `ImageStrip`, picture tiles between wrap-around buttons that draws
  only the tiles in view (`keys` steps with ← / → anywhere on the page); `ImageCarousel`, a picture stage with a strip,
  NSFW veils, a counter and a video tag; `ImageCompare` (flip, slider or side by side) and `ImageCompareDialog`.
- New: `preview` on `Image`: a small picture shows at once, and `src` swaps in when it's near the screen, needed and
  decoded.
- New: `Lightbox` zooms with the wheel on the picture (drag to move, double-click to fit) and steps with the wheel
  beside it; an image takes `preview`, `width`, `height` and `video`; `actions` and `onOpenTab`; its buttons show
  their shortcuts in tooltips.
- Change: kon's lightbox matches BlomboUI's viewer: the page at 75 % under a 12 px blur, 40 × 80 px margins (12 px at
  the sides under 48rem), a bare close button in the corner, no count, square pictures without a shadow, dark step
  buttons (in the light theme, light ones in the theme's colors, since BlomboUI's white-on-light reads at 2.2:1).
- New: `CropBox`, a crop box over a picture (move, resize, draw anew, keep a ratio, a smallest size in red, or only
  show a saved crop); `ImageFramer`, a picture on a canvas of another size (cropped to fill, fitted or stretched, with a
  zoom and a position); `MaskPainter`, a mask painted over a picture (brush, eraser, undo, invert, clear, zoom and pan,
  a tint) that saves as a black-and-white PNG.
- New icon: `ContrastIcon`.
- New: `MediaCard`, a picture card for a grid (title, type, a tag, a status mark that outlines it, a footer, NSFW
  pictures blurred until clicked, info and favorite buttons on hover); `FallbackFace`, a checkerboard in a palette color
  with an icon, for a missing picture. `shape="card"` on `Avatar` fills a profile card edge to edge.
- New tokens (M43), in `controls`: `--iro-card-selected-glow` (kon: BlomboUI's light glow, the accent's on light) and
  `--iro-card-face-alt`. kami and sumi draw a selected card with a 2 px accent ring.
- New: `contrast="more"` on `IroRoot` (`data-iro-contrast="more"`): stronger text, borders, field edges and fields in
  every style and theme, mixed from the theme's own colors (ADR-0020). `font` on `IroRoot` sets the UI text's font
  family.
- New: `SyntaxText`, a prompt in the image-generation prompt syntax's colors (weights, LoRAs, wildcards, choices,
  BREAK, escapes, errors with their reason on hover). New entry `iro-ui/editor` with `SyntaxEditor`, the same colors
  in a CodeMirror 6 editor (Ctrl+Enter submits, `insert` at the cursor, a resize grip, the app's own `extensions`);
  CodeMirror is an optional peer dependency, needed only for this entry (ADR-0021).
- New tokens (M44), in `syntax`: `--iro-syntax-weight`, `-lora`, `-wildcard`, `-break`, `-escape`, `-invalid` and
  `--iro-syntax-editor-size`. kami and sumi take the palette's inks.
- The Design Lab has a Batch template (a batch run's stage: the picked file, a strip of every file with its state, and
  what each got), and Contrast and Font pickers on every column.

## 1.7.0 (2026-11-13)

- New: `GemIcon` (`gem`), a tall hexagon gem with a smaller one inside, beside the trophy and the crown.

## 1.6.0 (2026-11-13)

- New: `defaultWidth` and `onWidthChange` on a resizable `Sheet`, so an app can open it at the width the user picked
  last time; `onWidthChange` gets null when they double-click back to the default.
- Change: `Sheet`'s scrollbar sits in its right padding, so its content keeps even sides whether it scrolls or not.

## 1.5.0 (2026-11-13)

- New: `resizable` on `Sheet`: a grip along its inner edge changes its width by dragging or the arrow keys, and a
  double-click (or Enter) goes back to the default width. It keeps at least 16rem and never outgrows the window.
- New: `side` on `ResizeGrip`: `"start"` puts it on the box's left or top edge, for a box that grows that way.
- Change: a `ResizeGrip` without `fitSize` now says that a double-click goes back to the default size, instead of
  fitting the content.

## 1.4.1 (2026-11-13)

- Fix: a `ListItem` without `onClick` (and every `stretched` one) was 16 px taller than one with it, because its
  padding came on top of the minimum height. Every row is now `--iro-control-lg` tall at least.

## 1.4.0 (2026-11-13)

- New: `actions` on `Sheet`, for buttons in its header just before the × button ("Open in browser", "Refresh"). The
  title takes the rest of the row, so a long one ellipsizes before the buttons instead of pushing them.

## 1.3.0 (2026-11-12)

- New: three `ListItem` props for richer rows. `stretched` puts the row's button under its content instead of around
  it, so chips, links and buttons in the title and description stay clickable; the button is named by the title.
  `expanded` draws a chevron in front that turns when open and sets `aria-expanded` on the row's button. `wrap` lets
  the title and description wrap instead of cutting them off: the title lays its children out in a wrapping row
  (a name and its badges), and each child of `description` starts a line.

## 1.2.0 (2026-11-12)

- New: `SingleSelect`, a dropdown that picks one option with nothing to type: a button that shows the pick (and its
  icon) and opens the styled list, with a check on the picked row. It takes Select's `SelectOption` list, groups
  included, and `value` (`T | null`), `onValueChange`, `placeholder`, `size`, `disabled`, `id`, `className` and
  `aria-label`, like `MultiSelect` for one value. `Select` keeps its type-to-filter field.

## 1.1.0 (2026-11-10)

- New: `axis` on `BarChart` and `LineChart`, typed `ChartAxis`, for the value axis: `ticks` (`"auto"`, `"whole"`
  or `"decimal"`), a fixed `step`, about how many steps (`count`), its ends (`min`, `max`) and how tick labels read
  (`format`, such as `` (value) => `${value}%` ``). The tips, readout and data table keep using the chart's `format`.
- Changed: a chart whose values are all whole numbers gets whole-number ticks, so small counts no longer show 0.25,
  0.5 and 0.75 on the axis. `axis={{ ticks: "decimal" }}` keeps the old steps.

## 1.0.1 (2026-11-10)

- Fix: `TestResults` and its CSS were missing from the package (an ignore rule meant for Playwright's output
  matched the component's folder), so importing any style failed to build.

## 1.0.0 (2026-11-10)

The first release: three styles (kami, sumi, kon), over 120 components, the effects and icons entries, and the
Design Lab.

- New: four more backdrop layers, as options of `mountBackdrop` and props of `Backdrop`, drawn on the GPU like the
  liquid (ADR-0016): `aurora` (curtains of light in the glow colors, with rays rising from a bright, swaying edge),
  `mesh` (a full background of the glow colors drifting and blending under soft folds of light), `spotlight` (a soft
  light that follows the mouse, with dust glinting in it) and `grid` (a dot grid that swells like a lens and lights up
  around the mouse), plus `paper` (a washi surface of tooth, fibers and pulp, lit from the top left), `dust` (specks
  and bokeh drifting through shafts of window light), `contours` (a slowly shifting elevation map in hairline contour
  lines) and `ink` (sumi-e ink bleeding through wet paper, with darker rims). They mix on one canvas, and show in
  every style, kami included. The Lab's Effects page shows each.
- New: every backdrop layer takes settings: `true` for its defaults, or an object such as `dust={{ count: 2, shafts:
  1.5 }}`. All take `speed`, `intensity` and `colors` (up to three CSS colors in place of the glows); each has a few
  of its own (`AuroraOptions`, `DustOptions`, `ContoursOptions`…). `paper={{ animated: true }}` lets its light sway.
  The new `updateBackdrop(host, options)` changes them while it runs, without restarting; `<Backdrop>` does this when
  its props change. The Lab's Effects page has a tuner for every layer.
- Changed: the liquid and the new layers compile their shaders in the background where the browser can, so a
  backdrop never holds up the page.
- New: window effects come in pairs, `closeX` and `openX(node, options)`, in `iro-ui/effects` (ADR-0016): Reveal,
  BlackHole, Crt (an old screen switching off into a line and a dot; `color`), Genie (pouring into a dock button or a
  box; `target`, `bend`), Burn (fire that chars the window away from the bottom, with embers and ash), Shatter (glass
  that cracks where it's struck and falls in shards; `from`), Ripple (a drop on water that washes the window away
  from a point, lit from above; `from`), InkBleed (ink that runs down and dries away; `color`) and Fold (an
  accordion that folds away). A close leaves the window hidden and any open brings it back, so they mix;
  `hideWindow(node)` starts one hidden. `from` is a point, such as a click, or an element. Each takes `speed` and
  follows the motion mode.
- New: feedback for what happened to a window: `shake` ("no"; `strength`), `pulse` ("look here"; `color`, `count`,
  `strength`), `flash` ("this changed": a highlight wash under the content), `success` ("saved": a pop and a ring),
  `bounce` ("something new"; `height`), `wiggle` (a hint), `heartbeat` ("liked") and `tap` ("got your press";
  `from`). Each takes `speed`, and `color` where it lights up. A window moves no more than a few pixels; feedback adds
  to the element's own transform and shadows and leaves no style behind. Under reduced motion, what would move
  flashes an outline or glows instead.
- Fixed: a window hidden by a closing effect keeps only its hidden clip and opacity, so whichever effect opens it
  next starts clean.

- Changed: `Avatar` looks like its style. kami (and any style without its own): the initials in the avatar's color
  on a pale tint of it, with a thin edge, like a badge. sumi: an emblem, a dark tint lit from the top with the
  initials in its display face and a fine double ring that frames pictures too. kon keeps the lit gradient with white
  initials, now in kon's new `flourish.css`.

- The Design Lab has three more templates: Issues (a board and a sortable list, filters, an edit Sheet), Deploys (a
  build that streams its log, tests, environment variables) and Onboarding (a five-step wizard with checks). The
  other templates now work: their navigation, search, ranges, forms and dialogs do what they say, and on a phone
  their side navigation moves into a Sheet.
- Fixed: a selected ListItem's description and the current AppSidebar item's count read at 4.5:1 on the tint.

- New: the `--iro-move` token: 1, or 0 when motion only fades (reduced and off). What slides, turns or resizes on a
  state change now snaps under reduced motion: chevrons, Switch's thumb, Segmented's and Tabs' indicators, opening
  panels, ProgressBar and Meter fills, AppSidebar, Carousel's dots, Tour and NavigationMenu's popup.
- Changed: under reduced motion, loops pulse in place instead of moving: Spinner (and the buttons and chat parts that
  show one), an indeterminate ProgressBar (it fills its track), Shimmer, and StatusDot's ring (it only fades).

- Fixed: Slider (and AudioPlayer's and Transcription's seek bars) shows keyboard focus on its thumb; Tabs' panels,
  a picked ColorPicker swatch and a focused option show focus too.
- Fixed: Tabs' tab list holds only tabs, as ARIA requires. A tab's checkbox and menu chevron still sit on their tab,
  but come after the list for screen readers and the Tab key.
- Fixed: OtpField names each box ("Verification code, 2 of 6"); TagInput takes a Field's label; DatePicker's and
  Veil's names include the text they show.
- Fixed: Carousel's dots, Tabs' menu chevron, StackTrace's frame links and Sources' links are 24 px targets.
  Carousel's track and Snippet's code scroll with the keyboard.
- Fixed: on touch screens Message's actions always show. At 320 px MultiSegmented and NavigationMenu wrap, OtpField's
  boxes narrow and Tour's card fits the screen; a chart's hidden data table no longer widens the page.
- Fixed: Shimmer stays readable where text can't be clipped to a background; InlineInput sizes to its text only
  where browsers can.

- New: the `--iro-edge` token (Tailwind `edge`), the resting edge of fields and toggles at 3:1 on every surface.
  TextField, TextArea, Select, NumberField, OtpField, ScrubField, Segmented, Checkbox, Radio, Switch, PromptInput
  and WebPreview's editable address use it; under the pointer their edge is `--iro-fg-4`.
- Changed: `--iro-fg-4` (hints and counts) reads at 4.5:1 on every surface: darker in kami, and `var(--iro-fg-3)` in
  kon and sumi, where readable text starts at muted. kon's `--iro-fg-3` is a step lighter, to read on hovered fields
  and wells too. The palette inks read at 4.5:1 on wells and on their own tints: darker in the light themes (and
  sumi light's warning and violet), lighter red, purple and pink in kon's ember, midnight, moss and slate.
- Changed: placeholders inside a root take `--iro-fg-4` (the base layer), not the browser's gray.
- Fixed: CountBubble's digits read on its fill in dark themes. Muted text on a selected Chip or ListItem, and a
  Trend badge's context, step up to `--iro-fg-2`. Select and MultiSelect's check marks, Plan's marks, Notice's icon,
  StackTrace's header and CodeBlock's floating copy button sit on their line's middle.

- Fixed: a button tucked into the end of a row or box keeps the same gap above, below and beside it. TreeRow's
  actions overflowed compact rows; a button in a TextField slot, PropertyList's copy button and the copy button in
  Commit's hash touched their box's edges; Attachment's ×, StackTrace's header, AudioPlayer and the
  EnvironmentVariables add row had uneven sides.
- Fixed: a small `TagInput` grows with its tags again; TextField's small height held it to one line, with its tags
  against the border.
- New: `BranchPicker` ("‹ 2 / 3 ›" to step between versions of an answer). In Message's `actions` it always shows,
  while the other actions wait for hover.
- `FileTree` is one Tab stop with the tree's keys: arrows move, open and close, Home and End jump, a letter finds the
  next match; screen readers hear a tree with levels (ADR-0013). `TreeRow` takes `buttonProps` for its button.
- `AlertDialog`: `onConfirm` can return a promise. The dialog stays open and busy until it resolves, and stays open
  if it rejects (the error goes to the console).
- `WebPreview`: back and forward buttons when it has `onNavigate`.
- `EnvironmentVariables`: `onChange` makes it an editor: values become fields, rows can be removed, and a row at the
  end adds a variable once its name checks out.
- New, media and voice: `AudioPlayer` (play, a seek bar, the time and mute around the browser's audio element;
  `audioRef` and `onTimeUpdate` let a transcript follow it), `Transcription` (timed lines with speakers, the one being
  heard marked, `onSeek`; type `TranscriptSegment`), `SpeechInput` (a dictation button on the browser's speech
  recognition, disabled where there is none), `Image` (holds its `ratio` while loading behind a placeholder, fades
  in, shows its alt text when it fails) and `Lightbox` (pictures one at a time over the page, arrows and arrow keys
  between them; type `LightboxImage`).
- New, developer views: `Terminal` (command output that follows new lines, with commands, errors and successes
  marked and a cursor while `running`; type `TerminalLine`), `Snippet` (a one-line command to copy), `StackTrace`
  (an error's frames, dependency and runtime frames folded, `onOpenFrame`; type `StackFrame`), `TestResults` (counts,
  a split bar and suites with failures open; types `TestCase`, `TestStatus`, `TestSuite`), `FileTree` (folders and
  files on TreeRow; type `FileNode`), `Commit` (message, author, hash and changed files with a diff bar; type
  `CommitFile`), `PackageInfo`, `EnvironmentVariables` (secrets masked until revealed; type `EnvVariable`),
  `SchemaView` (typed fields with nested objects, an endpoint's method and path; type `SchemaField`) and
  `WebPreview` (a page or HTML in a sandboxed frame with an address bar).
- New, chat parts (ADR-0012), with plain props and no AI SDK: `Message` (the reader's on a bubble, the assistant's
  across the column, system notes centered; a caret while `streaming`), `Conversation` (follows the newest message
  unless the reader scrolled up, with a "Latest" button), `PromptInput` (Enter sends, Shift+Enter breaks a line, a
  stop button while streaming), `Attachment`, `Suggestions`, `Reasoning`, `ToolCall`, `Sources` with `Citation`,
  `Plan`, `Queue`, `Confirmation`, `Questionnaire`, `Shimmer`, `Marker` and `UsageMeter`. Types: `ChatSource`,
  `PlanStep`, `QueueItem`, `Question`, `QuestionOption`, `SuggestionItem`.
- The Design Lab has a Chat template with an answer that streams in.
- New: `AppSidebar` (an app's side navigation with sections, counts, a header and footer, folding to its icons;
  types `AppSidebarItem`, `AppSidebarSection`), `Menubar` (a desktop app's File, Edit, View menus; type
  `MenubarMenu`), `NavigationMenu` (a site's top navigation with panels of links that follow the pointer; types
  `NavigationMenuItem`, `NavigationMenuLink`) and `Toolbar` with `ToolbarButton` and `ToolbarSeparator` (one keyboard
  stop, arrows between tools).
- New: `AlertDialog` (confirms an action; no ×, outside clicks don't close it), `Drawer` (a bottom panel you drag
  down to close) and `HoverCard` (previews a link on hover and focus).
- New: `Carousel` (slides on the browser's own snap scrolling, with arrows and dots, one or several at a time) and
  `ScrollArea` (thin overlay scrollbars in the style's look, an optional fade at the edges).
- Fixed: Dialog, Sheet and CommandPalette dim the page behind them again. Their backdrop shared a class name with the
  effects' window `Backdrop`, which moved it behind the page.
- New: `RadioGroup` (round buttons with labels and descriptions, down or across; type `RadioOption`),
  `Autocomplete` (a text field with suggestions that takes any text), `TagInput` (Enter or a comma adds a tag,
  Backspace removes the last), `OtpField` (one box per character, paste fills them all, `groupSize` gaps),
  `ColorPicker` (a swatch that opens a saturation square, a hue strip, a hex field and presets), `ButtonGroup`
  (buttons and fields joined into one control) and `NativeSelect` (the browser's select in the Select look).
- New: `Calendar` (pick one day, with `earliest`, `latest` and `isDayDisabled`), `DatePicker` (a field that opens a
  Calendar) and `TimeField` (the browser's time input in the TextField look).
- A combobox, a toggle and a toggle group were already here: `Select` filters as you type, `Button` has `pressed`,
  `IconButton` has `active`, and `Segmented` and `MultiSegmented` pick one or many.
- New: `Stat` (a labelled number with its change, a hint and a small chart; on a card or plain) and `Trend` (a signed
  change with an arrow, green or red by which way is good: `good="up" | "down" | "none"`).
- New: `AvatarGroup` (overlapping avatars with a "+N" count; type `AvatarGroupPerson`), `Breadcrumbs` (the middle of
  a long path folds into a ⋯ menu; type `BreadcrumbItem`) and `Stepper` (steps done, current and waiting, across or
  down; type `StepperStep`).
- New: `Timeline` (events on a line with dots, icons or avatars; type `TimelineItem`) and `ListItem` (a row with an
  icon or avatar, a title and description, a detail and actions; the row can be a button).
- New: `Accordion` (headed sections, one or many open; type `AccordionItem`) and `Banner` (a full-width message at
  the top of an app, with an action and a close button).
- New: `CodeBlock` (code with a copy button, a title bar, line numbers, marked lines and wrapping; an app's own
  highlighter can pass colored `lines`) and `Prose` (styles rendered Markdown: headings, lists, links, quotes, code,
  tables).
- New: `DataTable`, a table for rows of data: columns with alignment and width, sorting by header (controlled or
  not), row checkboxes with select-all, nested rows that expand, a totals footer, an empty message, loading rows,
  a header and footer that stay put when it has a `maxHeight`, and `sm` rows. Types: `DataTableColumn`,
  `DataTableProps`, `DataTableSort`, `SortDirection`. `sortRows` sorts rows the way the headers do (numbers in order,
  text by the reader's language, ties kept in place).
- New: `Pagination`: rows per page, which rows show ("1–5 of 13"), previous and next, and page numbers with gaps;
  `labels` for another language. Type: `PaginationLabels`.
- Charts (ADR-0011): `LineChart` (lines or soft areas, straight or smooth, dashed series for targets, gaps for
  missing values), `BarChart` (columns or rows, side by side or stacked, values below zero), `DonutChart` (total in
  the middle, legend with values and shares), `ShareBar` (one bar split into parts) and `Sparkline`. Pointing at a
  chart, or focusing it and using the arrow keys, shows its values; each carries a data table for screen readers.
  Types: `ChartSeries`, `ChartPart`.
- Tokens: `chart-1` to `chart-8`, series colors in a fixed order (blue, orange, aqua, yellow, magenta, green, violet,
  red), checked for color-blind separation and contrast on every style's surfaces, with light and dark steps.
- `ProgressBar`: `segments` draws a row of ticks filled up to the value.
- `theme` also takes the default theme's name: `light` in kami, `dark` in sumi and kon. The Design Lab's pickers
  show the defaults by name (kami is light and blue, sumi dark and violet, kon dark and blue) instead of "default".
- A third style, **kami** (`iro-ui/styles/kami.css`): light and plain, with the system font a size up, high contrast,
  clear borders, flat cards, no glows or grain, and short fades without overshoot; a `dark` theme and eight accents.
- Icons, a third entry (`iro-ui/icons`): 191 icons from BlomboUI, UmeSync and PrepKit in one set, each with a line
  drawing (kon) and a solid one (sumi); `allIcons`, `icon` (parts `body`, `hole`, `cut`, `bold`, `slash`),
  `iconMarkup`. New: `Icon`. Tokens: `icon-line`,
  `icon-solid`, `icon-stroke`. Components' own icons (checks, chevrons, status) now come from the set, so they're
  solid in sumi.
- Effects, a second entry (`iro-ui/effects`, no React): `mountBackdrop` (glows, film grain, vignette and an optional
  flowing WebGL "liquid"), `openReveal` and `closeReveal` (open from the center with a glowing rim and a liquid
  warp), `closeBlackHole` and `openBlackHole` (break into particles that spiral into a hole, and unfurl back),
  `burst` (sparkles, full motion only) and `motionOf`. They follow the motion mode. The element's reveal state shows
  as `data-iro-reveal`.
- New: `Backdrop`, the React wrapper for `mountBackdrop`.
- Tokens: `glow-1`, `glow-2`, `glow-3`, `glow-strength`, `grain`, `spark`.
- Motion modes: `IroRoot`'s `motion` prop (`full`, `smooth`, `reduced`, `off`; left out, it follows the system),
  set as `data-iro-motion`. Popups, dialogs, sheets, toasts and the checkbox only fade in reduced motion.
- Shared animations: `data-iro-animate="pop | reward | fade-up | vanish | flash | pulse"`, `data-iro-shine`, and the
  `--iro-index` hook for staggered lists.
- Scrollbars, selection and focus ring inside every root, in each style's look (kon from BlomboUI, sumi from
  UmeSync and PrepKit); `data-iro-scroll="quiet"`.
- Tokens: `selection`, `ease-bounce`, `travel`, `stagger`, `scrollbar-size`, `scrollbar-inset`, `scrollbar-rest`,
  `scrollbar-thumb`, `scrollbar-grab`.
- New: `Skeleton`, `StatusDot`, `CountBubble`, `Meter`, `ProgressRing`, `Counter`, `Panel`, `SectionTitle`,
  `Divider`, `Veil`, `Avatar`, `StarRating`, `TreeRow`, `CommandPalette`, `RangeCalendar` (with the `DayRange` type),
  `Tour`.
- New: `ResizeGrip`, `ScrubField`, `MultiSegmented`, `InlineInput`, `CopyButton`, `DropZone`, `WindowDrop`.
- `TextArea`: grows with its text (`autoGrow`, `maxRows`), a resize grip under it (`resizable`; double-click fits the
  text), `mono`. The browser's resize corner is gone.
- `Select` and `MultiSelect` options take `icon` and `hint`.
- `Tabs`: `nav`, `chip` and `folder` looks; a tab can have a `badge`, an on/off checkbox (`checked`,
  `onCheckedChange`) and a menu chevron (`menu`).
- Fixed: `Splitter` no longer jumps when grabbed; dragging moves the line exactly as far as the pointer.
- Design Lab: the frame (header and sidebar) is drawn in kami and follows the system's light or dark, with a sun/moon
  to switch it. The header's **Components** and **Templates** tabs pick what the sidebar lists, with a filter box; the
  sidebar can be hidden (remembered per browser) and floats over the page on narrow windows. The page shows in up to
  four columns, each with its own style, theme, accent and motion. Only the page scrolls, with the style's
  scrollbar. The URL keeps the view, the page and the columns. Base, Motion, Effects and Icons pages, and four
  templates (Dashboard, Settings, Files, Sign in) built from the public entries only, with the iro-ui mark and
  favicon.

- Styles `kon` (BlomboUI's look; themes slate, midnight, ember, moss, light; eight accents) and `sumi` (the game-forge
  look; a light theme; violet, steel and teal accents), imported as `iro-ui/styles/<name>.css`.
- 85 `--iro-*` tokens (`src/styles/contract.ts`), and `iro-ui/tailwind.css` for Tailwind apps. Every text color
  passes WCAG AA (4.5:1) on its surfaces, in every style and theme.
- `IroRoot` picks the style, theme and accent for everything inside it; `useIroLayer()` for popups.
- Controls: `Button`, `IconButton` (its label as a tooltip, with an optional `shortcut`), `Field`, `TextField`,
  `TextArea`, `NumberField`, `Switch`, `Checkbox`, `Segmented`, `Select` (type to filter, groups), `MultiSelect`,
  `Slider` (typeable value, reset, marks).
- Display: `Chip`, `Badge`, `Kbd`, `Spinner`, `ProgressBar`, `Notice`, `EmptyState`, `PropertyList` (mono values,
  copy buttons).
- Floating: `Tooltip`, `Popover`, `Menu`, `ContextMenu`, `Dialog`, `Sheet`, and `toast()` / `dismissToast()` with
  `Toaster`. They open inside the nearest `IroRoot`, in its look.
- Layout: `Tabs` (line and pill), `Splitter`, `Collapsible` (summary, on/off switch).
- Behavior from Base UI (`@base-ui/react`), installed with iro-ui.
- Design Lab: style, theme and accent pickers (kept in the URL), a Tokens page, and a page per component, found on
  their own; screenshot tests of every page and a contrast check (`pnpm test:visual`).
