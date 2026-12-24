// Arrows icons: directions, swaps, expand and shrink, going in and out, upload and download.

// ── Dependencies ──────────────────────────
import { icon, p } from "../icon";
import { BRACKETS, DISC, TRAY } from "../shapes";

// ── Constants ─────────────────────────────
const DOOR = p("M14.5 3.5h3a3 3 0 0 1 3 3v11a3 3 0 0 1-3 3h-3");
/** A deep tray, dipped where things land: what sets the tray icons apart from upload and download. */
const DEEP_TRAY = p("M3.5 14.5H8l1.5 2h5l1.5-2h4.5v3a3 3 0 0 1-3 3h-11a3 3 0 0 1-3-3z");

// ── Public API ────────────────────────────
export const ArrowLeftIcon = /* @__PURE__ */ icon("arrow-left", { bold: p("M19.5 12h-15M10 6.5 4.5 12l5.5 5.5") });
export const ArrowRightIcon = /* @__PURE__ */ icon("arrow-right", { bold: p("M4.5 12h15M14 6.5l5.5 5.5-5.5 5.5") });
export const ArrowUpIcon = /* @__PURE__ */ icon("arrow-up", { bold: p("M12 19.5v-15M6.5 10 12 4.5l5.5 5.5") });
export const ArrowDownIcon = /* @__PURE__ */ icon("arrow-down", { bold: p("M12 4.5v15M6.5 14l5.5 5.5 5.5-5.5") });
export const ArrowUpCircleIcon = /* @__PURE__ */ icon("arrow-up-circle", {
  body: DISC,
  cut: p("M12 16V8M9.25 10.75 12 8l2.75 2.75"),
});
export const SwapHorizontalIcon = /* @__PURE__ */ icon("swap-horizontal", {
  bold: p("M3.5 7.5h17M17.25 4.25l3.25 3.25-3.25 3.25M20.5 16.5h-17M6.75 13.25 3.5 16.5l3.25 3.25"),
});
export const SwapVerticalIcon = /* @__PURE__ */ icon("swap-vertical", {
  bold: p("M7.5 3.5v17M4.25 17.25l3.25 3.25 3.25-3.25M16.5 20.5v-17M13.25 6.75l3.25-3.25 3.25 3.25"),
});
export const ExpandIcon = /* @__PURE__ */ icon("expand", {
  bold: p("M14.25 3.5h6.25v6.25M20.5 3.5 14 10M9.75 20.5H3.5v-6.25M3.5 20.5 10 14"),
});
export const ShrinkIcon = /* @__PURE__ */ icon("shrink", {
  bold: p("M20.5 3.5 14 10M14 3.75V10h6.25M3.5 20.5 10 14M10 20.25V14H3.75"),
});
export const ExternalLinkIcon = /* @__PURE__ */ icon("external-link", {
  bold: p("M14.25 3.5h6.25v6.25M20.5 3.5l-9 9M18.5 14v3.5a3 3 0 0 1-3 3h-9a3 3 0 0 1-3-3v-9a3 3 0 0 1 3-3H10"),
});
export const LogInIcon = /* @__PURE__ */ icon("log-in", {
  bold: `${DOOR}${p("M3.5 12H15M10.5 7.5 15 12l-4.5 4.5")}`,
});
export const LogOutIcon = /* @__PURE__ */ icon("log-out", {
  bold: `${DOOR}${p("M15 12H3.5M8 7.5 3.5 12 8 16.5")}`,
});
export const UploadIcon = /* @__PURE__ */ icon("upload", {
  bold: `${p("M12 15V3.5M7.5 8 12 3.5 16.5 8")}${TRAY}`,
});
export const DownloadIcon = /* @__PURE__ */ icon("download", {
  bold: `${p("M12 3.5V15M7.5 10.5 12 15l4.5-4.5")}${TRAY}`,
});
export const TrayInIcon = /* @__PURE__ */ icon("tray-in", {
  body: DEEP_TRAY,
  bold: p("M12 3v8.5M7.5 7l4.5 4.5L16.5 7"),
});
export const TrayOutIcon = /* @__PURE__ */ icon("tray-out", {
  body: DEEP_TRAY,
  bold: p("M12 11.5V3M7.5 7.5 12 3l4.5 4.5"),
});
export const ArrowDownCircleIcon = /* @__PURE__ */ icon("arrow-down-circle", {
  body: DISC,
  cut: p("M12 8v8M9.25 13.25 12 16l2.75-2.75"),
});
export const ArrowLeftCircleIcon = /* @__PURE__ */ icon("arrow-left-circle", {
  body: DISC,
  cut: p("M16 12H8M10.75 9.25 8 12l2.75 2.75"),
});
export const ArrowRightCircleIcon = /* @__PURE__ */ icon("arrow-right-circle", {
  body: DISC,
  cut: p("M8 12h8M13.25 9.25 16 12l-2.75 2.75"),
});
export const ArrowUpLeftIcon = /* @__PURE__ */ icon("arrow-up-left", {
  bold: p("M17.5 17.5l-11-11M6.5 14.25V6.5h7.75"),
});
export const ArrowUpRightIcon = /* @__PURE__ */ icon("arrow-up-right", {
  bold: p("M6.5 17.5l11-11M9.75 6.5h7.75v7.75"),
});
export const ArrowDownLeftIcon = /* @__PURE__ */ icon("arrow-down-left", {
  bold: p("M17.5 6.5l-11 11M6.5 9.75v7.75h7.75"),
});
export const ArrowDownRightIcon = /* @__PURE__ */ icon("arrow-down-right", {
  bold: p("M6.5 6.5l11 11M17.5 9.75v7.75H9.75"),
});
export const ArrowsHorizontalIcon = /* @__PURE__ */ icon("arrows-horizontal", {
  bold: p("M3.5 12h17M8 7.5 3.5 12 8 16.5M16 7.5l4.5 4.5-4.5 4.5"),
});
export const ArrowsVerticalIcon = /* @__PURE__ */ icon("arrows-vertical", {
  bold: p("M12 3.5v17M7.5 8 12 3.5 16.5 8M7.5 16l4.5 4.5 4.5-4.5"),
});
export const MoveIcon = /* @__PURE__ */ icon("move", {
  bold: p("M12 2.75v18.5M2.75 12h18.5M9 5.75l3-3 3 3M9 18.25l3 3 3-3M5.75 9l-3 3 3 3M18.25 9l3 3-3 3"),
});
export const ArrowToLeftIcon = /* @__PURE__ */ icon("arrow-to-left", {
  bold: p("M3.75 5v14M20.25 12H8M12.5 7.5 8 12l4.5 4.5"),
});
export const ArrowToRightIcon = /* @__PURE__ */ icon("arrow-to-right", {
  bold: p("M20.25 5v14M3.75 12H16M11.5 7.5 16 12l-4.5 4.5"),
});
export const ArrowToTopIcon = /* @__PURE__ */ icon("arrow-to-top", {
  bold: p("M5 3.75h14M12 20.25V8M7.5 12.5 12 8l4.5 4.5"),
});
export const ArrowToBottomIcon = /* @__PURE__ */ icon("arrow-to-bottom", {
  bold: p("M5 20.25h14M12 3.75V16M7.5 11.5 12 16l4.5-4.5"),
});
export const CornerDownLeftIcon = /* @__PURE__ */ icon("corner-down-left", {
  bold: p("M19.5 4.75V11a3 3 0 0 1-3 3h-12M9 9.5 4.5 14 9 18.5"),
});
export const CornerDownRightIcon = /* @__PURE__ */ icon("corner-down-right", {
  bold: p("M4.5 4.75V11a3 3 0 0 0 3 3h12M15 9.5l4.5 4.5-4.5 4.5"),
});
export const CornerUpLeftIcon = /* @__PURE__ */ icon("corner-up-left", {
  bold: p("M19.5 19.25V13a3 3 0 0 0-3-3h-12M9 14.5 4.5 10 9 5.5"),
});
export const CornerUpRightIcon = /* @__PURE__ */ icon("corner-up-right", {
  bold: p("M4.5 19.25V13a3 3 0 0 1 3-3h12M15 14.5l4.5-4.5L15 5.5"),
});
export const UTurnLeftIcon = /* @__PURE__ */ icon("u-turn-left", {
  bold: p("M19.75 20.5V9a5.5 5.5 0 0 0-11 0v8.5M4.25 13l4.5 4.5 4.5-4.5"),
});
export const UTurnRightIcon = /* @__PURE__ */ icon("u-turn-right", {
  bold: p("M4.25 20.5V9a5.5 5.5 0 0 1 11 0v8.5M10.75 13l4.5 4.5 4.5-4.5"),
});
export const MergeIcon = /* @__PURE__ */ icon("merge", {
  bold: p("M12 3.5V12l-8.5 8.5M12 12l8.5 8.5M7.5 8 12 3.5 16.5 8"),
});
export const SplitIcon = /* @__PURE__ */ icon("split", {
  bold: p("M12 20.5V12L3.5 3.5M20.5 3.5 12 12M3.5 8.75V3.5h5.25M15.25 3.5h5.25v5.25"),
});
export const FullscreenIcon = /* @__PURE__ */ icon("fullscreen", { bold: BRACKETS });
export const FullscreenExitIcon = /* @__PURE__ */ icon("fullscreen-exit", {
  bold: p(
    "M8.5 3.5v2a3 3 0 0 1-3 3h-2M15.5 3.5v2a3 3 0 0 0 3 3h2M20.5 15.5h-2a3 3 0 0 0-3 3v2M3.5 15.5h2a3 3 0 0 1 3 3v2",
  ),
});
