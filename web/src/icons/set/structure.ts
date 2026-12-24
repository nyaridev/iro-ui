// Structure icons: shapes for structure: cubes, layers, stacks, flows, branches and steps.

// ── Dependencies ──────────────────────────
import { c, dot, icon, p, r } from "../icon";
import { DISC } from "../shapes";

// ── Constants ─────────────────────────────
/** One of a component's four diamonds, centered on a point. */
const diamond = (x: number, y: number) =>
  p(
    `M${x - 0.35} ${y - 3.15}a.5.5 0 0 1 .7 0l2.8 2.8a.5.5 0 0 1 0 .7l-2.8 2.8a.5.5 0 0 1-.7 0l-2.8-2.8a.5.5 0 0 1 0-.7z`,
  );

// ── Public API ────────────────────────────
export const CubeIcon = /* @__PURE__ */ icon("cube", {
  body: p("M12 2.75l8 4.5v9.5l-8 4.5-8-4.5v-9.5z"),
  split: p("m4 7.25 8 4.5 8-4.5M12 11.75v9.5"),
  pieces: `${p("m12 2.75 5.96 3.35L12 9.46 6.04 6.1z")}${p("M20 9.55v7.2l-6 3.37v-7.2z")}${p("M4 9.55v7.2l6 3.37v-7.2z")}`,
});
export const LayersIcon = /* @__PURE__ */ icon("layers", {
  body: p("m12 3 9 4.75-9 4.75-9-4.75z"),
  bold: p("m3 12 9 4.75L21 12M3 16.25 12 21l9-4.75"),
});
export const StackIcon = /* @__PURE__ */ icon("stack", {
  body: r(10.5, 10.5, 10.5, 10.5, 3),
  bold: p("M6.5 17.5v-8a3 3 0 0 1 3-3h8M2.5 13.5v-8a3 3 0 0 1 3-3h8"),
});
export const FlowIcon = /* @__PURE__ */ icon("flow", {
  body: `${r(3, 3.5, 5.5, 6, 1.5)}${r(15.5, 9, 5.5, 6, 1.5)}${r(3, 14.5, 5.5, 6, 1.5)}`,
  bold: p("M8.5 6.5H10a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H8.5M12 12h3.5"),
});
export const BranchIcon = /* @__PURE__ */ icon("branch", {
  body: `${c(6.5, 5.5, 2.5)}${c(6.5, 18.5, 2.5)}${c(17.5, 5.5, 2.5)}`,
  bold: p("M6.5 8v8M17.5 8v.5a4 4 0 0 1-4 4h-3a4 4 0 0 0-4 3.5"),
});
export const TargetIcon = /* @__PURE__ */ icon("target", {
  body: DISC,
  cut: c(12, 12, 5),
  // Only the line drawing shows it: the solid one's middle is already filled.
  bold: dot(12, 12),
});
export const StairsIcon = /* @__PURE__ */ icon("stairs", { bold: p("M3 20.5h4.5V15h5V9.5h5V4H21") });
export const PuzzleIcon = /* @__PURE__ */ icon("puzzle", {
  body: p(
    "M6 7.5h1.9a2.6 2.6 0 1 1 5.1 0h1.5A2.5 2.5 0 0 1 17 10v1.5a2.6 2.6 0 1 1 0 5.1V18a2.5 2.5 0 0 1-2.5 2.5H6A2.5 2.5 0 0 1 3.5 18v-8A2.5 2.5 0 0 1 6 7.5z",
  ),
});
export const NetworkIcon = /* @__PURE__ */ icon("network", {
  body: c(12, 12, 3.5),
  bold: `${dot(4.5, 4.5, 1.75)}${dot(19.5, 4.5, 1.75)}${dot(4.5, 19.5, 1.75)}${dot(19.5, 19.5, 1.75)}${p("m4.5 4.5 5.02 5.02M19.5 4.5l-5.02 5.02M4.5 19.5l5.02-5.02M19.5 19.5l-5.02-5.02")}`,
});
export const SitemapIcon = /* @__PURE__ */ icon("sitemap", {
  body: `${r(9, 3.5, 6, 5.5, 1.5)}${r(3, 15, 6, 5.5, 1.5)}${r(15, 15, 6, 5.5, 1.5)}`,
  bold: p("M12 9v3M6 15v-1a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v1"),
});
export const HierarchyIcon = /* @__PURE__ */ icon("hierarchy", {
  body: c(12, 5.5, 2.5),
  bold: `${dot(4.75, 19.75, 1.75)}${dot(12, 19.75, 1.75)}${dot(19.25, 19.75, 1.75)}${p("M12 8v11.75M4.75 19.75V15a2 2 0 0 1 2-2h10.5a2 2 0 0 1 2 2v4.75")}`,
});
export const BlocksIcon = /* @__PURE__ */ icon("blocks", {
  body: `${r(8.75, 3.5, 6.5, 6.5, 1.5)}${r(3.5, 14, 6.5, 6.5, 1.5)}${r(14, 14, 6.5, 6.5, 1.5)}`,
});
export const ComponentIcon = /* @__PURE__ */ icon("component", {
  body: `${diamond(12, 5.75)}${diamond(18.25, 12)}${diamond(12, 18.25)}${diamond(5.75, 12)}`,
});
export const MilestoneIcon = /* @__PURE__ */ icon("milestone", {
  body: p(
    "M5 5.5h11a1.5 1.5 0 0 1 1.1.5l2.7 2.95a.8.8 0 0 1 0 1.1L17.1 13a1.5 1.5 0 0 1-1.1.5H5A1.5 1.5 0 0 1 3.5 12V7A1.5 1.5 0 0 1 5 5.5z",
  ),
  bold: p("M12 3v2.5M12 13.5V21"),
});
export const GoalIcon = /* @__PURE__ */ icon("goal", {
  body: p("M19.88 9.21a9 9 0 1 1-5.09-5.09"),
  split: p("M16.5 12.59a5 5 0 1 1-5.09-5.09"),
  // The solid one has no ring inside: beside the arrow it would leave only crumbs.
  pieces: p("M19.88 9.21a9 9 0 1 1-5.09-5.09L8.95 9.95a3.6 3.6 0 0 0 5.1 5.1z"),
  bold: `${p("M11.5 12.5l6.9-6.9")}<path fill="currentColor" d="M18.4 5.6V3.85l1.5-1.5V4.1h1.75l-1.5 1.5z"/>`,
});
