// Exceptions to the UI checks: designs that are deliberate and still keep the promise in spirit (ui-checks.md). Each
// one is as narrow as it can be; one that no longer matches anything is reported as stale.

// ── Types ─────────────────────────────────
export interface Exception {
  /** The check's id: `layout.end-gap`. */
  check: string;
  /** The Lab page or template it applies to (`TreeRow`, `Chat`), or `*` for all. */
  page: string;
  /** Only in this view, when a component and a template share the page's name (`Calendar`). Both when left out. */
  view?: "components" | "templates";
  /** The element: it, or an ancestor, matches this selector. */
  selector: string;
  /** Only in these looks: `cobalt` (every theme), `cobalt dark`, or `cobalt normal` (every theme at normal contrast) or
   *  `cobalt dark normal`. Every look when left out. */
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
    looks: ["cobalt normal"],
    reason:
      "Its normal look has a soft field ring beside an accent edge (ADR-0020); high contrast draws the solid 3:1 ring.",
  },
  {
    check: "a11y.focus-contrast",
    page: "*",
    selector:
      ":is(.iro-text-field, .iro-text-area, .iro-select, .iro-number-field-group, .iro-otp-field-box, .iro-scrub, .iro-prompt-input, .iro-inline-input, .iro-picker-field, .iro-web-preview-address)",
    looks: ["clean normal"],
    reason:
      "A focused field's edge turns blue at over 3:1; the check reads the soft halo around it. High contrast draws the solid ring (ADR-0021).",
  },
  {
    check: "contrast.edge",
    page: "*",
    selector: ".iro-image-compare[data-mode='slider']",
    looks: ["cobalt"],
    reason: "The slider shows where it is by its light line and grip over the pictures, not by the box the app sizes.",
  },
  {
    check: "contrast.edge",
    page: "Budget",
    selector: ".tpl-budget-days",
    looks: ["cobalt dark"],
    reason: "The month's chart is the slider: its stairs and colored blocks show it, not the svg's unused black fill.",
  },
  {
    check: "contrast.edge",
    page: "Recordings",
    selector: ".tpl-recordings-wave",
    looks: ["cobalt dark"],
    reason: "The waveform is the slider: its bars in their colors show it, not the svg's unused black fill.",
  },
  {
    check: "contrast.edge",
    page: "Logs",
    selector: ".tpl-logs-handle",
    looks: ["cobalt"],
    reason:
      "A range end shows where it is by its grip, a bar in the edge color drawn in ::after, which the check can't see.",
  },
  {
    check: "contrast.icon",
    page: "ImageCarousel",
    selector: ".iro-image-strip-tile:has(.iro-image-carousel-tile-play)",
    looks: ["cobalt light", "clean light"],
    reason: "The play mark is a hint on a tile named by its label and shown by its picture; the stage names videos.",
  },
  {
    check: "contrast.icon",
    page: "Batch",
    selector: ".iro-image-strip-tile:has(.tpl-batch-badge)",
    looks: ["clean light"],
    reason:
      "A file's mark dims with its tile until pointed at, as clean's filmstrip does; its name says its state, and the bar counts them.",
  },
  {
    check: "layout.end-gap",
    page: "*",
    selector: ".iro-chip[data-size='sm'] > .iro-chip-remove",
    looks: ["cobalt"],
    reason: "cobalt's small chip holds a 20 px × a pixel from its top and bottom; a 24 px chip leaves no more room.",
  },
  {
    check: "a11y.aria-hidden-focus",
    page: "Issues",
    selector: ".tpl-issues :is(.tpl-issues-top, .tpl-issues-side, .tpl-issues-filters, .tpl-issues-body)",
    reason: "Base UI's combobox hides the page from screen readers while its list is open; Tab leaves and closes it.",
  },
  {
    check: "contrast.edge",
    page: "*",
    selector: ".iro-palette-search",
    reason: "The search row is the palette's header: the dialog's edge frames it, its icon and placeholder name it.",
  },
  {
    check: "contrast.edge",
    page: "StarRating",
    selector: "[data-lab-backdrop]",
    looks: ["clean dark"],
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
    looks: ["cobalt dark"],
    browsers: ["chromium", "firefox"],
    reason: "The Base page shows an unstyled browser input; its field color is the browser's, not iro-ui's.",
  },
  {
    check: "contrast.placeholder",
    page: "Base",
    selector: "input[aria-label='A plain input']",
    looks: ["clean dark normal"],
    browsers: ["chromium"],
    reason: "The same unstyled input: Chromium's field is the lightest of the three.",
  },
  {
    check: "contrast.text",
    page: "Base",
    selector: ".lab-row > button",
    looks: ["cobalt dark", "clean dark"],
    browsers: ["webkit"],
    reason: "The Base page shows an unstyled browser button; WebKit draws its own light button in a dark scheme.",
  },
  {
    check: "layout.text-center",
    page: "MediaCard",
    selector: ".iro-media-card-footer",
    looks: ["cobalt"],
    browsers: ["webkit", "firefox"],
    reason: "Both round cobalt's font 0.1px past the tolerance; the footer's padding is the same above and below.",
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
    page: "*",
    selector: ".iro-palette-input",
    reason: "Focus never leaves the palette's input while it's open (arrows move the highlight); its caret shows it.",
  },
  {
    check: "motion.timing",
    page: "*",
    selector: ".iro-chart-series, .iro-bar-chart-bar, .iro-donut-chart-parts",
    reason: "Charts draw in over three slow durations, still the token, so the eye can follow each line (ADR-0009).",
  },
  {
    check: "motion.timing",
    page: "Motion",
    selector: "[data-iro-animate='flash']",
    reason: "Flash is an attention cue, with the same fixed timing in every style (ADR-0006).",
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
  {
    check: "a11y.label-content-name-mismatch",
    page: "Video review",
    selector: ".tpl-review-pins button",
    reason:
      "A pin shows its author's initials in an avatar; it's named by whose note it is and when, as people call it.",
  },
  {
    check: "contrast.edge",
    page: "Video review",
    selector: ".tpl-review-strip",
    looks: ["cobalt dark"],
    reason: "The film strip is the playhead's slider: its shots and red line show it, not the svg's unused black fill.",
  },
  {
    check: "layout.near-align",
    page: "Product page",
    selector: ".iro-accordion",
    reason:
      "A question's title sits inside its row's hover fill; pulled out, its hairlines would pass the column's edges.",
  },
  {
    check: "layout.text-center",
    page: "Calendar",
    view: "templates",
    selector: ".tpl-calendar-weeks > button",
    reason: "A week's name sits over a strip of its days; the two are centred together, not the name alone.",
  },
  {
    check: "layout.text-center",
    page: "Bookings",
    selector: ".tpl-bookings-hour",
    reason: "An hour's label sits at the top of its band, on the line where the hour starts, as in any calendar.",
  },
  {
    check: "motion.shift",
    page: "Music",
    selector: ".tpl-music-grip",
    reason: "A grip is for dragging: the check's press, released away, carries its track to the top of the queue.",
  },
  {
    check: "a11y.focus",
    page: "Notes",
    selector: ".tpl-notes-grow .iro-text-area",
    reason:
      "A note's lines are its text, written in place; the line being written gets a tick in its margin (its ::before) and the caret.",
  },
  {
    check: "contrast.edge",
    page: "Notes",
    selector: ".tpl-notes-grow .iro-text-area",
    looks: ["cobalt"],
    reason: "A note's lines are its text, written in place as in any notes app; there is no box to find.",
  },
  {
    check: "switch.stale",
    page: "Logs",
    // A bar is named by itself too: the oldest one is gone from the plot by the time the finding is matched.
    selector: ".tpl-logs-plot, .tpl-logs-row, rect[data-level]",
    reason: "The log streams while it's live, so the page opened again a moment later shows newer lines and bars.",
  },
  // Last: it covers whatever the narrower exceptions above leave.
  {
    check: "contrast.edge",
    page: "*",
    selector: "*",
    looks: ["clean normal"],
    reason: "clean's edges are hairlines (ADR-0021); high contrast draws them at 3:1, which the token test holds.",
  },
];
