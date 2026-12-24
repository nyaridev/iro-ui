// Layout icons: grids, rows, columns, tables, lists, panes and windows.

// ── Dependencies ──────────────────────────
import { dot, icon, p, r } from "../icon";
import { block, cross, FRAME, plus, SQUARE } from "../shapes";

// ── Constants ─────────────────────────────
/** One of four tiles, by its top left corner. */
const tile = (x: number, y: number) => r(x, y, 6.5, 6.5, 1.5);

/** The top row of a frame divided into rows. */
const TOP_ROW = block(3, 4.5, 18, 3, [3, 3, 0.5, 0.5]);
/** A frame with a narrow pane on its left, and an arrow that opens or closes it. */
const pane = (arrow: string) => ({
  body: FRAME,
  split: p("M8.75 4.5v15"),
  pieces: `${block(3, 4.5, 3.75, 15, [3, 0.5, 0.5, 3])}${block(10.75, 4.5, 10.25, 15, [0.5, 3, 3, 0.5])}`,
  cut: p(arrow),
});
/** Three lines, the lower two cut short beside a badge. */
const LINES_SHORT = p("M3.5 5.5h17M3.5 11.75h7M3.5 18h7");

// ── Public API ────────────────────────────
export const GridIcon = /* @__PURE__ */ icon("grid", {
  body: `${tile(3.5, 3.5)}${tile(14, 3.5)}${tile(3.5, 14)}${tile(14, 14)}`,
});
export const MosaicIcon = /* @__PURE__ */ icon("mosaic", {
  body: `${r(3.5, 3.5, 8, 6.5, 1.5)}${r(15.5, 3.5, 5, 6.5, 1.5)}${r(3.5, 14, 5, 6.5, 1.5)}${r(12.5, 14, 8, 6.5, 1.5)}`,
});
// Rows and columns divide one frame: separate bars this close would run together.
export const RowsIcon = /* @__PURE__ */ icon("rows", {
  body: FRAME,
  split: p("M3 9.5h18M3 14.5h18"),
  pieces: `${TOP_ROW}${block(3, 11.5, 18, 1, [0.5, 0.5, 0.5, 0.5])}${block(3, 16.5, 18, 3, [0.5, 0.5, 3, 3])}`,
});
export const ColumnsIcon = /* @__PURE__ */ icon("columns", {
  body: FRAME,
  split: p("M9 4.5v15M15 4.5v15"),
  pieces: `${block(3, 4.5, 4, 15, [3, 0.5, 0.5, 3])}${block(11, 4.5, 2, 15, [0.5, 0.5, 0.5, 0.5])}${block(17, 4.5, 4, 15, [0.5, 3, 3, 0.5])}`,
});
export const TableIcon = /* @__PURE__ */ icon("table", {
  body: FRAME,
  split: p("M3 9.5h18M3 14.5h18M9.5 9.5v10"),
  pieces: `${TOP_ROW}${block(3, 11.5, 4.5, 1, [0.5, 0.5, 0.5, 0.5])}${block(11.5, 11.5, 9.5, 1, [0.5, 0.5, 0.5, 0.5])}${block(3, 16.5, 4.5, 3, [0.5, 0.5, 0.5, 3])}${block(11.5, 16.5, 9.5, 3, [0.5, 0.5, 3, 0.5])}`,
});
export const ListIcon = /* @__PURE__ */ icon("list", {
  bold: `${p("M9.5 6h11M9.5 12h11M9.5 18h11")}${dot(4.5, 6, 1.75)}${dot(4.5, 12, 1.75)}${dot(4.5, 18, 1.75)}`,
});
export const SidebarIcon = /* @__PURE__ */ icon("sidebar", {
  body: FRAME,
  split: p("M10.5 4.5v15"),
  pieces: `${block(3, 4.5, 5.5, 15, [3, 0.5, 0.5, 3])}${block(12.5, 4.5, 8.5, 15, [0.5, 3, 3, 0.5])}`,
  cut: `${dot(6.5, 8.5)}${dot(6.5, 12.25)}`,
});
export const CompareIcon = /* @__PURE__ */ icon("compare", {
  // Before and after: one half open, the other filled, in both drawings.
  bold: `${p("M8 4.5H6a3 3 0 0 0-3 3v9a3 3 0 0 0 3 3h2M12 2.5v19")}<path fill="currentColor" d="M16 4.5h2a3 3 0 0 1 3 3v9a3 3 0 0 1-3 3h-2z"/>`,
});
export const AppWindowIcon = /* @__PURE__ */ icon("app-window", {
  // A little taller than the other frames, so the title bar has room for its dots.
  body: r(3, 3.5, 18, 17, 3),
  split: p("M3 10.75h18"),
  pieces: `${block(3, 3.5, 18, 5.25, [3, 3, 0.5, 0.5])}${block(3, 12.75, 18, 7.75, [0.5, 0.5, 3, 3])}`,
  cut: `${dot(7, 7)}${dot(11, 7)}`,
});
export const AspectRatioIcon = /* @__PURE__ */ icon("aspect-ratio", {
  body: FRAME,
  cut: p("M7 11.5v-3h3M17 12.5v3h-3"),
});
export const ScaleUpIcon = /* @__PURE__ */ icon("scale-up", {
  body: r(3.5, 12.5, 8, 8, 1.5),
  bold: p("M14.25 3.5h6.25v6.25M20.5 3.5l-6 6M3.5 8.75V6.5a3 3 0 0 1 3-3H10M15.25 20.5h2.25a3 3 0 0 0 3-3V14"),
});
export const LayoutEditIcon = /* @__PURE__ */ icon("layout-edit", {
  body: `${tile(3.5, 3.5)}${tile(3.5, 14)}${tile(14, 3.5)}${p("m13.75 21 .7-3 3.9-3.9a1.6 1.6 0 0 1 2.3 2.3l-3.9 3.9z")}`,
});
export const SidebarRightIcon = /* @__PURE__ */ icon("sidebar-right", {
  body: FRAME,
  split: p("M13.5 4.5v15"),
  pieces: `${block(3, 4.5, 8.5, 15, [3, 0.5, 0.5, 3])}${block(15.5, 4.5, 5.5, 15, [0.5, 3, 3, 0.5])}`,
  cut: `${dot(17.5, 8.5)}${dot(17.5, 12.25)}`,
});
export const SidebarOpenIcon = /* @__PURE__ */ icon("sidebar-open", pane("m13.5 9 3 3-3 3"));
export const SidebarCloseIcon = /* @__PURE__ */ icon("sidebar-close", pane("m16.5 9-3 3 3 3"));
export const PanelTopIcon = /* @__PURE__ */ icon("panel-top", {
  body: FRAME,
  split: p("M3 9.25h18"),
  pieces: `${block(3, 4.5, 18, 2.75, [2.25, 2.25, 0.5, 0.5])}${block(3, 11.25, 18, 8.25, [0.5, 0.5, 3, 3])}`,
});
export const PanelBottomIcon = /* @__PURE__ */ icon("panel-bottom", {
  body: FRAME,
  split: p("M3 14.75h18"),
  pieces: `${block(3, 4.5, 18, 8.25, [3, 3, 0.5, 0.5])}${block(3, 16.75, 18, 2.75, [0.5, 0.5, 2.25, 2.25])}`,
});
export const GridDenseIcon = /* @__PURE__ */ icon("grid-dense", {
  body: SQUARE,
  split: p("M9.17 3.5v17M14.83 3.5v17M3.5 9.17h17M3.5 14.83h17"),
  pieces: [3.5, 10.2, 16.9].flatMap((y) => [3.5, 10.2, 16.9].map((x) => r(x, y, 3.6, 3.6, 0.5))).join(""),
});
export const KanbanIcon = /* @__PURE__ */ icon("kanban", { body: SQUARE, cut: p("M8 8v8M12 8v5M16 8v2.5") });
export const DashboardIcon = /* @__PURE__ */ icon("dashboard", {
  body: `${r(3.5, 3.5, 6.5, 17, 1.5)}${tile(14, 3.5)}${tile(14, 14)}`,
});
export const GalleryHorizontalIcon = /* @__PURE__ */ icon("gallery-horizontal", {
  body: r(8.25, 4.5, 7.5, 15, 1.5),
  bold: p(
    "M3 7h.25A1.25 1.25 0 0 1 4.5 8.25v7.5A1.25 1.25 0 0 1 3.25 17H3M21 7h-.25a1.25 1.25 0 0 0-1.25 1.25v7.5A1.25 1.25 0 0 0 20.75 17H21",
  ),
});
export const GalleryVerticalIcon = /* @__PURE__ */ icon("gallery-vertical", {
  body: r(4.5, 8.25, 15, 7.5, 1.5),
  bold: p(
    "M7 3v.25A1.25 1.25 0 0 0 8.25 4.5h7.5A1.25 1.25 0 0 0 17 3.25V3M7 21v-.25a1.25 1.25 0 0 1 1.25-1.25h7.5A1.25 1.25 0 0 1 17 20.75V21",
  ),
});
export const ListPlusIcon = /* @__PURE__ */ icon("list-plus", { bold: `${LINES_SHORT}${plus(17.5, 16)}` });
export const ListCloseIcon = /* @__PURE__ */ icon("list-close", { bold: `${LINES_SHORT}${cross(17.5, 16)}` });
export const ListFilterIcon = /* @__PURE__ */ icon("list-filter", { bold: p("M3.5 6h17M7 12h10M10.5 18h3") });
export const ListTreeIcon = /* @__PURE__ */ icon("list-tree", {
  bold: p("M19.75 5h-15v11.5a2 2 0 0 0 2 2h1.5M4.75 12h3.5M12.25 12h7.5M12.25 18.5h7.5"),
});
export const AlignBoxLeftIcon = /* @__PURE__ */ icon("align-box-left", {
  body: `${r(7.75, 5, 12.75, 5, 1.5)}${r(7.75, 14, 7.5, 5, 1.5)}`,
  bold: p("M3.5 3.5v17"),
});
export const AlignBoxCenterIcon = /* @__PURE__ */ icon("align-box-center", {
  body: `${r(4, 5, 16, 5, 1.5)}${r(7.5, 14, 9, 5, 1.5)}`,
  bold: p("M12 3v2M12 10v4M12 19v2"),
});
export const AlignBoxRightIcon = /* @__PURE__ */ icon("align-box-right", {
  body: `${r(3.5, 5, 12.75, 5, 1.5)}${r(8.75, 14, 7.5, 5, 1.5)}`,
  bold: p("M20.5 3.5v17"),
});
export const AlignBoxTopIcon = /* @__PURE__ */ icon("align-box-top", {
  body: `${r(5, 7.75, 5, 12.75, 1.5)}${r(14, 7.75, 5, 7.5, 1.5)}`,
  bold: p("M3.5 3.5h17"),
});
export const AlignBoxMiddleIcon = /* @__PURE__ */ icon("align-box-middle", {
  body: `${r(5, 4, 5, 16, 1.5)}${r(14, 7.5, 5, 9, 1.5)}`,
  bold: p("M3 12h2M10 12h4M19 12h2"),
});
export const AlignBoxBottomIcon = /* @__PURE__ */ icon("align-box-bottom", {
  body: `${r(5, 3.5, 5, 12.75, 1.5)}${r(14, 8.75, 5, 7.5, 1.5)}`,
  bold: p("M3.5 20.5h17"),
});
export const DistributeHorizontalIcon = /* @__PURE__ */ icon("distribute-horizontal", {
  body: r(9, 6, 6, 12, 1.5),
  bold: p("M4 3.5v17M20 3.5v17"),
});
export const DistributeVerticalIcon = /* @__PURE__ */ icon("distribute-vertical", {
  body: r(6, 9, 12, 6, 1.5),
  bold: p("M3.5 4h17M3.5 20h17"),
});
export const ArtboardIcon = /* @__PURE__ */ icon("artboard", {
  // Open in the solid drawing too: filled, it's a chip.
  body: '<path fill="none" d="M7 7h10v10H7z"/>',
  bold: p("M7 2.5v1M17 2.5v1M7 20.5v1M17 20.5v1M2.5 7h1M2.5 17h1M20.5 7h1M20.5 17h1"),
});
export const WindowsIcon = /* @__PURE__ */ icon("windows", {
  body: r(8, 9, 13, 11.5, 3),
  split: p("M8 14h13"),
  pieces: `${block(8, 9, 13, 3, [2.5, 2.5, 0.5, 0.5])}${block(8, 16, 13, 4.5, [0.5, 0.5, 3, 3])}`,
  bold: p("M4.25 15.45A3 3 0 0 1 3 13V6.5a3 3 0 0 1 3-3h8.5a3 3 0 0 1 2.6 1.5"),
});
export const TabsIcon = /* @__PURE__ */ icon("tabs", {
  body: FRAME,
  split: p("M11 4.5V8a1.5 1.5 0 0 0 1.5 1.5H21"),
  pieces: `${p("M6 4.5h2.5a.5.5 0 0 1 .5.5v4.5a2 2 0 0 0 2 2h9.5a.5.5 0 0 1 .5.5v4.5a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3v-9a3 3 0 0 1 3-3z")}${block(13, 4.5, 8, 3, [0.5, 2.5, 0.5, 0.5])}`,
});
export const FormIcon = /* @__PURE__ */ icon("form", {
  body: SQUARE,
  cut: `${p("m7 8.75 1.5 1.5 2.75-2.75M14.25 8.75h2.5M14.25 15.5h2.5")}${dot(9, 15.5, 1.75)}`,
});
export const ColumnsTwoIcon = /* @__PURE__ */ icon("columns-two", {
  body: FRAME,
  split: p("M12 4.5v15"),
  pieces: `${block(3, 4.5, 7, 15, [3, 0.5, 0.5, 3])}${block(14, 4.5, 7, 15, [0.5, 3, 3, 0.5])}`,
});
export const RowsTwoIcon = /* @__PURE__ */ icon("rows-two", {
  body: FRAME,
  split: p("M3 12h18"),
  pieces: `${block(3, 4.5, 18, 5.5, [3, 3, 0.5, 0.5])}${block(3, 14, 18, 5.5, [0.5, 0.5, 3, 3])}`,
});
