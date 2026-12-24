// Status icons: info, help, alerts, results, loading and notifications.

// ── Dependencies ──────────────────────────
import { c, dot, icon, p, r } from "../icon";
import { check, cross, DISC, minus, OCTAGON, plus, SEAL, SQUARE, STRIKE, TRIANGLE } from "../shapes";

// ── Constants ─────────────────────────────
const BELL = p(
  "M12 2.75a6.5 6.5 0 0 0-6.5 6.5v2.4c0 .9-.25 1.75-.75 2.5l-.65 1A1.25 1.25 0 0 0 5.15 17h13.7a1.25 1.25 0 0 0 1.05-1.85l-.65-1c-.5-.75-.75-1.6-.75-2.5v-2.4a6.5 6.5 0 0 0-6.5-6.5z",
);
/** What the bell keeps on each side of the strike; open, so the line drawing ends round there. */
const BELL_SIDES = [
  "M9.19 3.39A6.5 6.5 0 0 1 18.5 9.25v2.4c0 .41.05.81.15 1.2",
  "M5.5 11.3v.35c0 .9-.25 1.75-.75 2.5l-.65 1A1.25 1.25 0 0 0 5.15 17h6.05",
];
const CLAPPER = p("M10 21h4");
/** What the bell keeps around a badge at its top right. */
const BELL_BELOW =
  "A6.5 6.5 0 0 0 5.5 9.25v2.4c0 .9-.25 1.75-.75 2.5l-.65 1A1.25 1.25 0 0 0 5.15 17h13.7a1.25 1.25 0 0 0 1.05-1.85l-.65-1";
const BELL_PLUS = `M12.47 2.77${BELL_BELOW}c-.39-.58-.63-1.23-.71-1.91`;
const BELL_DOT = `M12.92 2.81${BELL_BELOW}c-.5-.75-.75-1.6-.75-2.5v-.42`;
/** A filled part of a pie, dark in every drawing: cut out of a solid disc, a quarter would read as three. */
const pie = (d: string) => `<path fill="currentColor" d="${d}"/>`;

// ── Public API ────────────────────────────
export const InfoIcon = /* @__PURE__ */ icon("info", {
  body: DISC,
  cut: `${p("M12 11.75v4.75")}${dot(12, 7.75)}`,
});
export const HelpIcon = /* @__PURE__ */ icon("help", {
  body: DISC,
  cut: `${p("M9.2 9.25a2.8 2.8 0 0 1 5.6.25c0 1.9-2.8 2.1-2.8 3.75")}${dot(12, 17)}`,
});
export const AlertTriangleIcon = /* @__PURE__ */ icon("alert-triangle", {
  body: TRIANGLE,
  cut: `${p("M12 8.5v4.25")}${dot(12, 16.5)}`,
});
export const AlertCircleIcon = /* @__PURE__ */ icon("alert-circle", {
  body: DISC,
  cut: `${p("M12 7.5v4.75")}${dot(12, 16.25)}`,
});
export const CheckCircleIcon = /* @__PURE__ */ icon("check-circle", { body: DISC, cut: check(12, 12.25) });
export const CloseCircleIcon = /* @__PURE__ */ icon("close-circle", { body: DISC, cut: cross(12, 12) });
export const MinusCircleIcon = /* @__PURE__ */ icon("minus-circle", { body: DISC, cut: minus(12, 12) });
export const PlusCircleIcon = /* @__PURE__ */ icon("plus-circle", { body: DISC, cut: plus(12, 12) });
export const BanIcon = /* @__PURE__ */ icon("ban", { bold: `${DISC}${p("m5.65 5.65 12.7 12.7")}` });
export const LoaderIcon = /* @__PURE__ */ icon("loader", { bold: p("M12 3a9 9 0 1 0 9 9") });
export const BellIcon = /* @__PURE__ */ icon("bell", { body: BELL, bold: CLAPPER });
export const BellOffIcon = /* @__PURE__ */ icon("bell-off", {
  body: BELL_SIDES.map(p).join(""),
  pieces: BELL_SIDES.map((d) => p(`${d}z`)).join(""),
  bold: `${CLAPPER}${STRIKE}`,
});
export const AlertOctagonIcon = /* @__PURE__ */ icon("alert-octagon", {
  body: OCTAGON,
  cut: `${p("M12 7.5v4.75")}${dot(12, 16.25)}`,
});
export const CheckBadgeIcon = /* @__PURE__ */ icon("check-badge", {
  body: SEAL,
  cut: check(12, 12.25),
});
export const CheckSquareIcon = /* @__PURE__ */ icon("check-square", { body: SQUARE, cut: check(12, 12.25) });
export const CloseSquareIcon = /* @__PURE__ */ icon("close-square", { body: SQUARE, cut: cross(12, 12) });
export const MinusSquareIcon = /* @__PURE__ */ icon("minus-square", { body: SQUARE, cut: minus(12, 12) });
export const PlusSquareIcon = /* @__PURE__ */ icon("plus-square", { body: SQUARE, cut: plus(12, 12) });
export const CircleDashedIcon = /* @__PURE__ */ icon("circle-dashed", {
  bold: p(
    "M9.38 3.39a9 9 0 0 1 5.24 0M18.14 5.42a9 9 0 0 1 2.63 4.55M20.77 14.03a9 9 0 0 1-2.63 4.55M14.62 20.61a9 9 0 0 1-5.24 0M5.86 18.58a9 9 0 0 1-2.63-4.55M3.23 9.97a9 9 0 0 1 2.63-4.55",
  ),
});
export const CircleDotIcon = /* @__PURE__ */ icon("circle-dot", {
  body: DISC,
  cut: `<g fill="currentColor">${c(12, 12, 2.5)}</g>`,
});
export const LoaderRaysIcon = /* @__PURE__ */ icon("loader-rays", {
  bold: p(
    "M12 3v4M12 17v4M3 12h4M17 12h4M5.64 5.64l2.82 2.82M15.54 15.54l2.82 2.82M5.64 18.36l2.82-2.82M15.54 8.46l2.82-2.82",
  ),
});
export const ProgressQuarterIcon = /* @__PURE__ */ icon("progress-quarter", {
  bold: `${DISC}${pie("M12 12V7.75A4.25 4.25 0 0 1 16.25 12z")}`,
});
export const ProgressHalfIcon = /* @__PURE__ */ icon("progress-half", {
  bold: `${DISC}${pie("M12 7.75a4.25 4.25 0 0 1 0 8.5z")}`,
});
export const ProgressThreeQuartersIcon = /* @__PURE__ */ icon("progress-three-quarters", {
  bold: `${DISC}${pie("M12 12V7.75A4.25 4.25 0 1 1 7.75 12z")}`,
});
export const BellPlusIcon = /* @__PURE__ */ icon("bell-plus", {
  body: p(BELL_PLUS),
  pieces: p(`${BELL_PLUS}a6.5 6.5 0 0 1-6.07-9.47z`),
  bold: `${CLAPPER}${plus(18.25, 5.75)}`,
});
export const BellDotIcon = /* @__PURE__ */ icon("bell-dot", {
  body: p(BELL_DOT),
  pieces: p(`${BELL_DOT}A5.75 5.75 0 0 1 12.92 2.81z`),
  bold: `${CLAPPER}<circle fill="currentColor" cx="18" cy="5.5" r="2"/>`,
});
export const BellRingIcon = /* @__PURE__ */ icon("bell-ring", {
  // The bell a little smaller, so the sound fits beside it.
  body: p(
    "M12 4.46a5.72 5.72 0 0 0-5.72 5.72v2.11c0 .79-.22 1.54-.66 2.2l-.57.88A1.1 1.1 0 0 0 5.97 17h12.06a1.1 1.1 0 0 0 .92-1.63l-.57-.88c-.44-.66-.66-1.41-.66-2.2v-2.11A5.72 5.72 0 0 0 12 4.46z",
  ),
  bold: `${CLAPPER}${p("M2.6 8.55A9.5 9.5 0 0 1 5.05 3.75M21.4 8.55a9.5 9.5 0 0 0-2.45-4.8")}`,
});
export const SirenIcon = /* @__PURE__ */ icon("siren", {
  body: `${p("M6 17V12.75a6 6 0 0 1 12 0V17")}${r(3.5, 17, 17, 4, 1.5)}`,
  cut: p("M9.5 13a2.5 2.5 0 0 1 2.5-2.5"),
  bold: p("M12 2.5V3M5.1 5.85l-.7-.7M18.9 5.85l.7-.7"),
});
