// History and order icons: refresh, history, undo and redo, shuffle and sort.

// ── Dependencies ──────────────────────────
import { dot, icon, p } from "../icon";
import { check, STRIKE } from "../shapes";

// ── Constants ─────────────────────────────
/** The refresh arrows with their lower right free for a badge. */
const REFRESH_ABOVE = p(
  "M3.5 10.5a8.75 8.75 0 0 1 15-3.75l2 2M20.5 3.5v5.25h-5.25M10.83 20.07A8.75 8.75 0 0 1 5.5 17.25L3.5 15.25M3.5 20.5v-5.25h5.25",
);
/** Two long arrows chasing each other around a loop. */
const LOOP = p(
  "M3.5 11V8.75a3 3 0 0 1 3-3h14M17.25 2.5l3.25 3.25L17.25 9M20.5 13v2.25a3 3 0 0 1-3 3h-14M6.75 15 3.5 18.25l3.25 3.25",
);

// ── Public API ────────────────────────────
export const RefreshIcon = /* @__PURE__ */ icon("refresh", {
  bold: p(
    "M3.5 10.5a8.75 8.75 0 0 1 15-3.75l2 2M20.5 3.5v5.25h-5.25M20.5 13.5a8.75 8.75 0 0 1-15 3.75l-2-2M3.5 20.5v-5.25h5.25",
  ),
});
export const HistoryIcon = /* @__PURE__ */ icon("history", {
  bold: p("M3.54 15.08A9 9 0 1 0 12 3a9.5 9.5 0 0 0-6.6 2.65L3 8.25M3 3v5.25h5.25M12 7.5V12l3.25 2"),
});
export const UndoIcon = /* @__PURE__ */ icon("undo", {
  bold: p("M8 13.5 3.5 9 8 4.5M3.5 9h11a5.75 5.75 0 0 1 0 11.5H11"),
});
export const RedoIcon = /* @__PURE__ */ icon("redo", {
  bold: p("M16 13.5 20.5 9 16 4.5M20.5 9h-11a5.75 5.75 0 0 0 0 11.5H13"),
});
export const ShuffleIcon = /* @__PURE__ */ icon("shuffle", {
  bold: p(
    "M3.5 6.75H5c4.75 0 6 10.5 10.75 10.5h4.75M3.5 17.25H5c4.75 0 6-10.5 10.75-10.5h4.75M17.25 3.5l3.25 3.25L17.25 10M17.25 14l3.25 3.25-3.25 3.25",
  ),
});
export const SortAscIcon = /* @__PURE__ */ icon("sort-asc", {
  bold: p("M6.75 20.5v-17M3.5 6.75 6.75 3.5 10 6.75M14.5 6h1.75M14.5 12h4M14.5 18h6.25"),
});
export const SortDescIcon = /* @__PURE__ */ icon("sort-desc", {
  bold: p("M6.75 3.5v17M3.5 17.25l3.25 3.25L10 17.25M14.5 6h6.25M14.5 12h4M14.5 18h1.75"),
});
export const RefreshOffIcon = /* @__PURE__ */ icon("refresh-off", {
  bold: `${p("M9.9 4.1a8.75 8.75 0 0 1 8.6 2.65l2 2M20.5 3.5v5.25h-5.25M14.1 19.9a8.75 8.75 0 0 1-8.6-2.65l-2-2M3.5 20.5v-5.25h5.25")}${STRIKE}`,
});
export const RefreshCheckIcon = /* @__PURE__ */ icon("refresh-check", {
  bold: `${REFRESH_ABOVE}${check(17.5, 17.75)}`,
});
export const RefreshAlertIcon = /* @__PURE__ */ icon("refresh-alert", {
  bold: `${REFRESH_ABOVE}${p("M18 13v2.5")}${dot(18, 20, 1.75)}`,
});
export const RotateLeftIcon = /* @__PURE__ */ icon("rotate-left", {
  bold: p("M3.54 15.08A9 9 0 1 0 12 3a9.5 9.5 0 0 0-6.6 2.65L3 8.25M3 3v5.25h5.25"),
});
export const RotateRightIcon = /* @__PURE__ */ icon("rotate-right", {
  bold: p("M20.46 15.08A9 9 0 1 1 12 3a9.5 9.5 0 0 1 6.6 2.65L21 8.25M21 3v5.25h-5.25"),
});
export const RepeatIcon = /* @__PURE__ */ icon("repeat", { bold: LOOP });
export const RepeatOnceIcon = /* @__PURE__ */ icon("repeat-once", {
  bold: `${LOOP}${p("m11 10.25 1.5-.75v5")}`,
});
export const SortAlphaIcon = /* @__PURE__ */ icon("sort-alpha", {
  bold: p(
    "M6.75 3.5v17M3.5 17.25l3.25 3.25L10 17.25M13.5 10.25V7a3.75 3.75 0 0 1 7.5 0v3.25M13.5 8H21M14.25 14.25h6l-6 6.75h6",
  ),
});
