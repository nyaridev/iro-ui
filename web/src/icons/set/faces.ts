// Faces icons: moods, a skull, a ghost and an alien. The moods share one head, one place for the eyes and one for the
// mouth.

// ── Dependencies ──────────────────────────
import { dot, icon, p } from "../icon";
import { DISC, plus } from "../shapes";

// ── Constants ─────────────────────────────
const EYES = `${dot(8.75, 10, 1.75)}${dot(15.25, 10, 1.75)}`;
const SMILE = p("M8 14.25a4.5 4.5 0 0 0 8 0");
const FROWN = p("M8.5 16.5a4.25 4.25 0 0 1 7 0");
/** The head opened 6.4 around a badge centered on (18.75, 5.25). */
const DISC_OPEN = "M20.97 11.25A9 9 0 1 1 12.75 3.03";

// ── Public API ────────────────────────────
export const SmileIcon = /* @__PURE__ */ icon("smile", { body: DISC, cut: `${EYES}${SMILE}` });
export const FrownIcon = /* @__PURE__ */ icon("frown", { body: DISC, cut: `${EYES}${FROWN}` });
export const MehIcon = /* @__PURE__ */ icon("meh", { body: DISC, cut: `${EYES}${p("M8.5 15.25h7")}` });
export const LaughIcon = /* @__PURE__ */ icon("laugh", {
  body: DISC,
  cut: `${dot(8.75, 9, 1.75)}${dot(15.25, 9, 1.75)}<path fill="currentColor" d="M8 13.5h8a4 4 0 0 1-8 0z"/>`,
});
export const WinkIcon = /* @__PURE__ */ icon("wink", {
  body: DISC,
  cut: `${dot(8.75, 10, 1.75)}${p("M13.6 10.4c.8-1.1 2.6-1.1 3.4 0")}${SMILE}`,
});
export const AngryIcon = /* @__PURE__ */ icon("angry", {
  body: DISC,
  cut: `${p("M7.5 8.75l2.75 1.75M16.5 8.75l-2.75 1.75")}${FROWN}`,
});
export const SurprisedIcon = /* @__PURE__ */ icon("surprised", {
  body: DISC,
  cut: `${EYES}<ellipse fill="currentColor" cx="12" cy="15.75" rx="1.25" ry="1.75"/>`,
});
export const CoolIcon = /* @__PURE__ */ icon("cool", {
  body: DISC,
  cut: `<path fill="currentColor" d="M7.1 9h9.8v1a1.5 1.5 0 0 1-3 0V9h-3.8v1a1.5 1.5 0 0 1-3 0z"/>${p("M8.75 15.25a4.5 4.5 0 0 0 6.5 0")}`,
});
export const SleepyIcon = /* @__PURE__ */ icon("sleepy", {
  body: DISC,
  cut: `${p("M7.25 9.5a1.75 1.75 0 0 0 3 0M13.75 9.5a1.75 1.75 0 0 0 3 0")}${dot(12, 15.5, 1.75)}`,
});
export const SmilePlusIcon = /* @__PURE__ */ icon("smile-plus", {
  body: p(DISC_OPEN),
  pieces: p(`${DISC_OPEN}A6.4 6.4 0 0 0 20.97 11.25z`),
  // The face looks away from the plus, or the opening would run into an eye.
  cut: `${dot(7.75, 11.25, 1.75)}${dot(12.75, 11.25, 1.75)}${p("M7.25 15.4a4.25 4.25 0 0 0 7 0")}`,
  bold: plus(18.75, 5.25),
});
export const SkullIcon = /* @__PURE__ */ icon("skull", {
  body: p(
    "M12 3a8 8 0 0 0-8 8c0 2.6 1.1 4.5 3 5.75v2.75A1.5 1.5 0 0 0 8.5 21h7a1.5 1.5 0 0 0 1.5-1.5v-2.75c1.9-1.25 3-3.15 3-5.75a8 8 0 0 0-8-8z",
  ),
  cut: `${dot(8.75, 11, 1.75)}${dot(15.25, 11, 1.75)}${p("M12 16.5v1")}`,
});
export const GhostIcon = /* @__PURE__ */ icon("ghost", {
  body: p(
    "M4.75 10.25a7.25 7.25 0 0 1 14.5 0v9.5a1 1 0 0 1-1.65.75l-1.9-1.6-2.4 1.95a2 2 0 0 1-2.6 0L8.3 18.9l-1.9 1.6a1 1 0 0 1-1.65-.75z",
  ),
  cut: `${dot(9.25, 10.5, 1.75)}${dot(14.75, 10.5, 1.75)}`,
});
export const AlienIcon = /* @__PURE__ */ icon("alien", {
  body: p("M12 2.75c4.75 0 8 2.9 8 7 0 4.75-4.75 11.5-8 11.5s-8-6.75-8-11.5c0-4.1 3.25-7 8-7z"),
  cut: '<path fill="currentColor" d="M7.5 10.25c1.75 0 2.65.9 2.65 2.65-1.75 0-2.65-.9-2.65-2.65zM16.5 10.25c-1.75 0-2.65.9-2.65 2.65 1.75 0 2.65-.9 2.65-2.65z"/>',
});
