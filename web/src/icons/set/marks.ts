// Marks icons: favorites, flags, rewards, magic, ideas and labels.

// ── Dependencies ──────────────────────────
import { c, dot, icon, p, r } from "../icon";
import { block, cross, plus } from "../shapes";

// ── Constants ─────────────────────────────
const STAR = "M12 3 14.76 8.95 21.27 9.74 16.47 14.2 17.73 20.64 12 17.45 6.27 20.64 7.53 14.2 2.73 9.74 9.24 8.95z";
/** What the star keeps around a badge at its lower right. */
const STAR_PLUS = "M12 17.45l-5.73 3.19L7.53 14.2l-4.8-4.46 6.51-.79L12 3l2.76 5.95 6.51.79-2.17 2.02";
const HEART = "M12 20.5S3 15.3 3 9.4a4.9 4.9 0 0 1 9-2.7 4.9 4.9 0 0 1 9 2.7c0 5.9-9 11.1-9 11.1z";
const BOOKMARK = p("M6 6a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3v15l-6-4.5L6 21z");
/** The star opened 7.25 around a cross centered on (18.75, 18.25). */
const STAR_OFF = "M11.52 17.72l-5.25 2.92L7.53 14.2l-4.8-4.46 6.51-.79L12 3l2.76 5.95 6.51.79-1.44 1.34";
const BOW = `<path fill="none" d="M12 8.5C11.1 4.5 9.4 2.75 7.4 2.75a2.88 2.88 0 0 0 0 5.75M12 8.5c.9-4 2.6-5.75 4.6-5.75a2.88 2.88 0 0 1 0 5.75"/>`;

// ── Public API ────────────────────────────
export const StarIcon = /* @__PURE__ */ icon("star", {
  body: p(STAR),
});
export const HeartIcon = /* @__PURE__ */ icon("heart", {
  body: p(HEART),
});
export const BookmarkIcon = /* @__PURE__ */ icon("bookmark", {
  body: BOOKMARK,
});
export const FlagIcon = /* @__PURE__ */ icon("flag", {
  body: p("M5 4.5h13.2a.75.75 0 0 1 .62 1.17L16 9.75l2.82 4.08a.75.75 0 0 1-.62 1.17H5z"),
  bold: p("M5 2.75V21"),
});
export const CrownIcon = /* @__PURE__ */ icon("crown", {
  body: p("M5 19.25 3 7.75l5.25 3.75L12 4.5l3.75 7L21 7.75l-2 11.5z"),
});
export const TrophyIcon = /* @__PURE__ */ icon("trophy", {
  body: p("M6.5 5A1.5 1.5 0 0 1 8 3.5h8A1.5 1.5 0 0 1 17.5 5v4.5a5.5 5.5 0 0 1-11 0z"),
  bold: p("M6.5 10H5.25a2.5 2.5 0 0 1 0-5H6.5M17.5 10h1.25a2.5 2.5 0 0 0 0-5H17.5M12 15v5.5M8 20.5h8"),
});
export const GemIcon = /* @__PURE__ */ icon("gem", {
  body: p("M12 2.5 20 7v10l-8 4.5L4 17V7z"),
  cut: p("m12 7.25 3.9 2.25v5L12 16.75 8.1 14.5v-5z"),
});
export const BoltIcon = /* @__PURE__ */ icon("bolt", { body: p("M13.5 2.75 4.5 13.5h6.25l-.25 7.75 9-11h-6.25z") });
export const SparkleIcon = /* @__PURE__ */ icon("sparkle", {
  body: p(
    "M12 2.75c.9 5.7 3.55 8.35 9.25 9.25-5.7.9-8.35 3.55-9.25 9.25-.9-5.7-3.55-8.35-9.25-9.25 5.7-.9 8.35-3.55 9.25-9.25z",
  ),
});
export const WandIcon = /* @__PURE__ */ icon("wand", {
  bold: p("M3.5 20.5 14 10M18.25 3.25v5M15.75 5.75h5M7.25 3.5v5M4.75 6h5M18.5 14v5M16 16.5h5"),
});
export const LightbulbIcon = /* @__PURE__ */ icon("lightbulb", {
  body: p("M9 17c0-1.3-.6-2.1-1.5-3a6.5 6.5 0 1 1 9 0c-.9.9-1.5 1.7-1.5 3z"),
  bold: p("M10 21h4"),
});
export const TagIcon = /* @__PURE__ */ icon("tag", {
  body: p(
    "M3.5 6.5a3 3 0 0 1 3-3h5.25a3 3 0 0 1 2.1.9l6.75 6.75a3 3 0 0 1 0 4.25l-5.2 5.2a3 3 0 0 1-4.25 0L4.4 13.85a3 3 0 0 1-.9-2.1z",
  ),
  cut: dot(8.5, 8.5, 1.75),
});
export const HashIcon = /* @__PURE__ */ icon("hash", {
  bold: p("M4.5 8.75h16M3.5 15.25h16M10 3.5l-2.5 17M16.5 3.5l-2.5 17"),
});
export const StarHalfIcon = /* @__PURE__ */ icon("star-half", {
  bold: `${p(STAR)}<path fill="currentColor" d="M12 3v14.45l-5.73 3.19L7.53 14.2l-4.8-4.46 6.51-.79z"/>`,
});
export const StarPlusIcon = /* @__PURE__ */ icon("star-plus", {
  body: p(STAR_PLUS),
  pieces: p(`${STAR_PLUS}A6.6 6.6 0 0 0 12 17.45z`),
  bold: plus(18.75, 18.25),
});
export const StarOffIcon = /* @__PURE__ */ icon("star-off", {
  // A cross, not the strike: a strike cuts the star into crumbs.
  body: p(STAR_OFF),
  pieces: p(`${STAR_OFF}A7.25 7.25 0 0 0 11.52 17.72z`),
  bold: cross(18.75, 18.25),
});
export const HeartHalfIcon = /* @__PURE__ */ icon("heart-half", {
  // The filled half is outlined too, so its edge covers the other half's line ends.
  bold: `${p(HEART)}<path fill="currentColor" d="M12 20.5S3 15.3 3 9.4a4.9 4.9 0 0 1 9-2.7z"/>`,
});
export const HeartPlusIcon = /* @__PURE__ */ icon("heart-plus", { body: p(HEART), cut: plus(12, 13) });
export const HeartOffIcon = /* @__PURE__ */ icon("heart-off", {
  // A cross, not the strike: two halves stop reading as a heart.
  body: p(
    "M10.08 16.47C10.08 16.47 2.52 12.1 2.52 7.15A4.12 4.12 0 0 1 10.08 4.88A4.12 4.12 0 0 1 17.64 7.15C17.64 12.1 10.08 16.47 10.08 16.47z",
  ),
  bold: cross(19.25, 18.75),
});
export const BookmarkPlusIcon = /* @__PURE__ */ icon("bookmark-plus", { body: BOOKMARK, cut: p("M12 7.5v5M9.5 10h5") });
export const BookmarkCheckIcon = /* @__PURE__ */ icon("bookmark-check", {
  body: BOOKMARK,
  cut: p("m9.25 10.25 2 2 3.5-3.5"),
});
export const BookmarksIcon = /* @__PURE__ */ icon("bookmarks", {
  body: p("M4.5 9.5A2.5 2.5 0 0 1 7 7h6a2.5 2.5 0 0 1 2.5 2.5v11.75l-5.5-4-5.5 4z"),
  bold: p("M9.25 3h6.25a4 4 0 0 1 4 4v11"),
});
export const FlagCheckeredIcon = /* @__PURE__ */ icon("flag-checkered", {
  body: p("M4 4h15a1.5 1.5 0 0 1 1.5 1.5v8A1.5 1.5 0 0 1 19 15H4z"),
  split: `<path fill="currentColor" stroke="none" d="M9.5 4H15v5.5H9.5zM4 9.5h5.5V15H4zM15 9.5h5.5v4A1.5 1.5 0 0 1 19 15h-4z"/>`,
  // The solid flag swaps its light and dark squares.
  pieces: `<path fill="none" d="M4 4h15a1.5 1.5 0 0 1 1.5 1.5v8A1.5 1.5 0 0 1 19 15H4z"/><path stroke="none" d="M4 4h5.5v5.5H4zM15 4h4a1.5 1.5 0 0 1 1.5 1.5v4H15zM9.5 9.5H15V15H9.5z"/>`,
  bold: p("M4 2.75V21"),
});
export const BoltOffIcon = /* @__PURE__ */ icon("bolt-off", {
  // A cross, not the strike, here and on the lightbulb: a strike leaves only crumbs of them.
  body: p("M10.6 2.75 2.5 12.45h5.63l-.23 7 8.1-9.92h-5.62z"),
  bold: cross(19.25, 18.75),
});
export const LightbulbOffIcon = /* @__PURE__ */ icon("lightbulb-off", {
  body: p("M6 17c0-1.3-.6-2.1-1.5-3a6.5 6.5 0 1 1 9 0c-.9.9-1.5 1.7-1.5 3z"),
  bold: `${p("M7 21h4")}${cross(19.25, 18.75)}`,
});
export const TagsIcon = /* @__PURE__ */ icon("tags", {
  body: p(
    "M2.8 7.95a2.4 2.4 0 0 1 2.4-2.4h4.2a2.4 2.4 0 0 1 1.68.72l5.4 5.4a2.4 2.4 0 0 1 0 3.4l-4.16 4.16a2.4 2.4 0 0 1-3.4 0l-5.4-5.4a2.4 2.4 0 0 1-.72-1.68z",
  ),
  cut: dot(6.8, 9.55),
  bold: p("m13.75 3.65 5.38 5.38a6.15 6.15 0 0 1 0 8.7l-1.63 1.62"),
});
export const AwardIcon = /* @__PURE__ */ icon("award", {
  body: `${c(12, 9, 6)}${p("M8.25 13.75 7 21.25l5-2.75 5 2.75-1.25-7.5")}`,
  hole: c(12, 9, 2.5),
});
export const MedalIcon = /* @__PURE__ */ icon("medal", {
  body: c(12, 15, 6),
  hole: c(12, 15, 2.5),
  bold: p("m5.5 3 4.1 6.5M18.5 3l-4.1 6.5"),
});
export const RibbonIcon = /* @__PURE__ */ icon("ribbon", {
  body: p(
    "M12 9 5.6 4.6A1.65 1.65 0 0 0 3 6v6a1.65 1.65 0 0 0 2.6 1.4zM12 9l6.4-4.4A1.65 1.65 0 0 1 21 6v6a1.65 1.65 0 0 1-2.6 1.4z",
  ),
  bold: p("M7.5 20 12 10l4.5 10"),
});
export const TicketIcon = /* @__PURE__ */ icon("ticket", {
  body: p(
    "M3 9.25V7.5a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v1.75a2.75 2.75 0 0 0 0 5.5v1.75a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3v-1.75a2.75 2.75 0 0 0 0-5.5z",
  ),
  cut: `${dot(14, 8.5)}${dot(14, 12)}${dot(14, 15.5)}`,
});
export const GiftIcon = /* @__PURE__ */ icon("gift", {
  // The bow is part of the body, never filled: solid, it would melt into the lid.
  body: `${BOW}${r(3, 8.5, 18, 4.5, 1.5)}${p("M4.5 13v4.5a3 3 0 0 0 3 3h9a3 3 0 0 0 3-3V13")}`,
  split: p("M12 8.5v12"),
  pieces: `${BOW}${block(3, 8.5, 18, 2.5, [1.25, 1.25, 0.5, 0.5])}${block(4.5, 15, 5.5, 5.5, [0.5, 0.5, 0.5, 3])}${block(14, 15, 5.5, 5.5, [0.5, 0.5, 3, 0.5])}`,
});
export const FireIcon = /* @__PURE__ */ icon("fire", {
  body: p(
    "M13 2.75c.25 3.5 5.75 5.5 5.75 11.5a6.75 6.75 0 0 1-13.5 0c0-2.5.5-4.5 1.25-6.25.4 2.25 1.5 4 3.75 4.75C9.5 9 10.5 5.25 13 2.75z",
  ),
});
export const BalloonIcon = /* @__PURE__ */ icon("balloon", {
  body: p("M12 2.5a6 6 0 0 1 6 6c0 3.5-2.75 6-6 7.5-3.25-1.5-6-4-6-7.5a6 6 0 0 1 6-6zM12 16l1 1.25h-2z"),
  cut: p("M12 6a2.5 2.5 0 0 1 2.5 2.5"),
  bold: p("M12 17.25c0 2-2.25 1.75-2.25 4.25"),
});
export const PartyIcon = /* @__PURE__ */ icon("party", {
  body: p("M8.3 8.6 3.6 19.4a.75.75 0 0 0 1 1l10.8-4.7z"),
  bold: `${p("M12 7c.7-1.2.75-2.5.25-3.75M17 12c1.2-.7 2.5-.75 3.75-.25M15.75 8.25l1.5-1.5")}${dot(20.5, 3.5, 1.75)}`,
});
export const ThumbtackIcon = /* @__PURE__ */ icon("thumbtack", {
  // The pin leaning over, larger, as it's stuck in a board.
  body: `<g transform="rotate(45 12 12)">${p("M9 3.7h6v5.75l3.9 4.4a1 1 0 0 1-.75 1.65H5.85a1 1 0 0 1-.75-1.65L9 9.45z")}</g>`,
  bold: `<g transform="rotate(45 12 12)">${p("M7.5 3.7h9M12 15.5v8.5")}</g>`,
});
