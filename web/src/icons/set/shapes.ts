// Shapes icons: plain flat shapes, solids and lines.

// ── Dependencies ──────────────────────────
import { c, dot, e, icon, p, r } from "../icon";
import { DISC, OCTAGON, TRIANGLE } from "../shapes";

// ── Public API ────────────────────────────
export const CircleIcon = /* @__PURE__ */ icon("circle", { body: DISC });
export const SquareIcon = /* @__PURE__ */ icon("square", { body: r(3.5, 3.5, 17, 17, 1.5) });
export const TriangleIcon = /* @__PURE__ */ icon("triangle", { body: TRIANGLE });
export const DiamondIcon = /* @__PURE__ */ icon("diamond", {
  body: p(
    "M10.41 3.34a2.25 2.25 0 0 1 3.18 0l7.07 7.07a2.25 2.25 0 0 1 0 3.18l-7.07 7.07a2.25 2.25 0 0 1-3.18 0l-7.07-7.07a2.25 2.25 0 0 1 0-3.18z",
  ),
});
export const PentagonIcon = /* @__PURE__ */ icon("pentagon", {
  body: p(
    "M11.12 3.14a1.5 1.5 0 0 1 1.76 0l7.75 5.63a1.5 1.5 0 0 1 .54 1.68l-2.96 9.1a1.5 1.5 0 0 1-1.42 1.04H7.21a1.5 1.5 0 0 1-1.42-1.04l-2.96-9.1a1.5 1.5 0 0 1 .54-1.68z",
  ),
});
export const HexagonIcon = /* @__PURE__ */ icon("hexagon", {
  body: p(
    "M11.25 2.68a1.5 1.5 0 0 1 1.5 0l6.94 4.01a1.5 1.5 0 0 1 .75 1.3v8.02a1.5 1.5 0 0 1-.75 1.3l-6.94 4.01a1.5 1.5 0 0 1-1.5 0l-6.94-4.01a1.5 1.5 0 0 1-.75-1.3V7.99a1.5 1.5 0 0 1 .75-1.3z",
  ),
});
export const OctagonIcon = /* @__PURE__ */ icon("octagon", { body: OCTAGON });
export const RectangleIcon = /* @__PURE__ */ icon("rectangle", { body: r(3, 6, 18, 12, 3) });
export const OvalIcon = /* @__PURE__ */ icon("oval", { body: e(12, 12, 9, 6) });
export const SemicircleIcon = /* @__PURE__ */ icon("semicircle", {
  body: p("M4.5 17.25a1.5 1.5 0 0 1-1.5-1.5 9 9 0 0 1 18 0 1.5 1.5 0 0 1-1.5 1.5z"),
});
export const CylinderIcon = /* @__PURE__ */ icon("cylinder", {
  body: `${e(12, 5.5, 6.5, 2.5)}${p("M5.5 5.5v13C5.5 19.88 8.41 21 12 21s6.5-1.12 6.5-2.5v-13")}`,
  pieces: `${e(12, 5, 6.5, 2)}${p("M5.5 9c0 1.1 2.91 2 6.5 2s6.5-.9 6.5-2v9.5c0 1.38-2.91 2.5-6.5 2.5s-6.5-1.12-6.5-2.5z")}`,
});
export const ConeIcon = /* @__PURE__ */ icon("cone", {
  body: p("M10.9 3.7a1.25 1.25 0 0 1 2.2 0l6.4 13.8c0 1.95-3.36 3.5-7.5 3.5s-7.5-1.55-7.5-3.5z"),
  split: p("M4.5 17.5C4.5 15.85 7.86 14.5 12 14.5s7.5 1.35 7.5 3"),
});
export const PyramidIcon = /* @__PURE__ */ icon("pyramid", {
  // Seen a little from the side: with two equal faces the solid drawing is flip-horizontal.
  body: p("M11 3 3 17l12 4 6-6z"),
  split: p("M11 3l4 18"),
  pieces: p("M9.5 5.1 3 16.5l9.75 3.25zM13.8 5.85 21 14.5l-4.35 4.35z"),
});
export const SphereIcon = /* @__PURE__ */ icon("sphere", { body: DISC, cut: p("M7 12a5 5 0 0 1 5-5") });
export const ShapesIcon = /* @__PURE__ */ icon("shapes", {
  body: `${p("M11.36 3.54a.75.75 0 0 1 1.28 0l3.26 5.32a.75.75 0 0 1-.64 1.14H8.74a.75.75 0 0 1-.64-1.14z")}${r(3.5, 14, 6.5, 6.5, 1.5)}${c(17.25, 17.25, 3.25)}`,
});
export const LineIcon = /* @__PURE__ */ icon("line", {
  bold: `${dot(5, 19, 1.75)}${dot(19, 5, 1.75)}${p("M5 19 19 5")}`,
});
export const CurveIcon = /* @__PURE__ */ icon("curve", {
  bold: `${dot(5, 19, 1.75)}${dot(19, 5, 1.75)}${p("M5 19C5 9.5 9.5 5 19 5")}`,
});
