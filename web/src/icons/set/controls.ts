// Controls icons: settings, filters, search, zoom, power, pinning and visibility.

// ── Dependencies ──────────────────────────
import { c, dot, icon, p, r } from "../icon";
import { BRACKETS, cross, minus, plus, STRIKE } from "../shapes";

// ── Constants ─────────────────────────────
const EYE = p("M2.25 12S5.75 5 12 5s9.75 7 9.75 7-3.5 7-9.75 7-9.75-7-9.75-7z");
/** What the eye keeps on each side of the strike; open, so the line drawing ends round there. */
const EYE_SIDES = [
  "M10.88 5.08C11.24 5.03 11.61 5 12 5c6.25 0 9.75 7 9.75 7s-.54 1.08-1.57 2.38",
  "M13.12 18.92c-.36.05-.73.08-1.12.08-6.25 0-9.75-7-9.75-7s.54-1.08 1.57-2.38",
];
/** The filter a little smaller, with room beside it. */
const FUNNEL = p("M3.3 4.5h12.9a1 1 0 0 1 .76 1.65L11.75 12.25v5.25l-4 2v-7.25L2.54 6.15A1 1 0 0 1 3.3 4.5z");
const LENS = c(10.5, 10.5, 7);
const HANDLE = p("m20.5 20.5-5-5");
/** A switch's track. */
const SWITCH = p("M9 5.5h6a6.5 6.5 0 0 1 0 13H9a6.5 6.5 0 0 1 0-13z");

// ── Public API ────────────────────────────
export const SettingsIcon = /* @__PURE__ */ icon("settings", {
  // Six teeth, not eight: the gaps between them stay open at 16 px.
  body: p(
    "M9.81 5.25l.4-2.48a9.4 9.4 0 0 1 3.58 0l.4 2.48a7.1 7.1 0 0 1 2.56 1.47l2.34-.89a9.4 9.4 0 0 1 1.8 3.11l-1.95 1.58a7.1 7.1 0 0 1 0 2.96l1.95 1.58a9.4 9.4 0 0 1-1.8 3.11l-2.34-.89a7.1 7.1 0 0 1-2.56 1.47l-.4 2.48a9.4 9.4 0 0 1-3.58 0l-.4-2.48a7.1 7.1 0 0 1-2.56-1.47l-2.34.89a9.4 9.4 0 0 1-1.8-3.11l1.95-1.58a7.1 7.1 0 0 1 0-2.96L3.11 8.94a9.4 9.4 0 0 1 1.8-3.11l2.34.89a7.1 7.1 0 0 1 2.56-1.47z",
  ),
  hole: c(12, 12, 2.5),
});
export const SlidersIcon = /* @__PURE__ */ icon("sliders", {
  body: `${c(16, 6, 2.25)}${c(8, 12, 2.25)}${c(14, 18, 2.25)}`,
  bold: p("M3.5 6h10.25M18.25 6h2.25M3.5 12h2.25M10.25 12h10.25M3.5 18h8.25M16.25 18h4.25"),
});
export const FilterIcon = /* @__PURE__ */ icon("filter", {
  body: p("M4.6 4.5h14.8a1 1 0 0 1 .77 1.64l-5.92 7.06v5.05l-4.5 2.25v-7.3L3.83 6.14A1 1 0 0 1 4.6 4.5z"),
});
export const SearchIcon = /* @__PURE__ */ icon("search", {
  // A clear glass, filled or not: a solid one with nothing in it is a ball on a stick.
  bold: `${LENS}${HANDLE}`,
});
export const ZoomInIcon = /* @__PURE__ */ icon("zoom-in", { body: LENS, cut: plus(10.5, 10.5), bold: HANDLE });
export const ZoomOutIcon = /* @__PURE__ */ icon("zoom-out", { body: LENS, cut: minus(10.5, 10.5), bold: HANDLE });
export const PowerIcon = /* @__PURE__ */ icon("power", { bold: p("M12 3v8.5M6.55 6a8.5 8.5 0 1 0 10.9 0") });
export const PinIcon = /* @__PURE__ */ icon("pin", {
  body: p("M9.5 3.5h5v5.25l3.4 3.9a1 1 0 0 1-.75 1.65H6.85a1 1 0 0 1-.75-1.65l3.4-3.9z"),
  bold: p("M8 3.5h8M12 14.3V21"),
});
export const EyeIcon = /* @__PURE__ */ icon("eye", { body: EYE, hole: c(12, 12, 3) });
export const EyeOffIcon = /* @__PURE__ */ icon("eye-off", {
  body: EYE_SIDES.map(p).join(""),
  pieces: EYE_SIDES.map((d) => p(`${d}z`)).join(""),
  bold: STRIKE,
});
export const SearchCheckIcon = /* @__PURE__ */ icon("search-check", {
  body: LENS,
  cut: p("m7.75 10.75 2 2 3.5-3.5"),
  bold: HANDLE,
});
export const SearchCloseIcon = /* @__PURE__ */ icon("search-close", {
  body: LENS,
  cut: p("m8 8 5 5m0-5-5 5"),
  bold: HANDLE,
});
export const FilterPlusIcon = /* @__PURE__ */ icon("filter-plus", { body: FUNNEL, bold: plus(18.75, 15.75) });
export const FilterOffIcon = /* @__PURE__ */ icon("filter-off", {
  // A cross, not the strike: a strike leaves two loose triangles.
  body: FUNNEL,
  bold: cross(19.25, 17.5),
});
export const PinOffIcon = /* @__PURE__ */ icon("pin-off", {
  // The lower half runs into the strike: with a gap on both sides only crumbs of the pin are left.
  body: `${p("M14.5 3.5v5.25l2.9 3.33")}${p("M9.5 9.5l-3.4 3.15a1 1 0 0 0 .75 1.65h7.45")}`,
  pieces: `${p("M10 3.5h4.5v4.6z")}${p("M9.5 9.5l-3.4 3.15a1 1 0 0 0 .75 1.65h7.45z")}`,
  bold: `${p("M9 3.5h7M12 14.3V21")}${STRIKE}`,
});
export const SlidersVerticalIcon = /* @__PURE__ */ icon("sliders-vertical", {
  body: `${c(6, 16, 2.25)}${c(12, 8, 2.25)}${c(18, 14, 2.25)}`,
  bold: p("M6 3.5v10.25M6 18.25v2.25M12 3.5v2.25M12 10.25v10.25M18 3.5v8.25M18 16.25v4.25"),
});
export const KnobIcon = /* @__PURE__ */ icon("knob", {
  body: c(12, 13, 5.25),
  cut: p("m12 13 1.35-1.35"),
  bold: p("M5.64 19.36a9 9 0 1 1 12.72 0"),
});
export const ToggleLeftIcon = /* @__PURE__ */ icon("toggle-left", { body: SWITCH, hole: c(9, 12, 3) });
export const ToggleRightIcon = /* @__PURE__ */ icon("toggle-right", { body: SWITCH, hole: c(15, 12, 3) });
export const FocusIcon = /* @__PURE__ */ icon("focus", { body: c(12, 12, 3), bold: BRACKETS });
export const ScanIcon = /* @__PURE__ */ icon("scan", { bold: `${BRACKETS}${p("M3.5 12h17")}` });
export const CrosshairIcon = /* @__PURE__ */ icon("crosshair", {
  bold: `${c(12, 12, 7)}${p("M12 2.5V8M12 16v5.5M2.5 12H8M16 12h5.5")}`,
});
export const QrCodeIcon = /* @__PURE__ */ icon("qr-code", {
  body: `${r(3, 3, 7, 7, 1.5)}${r(14, 3, 7, 7, 1.5)}${r(3, 14, 7, 7, 1.5)}`,
  cut: `${dot(6.5, 6.5)}${dot(17.5, 6.5)}${dot(6.5, 17.5)}`,
  bold: `${dot(14.25, 14.25)}${dot(20.75, 14.25)}${dot(17.5, 17.5)}${dot(14.25, 20.75)}${dot(20.75, 20.75)}`,
});
export const BarcodeIcon = /* @__PURE__ */ icon("barcode", {
  bold: `${p("M3.5 5v14M14.25 5v14")}<path fill="currentColor" d="M7.75 5H10v14H7.75zM18.5 5h2v14h-2z"/>`,
});
export const CursorClickIcon = /* @__PURE__ */ icon("cursor-click", {
  body: p(
    "M9.28 10.48l3.44 9.84c.28.8 1.4.8 1.68 0l1.52-4.4 4.4-1.52c.8-.28.8-1.4 0-1.68L10.48 9.28a.92.92 0 0 0-1.2 1.2z",
  ),
  bold: p("M17 17l3.75 3.75M9.75 2.75V5M2.75 9.75H5M4.5 4.5l1.6 1.6"),
});
