// Basics icons: add, remove, close, confirm, more, drag and the menu.

// ── Dependencies ──────────────────────────
import { c, dot, icon, p } from "../icon";

// ── Public API ────────────────────────────
export const PlusIcon = /* @__PURE__ */ icon("plus", { bold: p("M12 4.5v15M4.5 12h15") });
export const MinusIcon = /* @__PURE__ */ icon("minus", { bold: p("M4.5 12h15") });
export const CloseIcon = /* @__PURE__ */ icon("close", { bold: p("m6 6 12 12M18 6 6 18") });
export const CheckIcon = /* @__PURE__ */ icon("check", { bold: p("m4.5 12.5 5 5 10-10") });
export const MoreHorizontalIcon = /* @__PURE__ */ icon("more-horizontal", {
  bold: `${dot(5, 12, 1.75)}${dot(12, 12, 1.75)}${dot(19, 12, 1.75)}`,
});
export const MoreVerticalIcon = /* @__PURE__ */ icon("more-vertical", {
  bold: `${dot(12, 5, 1.75)}${dot(12, 12, 1.75)}${dot(12, 19, 1.75)}`,
});
export const GripIcon = /* @__PURE__ */ icon("grip", {
  bold: `${dot(8.5, 5.5, 1.75)}${dot(15.5, 5.5, 1.75)}${dot(8.5, 12, 1.75)}${dot(15.5, 12, 1.75)}${dot(8.5, 18.5, 1.75)}${dot(15.5, 18.5, 1.75)}`,
});
export const MenuIcon = /* @__PURE__ */ icon("menu", { bold: p("M3.5 6h17M3.5 12h17M3.5 18h17") });
export const MenuLeftIcon = /* @__PURE__ */ icon("menu-left", { bold: p("M3.5 6h17M3.5 12h12M3.5 18h7") });
export const GripHorizontalIcon = /* @__PURE__ */ icon("grip-horizontal", {
  bold: `${dot(5.5, 8.5, 1.75)}${dot(5.5, 15.5, 1.75)}${dot(12, 8.5, 1.75)}${dot(12, 15.5, 1.75)}${dot(18.5, 8.5, 1.75)}${dot(18.5, 15.5, 1.75)}`,
});
export const AppsIcon = /* @__PURE__ */ icon("apps", {
  bold: `${dot(5, 5, 1.75)}${dot(12, 5, 1.75)}${dot(19, 5, 1.75)}${dot(5, 12, 1.75)}${dot(12, 12, 1.75)}${dot(19, 12, 1.75)}${dot(5, 19, 1.75)}${dot(12, 19, 1.75)}${dot(19, 19, 1.75)}`,
});
export const CheckDoubleIcon = /* @__PURE__ */ icon("check-double", {
  bold: p("m2.25 12.25 4.25 4.25 9.25-9.25M12.5 16.5l9.25-9.25"),
});
export const AsteriskIcon = /* @__PURE__ */ icon("asterisk", {
  bold: p("M12 4v16M5.07 8l13.86 8M5.07 16l13.86-8"),
});
export const AtSignIcon = /* @__PURE__ */ icon("at-sign", {
  bold: `${c(12, 12, 4)}${p("M16 12v1a2.5 2.5 0 0 0 5 0v-1a9 9 0 1 0-3.6 7.2")}`,
});
