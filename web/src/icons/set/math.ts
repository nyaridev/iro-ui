// Math icons: signs, Greek letters and comparisons.

// ── Dependencies ──────────────────────────
import { c, dot, icon, p } from "../icon";
import { cross, digit } from "../shapes";

// ── Public API ────────────────────────────
export const EqualIcon = /* @__PURE__ */ icon("equal", { bold: p("M5 9h14M5 15h14") });
export const NotEqualIcon = /* @__PURE__ */ icon("not-equal", { bold: p("M5 9h14M5 15h14M16 4.5l-8 15") });
export const DivideIcon = /* @__PURE__ */ icon("divide", {
  bold: `${p("M4.5 12h15")}${dot(12, 6, 1.75)}${dot(12, 18, 1.75)}`,
});
export const PercentIcon = /* @__PURE__ */ icon("percent", {
  body: `${c(7, 7, 2.75)}${c(17, 17, 2.75)}`,
  bold: p("M18.5 5.5l-13 13"),
});
export const PlusMinusIcon = /* @__PURE__ */ icon("plus-minus", { bold: p("M12 4v10M7 9h10M7 20h10") });
export const InfinityIcon = /* @__PURE__ */ icon("infinity", {
  bold: p(
    "M12 12c-1.9-2.75-3.4-4.25-5.5-4.25a4.25 4.25 0 0 0 0 8.5c2.1 0 3.6-1.5 5.5-4.25s3.4-4.25 5.5-4.25a4.25 4.25 0 0 1 0 8.5c-2.1 0-3.6-1.5-5.5-4.25z",
  ),
});
export const SigmaIcon = /* @__PURE__ */ icon("sigma", {
  bold: p("M17.75 7.75V4.5H6.25L13 12l-6.75 7.5h11.5v-3.25"),
});
export const PiIcon = /* @__PURE__ */ icon("pi", { bold: p("M4 5.5h16M8.5 5.5v13.75M15.5 5.5v10.75a3 3 0 0 0 3 3h1") });
export const OmegaIcon = /* @__PURE__ */ icon("omega", {
  bold: p("M4.5 20h4.75v-2.29a7.25 7.25 0 1 1 5.5 0V20h4.75"),
});
export const SquareRootIcon = /* @__PURE__ */ icon("square-root", { bold: p("M3 13h2.75L9.5 20 14 4.5h7") });
export const FunctionIcon = /* @__PURE__ */ icon("function", {
  bold: `${p("M14 4.4c-2.75-.9-4.35.4-4.65 3.1l-1 9c-.3 2.7-1.9 4-4.6 3.1M5 10.5h8")}${cross(18, 16.5)}`,
});
export const LessThanIcon = /* @__PURE__ */ icon("less-than", { bold: p("M18.5 5.5 5.5 12l13 6.5") });
export const GreaterThanIcon = /* @__PURE__ */ icon("greater-than", { bold: p("m5.5 5.5 13 6.5-13 6.5") });
export const ApproximatelyIcon = /* @__PURE__ */ icon("approximately", {
  bold: p("M4 9.75c2.75-3 5.25-3 8-1.5s5.25 1.5 8-1.5M4 17.25c2.75-3 5.25-3 8-1.5s5.25 1.5 8-1.5"),
});
export const AngleIcon = /* @__PURE__ */ icon("angle", {
  bold: p("M20.5 19.5h-17L14 4.5M12 19.5a8.5 8.5 0 0 0-3.63-6.96"),
});
export const SuperscriptIcon = /* @__PURE__ */ icon("superscript", {
  bold: `${p("M3.5 8.5l9 11M12.5 8.5l-9 11")}${digit(2, 18.5, 7.5)}`,
});
export const SubscriptIcon = /* @__PURE__ */ icon("subscript", {
  bold: `${p("M3.5 4.5l9 11M12.5 4.5l-9 11")}${digit(2, 18.5, 16.5)}`,
});
