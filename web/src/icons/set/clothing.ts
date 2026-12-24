// Clothing icons: clothes, shoes, hats and what's worn with them.

// ── Dependencies ──────────────────────────
import { c, icon, p } from "../icon";
import { block } from "../shapes";

// ── Constants ─────────────────────────────
const mirrored = (markup: string) => `<g transform="matrix(-1 0 0 1 24 0)">${markup}</g>`;
/** A dark lens, filled in both drawings: open, these are plain glasses. */
const LENS = '<path fill="currentColor" d="M3.75 9h6v3a3 3 0 0 1-6 0z"/>';

// ── Public API ────────────────────────────
export const ShirtIcon = /* @__PURE__ */ icon("shirt", {
  body: p(
    "M8.25 3.5 2.75 6.75l2.25 4.5 2.25-1V19a1.5 1.5 0 0 0 1.5 1.5h6.5a1.5 1.5 0 0 0 1.5-1.5v-8.75l2.25 1 2.25-4.5L15.75 3.5a3.75 3.75 0 0 1-7.5 0z",
  ),
});
export const PantsIcon = /* @__PURE__ */ icon("pants", {
  body: p(
    "M6.5 3.25h11l1.6 16.4a1 1 0 0 1-1 1.1h-3.25a1 1 0 0 1-1-.8L12 11.5l-1.85 8.45a1 1 0 0 1-1 .8H5.9a1 1 0 0 1-1-1.1z",
  ),
  split: p("M6.1 7.25h11.8"),
  pieces: `${p("M6.5 3.25h11l.17 1.75H6.33z")}${p("M5.95 8.75h12.1l1.05 10.9a1 1 0 0 1-1 1.1h-3.25a1 1 0 0 1-1-.8L12 12.5l-1.85 7.45a1 1 0 0 1-1 .8H5.9a1 1 0 0 1-1-1.1z")}`,
});
export const DressIcon = /* @__PURE__ */ icon("dress", {
  body: p(
    "M8 2.75V7l1.5 3.75-4.1 8.6a1.1 1.1 0 0 0 1 1.65h11.2a1.1 1.1 0 0 0 1-1.65l-4.1-8.6L16 7V2.75C15 4.75 13.75 5.75 12 5.75S9 4.75 8 2.75z",
  ),
  split: p("M9.5 10.75h5"),
  pieces: `${p("M8 2.75V7l.65 1.75h6.7L16 7V2.75C15 4.75 13.75 5.75 12 5.75S9 4.75 8 2.75z")}${p("M9 11.75h6l3.6 7.6a1.1 1.1 0 0 1-1 1.65H6.4a1.1 1.1 0 0 1-1-1.65z")}`,
});
export const ShoeIcon = /* @__PURE__ */ icon("shoe", {
  body: p(
    "M3 6.75c2 1.4 4 1 5.5-1l5.25 5 4.6 1.3A3.6 3.6 0 0 1 21 15.5v1.25a1.5 1.5 0 0 1-1.5 1.5h-15a1.5 1.5 0 0 1-1.5-1.5z",
  ),
  split: p("M3 14.5h17.85"),
  pieces: `${p("M3 6.75c2 1.4 4 1 5.5-1l5.25 5 4.6 1.3c.5.15 1 .4 1.35.75H3z")}${block(3, 16.5, 18, 1.75, [0.5, 0.5, 0.75, 0.75])}`,
});
export const SockIcon = /* @__PURE__ */ icon("sock", {
  body: p("M10.75 3h7.5v9.4a4 4 0 0 1-1.2 2.85l-4.6 4.5a4 4 0 0 1-5.6-5.7l2.75-2.8a4 4 0 0 0 1.15-2.8z"),
  split: p("M10.75 7h7.5"),
  pieces: `${block(10.75, 3, 7.5, 2, [0.5, 0.5, 0.5, 0.5])}${p("M10.75 8.75h7.5v3.65a4 4 0 0 1-1.2 2.85l-4.6 4.5a4 4 0 0 1-5.6-5.7l2.75-2.8a4 4 0 0 0 1.15-2.5z")}`,
});
export const HatIcon = /* @__PURE__ */ icon("hat", {
  body: p("M6.25 4.25h11.5L17 19H7z"),
  split: p("M6.85 14.5h10.3"),
  pieces: `${p("M6.25 4.25h11.5l-.4 7.75H6.65z")}${p("M6.85 15.75h10.3L17 19H7z")}`,
  bold: p("M2.75 19h18.5"),
});
export const CapIcon = /* @__PURE__ */ icon("cap", {
  body: p("M2.75 15.75V12.5a6.75 6.75 0 0 1 13.5 0v3.25z"),
  // The seam is only in the line drawing: as a gap, it cuts the solid dome in two.
  split: p("M9.5 5.75c2 2.4 2.75 5.6 2.75 10"),
  // As far down as the visor's heavier line.
  pieces: p("M2.75 16.1V12.5a6.75 6.75 0 0 1 13.5 0v3.6z"),
  bold: p("M14.25 15.75h4c1.9 0 3 .75 3.25 2.25"),
});
export const SunglassesIcon = /* @__PURE__ */ icon("sunglasses", {
  bold: `${p("M2.5 8.75h19")}${LENS}${mirrored(LENS)}`,
});
export const TieIcon = /* @__PURE__ */ icon("tie", {
  body: p("M8.75 2.75h6.5L13.75 7.5 16.5 17 12 21.25 7.5 17l2.75-9.5z"),
  split: p("M10.25 7.5h3.5"),
  pieces: `${p("M8.75 2.75h6.5l-.8 2.5h-4.9z")}${p("M10.05 8.25h3.9L16.5 17 12 21.25 7.5 17z")}`,
});
export const RingIcon = /* @__PURE__ */ icon("ring", {
  body: p("M9 2.5h6l2 2.5-5 4.5L7 5z"),
  bold: c(12, 15.25, 5.75),
});
export const HandbagIcon = /* @__PURE__ */ icon("handbag", {
  body: p("M4.75 9.75h14.5l1.85 8.35a2 2 0 0 1-1.95 2.4H4.85a2 2 0 0 1-1.95-2.4z"),
  split: p("M4.75 9.75 12 14.75l7.25-5"),
  pieces: p("M4.75 9.75h14.5l1.85 8.35a2 2 0 0 1-1.95 2.4H4.85a2 2 0 0 1-1.95-2.4z"),
  // The flap stops short of the corners in the solid drawing.
  cut: p("M7.85 11.9 12 14.75l4.15-2.85"),
  bold: p("M6.75 9.75a5.25 5.75 0 0 1 10.5 0"),
});
export const MittenIcon = /* @__PURE__ */ icon("mitten", {
  body: p(
    "M9.5 15.5 5 11.6a2 2 0 0 1 2.7-2.95l1.8 1.4V7.5a4.75 4.75 0 0 1 9.5 0v11.75a1.5 1.5 0 0 1-1.5 1.5H11a1.5 1.5 0 0 1-1.5-1.5z",
  ),
  split: p("M9.5 15.75H19"),
  pieces: `${p("M7.9 13.75 5 11.35a2 2 0 0 1 2.7-2.95l1.8 1.4V7.5a4.75 4.75 0 0 1 9.5 0v6.25z")}${block(9.5, 17.5, 9.5, 3.25, [0.5, 0.5, 1.5, 1.5])}`,
});
