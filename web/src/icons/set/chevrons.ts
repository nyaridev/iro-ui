// Chevrons icons: chevrons and carets for menus, disclosure and paging.

// ── Dependencies ──────────────────────────
import { icon, p } from "../icon";
import { DISC } from "../shapes";

// ── Public API ────────────────────────────
export const ChevronDownIcon = /* @__PURE__ */ icon("chevron-down", { bold: p("m6.5 9.25 5.5 5.5 5.5-5.5") });
export const ChevronUpIcon = /* @__PURE__ */ icon("chevron-up", { bold: p("m6.5 14.75 5.5-5.5 5.5 5.5") });
export const ChevronLeftIcon = /* @__PURE__ */ icon("chevron-left", { bold: p("M14.75 6.5 9.25 12l5.5 5.5") });
export const ChevronRightIcon = /* @__PURE__ */ icon("chevron-right", { bold: p("m9.25 6.5 5.5 5.5-5.5 5.5") });
export const ChevronsUpDownIcon = /* @__PURE__ */ icon("chevrons-up-down", {
  bold: p("M7.5 8.5 12 4l4.5 4.5M7.5 15.5 12 20l4.5-4.5"),
});
export const ChevronsLeftIcon = /* @__PURE__ */ icon("chevrons-left", {
  bold: p("M11 6.5 5.5 12l5.5 5.5M18.5 6.5 13 12l5.5 5.5"),
});
export const ChevronsRightIcon = /* @__PURE__ */ icon("chevrons-right", {
  bold: p("m13 6.5 5.5 5.5-5.5 5.5M5.5 6.5 11 12l-5.5 5.5"),
});
export const CaretDownIcon = /* @__PURE__ */ icon("caret-down", { body: p("M7 9.5h10l-5 5.5z") });
export const ChevronsUpIcon = /* @__PURE__ */ icon("chevrons-up", {
  bold: p("M6.5 11 12 5.5l5.5 5.5M6.5 18.5 12 13l5.5 5.5"),
});
export const ChevronsDownIcon = /* @__PURE__ */ icon("chevrons-down", {
  bold: p("m6.5 13 5.5 5.5 5.5-5.5M6.5 5.5 12 11l5.5-5.5"),
});
export const ChevronsLeftRightIcon = /* @__PURE__ */ icon("chevrons-left-right", {
  bold: p("M8.5 7.5 4 12l4.5 4.5M15.5 7.5 20 12l-4.5 4.5"),
});
export const ChevronFirstIcon = /* @__PURE__ */ icon("chevron-first", { bold: p("M7 6v12M17 6.5 11.5 12l5.5 5.5") });
export const ChevronLastIcon = /* @__PURE__ */ icon("chevron-last", { bold: p("M17 6v12M7 6.5l5.5 5.5L7 17.5") });
// A chevron in a circle has no shaft to help it, so it's a little larger than an arrow's head there.
export const ChevronDownCircleIcon = /* @__PURE__ */ icon("chevron-down-circle", {
  body: DISC,
  cut: p("m8.75 10.5 3.25 3.25 3.25-3.25"),
});
export const ChevronUpCircleIcon = /* @__PURE__ */ icon("chevron-up-circle", {
  body: DISC,
  cut: p("m8.75 13.5 3.25-3.25 3.25 3.25"),
});
export const ChevronLeftCircleIcon = /* @__PURE__ */ icon("chevron-left-circle", {
  body: DISC,
  cut: p("M13.5 8.75 10.25 12l3.25 3.25"),
});
export const ChevronRightCircleIcon = /* @__PURE__ */ icon("chevron-right-circle", {
  body: DISC,
  cut: p("M10.5 8.75 13.75 12l-3.25 3.25"),
});
export const CaretUpIcon = /* @__PURE__ */ icon("caret-up", { body: p("M7 14.5h10l-5-5.5z") });
export const CaretLeftIcon = /* @__PURE__ */ icon("caret-left", { body: p("M14.5 7v10L9 12z") });
export const CaretRightIcon = /* @__PURE__ */ icon("caret-right", { body: p("M9.5 7v10l5.5-5z") });
export const CaretUpDownIcon = /* @__PURE__ */ icon("caret-up-down", {
  body: p("M7 9.5h10L12 4zM7 14.5h10L12 20z"),
});
