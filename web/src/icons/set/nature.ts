// Nature icons: plants, trees, mountains and what lies around under them.

// ── Dependencies ──────────────────────────
import { c, dot, icon, p } from "../icon";
import { leaning } from "../shapes";

// ── Constants ─────────────────────────────
/** One leaf of the clover, its point in the middle. */
const CLOVER_LEAF = p("M12 11 8.25 7.25A2.9 2.9 0 0 1 12 2.9a2.9 2.9 0 0 1 3.75 4.35z");
/** The clover's four leaves, sharing their edges, or moved apart by what's added to their transform. */
const cloverLeaves = (apart = "") =>
  [45, 135, 225, 315].map((turn) => `<g transform="rotate(${turn} 12 11)${apart}">${CLOVER_LEAF}</g>`).join("");
/** A pair of the wheat's grains, their points on the stem. */
const grains = (y: number) =>
  `${p(`M12 ${y}c0-1.9 1.4-3.4 4-3.4 0 1.9-1.4 3.4-4 3.4zM12 ${y}c0-1.9-1.4-3.4-4-3.4 0 1.9 1.4 3.4 4 3.4z`)}`;

// ── Public API ────────────────────────────
export const SproutIcon = /* @__PURE__ */ icon("sprout", {
  body: p("M12 13.25C12 8.75 9 5.75 3.5 5.75c0 4.75 3.25 7.5 8.5 7.5zM12 10.5c0-4.25 3-7 8.5-7 0 4.5-3.25 7-8.5 7z"),
  bold: p("M12 21V10.5"),
});
export const LeafIcon = /* @__PURE__ */ icon("leaf", {
  body: p("M20.5 3.5c.75 8-2 15-9 15a6.25 6.25 0 0 1-6.25-6.25C5.25 6.5 11 3.5 20.5 3.5z"),
  split: p("M7.05 16.65c1.75-2.9 3.75-5 6.95-6.65"),
  cut: p("M9.75 13.4c1.15-1.4 2.5-2.5 4.25-3.4"),
  bold: p("M3.25 20.75l3.8-4.1"),
});
export const TreeIcon = /* @__PURE__ */ icon("tree", {
  body: p("M8 16a4.6 4.6 0 0 1-1.8-8.6 6.1 6.1 0 0 1 11.6 0A4.6 4.6 0 0 1 16 16z"),
  bold: p("M12 11.5V21"),
});
export const TreePineIcon = /* @__PURE__ */ icon("tree-pine", {
  body: p("M12 2.5l5.25 6.5H14.5l5.25 7.25H4.25L9.5 9H6.75z"),
  bold: p("M12 16.25V21"),
});
export const PalmTreeIcon = /* @__PURE__ */ icon("palm-tree", {
  bold: p(
    "M10.25 20.5c.5-4.5 1.25-8 2.5-11.5M12.75 9C11 5.75 7 5 3.75 7.75M12.75 9c-4-.25-6.75 2-7 6M12.75 9c.75-3.5 4-5.5 7.5-4.5M12.75 9c3.75-1 7 1.25 7.75 5M6 20.5h9",
  ),
});
export const TreesIcon = /* @__PURE__ */ icon("trees", {
  body: `${c(6.75, 9.75, 4)}${p("M17 4.25l4.25 11.25h-8.5z")}`,
  bold: p("M6.75 13.75v6.75M17 15.5v5M3 20.5h18"),
});
export const FlowerIcon = /* @__PURE__ */ icon("flower", {
  body: p(
    "M8.47 7.15a3.6 3.6 0 1 1 7.06 0 3.6 3.6 0 1 1 2.18 6.7 3.6 3.6 0 1 1-5.71 4.15 3.6 3.6 0 1 1-5.71-4.15 3.6 3.6 0 1 1 2.18-6.7z",
  ),
  hole: c(12, 12, 2.5),
});
export const TulipIcon = /* @__PURE__ */ icon("tulip", {
  body: p("M7 3.75 9.75 6 12 2.75 14.25 6 17 3.75v5a5 5 0 0 1-10 0z"),
  bold: p("M12 13.75V21M12 21c-3.75 0-6-1.75-6-5M12 21c3.75 0 6-1.75 6-5"),
});
export const CloverIcon = /* @__PURE__ */ icon("clover", {
  body: cloverLeaves(),
  pieces: cloverLeaves(" translate(1.2 -1.2) scale(.9)"),
  // Only below the leaves: between them it closes their gap.
  bold: p("M13.5 19.4c.2.8.6 1.5 1.1 2.1"),
});
export const CactusIcon = /* @__PURE__ */ icon("cactus", {
  body: p("M9 20.5V6a3 3 0 0 1 6 0v14.5z"),
  bold: p("M9 15.5H7a2.5 2.5 0 0 1-2.5-2.5V9.5M15 13h2a2.5 2.5 0 0 0 2.5-2.5V7.5M5.5 20.5h13"),
});
export const MushroomIcon = /* @__PURE__ */ icon("mushroom", {
  body: `${p("M12 3c5 0 9 3.75 9 8.25a1.75 1.75 0 0 1-1.75 1.75H4.75A1.75 1.75 0 0 1 3 11.25C3 6.75 7 3 12 3z")}${p("M9 13c.25 2.25.1 4-.45 5.75A1.75 1.75 0 0 0 10.2 21h3.6a1.75 1.75 0 0 0 1.65-2.25C14.9 17 14.75 15.25 15 13")}`,
  cut: `${dot(11.5, 7.5, 1.75)}${dot(7.3, 9.4)}${dot(16.25, 9.4)}`,
});
export const MountainIcon = /* @__PURE__ */ icon("mountain", {
  body: p(
    "M2.9 18.2 9.4 5.3a1.5 1.5 0 0 1 2.7 0l3.15 6.3.95-1.5a1.25 1.25 0 0 1 2.15.05l3 7.5a1.35 1.35 0 0 1-1.25 1.85H3.75a.9.9 0 0 1-.85-1.3z",
  ),
  split: p("M7.1 9.9l1.9 1.75 1.75-1.5 1.75 1.5 1.75-1.75"),
  pieces: `${p("M8.3 7.5l1.1-2.2a1.5 1.5 0 0 1 2.7 0l1.1 2.2-.7.8-1.75-1.3L9 8.3z")}${p("M6.6 10.9 9 12.6l1.75-1.4 1.75 1.4 1.5-1.2 1.25 1.9 1.65-2.4a.9.9 0 0 1 1.6.2l2.6 6.4a1.35 1.35 0 0 1-1.25 1.85H3.75a.9.9 0 0 1-.85-1.3z")}`,
});
export const VolcanoIcon = /* @__PURE__ */ icon("volcano", {
  body: p("M9 9.5h6l5.75 9.6a1 1 0 0 1-.85 1.5H4.1a1 1 0 0 1-.85-1.5z"),
  split: p(
    "M6.6 13.5c1.1 1.6 2.4 1.6 3 0 .5-1.3 1.7-1.3 2 0l.35 1.6c.35 1.4 1.7 1.4 2 0l.35-1.35c.35-1.2 1.6-1.25 3.1-.25",
  ),
  bold: p("M12 5.5V2.75M8 5.75 6.25 3.5M16 5.75l1.75-2.25"),
});
export const WheatIcon = /* @__PURE__ */ icon("wheat", {
  // Filled in both drawings: the grains are too small to stay open.
  bold: `<g fill="currentColor">${p("M12 6.75c-1.15-1.25-1.15-2.9 0-4.25 1.15 1.35 1.15 3 0 4.25z")}${grains(12.25)}${grains(18)}</g>${p("M12 21.5V7")}`,
});
export const ShellIcon = /* @__PURE__ */ icon("shell", {
  body: p(
    "M10 17.5 4.1 13a2 2 0 0 1-.75-2.2 9 9 0 0 1 17.3 0A2 2 0 0 1 19.9 13L14 17.5v1.75a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1z",
  ),
  cut: p("M12 8.25v5M7.75 9.6l.8 2.2M16.25 9.6l-.8 2.2"),
});
export const FeatherIcon = /* @__PURE__ */ icon("feather", {
  body: leaning(
    p(
      "M12 17.75C9 16.25 7.75 13.25 7.75 9.25c0-4 1.5-7.25 4.25-9.75 2.75 2.5 4.25 5.25 4.25 8.25L14.5 9.25l1.75 1.25c-.1 3.25-1.35 5.85-4.25 7.25z",
    ),
  ),
  split: leaning(p("M12 17.75V5.5")),
  // The shaft runs its whole length, open between the two sides: with a short one, this is a leaf.
  pieces: leaning(
    p(
      "M9.95 15.1c-1.5-1.4-2.2-3.35-2.2-5.85 0-2.9.75-5.4 2.2-7.5zM14.05 1.75c1.45 1.9 2.2 3.9 2.2 6L14.9 9.25l1.35 1.25c-.15 1.85-.9 3.4-2.2 4.6z",
    ),
  ),
  bold: leaning(p("M12 23.25V17.9")),
});
export const PottedPlantIcon = /* @__PURE__ */ icon("potted-plant", {
  body: `${p("M6.5 14.25h11l-1.1 5a2 2 0 0 1-1.95 1.6H9.55a2 2 0 0 1-1.95-1.6z")}${p("M12 10.25C12 6.75 9.5 4.75 5 4.75c0 3.75 2.75 5.5 7 5.5zM12 8c0-3.25 2.25-5.25 6.75-5.25C18.75 6.25 16.25 8 12 8z")}`,
  bold: p("M12 14.25V8"),
});
