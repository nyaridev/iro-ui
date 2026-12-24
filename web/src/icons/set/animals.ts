// Animals icons: pets, birds, insects and their traces. Dog, cat and rabbit are heads drawn alike, told apart by their
// ears.

// ── Dependencies ──────────────────────────
import { c, dot, icon, p, r } from "../icon";
import { leaning } from "../shapes";

// ── Constants ─────────────────────────────
const mirrored = (markup: string) => `<g transform="matrix(-1 0 0 1 24 0)">${markup}</g>`;
/** A toe of the paw, filled: too small to stay open. */
const toe = (x: number, y: number) => `<ellipse fill="currentColor" cx="${x}" cy="${y}" rx="1" ry="1.5"/>`;
const BUTTERFLY_WING = p(
  "M12 10.75C13.25 7 16 4.5 18.75 4.5C20.25 4.5 21 5.5 21 7.25C21 10.25 19.5 12.25 17 12.75C18.75 13.25 19.75 14.5 19.75 16.25C19.75 18.25 18.25 19.5 16.5 19.5C14.25 19.5 12.75 17.75 12 15.25z",
);
/** The wings as the solid drawing fills them, clear of the body. */
const BUTTERFLY_WING_APART = p(
  "M15.4 11C15.8 7.6 17.45 5 19.35 5C20.7 5 21.25 5.9 21.25 7.4C21.25 10 20.15 12 18.35 12.75C19.75 13.25 20.5 14.35 20.5 16C20.5 17.8 19.4 19 18.15 19C16.65 19 15.65 17.4 15.4 15z",
);
const BEE_WING = p("M16.75 11.5c1.5-1.75 3.25-2.25 4.25-1.25 1.25 1.35.25 4-1.5 4.75-1 .4-2 .3-2.75-.25z");
const BEE_WING_APART = p("M18.9 11.4c1-.9 1.9-1 2.3-.6.7.8 0 2.7-1.3 3.4-.5.25-.9.2-1.3 0z");
const DOG_EAR = p("M3 7.25c0-1.6.7-2.6 2-2.9L4.6 13a.8.8 0 0 1-1.6 0z");
const SPIDER_LEGS = p("M10 9.5 6.75 7.75V3.75M8.75 12.25 3.25 10.5M8.75 14.5 3.5 17M9.75 17l-2.5 1.75v2.5");

// ── Public API ────────────────────────────
export const PawIcon = /* @__PURE__ */ icon("paw", {
  body: p(
    "M12 11.75c2.6 0 5.25 2.75 5.25 5.6A2.65 2.65 0 0 1 14.6 20c-1 0-1.6-.5-2.6-.5s-1.6.5-2.6.5a2.65 2.65 0 0 1-2.65-2.65c0-2.85 2.65-5.6 5.25-5.6z",
  ),
  bold: `${toe(4, 11)}${toe(9, 5.5)}${toe(15, 5.5)}${toe(20, 11)}`,
});
export const BoneIcon = /* @__PURE__ */ icon("bone", {
  body: leaning(
    p(
      "M7.35 9.75h9.3a2.75 2.75 0 1 1 3.4 2.25 2.75 2.75 0 1 1-3.4 2.25h-9.3A2.75 2.75 0 1 1 3.95 12a2.75 2.75 0 1 1 3.4-2.25z",
    ),
  ),
});
export const DogIcon = /* @__PURE__ */ icon("dog", {
  body: p(
    "M8 4.5h8c1 0 1.5-.25 2.25-.25A2.75 2.75 0 0 1 21 7v6a1.75 1.75 0 0 1-3.5 0v2a5.5 5.5 0 0 1-11 0v-2A1.75 1.75 0 0 1 3 13V7a2.75 2.75 0 0 1 2.75-2.75C6.5 4.25 7 4.5 8 4.5z",
  ),
  split: p("M6.5 13V9M17.5 13V9"),
  pieces: `${DOG_EAR}${mirrored(DOG_EAR)}${p("M8 8.25a4 3.75 0 0 1 8 0l.4 6.25a4.4 5.25 0 0 1-8.8 0z")}`,
  cut: `${dot(9.9, 9.75)}${dot(14.1, 9.75)}${dot(12, 15, 1.75)}`,
});
export const CatIcon = /* @__PURE__ */ icon("cat", {
  body: p("M4.5 3.5 9.1 7.2a10 10 0 0 1 5.8 0l4.6-3.7V13a7.5 7.5 0 0 1-15 0z"),
  cut: `${dot(9, 12, 1.75)}${dot(15, 12, 1.75)}${dot(12, 16.25)}`,
});
export const RabbitIcon = /* @__PURE__ */ icon("rabbit", {
  body: p(
    "M6.75 9.9V4.4a1.75 1.75 0 0 1 3.5 0v4.1h3.5V4.4a1.75 1.75 0 0 1 3.5 0v5.5c1.5 1.2 2.25 2.9 2.25 4.6 0 3.6-3.3 6.25-7.5 6.25s-7.5-2.65-7.5-6.25c0-1.7.75-3.4 2.25-4.6z",
  ),
  cut: `${dot(9.1, 13, 1.75)}${dot(14.9, 13, 1.75)}${dot(12, 16.9)}`,
});
export const BirdIcon = /* @__PURE__ */ icon("bird", {
  body: p("M11.5 7.75a4 4 0 0 1 7.85-1.1L21.75 8l-2.25 1.4v1.35a7.5 7.5 0 0 1-7.5 7.5H2.5l9-8.75z"),
  cut: `${dot(15.5, 7.75)}${p("M11.25 14.5h1a3 3 0 0 0 3-2.5")}`,
  bold: p("M10.5 18.25v2.25M14 18v2.5"),
});
export const FishIcon = /* @__PURE__ */ icon("fish", {
  body: p(
    "M21.25 12c-2 3.6-5.25 5.75-8.75 5.75-3 0-5.4-1.4-7.25-3.75l-2.5 2.75v-9.5L5.25 10C7.1 7.65 9.5 6.25 12.5 6.25c3.5 0 6.75 2.15 8.75 5.75z",
  ),
  cut: dot(15.75, 11.6, 1.75),
});
export const TurtleIcon = /* @__PURE__ */ icon("turtle", {
  body: p("M2.5 13.75a6.75 6.75 0 0 1 13.5 0z"),
  cut: p("M8.4 10.5h1.7"),
  bold: `${p("M5.5 13.75V17.5M13 13.75V17.5M16 13.75h1.75a2.5 2.5 0 0 0 2.5-2.5V8.5")}${dot(20.25, 7.75, 1.75)}`,
});
export const SnailIcon = /* @__PURE__ */ icon("snail", {
  body: c(8.75, 10, 5.75),
  cut: p("M11.25 10a2.5 2.5 0 1 0-2.5 2.5"),
  bold: p("M3 19.75h12.75a4 4 0 0 0 4-4V10.5M19.75 10.5l2-3M19.75 10.5l-2-3"),
});
export const LadybugIcon = /* @__PURE__ */ icon("ladybug", {
  body: `${c(12, 13.5, 7.5)}${p("M8.75 6.75V6a3.25 3.25 0 0 1 6.5 0v.75")}`,
  split: p("M12 6v15"),
  cut: `${p("M12 10.5v6")}${dot(8.5, 11.55)}${dot(8.5, 15.45)}${dot(15.5, 11.55)}${dot(15.5, 15.45)}`,
  bold: p("M9.6 3.75 8.2 2.5M14.4 3.75l1.4-1.25"),
});
export const ButterflyIcon = /* @__PURE__ */ icon("butterfly", {
  body: `${BUTTERFLY_WING}${mirrored(BUTTERFLY_WING)}`,
  pieces: `${BUTTERFLY_WING_APART}${mirrored(BUTTERFLY_WING_APART)}`,
  bold: p("M12 8v9.5M12 8l-2.05-3.25M12 8l2.05-3.25"),
});
export const SpiderIcon = /* @__PURE__ */ icon("spider", {
  // Filled in both drawings: with an open body, the line one is a sun.
  bold: `<circle fill="currentColor" cx="12" cy="14" r="3.25"/><circle fill="currentColor" cx="12" cy="8.25" r="1.5"/>${SPIDER_LEGS}${mirrored(SPIDER_LEGS)}`,
});
export const BeeIcon = /* @__PURE__ */ icon("bee", {
  body: `${p("M12 7a4.75 4.75 0 0 1 4.75 4.75v3.5c0 2.6-2.1 4.5-4.75 5.75-2.65-1.25-4.75-3.15-4.75-5.75v-3.5A4.75 4.75 0 0 1 12 7z")}${BEE_WING}${mirrored(BEE_WING)}`,
  split: p("M7.25 12h9.5M7.4 16.25h9.2"),
  pieces: `${p("M7.75 10a4.6 4.6 0 0 1 8.5 0z")}${r(8.5, 13.1, 7, 1.1, 0.5)}${p("M8 17.3h8c-.9 1.6-2.3 2.8-4 3.7-1.7-.9-3.1-2.1-4-3.7z")}${BEE_WING_APART}${mirrored(BEE_WING_APART)}`,
  bold: p("M10 7.25 8.25 3.5M14 7.25l1.75-3.75"),
});
export const EggIcon = /* @__PURE__ */ icon("egg", {
  body: p("M12 2.75c3.75 0 7 5.25 7 10.5a7 7 0 0 1-14 0c0-5.25 3.25-10.5 7-10.5z"),
  cut: p("M8.75 12c.2-1.75.75-3.25 1.75-4.75"),
});
