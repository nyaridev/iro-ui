// Hands icons: gestures and hands holding things. Every finger is 3.25 wide, and neighbors share one line.

// ── Dependencies ──────────────────────────
import { c, icon, p, r } from "../icon";

// ── Constants ─────────────────────────────
/** The palm from the little finger's side, around the bottom and out to the thumb. */
const PALM = "V14a7 7 0 0 1-7 7h-1.4a7 7 0 0 1-5.7-2.95L2.6 14a1.7 1.7 0 0 1 2.7-2.05l1.45 1.8";
/** The palm's thumb pulls these hands left: this moves them back to the middle. */
const centered = (markup: string, y = 0) => `<g transform="translate(.65 ${y})">${markup}</g>`;
/** A pointing hand: the long finger, three folded ones and the palm. */
const POINTER = p(
  "M7.75 13.75V4.4a1.625 1.625 0 0 1 3.25 0v5.85a1.625 1.625 0 0 1 3.25 0v.5a1.625 1.625 0 0 1 3.25 0v.5a1.625 1.625 0 0 1 3.25 0V14.5a6.75 6.75 0 0 1-6.75 6.75h-1.15a7 7 0 0 1-5.6-2.8L3.6 14.6a1.7 1.7 0 0 1 2.65-2.1z",
);
const POINTER_FINGERS = p("M11 10.25v2.25M14.25 10.75v1.75M17.5 11.25v1.25");
/** The same hand, smaller and lower, with room above the finger. */
const POINTER_LOW = p(
  "M8.75 15.25V8.4a1.625 1.625 0 0 1 3.25 0v3.85a1.625 1.625 0 0 1 3.25 0v.5a1.625 1.625 0 0 1 3.25 0v2.5a6.5 6.5 0 0 1-6.5 6.5h-.4a6 6 0 0 1-4.9-2.5L5.1 16.9a1.6 1.6 0 0 1 2.4-2.1z",
);
const POINTER_LOW_FINGERS = p("M12 12.25v2M15.25 12.75v1.5");
/** Hand and cuff in one outline, the cuff's line across it. */
const THUMB_UP = p(
  "M4.25 11H7l3.75-7a2.2 2.2 0 0 1 4.1 1.45L14 9.25h4.4a2.5 2.5 0 0 1 2.45 3.05l-1.45 6.25a2.5 2.5 0 0 1-2.45 1.95H4.25a1.5 1.5 0 0 1-1.5-1.5v-6.5a1.5 1.5 0 0 1 1.5-1.5z",
);
const THUMB_LINE = p("M7 11v9.5");
const THUMB_PIECES = `${p("M9 7.75 10.75 4a2.2 2.2 0 0 1 4.1 1.45L14 9.25h4.4a2.5 2.5 0 0 1 2.45 3.05l-1.45 6.25a2.5 2.5 0 0 1-2.45 1.95H9z")}${r(2.75, 11, 2.5, 9.5, 1)}`;
const overturned = (markup: string) => `<g transform="matrix(1 0 0 -1 0 24)">${markup}</g>`;
/** An open hand from the side, its palm up, under what it holds. */
const HOLDING = p(
  "M4.25 13H9.5a4 4 0 0 1 2.4.8l1 .75h2.35a1.55 1.55 0 0 1 1.5 1.95l2.3-1.5a1.6 1.6 0 0 1 1.85 2.6l-3.1 2.2a4 4 0 0 1-2.3.75H4.25a1.5 1.5 0 0 1-1.5-1.5v-4.55a1.5 1.5 0 0 1 1.5-1.5z",
);
const HOLDING_LINE = p("M6.25 13v7.55");
const HOLDING_PIECES = `${r(2.75, 13, 2, 7.55, 1)}${p("M8.75 13h.75a4 4 0 0 1 2.4.8l1 .75h2.35a1.55 1.55 0 0 1 1.5 1.95l2.3-1.5a1.6 1.6 0 0 1 1.85 2.6l-3.1 2.2a4 4 0 0 1-2.3.75h-6.75z")}`;
const HELD_HEART = p(
  "M14.5 10.5s-4.25-2.35-4.25-5.3a2.25 2.25 0 0 1 4.25-1.1 2.25 2.25 0 0 1 4.25 1.1c0 2.95-4.25 5.3-4.25 5.3z",
);
const HELD_COIN = c(14.5, 6.5, 3.75);
/** The solid hand's fingers, apart: from their tops down into the palm. */
const FINGERS = [5.275, 2.775, 3.775, 6.775].map((top, i) => r(6.75 + 4 * i, top, 1, 13.5 - top, 0.5)).join("");

// ── Public API ────────────────────────────
export const HandIcon = /* @__PURE__ */ icon("hand", {
  body: centered(
    p(
      `M6.75 13.75V6.9a1.625 1.625 0 0 1 3.25 0V4.4a1.625 1.625 0 0 1 3.25 0v1a1.625 1.625 0 0 1 3.25 0v3a1.625 1.625 0 0 1 3.25 0${PALM}`,
    ),
  ),
  split: centered(p("M10 6.9v4.6M13.25 5.4v6.1M16.5 8.4v3.1")),
  pieces: centered(`${FINGERS}${p(`M6.75 12.75h13${PALM}z`)}`),
});
export const HandPointerIcon = /* @__PURE__ */ icon("hand-pointer", { body: POINTER, cut: POINTER_FINGERS });
export const HandGrabIcon = /* @__PURE__ */ icon("hand-grab", {
  body: centered(
    p(
      `M6.75 13.75V9.9a1.625 1.625 0 0 1 3.25 0V8.9a1.625 1.625 0 0 1 3.25 0v.25a1.625 1.625 0 0 1 3.25 0v1a1.625 1.625 0 0 1 3.25 0${PALM}`,
    ),
    -2.1,
  ),
  cut: centered(p("M10 9.9v2.6M13.25 9.15v3.35M16.5 10.15v2.35"), -2.1),
});
export const HandHeartIcon = /* @__PURE__ */ icon("hand-heart", {
  body: `${HOLDING}${HELD_HEART}`,
  split: HOLDING_LINE,
  pieces: `${HOLDING_PIECES}${HELD_HEART}`,
});
export const HandCoinIcon = /* @__PURE__ */ icon("hand-coin", {
  body: `${HOLDING}${HELD_COIN}`,
  split: HOLDING_LINE,
  pieces: `${HOLDING_PIECES}${HELD_COIN}`,
});
export const ThumbsUpIcon = /* @__PURE__ */ icon("thumbs-up", {
  body: THUMB_UP,
  split: THUMB_LINE,
  pieces: THUMB_PIECES,
});
export const ThumbsDownIcon = /* @__PURE__ */ icon("thumbs-down", {
  body: overturned(THUMB_UP),
  split: overturned(THUMB_LINE),
  pieces: overturned(THUMB_PIECES),
});
export const TapIcon = /* @__PURE__ */ icon("tap", {
  body: POINTER_LOW,
  cut: POINTER_LOW_FINGERS,
  bold: p("M10.38 2v1.25M5.25 4l1 1M15.5 4l-1 1"),
});
