// Household icons: furniture, the bathroom, lamps and appliances.

// ── Dependencies ──────────────────────────
import { c, dot, e, icon, p, r } from "../icon";
import { block, leaning } from "../shapes";

// ── Constants ─────────────────────────────
const mirrored = (markup: string) => `<g transform="matrix(-1 0 0 1 24 0)">${markup}</g>`;
/** The sofa's seat and arms. */
const SEAT = p(
  "M2.75 12.1a2 2 0 0 1 4 0v1.5h10.5v-1.5a2 2 0 0 1 4 0v3.75a1.75 1.75 0 0 1-1.75 1.75h-15a1.75 1.75 0 0 1-1.75-1.75z",
);
/** Half of a back as the solid drawing fills it: the sofa's cushion, the chair's side of the slat. */
const CUSHION = p("M5 6.85a3 3 0 0 1 3-2.5h2v6h-.3A5.25 5.25 0 0 0 5 6.85z");
const CHAIR_BACK = p("M6.75 9.9V5.25A2.25 2.25 0 0 1 9 3h1v6.9z");

// ── Public API ────────────────────────────
export const SofaIcon = /* @__PURE__ */ icon("sofa", {
  body: `${p("M5.5 10.25V7.6a3 3 0 0 1 3-3h7a3 3 0 0 1 3 3v2.65")}${SEAT}`,
  split: p("M12 4.6v9"),
  pieces: `${CUSHION}${mirrored(CUSHION)}${SEAT}`,
  bold: p("M5.5 17.6v1.9M18.5 17.6v1.9"),
});
export const ArmchairIcon = /* @__PURE__ */ icon("armchair", {
  body: `${p("M6.75 11.05V6a3 3 0 0 1 3-3h4.5a3 3 0 0 1 3 3v5.05")}${p("M4 12.5a1.75 1.75 0 0 1 3.5 0V14h9v-1.5a1.75 1.75 0 0 1 3.5 0v4.25a1.75 1.75 0 0 1-1.75 1.75H5.75A1.75 1.75 0 0 1 4 16.75z")}`,
  pieces: `${p("M6.5 7.8V6a3 3 0 0 1 3-3h5a3 3 0 0 1 3 3v1.8a4.75 4.75 0 0 0-3.67 2.95h-3.66A4.75 4.75 0 0 0 6.5 7.8z")}${p("M4 12.5a1.75 1.75 0 0 1 3.5 0V14h9v-1.5a1.75 1.75 0 0 1 3.5 0v4.25a1.75 1.75 0 0 1-1.75 1.75H5.75A1.75 1.75 0 0 1 4 16.75z")}`,
  bold: p("M7 18.5V21M17 18.5V21"),
});
export const ChairIcon = /* @__PURE__ */ icon("chair", {
  body: `${p("M6.75 12.5V5.25a2.25 2.25 0 0 1 2.25-2.25h6a2.25 2.25 0 0 1 2.25 2.25v7.25")}${r(5, 12.5, 14, 4, 1.5)}`,
  split: p("M12 3v9.5"),
  pieces: `${CHAIR_BACK}${mirrored(CHAIR_BACK)}${r(5, 12.9, 14, 3.6, 1.5)}`,
  bold: p("M7 16.5V21M17 16.5V21"),
});
export const BedIcon = /* @__PURE__ */ icon("bed", {
  body: p("M3 11.25h14.5a3.5 3.5 0 0 1 3.5 3.5v1.5H3z"),
  // As far out as the leg's heavier line.
  pieces: p("M3 11.25h14.85a3.5 3.5 0 0 1 3.5 3.5v1.5H3z"),
  // The pillow is filled: too small to stay open.
  bold: `${p("M3 4.5v15M21 16.25v3.25")}<g fill="currentColor">${r(7, 6.25, 4.5, 1, 0.5)}</g>`,
});
export const BathtubIcon = /* @__PURE__ */ icon("bathtub", {
  body: p("M3.5 12.5h17v1.75a5 5 0 0 1-5 5h-7a5 5 0 0 1-5-5z"),
  bold: p("M2.5 12.5h19M7.5 19.25 6.5 21M16.5 19.25l1 1.75M5.5 12.5V5.25a2.25 2.25 0 0 1 4.5 0v1"),
});
export const ShowerIcon = /* @__PURE__ */ icon("shower", {
  body: p("M9 12.25a5 5 0 0 1 10 0z"),
  bold: p("M5.25 21V7a4.25 4.25 0 0 1 8.5 0v.25M10.25 16v2.25M14 16v4.5M17.75 16v2.25"),
});
export const ToiletIcon = /* @__PURE__ */ icon("toilet", {
  body: `${p("M5 12V4.5A1.5 1.5 0 0 1 6.5 3h2A1.5 1.5 0 0 1 10 4.5V12")}${p("M5 12h14.5a7 7 0 0 1-4.75 6.6V21H7.5v-3.25A7 7 0 0 1 5 12z")}`,
  pieces: `${block(5, 3, 5, 5.75, [1.5, 1.5, 0.5, 0.5])}${p("M5 12h14.5a7 7 0 0 1-4.75 6.6V21H7.5v-3.25A7 7 0 0 1 5 12z")}`,
});
export const FaucetIcon = /* @__PURE__ */ icon("faucet", {
  body: p("M3.75 9.25H9.5v-1h4v1h2A5.25 5.25 0 0 1 20.75 14.5v1.25H16v-1a1.5 1.5 0 0 0-1.5-1.5H3.75z"),
  bold: `${p("M11.5 8.25V4M8 4h7M3.75 7.75v7")}${dot(18.4, 20, 1.75)}`,
});
export const LampIcon = /* @__PURE__ */ icon("lamp", {
  body: p("M8.5 3.25h7l3.25 8.5H5.25z"),
  bold: p("M12 11.75v9M8 20.75h8"),
});
export const LampDeskIcon = /* @__PURE__ */ icon("lamp-desk", {
  body: `<g transform="translate(13.25 4.85) rotate(-45)">${p("M-1 0h2L4.5 5.5h-9z")}</g>`,
  // As far out as the arm's heavier line.
  pieces: `<g transform="translate(13.25 4.85) rotate(-45)">${p("M-1-.375h2L4.5 5.5h-9z")}</g>`,
  bold: p("M4 20.1h9.5M8.75 20.1l-2.5-7.75 7-7.5"),
});
export const LampCeilingIcon = /* @__PURE__ */ icon("lamp-ceiling", {
  body: p("M3.5 15.5a8.5 8 0 0 1 17 0z"),
  // The bulb is filled: too small to stay open.
  bold: `${p("M12 7.5v-5M8.75 2.5h6.5")}<path fill="currentColor" d="M10.25 19.25h3.5a1.75 1.75 0 0 1-3.5 0z"/>`,
});
export const FridgeIcon = /* @__PURE__ */ icon("fridge", {
  body: r(5, 2.5, 14, 19, 3),
  split: p("M5 9.75h14"),
  pieces: `${block(5, 2.5, 14, 5.25, [3, 3, 0.5, 0.5])}${block(5, 11.75, 14, 9.75, [0.5, 0.5, 3, 3])}`,
  cut: p("M9 14v2.75"),
});
export const MicrowaveIcon = /* @__PURE__ */ icon("microwave", {
  body: r(2.75, 4.5, 18.5, 13, 3),
  hole: r(6.25, 8, 7.25, 6, 1),
  cut: `${dot(17.4, 8.75)}${dot(17.4, 13.25)}`,
  bold: p("M6.5 17.5v2M17.5 17.5v2"),
});
export const WashingMachineIcon = /* @__PURE__ */ icon("washing-machine", {
  body: r(4, 3, 16, 18, 3),
  hole: c(12, 14, 3.5),
  cut: `${dot(8, 6.75)}${p("M13.5 6.75H16")}`,
});
export const VacuumIcon = /* @__PURE__ */ icon("vacuum", {
  body: p("M2.75 18.5v-3a5.5 5.5 0 0 1 11 0v3a1.5 1.5 0 0 1-1.5 1.5h-8a1.5 1.5 0 0 1-1.5-1.5z"),
  cut: dot(8.25, 15.5, 1.75),
  bold: p("M8.25 10V6.75A3.75 3.75 0 0 1 12 3h1.25a3 3 0 0 1 2.9 2.25L19.5 19.5M17 20h5"),
});
export const AirConditionerIcon = /* @__PURE__ */ icon("air-conditioner", {
  body: r(2.75, 3.75, 18.5, 8.25, 3),
  cut: p("M7 8.5h10"),
  // The air spreads to both sides: straight up or wavy, it's a heater.
  bold: p("M7.75 15.5v1.25a3 3 0 0 1-3 3M12 15.5v5M16.25 15.5v1.25a3 3 0 0 0 3 3"),
});
export const FireplaceIcon = /* @__PURE__ */ icon("fireplace", {
  body: p("M4 20.25V4h16v16.25"),
  pieces: p("M4 20.25V4h16v16.25h-1.85V10a2 2 0 0 0-2-2h-8.3a2 2 0 0 0-2 2v10.25z"),
  // The flame is filled: too small to stay open.
  bold: `${p("M2.5 4h19M2.5 20.25h19")}<path fill="currentColor" d="M12.3 11.55c.1 1 1.55 1.7 1.55 3.1a1.85 1.85 0 0 1-3.7 0c0-.7.15-1.2.4-1.7.15.5.4.85.85 1.05-.05-.95.2-1.8.9-2.45z"/>`,
});
export const SoapIcon = /* @__PURE__ */ icon("soap", {
  body: `${r(3, 13, 18, 7.5, 3)}${c(9, 6.75, 2.75)}`,
  cut: p("M8.5 16.75h7"),
  bold: `${dot(15.5, 8.5, 1.75)}${dot(15, 3.75)}`,
});
export const ToothbrushIcon = /* @__PURE__ */ icon("toothbrush", {
  body: leaning(`${r(11.25, 1.5, 3.5, 22, 1.5)}${r(6.75, 2.5, 4.5, 7.5, 0.5)}`),
  pieces: leaning(`${r(11.8, 2.4, 3.25, 20.75, 1.5)}${r(6.05, 3.4, 2.75, 7.25, 0.5)}`),
});
export const ToiletPaperIcon = /* @__PURE__ */ icon("toilet-paper", {
  body: `${e(7.25, 9, 4, 5.5)}${p("M7.25 3.5h9.5c2.2 0 4 2.46 4 5.5v11.5h-9.5V9")}`,
  pieces: `${e(7.25, 9, 4, 5.5)}${p("M12.75 3.5h4c2.2 0 4 2.46 4 5.5v11.5h-9.5V17c2-1.6 3.35-4.5 3.35-8 0-2.1-.7-4-1.85-5.5z")}`,
  cut: dot(7.25, 9, 1.75),
});
export const BabyCarriageIcon = /* @__PURE__ */ icon("baby-carriage", {
  body: `${p("M4.5 10.25H21a6 6 0 0 1-6 6h-4.5a6 6 0 0 1-6-6z")}${p("M12.75 10.25V2.75A8.25 7.5 0 0 1 21 10.25")}`,
  // As far out as the handle's heavier line.
  pieces: `${p("M4.12 11.5H21a6 5.25 0 0 1-6 5h-4.88a6 5.25 0 0 1-6-5z")}${p("M12.75 7.75v-5a8.25 7 0 0 1 7.85 5z")}`,
  bold: `${p("M4.5 10.75V9.5A1.75 1.75 0 0 0 2.75 7.75")}${dot(9.25, 20.5, 1.75)}${dot(16.25, 20.5, 1.75)}`,
});
export const HangerIcon = /* @__PURE__ */ icon("hanger", {
  bold: p(
    "M9.5 6.35a2.5 2.5 0 1 1 3.75 2.15c-.85.5-1.25 1-1.25 1.85V11.6l8.6 5.6a1.5 1.5 0 0 1-.8 2.75H4.2a1.5 1.5 0 0 1-.8-2.75L12 11.6",
  ),
});
