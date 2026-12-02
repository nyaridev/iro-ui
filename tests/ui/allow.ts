// Exceptions to the UI checks: designs that are deliberate and still keep the promise in spirit (ui-checks.md). Each
// one is as narrow as it can be; one that no longer matches anything is reported as stale.

// ── Types ─────────────────────────────────
export interface Exception {
  /** The check's id: `layout.end-gap`. */
  check: string;
  /** The Lab page or template it applies to (`TreeRow`, `Chat`), or `*` for all. */
  page: string;
  /** The element: it, or an ancestor, matches this selector. */
  selector: string;
  /** Only in these looks: `kon` (every theme), `kon dark`, or `kon normal` (every theme at normal contrast) or `kon dark
   *  normal`. Every look when left out. */
  looks?: string[];
  /** Only in these engines (`chromium`, `firefox`, `webkit`). Every engine when left out. */
  browsers?: string[];
  /** Why the design is right, in one sentence. */
  reason: string;
}

// ── Public API ────────────────────────────
export const ALLOW: Exception[] = [
  {
    check: "a11y.focus-contrast",
    page: "*",
    selector:
      ":is(.iro-text-field, .iro-text-area, .iro-select, .iro-number-field-group, .iro-otp-field-box, .iro-scrub, .iro-prompt-input)",
    looks: ["kon normal"],
    reason:
      "kon's normal look is BlomboUI's soft field ring beside a 70 % accent edge (ADR-0022); high contrast draws the solid 3:1 ring.",
  },
  {
    check: "contrast.edge",
    page: "ImageCompare",
    selector: ".iro-image-compare[data-mode='slider']",
    looks: ["kami light", "kon light"],
    reason: "The slider shows where it is by its light line and grip over the pictures, not by the box the app sizes.",
  },
  {
    check: "contrast.icon",
    page: "ImageCarousel",
    selector: ".iro-image-strip-tile:has(.iro-image-carousel-tile-play)",
    looks: ["kami light", "kon light", "sumi light"],
    reason: "The play mark is a hint on a tile named by its label and shown by its picture; the stage names videos.",
  },
  {
    check: "contrast.icon",
    page: "Batch",
    selector: ".iro-image-strip-tile:has(.tpl-batch-running)",
    reason:
      "The spinner's svg strokes its shapes, not itself, so the check reads no ink; it is light over a dark cover.",
  },
  {
    check: "contrast.icon",
    page: "Batch",
    selector: ".iro-image-strip-tile.tpl-batch-queued",
    reason:
      "A waiting file is dimmed on purpose, as in BlomboUI; its name says it waits, and its picture is decoration.",
  },
  {
    check: "layout.end-gap",
    page: "*",
    selector: ".iro-chip[data-size='sm'] > .iro-chip-remove",
    looks: ["kon"],
    reason: "BlomboUI's small chip holds a 20 px × a pixel from its top and bottom; a 24 px chip leaves no more room.",
  },
  {
    check: "a11y.aria-hidden-focus",
    page: "Issues",
    selector: ".tpl-issues :is(.tpl-issues-top, .tpl-issues-side, .tpl-issues-filters, .tpl-issues-body)",
    reason: "Base UI's combobox hides the page from screen readers while its list is open; Tab leaves and closes it.",
  },
  {
    check: "contrast.edge",
    page: "CommandPalette",
    selector: ".iro-palette-search",
    reason: "The search row is the palette's header: the dialog's edge frames it, its icon and placeholder name it.",
  },
  {
    check: "contrast.edge",
    page: "StarRating",
    selector: "[data-lab-backdrop]",
    looks: ["kami dark"],
    reason: "The Lab's dark strip stands in for a lightbox, not a frame; the stars on it show by their icons at 3:1.",
  },
  {
    check: "contrast.edge",
    page: "InlineInput",
    selector: ".iro-inline-input",
    reason: "It reads as text until hovered or focused, then shows its edge; at rest there's no edge to contrast.",
  },
  {
    check: "contrast.placeholder",
    page: "Base",
    selector: "input[aria-label='A plain input']",
    looks: ["kami dark normal", "kon dark", "sumi dark"],
    browsers: ["chromium"],
    reason: "The Base page shows an unstyled browser input; its field color is the browser's, not iro-ui's.",
  },
  {
    check: "contrast.text",
    page: "Base",
    selector: ".lab-row > button",
    looks: ["kami dark", "kon dark", "sumi dark"],
    browsers: ["webkit"],
    reason: "The Base page shows an unstyled browser button; WebKit draws its own light button in a dark scheme.",
  },
  {
    check: "a11y.aria-hidden-focus",
    page: "Select",
    selector: ".iro-field, .iro-select",
    reason: "While a list is open Base UI hides the rest from screen readers; focus stays in the field, Tab closes it.",
  },
  {
    check: "a11y.aria-hidden-focus",
    page: "MultiSelect",
    selector: ".iro-field, .iro-select",
    reason: "While a list is open Base UI hides the rest from screen readers; focus stays in the field, Tab closes it.",
  },
  {
    check: "layout.clip",
    page: "ResizeGrip",
    selector: ".lab-card > div",
    reason: "The demo's text is wider than its box on purpose: double-clicking the grip fits the box to it.",
  },
  {
    check: "a11y.aria-hidden-focus",
    page: "Effects",
    selector: ".iro-slider, .lab-row, .iro-button",
    reason:
      "While the tuner's Layer list is open Base UI hides the rest from screen readers; focus stays in it, Tab closes it.",
  },
  {
    check: "a11y.aria-hidden-focus",
    page: "Autocomplete",
    selector: ".iro-text-field",
    reason: "While a list is open Base UI hides the rest from screen readers; focus stays in the field, Tab closes it.",
  },
  {
    check: "a11y.aria-hidden-focus",
    page: "NavigationMenu",
    selector: "span[aria-hidden='true']",
    reason: "Base UI's focus guards: hidden spans that hand focus on into and out of the open menu.",
  },
  {
    check: "a11y.focus",
    page: "CommandPalette",
    selector: ".iro-palette-input",
    reason: "Focus never leaves the palette's input while it's open (arrows move the highlight); its caret shows it.",
  },
  {
    check: "motion.timing",
    page: "*",
    selector: ".iro-chart-series, .iro-bar-chart-bar, .iro-donut-chart-parts",
    reason: "Charts draw in over three slow durations, still the token, so the eye can follow each line (ADR-0011).",
  },
  {
    check: "motion.timing",
    page: "Motion",
    selector: "[data-iro-animate='flash']",
    reason: "Flash is an attention cue, with the same fixed timing in every style (ADR-0007).",
  },
  {
    check: "motion.timing",
    page: "Effects",
    selector: ".iro-backdrop-liquid, .iro-backdrop-layers",
    reason:
      "The backdrop's shaders fade in slowly with a fixed timing: it's the page's background, not a part arriving.",
  },
  {
    check: "motion.exit",
    page: "WindowDrop",
    selector: ".iro-window-drop",
    reason:
      "It shows while files are dragged over the window, or while the app holds it open as the Lab's button does; Escape isn't its close.",
  },
];
