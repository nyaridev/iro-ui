// Editing icons: edit, copy, cut, delete, save and link.

// ── Dependencies ──────────────────────────
import { c, dot, icon, p, r } from "../icon";
import {
  BRACKETS,
  cross,
  ERASER,
  ERASER_BAND,
  ERASER_PIECES,
  leaning,
  PENCIL,
  PENCIL_CAP,
  PENCIL_PIECES,
  plus,
  STRIKE,
} from "../shapes";

// ── Constants ─────────────────────────────
/** The pencil moved up and left, away from a cross at its lower right. */
const besideCross = (markup: string) => `<g transform="translate(-1 -1)">${markup}</g>`;
/** A dashed square: a selection. */
const DASHED = p(
  "M3.5 7v-.5a3 3 0 0 1 3-3H7M11 3.5h2M17 3.5h.5a3 3 0 0 1 3 3V7M20.5 11v2M20.5 17v.5a3 3 0 0 1-3 3H17M13 20.5h-2M7 20.5h-.5a3 3 0 0 1-3-3V17M3.5 13v-2",
);
const BIN = p("m5.5 7 .8 11.2A3 3 0 0 0 9.3 21h5.4a3 3 0 0 0 3-2.8L18.5 7z");
const LID = p("M3.5 7h17M8.5 7V5a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v2");
const SHEET = r(8, 8, 13, 13, 3);
const BACK_SHEET = p("M15 4.4A3 3 0 0 0 12.5 3H6a3 3 0 0 0-3 3v6.5A3 3 0 0 0 4.4 15");
/** The chain's two halves, lying flat; `tilted` turns them. */
const HALVES = "M9.75 16.25H5.5a4.25 4.25 0 0 1 0-8.5h4.25M14.25 7.75h4.25a4.25 4.25 0 0 1 0 8.5h-4.25";
const tilted = (d: string) => `<g transform="rotate(-45 12 12)">${p(d)}</g>`;

// ── Public API ────────────────────────────
export const PencilIcon = /* @__PURE__ */ icon("pencil", { body: PENCIL, split: PENCIL_CAP, pieces: PENCIL_PIECES });
export const EraserIcon = /* @__PURE__ */ icon("eraser", { body: ERASER, split: ERASER_BAND, pieces: ERASER_PIECES });
export const CopyIcon = /* @__PURE__ */ icon("copy", { body: SHEET, bold: BACK_SHEET });
export const DuplicateIcon = /* @__PURE__ */ icon("duplicate", {
  body: SHEET,
  cut: plus(14.5, 14.5),
  bold: BACK_SHEET,
});
export const ScissorsIcon = /* @__PURE__ */ icon("scissors", {
  body: `${c(6.5, 6.5, 3.25)}${c(6.5, 17.5, 3.25)}`,
  bold: p("m8.9 8.9 11.6 11.6M8.9 15.1 20.5 3.5"),
});
export const TrashIcon = /* @__PURE__ */ icon("trash", {
  body: BIN,
  cut: p("M10 11.25v5.5M14 11.25v5.5"),
  bold: LID,
});
export const TrashRestoreIcon = /* @__PURE__ */ icon("trash-restore", {
  body: BIN,
  cut: p("M12 17.25v-6M9.25 14 12 11.25 14.75 14"),
  bold: LID,
});
export const SaveIcon = /* @__PURE__ */ icon("save", {
  body: p(
    "M6.5 3.5h8.75a2 2 0 0 1 1.4.6l3.25 3.25a2 2 0 0 1 .6 1.4v8.75a3 3 0 0 1-3 3h-11a3 3 0 0 1-3-3v-11a3 3 0 0 1 3-3z",
  ),
  split: p("M8 3.5v4.25h6.5V3.5M7.5 20.5v-6.25h9v6.25"),
  pieces: `${p("M6.5 3.5H7v4.25a1.5 1.5 0 0 0 1.5 1.5H14a1.5 1.5 0 0 0 1.5-1.5V3.52a2 2 0 0 1 1.15.58l3.25 3.25a2 2 0 0 1 .6 1.4v8.75a3 3 0 0 1-3 3v-4.75a1.5 1.5 0 0 0-1.5-1.5H8a1.5 1.5 0 0 0-1.5 1.5v4.75a3 3 0 0 1-3-3v-11a3 3 0 0 1 3-3z")}${r(10, 17.5, 4, 3, 0.5)}`,
});
export const LinkIcon = /* @__PURE__ */ icon("link", { bold: tilted(`${HALVES}M8.5 12h7`) });
export const UnlinkIcon = /* @__PURE__ */ icon("unlink", {
  bold: `${tilted("M7.9 16.25H5.5a4.25 4.25 0 0 1 0-8.5h2.4M16.1 7.75h2.4a4.25 4.25 0 0 1 0 8.5h-2.4")}${STRIKE}`,
});
export const PencilLineIcon = /* @__PURE__ */ icon("pencil-line", {
  body: PENCIL,
  split: PENCIL_CAP,
  pieces: PENCIL_PIECES,
  bold: p("M14 20.5h6.5"),
});
export const PencilOffIcon = /* @__PURE__ */ icon("pencil-off", {
  // A cross, not the strike: the strike leaves two halves that read as an X.
  body: besideCross(PENCIL),
  split: besideCross(PENCIL_CAP),
  pieces: besideCross(PENCIL_PIECES),
  bold: cross(19, 19),
});
export const PenIcon = /* @__PURE__ */ icon("pen", {
  body: leaning(
    `${p("M9.25 11.75V3.5a1.5 1.5 0 0 1 1.5-1.5h2.5a1.5 1.5 0 0 1 1.5 1.5v8.25")}${p("M7.75 11.75h8.5l-1 5.75L12 23l-3.25-5.5z")}`,
  ),
  pieces: leaning(
    `${p("M10.75 2h2.5a1.5 1.5 0 0 1 1.5 1.5v6.25h-5.5V3.5a1.5 1.5 0 0 1 1.5-1.5z")}${p("M8.1 13.75h7.8l-.65 3.75L12 23l-3.25-5.5z")}`,
  ),
});
export const PenToolIcon = /* @__PURE__ */ icon("pen-tool", {
  body: `${r(7.5, 3, 9, 4, 1)}${p("M8 7 5 14.25 12 21.5l7-7.25L16 7")}`,
  pieces: `${r(7.5, 3, 9, 2, 1)}${p("M7.2 9 5 14.25l7 7.25 7-7.25L16.8 9z")}`,
  cut: `${dot(12, 12.25, 1.75)}${p("M12 12.5v4.25")}`,
});
export const BrushIcon = /* @__PURE__ */ icon("brush", {
  body: leaning(
    `${p("M10 12.75 9.6 4a2.4 2.4 0 0 1 4.8 0L14 12.75z")}${p("M10 12.75h4c1.75 1.75 2.25 3.5 1.75 5.5-.5 1.9-2.25 2.9-3.75 4.75-1.5-1.85-3.25-2.85-3.75-4.75-.5-2 0-3.75 1.75-5.5z")}`,
  ),
  pieces: leaning(
    `${p("M11.1 9.5 10.75 2.75a1.25 1.25 0 0 1 2.5 0L12.9 9.5z")}${p("M9.75 13.25h4.5c1.75 1.75 2 3 1.5 5-.5 1.9-2.25 2.9-3.75 4.75-1.5-1.85-3.25-2.85-3.75-4.75-.5-2-.25-3.25 1.5-5z")}`,
  ),
});
export const PaintRollerIcon = /* @__PURE__ */ icon("paint-roller", {
  body: `${r(3.5, 3.5, 13, 5.5, 1.5)}${r(8, 15.5, 4, 5.5, 1)}`,
  bold: p("M16.5 6.25H18a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2h-6a2 2 0 0 0-2 2v1.25"),
});
export const PaintBucketIcon = /* @__PURE__ */ icon("paint-bucket", {
  body: p(
    "M10.25 4.5 18 12.25l-6.1 6.1a2.5 2.5 0 0 1-3.5 0L4.15 14.1a2.5 2.5 0 0 1 0-3.5zM19.25 16.25c1.1 1.4 1.75 2.4 1.75 3.35a1.75 1.75 0 0 1-3.5 0c0-.95.65-1.95 1.75-3.35z",
  ),
  // The paint shows in the line drawing only: divided, the solid bucket stops reading as one.
  split: p("M3.5 12.25H18"),
  bold: p("m7.25 2.5 2.4 2.6"),
});
export const HighlighterIcon = /* @__PURE__ */ icon("highlighter", {
  body: `<g transform="rotate(45 12 12)">${r(7.75, 2, 8.5, 7.25, 1.5)}${p("M8.5 9.25l1.25 2.5v5l4.5-2.25v-2.75l1.25-2.5")}</g>`,
  pieces: `<g transform="rotate(45 12 12)">${r(7.75, 2, 8.5, 4.75, 1.5)}${p("M8.75 9.8h6.5l-1 2v2.7l-4.5 2.25V11.8z")}</g>`,
  bold: p("M3.5 20.5h17"),
});
export const EyedropperIcon = /* @__PURE__ */ icon("eyedropper", {
  // The glass stays open in the solid drawing: filled, the dropper reads as a pen.
  body: leaning(`${r(9.25, 2.5, 5.5, 7.5, 1.5)}<path fill="none" d="M9.5 10v8.75l2.5 3.5 2.5-3.5V10"/>`),
  bold: leaning(p("M7.25 10h9.5")),
});
export const SprayCanIcon = /* @__PURE__ */ icon("spray-can", {
  body: `${p("M3.75 12.75a3.5 3.5 0 0 1 3.5-3.5h3a3.5 3.5 0 0 1 3.5 3.5v7a1.5 1.5 0 0 1-1.5 1.5h-7a1.5 1.5 0 0 1-1.5-1.5z")}${p("M6.75 9.25V5h4v4.25")}`,
  cut: dot(8.75, 15.25, 1.75),
  bold: `${dot(15, 6, 1.75)}${dot(20, 3.5, 1.75)}${dot(20, 8.75, 1.75)}`,
});
export const CropIcon = /* @__PURE__ */ icon("crop", {
  bold: p("M6.5 2.5v12a3 3 0 0 0 3 3h12M2.5 6.5h12a3 3 0 0 1 3 3v12"),
});
export const SelectIcon = /* @__PURE__ */ icon("select", { bold: DASHED });
export const SelectAllIcon = /* @__PURE__ */ icon("select-all", { body: r(8.25, 8.25, 7.5, 7.5, 1), bold: DASHED });
export const LassoIcon = /* @__PURE__ */ icon("lasso", {
  body: c(6.5, 14.75, 2.25),
  bold: p(
    "M4.4 12.2A5.3 5.3 0 0 1 3 8.75C3 5.5 7 3 12 3s9 2.5 9 5.75-4 5.75-9 5.75c-.9 0-1.75-.1-2.6-.25M6.5 17c0 2.5 1.75 4 4.25 4 1.75 0 2.75-.75 4.25-.75",
  ),
});
export const BackspaceIcon = /* @__PURE__ */ icon("backspace", {
  body: p("M9 5h9a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H9a3 3 0 0 1-2.3-1.1l-3.8-4.6a2 2 0 0 1 0-2.6l3.8-4.6A3 3 0 0 1 9 5z"),
  cut: cross(13.5, 12),
});
export const StampIcon = /* @__PURE__ */ icon("stamp", {
  body: p(
    "M12 3a3.5 3.5 0 0 1 3.5 3.5c0 1.75-1 2.75-1 4.5 0 1.1.75 2 2 2h1a3 3 0 0 1 3 3v.5h-17V16a3 3 0 0 1 3-3h1c1.25 0 2-.9 2-2 0-1.75-1-2.75-1-4.5A3.5 3.5 0 0 1 12 3z",
  ),
  bold: p("M5.5 20.75h13"),
});
export const RulerIcon = /* @__PURE__ */ icon("ruler", {
  body: `<g transform="rotate(-45 12 12)">${r(2.25, 7.75, 19.5, 8.5, 1.5)}</g>`,
  split: `<g transform="rotate(-45 12 12)">${p("M7.1 7.75v3M12 7.75v3M16.9 7.75v3")}</g>`,
  pieces: `<g transform="rotate(-45 12 12)">${p(
    "M3.75 7.75H5.5v3a1 1 0 0 0 1 1h1.2a1 1 0 0 0 1-1v-3h1.7v3a1 1 0 0 0 1 1h1.2a1 1 0 0 0 1-1v-3h1.7v3a1 1 0 0 0 1 1h1.2a1 1 0 0 0 1-1v-3h1.75a1.5 1.5 0 0 1 1.5 1.5v5.5a1.5 1.5 0 0 1-1.5 1.5H3.75a1.5 1.5 0 0 1-1.5-1.5v-5.5a1.5 1.5 0 0 1 1.5-1.5z",
  )}</g>`,
});
export const RulerTriangleIcon = /* @__PURE__ */ icon("ruler-triangle", {
  body: p("M3.5 4.3a.75.75 0 0 1 1.28-.53L20.23 19.22a.75.75 0 0 1-.53 1.28H5.5a2 2 0 0 1-2-2z"),
  cut: `<path fill="currentColor" d="M7.75 13.25v3h3z"/>`,
});
export const CompassDrawingIcon = /* @__PURE__ */ icon("compass-drawing", {
  body: c(12, 5, 2.25),
  bold: p("M11.2 7.1 6 20.5M12.8 7.1 18 20.5M4 12.5c2.25 2 5 3 8 3s5.75-1 8-3"),
});
export const BringFrontIcon = /* @__PURE__ */ icon("bring-front", {
  body: r(7.5, 7.5, 9, 9, 1.5),
  bold: p("M3.5 11.5V5A1.5 1.5 0 0 1 5 3.5h6.5M20.5 12.5V19a1.5 1.5 0 0 1-1.5 1.5h-6.5"),
});
export const SendBackIcon = /* @__PURE__ */ icon("send-back", {
  body: `${r(3.5, 3.5, 7.5, 7.5, 1.5)}${r(13, 13, 7.5, 7.5, 1.5)}`,
  bold: p("M7.25 14.75v.75a1.5 1.5 0 0 0 1.5 1.5h.5M14.75 7h.75A1.5 1.5 0 0 1 17 8.5v.75"),
});
export const GroupIcon = /* @__PURE__ */ icon("group", {
  // The two shapes are too small to stay open, so they're filled in both drawings.
  bold: `${BRACKETS}<g fill="currentColor">${r(7.75, 7.75, 3, 3, 0.5)}${c(14.75, 14.75, 1.5)}</g>`,
});
export const UngroupIcon = /* @__PURE__ */ icon("ungroup", {
  body: `${r(3.5, 3.5, 7.5, 7.5, 1.5)}${c(16.75, 16.75, 3.75)}`,
  bold: p("M15 3.5h2.5a3 3 0 0 1 3 3V9M9 20.5H6.5a3 3 0 0 1-3-3V15"),
});
export const FlipHorizontalIcon = /* @__PURE__ */ icon("flip-horizontal", {
  body: p("M8 6v12.5H2.75zM16 6v12.5h5.25z"),
  bold: p("M12 3.5v17"),
});
export const FlipVerticalIcon = /* @__PURE__ */ icon("flip-vertical", {
  body: p("M6 8h12.5V2.75zM6 16h12.5v5.25z"),
  bold: p("M3.5 12h17"),
});
export const TransformIcon = /* @__PURE__ */ icon("transform", {
  body: `${r(3, 3, 4, 4, 1)}${r(17, 3, 4, 4, 1)}${r(3, 17, 4, 4, 1)}${r(17, 17, 4, 4, 1)}`,
  bold: p("M7 5h10M7 19h10M5 7v10M19 7v10"),
});
export const BezierIcon = /* @__PURE__ */ icon("bezier", {
  body: `${r(9.75, 3.5, 4.5, 4.5, 1)}${r(2.75, 16, 4.5, 4.5, 1)}${r(16.75, 16, 4.5, 4.5, 1)}`,
  bold: `${dot(3.5, 5.75, 1.75)}${dot(20.5, 5.75, 1.75)}${p("M3.5 5.75h6.25M14.25 5.75h6.25M10 8C7 9.25 5 12.25 5 16M14 8c3 1.25 5 4.25 5 8")}`,
});
export const ReplaceIcon = /* @__PURE__ */ icon("replace", {
  body: `${r(3.5, 3.5, 6, 6, 1.5)}${r(14.5, 14.5, 6, 6, 1.5)}`,
  bold: p(
    "M13.5 4.25H16a2 2 0 0 1 2 2V11M15.25 8.25 18 11l2.75-2.75M10.5 19.75H8a2 2 0 0 1-2-2V13M3.25 15.75 6 13l2.75 2.75",
  ),
});
