// Charts icons: activity, bars and gauges.

// ── Dependencies ──────────────────────────
import { c, dot, icon, p, r } from "../icon";
import { block, DISC } from "../shapes";

// ── Constants ─────────────────────────────
/** The line every chart with bars or points stands on. */
const BASE = "M3 20.5h18";

// ── Public API ────────────────────────────
export const ActivityIcon = /* @__PURE__ */ icon("activity", { bold: p("M2.75 12H6l3-8 6 16 3-8h3.25") });
export const ChartIcon = /* @__PURE__ */ icon("chart", { bold: p(`M6.5 20.5v-7M12 20.5v-17M17.5 20.5V10${BASE}`) });
export const GaugeIcon = /* @__PURE__ */ icon("gauge", {
  bold: `${p("M5.1 19.25a9 9 0 1 1 13.8 0M12 13.75l3.5-3.5")}${dot(12, 13.75, 1.75)}`,
});
export const ChartLineIcon = /* @__PURE__ */ icon("chart-line", { bold: p(`M3.5 14 9 8.5l4.5 4 7-8${BASE}`) });
export const ChartPieIcon = /* @__PURE__ */ icon("chart-pie", {
  body: p("M10.5 5.5a8 8 0 1 0 8 8h-8zM14.5 3A6.5 6.5 0 0 1 21 9.5h-6.5z"),
});
export const ChartDonutIcon = /* @__PURE__ */ icon("chart-donut", {
  body: `${DISC}${c(12, 12, 4)}`,
  split: p("M12 8V3M16 12h5"),
  pieces: p(
    "M13.6 3.14a9 9 0 0 1 7.26 7.26h-5.19a4 4 0 0 0-2.07-2.07zM20.86 13.6A9 9 0 1 1 10.4 3.14v5.19a4 4 0 1 0 5.27 5.27z",
  ),
});
export const ChartAreaIcon = /* @__PURE__ */ icon("chart-area", {
  body: p(
    "M3.5 19v-6.25a1.5 1.5 0 0 1 .4-1L8.5 6.75l5 4.5 5.4-6.6a.9.9 0 0 1 1.6.6V19a1.5 1.5 0 0 1-1.5 1.5H5A1.5 1.5 0 0 1 3.5 19z",
  ),
});
export const ChartScatterIcon = /* @__PURE__ */ icon("chart-scatter", {
  bold: `${p(BASE)}${dot(5.5, 13.5, 1.75)}${dot(9.75, 7.5, 1.75)}${dot(14, 12.5, 1.75)}${dot(18.5, 5, 1.75)}`,
});
export const ChartBarHorizontalIcon = /* @__PURE__ */ icon("chart-bar-horizontal", {
  bold: p("M3.5 3v18M3.5 6.5h7M3.5 12h17M3.5 17.5h10.5"),
});
export const ChartCandlestickIcon = /* @__PURE__ */ icon("chart-candlestick", {
  body: `${r(3.1, 8.5, 3.75, 7, 1)}${r(10.1, 6.5, 3.75, 8, 1)}${r(17.1, 9.5, 3.75, 7.5, 1)}`,
  bold: p("M4.98 5v3.5M4.98 15.5V20M11.98 3v3.5M11.98 14.5V18M18.98 6v3.5M18.98 17v4"),
});
export const ChartGanttIcon = /* @__PURE__ */ icon("chart-gantt", {
  bold: p("M3.5 3v14.5a3 3 0 0 0 3 3H21M8 5.25h5M10.5 10.25h7M15 15.25h5.5"),
});
export const ChartStackedIcon = /* @__PURE__ */ icon("chart-stacked", {
  body: `${p("M5 20.5V10A1.5 1.5 0 0 1 6.5 8.5h2A1.5 1.5 0 0 1 10 10v10.5z")}${p("M14 20.5V5a1.5 1.5 0 0 1 1.5-1.5h2A1.5 1.5 0 0 1 19 5v15.5z")}`,
  split: p("M5 14.5h5M14 11h5"),
  pieces: `${block(5, 8.5, 5, 4, [1.5, 1.5, 0.5, 0.5])}${block(5, 16, 5, 4.5, [0.5, 0.5, 0.5, 0.5])}${block(14, 3.5, 5, 6, [1.5, 1.5, 0.5, 0.5])}${block(14, 13, 5, 7.5, [0.5, 0.5, 0.5, 0.5])}`,
  bold: p(BASE),
});
export const TrendingUpIcon = /* @__PURE__ */ icon("trending-up", { bold: p("m3 17.5 6-6 4 4 8-9M15.25 6.5H21v5.75") });
export const TrendingDownIcon = /* @__PURE__ */ icon("trending-down", {
  bold: p("m3 6.5 6 6 4-4 8 9M15.25 17.5H21v-5.75"),
});
export const PresentationIcon = /* @__PURE__ */ icon("presentation", {
  body: p("M4 4v9.5a2.5 2.5 0 0 0 2.5 2.5h11a2.5 2.5 0 0 0 2.5-2.5V4z"),
  cut: p("m8 11.75 2.75-2.75 2 2L16 7.75"),
  bold: p("M2.75 4h18.5M12 16v2M9.5 20.5 12 18l2.5 2.5"),
});
