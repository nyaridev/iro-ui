// Tools icons: hand tools, building work, kits, launches, experiments and chance.

// ── Dependencies ──────────────────────────
import { c, dot, icon, p, r } from "../icon";
import { block, leaning } from "../shapes";

// ── Constants ─────────────────────────────
/** Lines going out evenly around a point, between two distances from it. */
const rays = (x: number, y: number, from: number, to: number, count: number) =>
  Array.from(
    { length: count },
    (_, i) => `<g transform="rotate(${(360 / count) * i} ${x} ${y})">${p(`M${x + from} ${y}H${x + to}`)}</g>`,
  ).join("");

// ── Public API ────────────────────────────
export const WrenchIcon = /* @__PURE__ */ icon("wrench", {
  body: p(
    "M16.84 3.98a6 6 0 0 0-8.04 7.4l-5.11 5.11a2.7 2.7 0 0 0 3.82 3.82l5.11-5.11a6 6 0 0 0 7.4-8.04l-2.83 2.83h-3.18V6.81z",
  ),
});
export const ToolboxIcon = /* @__PURE__ */ icon("toolbox", {
  body: r(3, 8, 18, 12, 3),
  split: p("M3 13.25h18M8 11.75v3M16 11.75v3"),
  // The latches cross the gap and hold the halves together.
  pieces: `${block(3, 8, 18, 3.25, [3, 3, 0.5, 0.5])}${block(3, 15.25, 18, 4.75, [0.5, 0.5, 3, 3])}${p("M8 11.25v4M16 11.25v4")}`,
  bold: p("M8.5 8V6.5a3 3 0 0 1 3-3h1a3 3 0 0 1 3 3V8"),
});
export const RocketIcon = /* @__PURE__ */ icon("rocket", {
  body: `${p("M12 2.5c3.25 2.4 4.75 5.9 4.75 9.75v4.25h-9.5v-4.25C7.25 8.4 8.75 4.9 12 2.5z")}${p("M7.25 11.5 3.5 15v4.5l3.75-3zM16.75 11.5l3.75 3.5v4.5l-3.75-3z")}`,
  cut: dot(12, 10.25, 1.75),
  bold: p("M12 20.25v1.25"),
});
export const FlaskIcon = /* @__PURE__ */ icon("flask", {
  body: p("M9.5 3v5.75l-5 8.1A2.75 2.75 0 0 0 6.85 21h10.3a2.75 2.75 0 0 0 2.35-4.15l-5-8.1V3z"),
  // The level shows in the line drawing only: divided, the solid flask stops reading as one.
  split: p("M6 14.5h12"),
  bold: p("M8 3h8"),
});
export const ScaleIcon = /* @__PURE__ */ icon("scale", {
  body: p("m5.5 6.5-3 7a3.1 3.1 0 0 0 6 0zM18.5 6.5l-3 7a3.1 3.1 0 0 0 6 0z"),
  bold: p("M12 3.5v17M8 20.5h8M5.5 6.5h13"),
});
export const DiceIcon = /* @__PURE__ */ icon("dice", {
  body: r(3.5, 3.5, 17, 17, 3),
  cut: `${dot(8, 8)}${dot(16, 8)}${dot(12, 12)}${dot(8, 16)}${dot(16, 16)}`,
});
export const BroomIcon = /* @__PURE__ */ icon("broom", {
  body: leaning(p("M8.75 11h6.5l2 8.5H6.75z")),
  split: leaning(p("M10.25 17v2.5M13.75 17v2.5")),
  pieces: leaning(
    p("M8.75 11h6.5l.9 3.75h-8.3zM7.85 14.75H9L7.9 19.5H6.75zM11.4 14.75h1.2v4.75h-1.2zM16.15 14.75H15l1.1 4.75h1.15z"),
  ),
  bold: leaning(p("M12 .75V11")),
});
export const HammerIcon = /* @__PURE__ */ icon("hammer", {
  body: leaning(
    `${p("M7.5 3.75h6.75c2.5 0 4.35 1.5 5 4.1a.7.7 0 0 1-1.05.75c-1.05-.65-2.2-.85-3.7-.85v2H7.5a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1z")}${p("M10.25 9.75h3.5v11.5a1.5 1.5 0 0 1-1.5 1.5h-.5a1.5 1.5 0 0 1-1.5-1.5z")}`,
  ),
});
export const ScrewdriverIcon = /* @__PURE__ */ icon("screwdriver", {
  body: leaning(p("M8.75 4.25a3.25 3.25 0 0 1 6.5 0V10a1.5 1.5 0 0 1-1.5 1.5h-3.5a1.5 1.5 0 0 1-1.5-1.5z")),
  cut: leaning(p("M12 5.25v2.25")),
  bold: leaning(`${p("M12 11.5v10.75")}<path fill="currentColor" d="M11 19h2v3.25h-2z"/>`),
});
export const AxeIcon = /* @__PURE__ */ icon("axe", {
  body: leaning(
    p(
      "M7.5 6.5h4.5c1.9-.35 3.4-1.35 4.5-2.7a.75.75 0 0 1 1.2.05c1.9 2.95 1.9 7.85 0 10.8a.75.75 0 0 1-1.2.05c-1.1-1.35-2.6-2.35-4.5-2.7H7.5a1 1 0 0 1-1-1V7.5a1 1 0 0 1 1-1z",
    ),
  ),
  bold: leaning(p("M9.5 12v11.5")),
});
export const PickaxeIcon = /* @__PURE__ */ icon("pickaxe", {
  body: leaning(
    p(
      "M2.6 10.15C4.75 6 8 3.75 12 3.75s7.25 2.25 9.4 6.4a.7.7 0 0 1-1 .9C17.75 9.4 15 8.65 12 8.65s-5.75.75-8.4 2.4a.7.7 0 0 1-1-.9z",
    ),
  ),
  bold: leaning(p("M12 8.65V23.5")),
});
export const ShovelIcon = /* @__PURE__ */ icon("shovel", {
  body: leaning(
    p(
      "M8.25 14h7.5a1 1 0 0 1 1 1v2.5c0 2.6-1.75 4.5-4.25 5.9a1 1 0 0 1-1 0c-2.5-1.4-4.25-3.3-4.25-5.9V15a1 1 0 0 1 1-1z",
    ),
  ),
  bold: leaning(p("M12 14V2.25M8.75 2.25h6.5")),
});
export const DrillIcon = /* @__PURE__ */ icon("drill", {
  body: `${p("M2.5 6A1.5 1.5 0 0 1 4 4.5L12.5 4.5A1.5 1.5 0 0 1 14 6L14 10.25A1.5 1.5 0 0 1 12.5 11.75L10.17 11.75A.5 .5 0 0 0 9.68 12.17L9.1 15.67A.5 .5 0 0 0 9.59 16.25L9.75 16.25A1.5 1.5 0 0 1 11.25 17.75L11.25 19A1.5 1.5 0 0 1 9.75 20.5L4 20.5A1.5 1.5 0 0 1 2.5 19L2.5 17.75A1.5 1.5 0 0 1 4 16.25L3.55 16.25A.5 .5 0 0 0 4.05 15.81L4.44 12.31A.5 .5 0 0 0 3.94 11.75L4 11.75A1.5 1.5 0 0 1 2.5 10.25z")}${p("M14 6h2.25a1 1 0 0 1 1 1V9.25a1 1 0 0 1-1 1H14z")}`,
  cut: p("M6.25 8.15h4"),
  bold: p("M17.25 8.15h4.5"),
});
export const ToolsIcon = /* @__PURE__ */ icon("tools", {
  body: leaning(p("M9.75 16.5a1.5 1.5 0 0 1 1.5-1.5h2.5a1.5 1.5 0 0 1 1.5 1.5V20a2.75 2.75 0 0 1-5.5 0z")),
  // The wrench is a line here, not a shape: crossed with the screwdriver, a whole one leaves only a blob.
  bold: leaning(p("M12.5 15V.5M2.1 9.05a3.5 3.5 0 1 1 0 5.4M7.85 11.75H23.25")),
});
export const NutIcon = /* @__PURE__ */ icon("nut", {
  body: p(
    "M6.43 4.62A2 2 0 0 1 8.17 3.6L15.83 3.6A2 2 0 0 1 17.57 4.62L21.19 11.02A2 2 0 0 1 21.19 12.98L17.57 19.38A2 2 0 0 1 15.83 20.4L8.17 20.4A2 2 0 0 1 6.43 19.38L2.81 12.98A2 2 0 0 1 2.81 11.02z",
  ),
  hole: c(12, 12, 4.25),
});
export const ScrewIcon = /* @__PURE__ */ icon("screw", {
  body: `${r(5.25, 2.75, 13.5, 4, 1.5)}${p("M8.75 6.75h6.5v10.5L12.7 21a.85.85 0 0 1-1.4 0l-2.55-3.75z")}`,
  split: p("M8.75 12.25l6.5-2M8.75 16.75l6.5-2"),
  pieces: `${r(5.25, 2.75, 13.5, 4, 1.5)}${p("M8.75 6.75h6.5v1.1l-6.5 2zM8.75 13.35l6.5-2v1.3l-6.5 2zM8.9 18.05l6.35-1.95v1.15L12.7 21a.85.85 0 0 1-1.4 0z")}`,
});
export const GearsIcon = /* @__PURE__ */ icon("gears", {
  body: `${c(8.6, 15.4, 4.5)}${c(17.9, 5.8, 2.25)}`,
  cut: dot(8.6, 15.4, 1.75),
  bold: `<g transform="rotate(22.5 8.6 15.4)">${rays(8.6, 15.4, 4.5, 6.6, 8)}</g>${rays(17.9, 5.8, 2.25, 4, 6)}`,
});
export const LadderIcon = /* @__PURE__ */ icon("ladder", {
  bold: p("M8 2.75L6.25 21.25M16 2.75l1.75 18.5M7.62 6.75h8.76M7.05 12.75h9.9M6.49 18.75h11.02"),
});
export const TapeMeasureIcon = /* @__PURE__ */ icon("tape-measure", {
  // The tape goes with the case, unfilled: as a bold line it would stick out under it.
  body: `${p("M3 10a6.75 6.75 0 0 1 13.5 0v10.5H6a3 3 0 0 1-3-3z")}<path fill="none" d="M16.5 20.5h5V17"/>`,
  hole: c(9.75, 10.5, 2.5),
});
export const BucketIcon = /* @__PURE__ */ icon("bucket", {
  body: p("M4.75 9.5h14.5l-1.55 9.45a2 2 0 0 1-1.97 1.68H8.27a2 2 0 0 1-1.97-1.68z"),
  bold: p("M3.25 9.5h17.5M5.25 9.5a6.75 6.75 0 0 1 13.5 0"),
});
export const GavelIcon = /* @__PURE__ */ icon("gavel", {
  body: `<g transform="rotate(-45 9.5 9)">${r(5.5, 5.5, 8, 7, 0.5)}</g>`,
  bold: `<g transform="rotate(-45 9.5 9)">${p("M5.5 4.5v9M13.5 4.5v9M9.5 12.5V24")}</g>${p("M3 20.75h8")}`,
});
export const AnvilIcon = /* @__PURE__ */ icon("anvil", {
  body: p(
    "M9 5.25h11a1 1 0 0 1 1 1v1.5a1 1 0 0 1-1 1c-2.25 0-3.75 1.5-3.75 3.5 0 1.75.9 3 2.5 3.75v2.25a1.5 1.5 0 0 1-1.5 1.5h-7.5a1.5 1.5 0 0 1-1.5-1.5V16c1.6-.75 2.5-2 2.5-3.75 0-.9-.3-1.6-.85-2.1C6.25 9.9 3.75 8.75 2.9 6.35a.85.85 0 0 1 .8-1.1z",
  ),
});
export const HardHatIcon = /* @__PURE__ */ icon("hard-hat", {
  body: p("M4.5 17v-1.5a7.5 7.5 0 0 1 5-7.07V6.75a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v1.68a7.5 7.5 0 0 1 5 7.07V17z"),
  // The ribs start at the ridge in the line drawing; in the solid one they stay inside the hat.
  split: p("M9.5 8.43V10M14.5 8.43V10"),
  cut: p("M9.5 10v3.9M14.5 10v3.9"),
  bold: p("M2.75 17.25h18.5"),
});
export const BarrierIcon = /* @__PURE__ */ icon("barrier", {
  body: r(2.5, 3.75, 19, 9.5, 1.5),
  cut: p("M6.6 9.75l1.9-2.5M11.05 9.75l1.9-2.5M15.5 9.75l1.9-2.5"),
  bold: p("M6.5 13.25v7M17.5 13.25v7M4.25 20.25h4.5M15.25 20.25h4.5"),
});
export const CraneIcon = /* @__PURE__ */ icon("crane", {
  body: r(2.5, 8.5, 3.5, 4.5, 0.5),
  // The jib starts a little inside the counterweight, so its heavier end stays flush with it.
  bold: p("M10 3v18M2.87 8.5h18.6M10 3l8.25 5.5M6.5 21h7M18.25 8.5v5a2.4 2.4 0 1 1-2.4 2.4"),
});
export const HookIcon = /* @__PURE__ */ icon("hook", {
  body: r(9.5, 2.5, 6.5, 5, 1.5),
  bold: p("M12.75 7.5v2.25c0 1 .55 1.6 1.4 2.1A5.1 5.1 0 1 1 7 18"),
});
export const FireExtinguisherIcon = /* @__PURE__ */ icon("fire-extinguisher", {
  body: p("M9 12a3.5 3.5 0 0 1 3.5-3.5h2A3.5 3.5 0 0 1 18 12v7a2 2 0 0 1-2 2h-5a2 2 0 0 1-2-2z"),
  cut: p("M12.5 13.5h2"),
  bold: p("M13.5 8.5V5M10.25 5H13l5-2.25M10.25 5A5 5 0 0 0 5.25 10v3"),
});
export const WeightIcon = /* @__PURE__ */ icon("weight", {
  body: p(
    "M7.4 9.5h9.2a1.75 1.75 0 0 1 1.7 1.35l1.75 7.25a2 2 0 0 1-1.95 2.4H5.9a2 2 0 0 1-1.95-2.4L5.7 10.85A1.75 1.75 0 0 1 7.4 9.5z",
  ),
  bold: c(12, 6.25, 3),
});
export const WateringCanIcon = /* @__PURE__ */ icon("watering-can", {
  body: p("M8.75 10.25h8.75l.7 8.05a2 2 0 0 1-2 2.2H10a2 2 0 0 1-2-2.2z"),
  bold: p("M8.2 16.5L4.25 8.5M2.25 9.5l4-2M11 10.25c0-3.25 1.75-5.75 4.75-5.75a5 5 0 0 1 5 5c0 2.4-1.1 4.35-2.9 5.5"),
});
