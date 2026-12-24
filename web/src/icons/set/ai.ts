// AI icons: sparkles, brains and things made with a model.

// ── Dependencies ──────────────────────────
import { dot, icon, p } from "../icon";
import { cross, PENCIL, PENCIL_CAP, PENCIL_PIECES } from "../shapes";

// ── Constants ─────────────────────────────
/** The sparkle at a point, filled: too small to stay open. */
const sparkle = (x: number, y: number, k: number) =>
  `<path fill="currentColor" d="M${x} ${y - 9.25 * k}c${[
    0.9, 5.7, 3.55, 8.35, 9.25, 9.25, -5.7, 0.9, -8.35, 3.55, -9.25, 9.25, -0.9, -5.7, -3.55, -8.35, -9.25, -9.25, 5.7,
    -0.9, 8.35, -3.55, 9.25, -9.25,
  ]
    .map((n) => Math.round(n * k * 100) / 100)
    .join(" ")}z"/>`;
/** The badge of everything made with a model, at the upper left: what it sits on is opened 7 around it. */
const BADGE = sparkle(6, 6, 0.36);
const CHAT_OPEN =
  "M12.71 4c4.9.1 8.79 3.56 8.79 7.75 0 4.25-4 7.75-9 7.75-1.2 0-2.4-.2-3.5-.6L4.5 21l1.1-4.1a7.2 7.2 0 0 1-2.06-4.35";
const LENS_OPEN = "M12.94 5.06a7 7 0 1 1-7.88 7.88";
const ROBOT_OPEN = "M11.6 19H5.75a3 3 0 0 1-3-3v-5.75a3 3 0 0 1 3-3h7.5a3 3 0 0 1 3 3v1.63";
const LEFT_LOBE = "M12 5.5a2.9 2.9 0 0 0-5.5.5 3.5 3.5 0 0 0-2.4 5.4 3.75 3.75 0 0 0 1.25 5.85A3.4 3.4 0 0 0 12 18.5z";
const LOBE_PIECE = "M10 4.1A2.9 2.9 0 0 0 6.5 6a3.5 3.5 0 0 0-2.4 5.4 3.75 3.75 0 0 0 1.25 5.85A3.4 3.4 0 0 0 10 20z";
const FOLD = p("M4.1 11.4c2 0 3.4.6 4 2.1");
const mirrored = (markup: string) => `<g transform="matrix(-1 0 0 1 24 0)">${markup}</g>`;
/** The pencil moved down and right, away from the badge. */
const besideBadge = (markup: string) => `<g transform="translate(1 1)">${markup}</g>`;

// ── Public API ────────────────────────────
export const SparklesIcon = /* @__PURE__ */ icon("sparkles", {
  body: p("M10 5.25c.75 4.9 3.1 7.25 8 8-4.9.75-7.25 3.1-8 8-.75-4.9-3.1-7.25-8-8 4.9-.75 7.25-3.1 8-8z"),
  bold: `${sparkle(18.75, 5.25, 0.3)}${dot(19.5, 19)}`,
});
export const BrainIcon = /* @__PURE__ */ icon("brain", {
  body: `${p(LEFT_LOBE)}${mirrored(p(LEFT_LOBE))}`,
  split: `${p("M12 5.5v13")}${FOLD}${mirrored(FOLD)}`,
  // No folds in the solid drawing: as a pair they look like eyes.
  pieces: `${p(LOBE_PIECE)}${mirrored(p(LOBE_PIECE))}`,
});
export const ChatSparkleIcon = /* @__PURE__ */ icon("chat-sparkle", {
  body: p(CHAT_OPEN),
  pieces: p(`${CHAT_OPEN}A7 7 0 0 0 12.71 4z`),
  bold: BADGE,
});
export const ImageSparkleIcon = /* @__PURE__ */ icon("image-sparkle", {
  // The picture turned over, so its sun stays clear of the badge.
  body: p("M4.5 12.84V18a3 3 0 0 0 3 3h11a3 3 0 0 0 3-3V9a3 3 0 0 0-3-3H13"),
  split: p("M4.5 16.75l4.25-4.25 8.5 8.5"),
  pieces: `${p("m10.47 11.39 9.14 9.14A3 3 0 0 0 21.5 18V9a3 3 0 0 0-3-3H13a7 7 0 0 1-2.53 5.39z")}${p("m14.42 21-5.67-5.67-3.96 3.96A3 3 0 0 0 7.5 21z")}`,
  cut: dot(16.5, 11, 1.75),
  bold: BADGE,
});
export const PencilSparkleIcon = /* @__PURE__ */ icon("pencil-sparkle", {
  body: besideBadge(PENCIL),
  split: besideBadge(PENCIL_CAP),
  pieces: besideBadge(PENCIL_PIECES),
  bold: BADGE,
});
export const SearchSparkleIcon = /* @__PURE__ */ icon("search-sparkle", {
  body: p(LENS_OPEN),
  pieces: p(`${LENS_OPEN}A7 7 0 0 0 12.94 5.06z`),
  bold: `${p("m21.75 21.75-4.8-4.8")}${BADGE}`,
});
export const FileSparkleIcon = /* @__PURE__ */ icon("file-sparkle", {
  // The badge is at the lower right and larger, like the other files': at the upper left it costs the page its shape.
  body: p("M17.5 8.25 12 2.75H6.5a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3h1.97"),
  split: p("M12 2.75v4a1.5 1.5 0 0 0 1.5 1.5h4"),
  pieces: p("M6.5 2.75h4v7.4a8.75 8.75 0 0 0-2.03 10.6H6.5a3 3 0 0 1-3-3v-12a3 3 0 0 1 3-3zM13.75 4.5l2 2h-2z"),
  bold: sparkle(16.5, 16.75, 0.5),
});
export const RobotOffIcon = /* @__PURE__ */ icon("robot-off", {
  // A cross, not the strike: a strike runs through the face.
  body: p(ROBOT_OPEN),
  pieces: p(`${ROBOT_OPEN}A7.4 7.4 0 0 0 11.6 19z`),
  cut: `${dot(7, 11.75)}${dot(12, 11.75)}`,
  bold: `${p("M9.5 7.25V4.5")}${dot(9.5, 3.5, 1.75)}${cross(19, 18.75)}`,
});
