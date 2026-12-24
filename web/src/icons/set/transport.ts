// Transport icons: vehicles, ships, aircraft and what's on the road. Road vehicles are seen from the side, with the same
// wheels; a bus and a train from the front, where they read better.

// ── Dependencies ──────────────────────────
import { c, dot, icon, p, r } from "../icon";
import { block, DISC } from "../shapes";

// ── Constants ─────────────────────────────
/** A wheel, a line in both drawings so its middle stays open. The body above it ends in an arch of the same size. */
const wheel = (x: number, radius = 2.5) => c(x, 20 - radius, radius);
const GROUND = p("M3 20.5h18");
/** An airplane from the side, flying right, its wing below; takeoff and landing tilt it. */
const PLANE = p("M3 6.25h1.75l2 3.25h12.4a2.1 2.1 0 0 1 0 4.2h-4.4l-4.4 3.8H8.1l1.9-3.8H6.75a2.5 2.5 0 0 1-2.2-1.3z");

// ── Public API ────────────────────────────
export const CarIcon = /* @__PURE__ */ icon("car", {
  body: p(
    "M4.5 17.5H4A1.5 1.5 0 0 1 2.5 16v-3a2.5 2.5 0 0 1 2.1-2.45L6.4 6.1A3 3 0 0 1 9.1 4.2h4.4a3 3 0 0 1 2.35 1.1l3.65 5.25A2.5 2.5 0 0 1 21.5 13v3a1.5 1.5 0 0 1-1.5 1.5h-.5a2.5 2.5 0 0 0-5 0h-5a2.5 2.5 0 0 0-5 0z",
  ),
  cut: p("M8.5 9.9h6.25"),
  bold: `${wheel(7)}${wheel(17)}`,
});
export const BusIcon = /* @__PURE__ */ icon("bus", {
  body: r(5.5, 2.75, 13, 16, 3),
  split: p("M5.5 11.25h13"),
  pieces: `${block(5.5, 2.75, 13, 6.5, [3, 3, 0.5, 0.5])}${block(5.5, 13.25, 13, 5.5, [0.5, 0.5, 3, 3])}`,
  cut: `${dot(9.25, 15.25)}${dot(14.75, 15.25)}`,
  bold: p("M8.25 18.75v2.5M15.75 18.75v2.5M2 7.25v3.25M22 7.25v3.25"),
});
export const TrainIcon = /* @__PURE__ */ icon("train", {
  body: p("M5 8.5A5.5 5.5 0 0 1 10.5 3h3A5.5 5.5 0 0 1 19 8.5v6a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3z"),
  split: p("M5 10h14"),
  pieces: `${p("M5 8A5.5 5.5 0 0 1 10.5 3h3A5.5 5.5 0 0 1 19 8z")}${block(5, 12, 14, 5.5, [0.5, 0.5, 3, 3])}`,
  cut: dot(12, 13.8),
  bold: p("M8.25 17.5 6 21M15.75 17.5 18 21"),
});
export const TruckIcon = /* @__PURE__ */ icon("truck", {
  body: p(
    "M4.5 17.5H4A1.5 1.5 0 0 1 2.5 16V6.5a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2V9h3.7a2 2 0 0 1 1.65.85l2.3 3.2a2 2 0 0 1 .35 1.15V16a1.5 1.5 0 0 1-1.5 1.5 2.5 2.5 0 0 0-5 0H9.5a2.5 2.5 0 0 0-5 0z",
  ),
  split: p("M13.5 9v8.5"),
  pieces: `${p("M4.5 17.5H4A1.5 1.5 0 0 1 2.5 16V6.5a2 2 0 0 1 2-2h5a2 2 0 0 1 2 2v11h-2a2.5 2.5 0 0 0-5 0z")}${p("M15.5 9h1.7a2 2 0 0 1 1.65.85l2.3 3.2a2 2 0 0 1 .35 1.15V16a1.5 1.5 0 0 1-1.5 1.5 2.5 2.5 0 0 0-4.5-1.5z")}`,
  bold: `${wheel(7)}${wheel(17.5)}`,
});
export const TractorIcon = /* @__PURE__ */ icon("tractor", {
  // Its back wheel is the only one of another size: without it, this is a car.
  body: p(
    "M6.5 11.1V5a1 1 0 0 1 1-1h5a1 1 0 0 1 1 .85l.8 5.15h4.2a2 2 0 0 1 2 2v5.5a2.5 2.5 0 0 0-5 0h-3.96a4.5 4.5 0 0 0-5.04-6.4z",
  ),
  // As far out as the front wheel's heavier line.
  pieces: p(
    "M6.5 11.1V5a1 1 0 0 1 1-1h5a1 1 0 0 1 1 .85l.8 5.15h4.58a2 2 0 0 1 2 2v5.5a2.5 2.5 0 0 0-5.38 0h-3.96a4.5 4.5 0 0 0-5.04-6.4z",
  ),
  bold: `${wheel(7.5, 4.5)}${wheel(18)}${dot(7.5, 15.5)}${p("M17.5 10V6.25")}`,
});
export const ForkliftIcon = /* @__PURE__ */ icon("forklift", {
  body: p("M3 17.5a1 1 0 0 1-1-1V13a2 2 0 0 1 2-2h10a1.5 1.5 0 0 1 1.5 1.5v5a2.5 2.5 0 0 0-5 0H8a2.5 2.5 0 0 0-5 0z"),
  // As far out as the front wheel's heavier line.
  pieces: p(
    "M3 17.5a1 1 0 0 1-1-1V13a2 2 0 0 1 2-2h10.38a1.5 1.5 0 0 1 1.5 1.5v5a2.5 2.5 0 0 0-5.38 0H8a2.5 2.5 0 0 0-5 0z",
  ),
  bold: `${wheel(5.5)}${wheel(13)}${p("M5.5 11V4.5H10a1.5 1.5 0 0 1 1.4.95L13.6 11M19.25 3.5v16.25H22")}`,
});
export const BicycleIcon = /* @__PURE__ */ icon("bicycle", {
  // The fork and the stay end short of the wheels' middles, which keeps them open in the boldest drawing.
  bold: `${wheel(5.5, 3.5)}${wheel(18.5, 3.5)}${p("M5.85 16.5h5.4L15 9.25H8.75l2.5 7.25M8.75 9.25 7.8 6.5M6.3 6.5h3M18.38 16.15 14.25 4.5H17")}`,
});
export const MotorcycleIcon = /* @__PURE__ */ icon("motorcycle", {
  body: p("M2.75 9h7.5l2.25-1.75h4.3L17.49 11l-3.24 5.5H9.5A5 5 0 0 0 5 11.5z"),
  bold: `${wheel(5.5, 3.5)}${wheel(18.5, 3.5)}${p("M14 4.25h2.25l2.19 11.9")}`,
});
export const ScooterIcon = /* @__PURE__ */ icon("scooter", {
  bold: `${wheel(5.5)}${wheel(18.5)}${p("M8 17.5h3.5a5.75 5.75 0 0 1 5.7-5.75M18.5 15 16 4h-3.75")}`,
});
export const AirplaneIcon = /* @__PURE__ */ icon("airplane", {
  body: p(
    "M12 2.5a2 2 0 0 1 2 2v4.75l7 4.25a1 1 0 0 1 .5.85v1.9L14 14v4.25L16.25 20v1.5L12 20.25 7.75 21.5V20L10 18.25V14l-7.5 2.25v-1.9a1 1 0 0 1 .5-.85l7-4.25V4.5a2 2 0 0 1 2-2z",
  ),
});
export const AirplaneTakeoffIcon = /* @__PURE__ */ icon("airplane-takeoff", {
  body: `<g transform="translate(.2 -2.75) rotate(-20 12 10)">${PLANE}</g>`,
  bold: GROUND,
});
export const AirplaneLandingIcon = /* @__PURE__ */ icon("airplane-landing", {
  body: `<g transform="translate(.5 -1.2) rotate(17 12 10)">${PLANE}</g>`,
  bold: GROUND,
});
export const HelicopterIcon = /* @__PURE__ */ icon("helicopter", {
  body: p("M10 7.75h4a7.25 7.25 0 0 1 7.25 7.25 1.5 1.5 0 0 1-1.5 1.5H12a4 4 0 0 1-3.6-2.3L7.25 11.75z"),
  cut: '<path fill="currentColor" d="M14.25 11.25c1.4.15 2.3.75 2.9 1.75h-2.9z"/>',
  bold: p("M5 3.75h14M12 3.75v4M7.25 11.75H2.75M2.75 9v5.5M8.5 20.5h12M12.5 16.5v4M17.5 16.5v4"),
});
export const ShipIcon = /* @__PURE__ */ icon("ship", {
  body: `${p("M3 14h18l-2.35 5a2.5 2.5 0 0 1-2.25 1.5H7.6A2.5 2.5 0 0 1 5.35 19z")}${p("M6.5 14V8.5A1.5 1.5 0 0 1 8 7h8a1.5 1.5 0 0 1 1.5 1.5V14")}`,
  pieces: `${p("M3 14h18l-2.35 5a2.5 2.5 0 0 1-2.25 1.5H7.6A2.5 2.5 0 0 1 5.35 19z")}${block(6.5, 7, 11, 3.25, [1.5, 1.5, 0.5, 0.5])}`,
  bold: p("M12 7V3.25"),
});
export const SailboatIcon = /* @__PURE__ */ icon("sailboat", {
  body: `${p("M10.25 3v10.5h-6.5z")}${p("M14.25 6c3.25 1.25 5.25 3.9 5.75 7.5h-5.75z")}${p("M3 17h18l-1.05 2.4a2.5 2.5 0 0 1-2.3 1.5H6.35a2.5 2.5 0 0 1-2.3-1.5z")}`,
});
export const SubmarineIcon = /* @__PURE__ */ icon("submarine", {
  body: p("M9.75 10.5v-2a1.5 1.5 0 0 1 1.5-1.5h2.5a1.5 1.5 0 0 1 1.5 1.5v2h1.25a5 5 0 0 1 0 10H9.75a5 5 0 0 1 0-10z"),
  cut: `${dot(10.5, 15.5, 1.75)}${dot(16.25, 15.5, 1.75)}`,
  bold: p("M12.5 7V3.5h3M4.75 15.5h-2M2.75 12.25v6.5"),
});
export const CableCarIcon = /* @__PURE__ */ icon("cable-car", {
  body: r(4.5, 9, 15, 11.75, 3),
  split: p("M4.5 15h15"),
  pieces: `${block(4.5, 9, 15, 4, [3, 3, 0.5, 0.5])}${block(4.5, 17, 15, 3.75, [0.5, 0.5, 3, 3])}`,
  bold: p("M3 5.25 21 2.75M12 4v5"),
});
export const TrafficLightIcon = /* @__PURE__ */ icon("traffic-light", {
  body: r(7, 2.5, 10, 19, 3),
  cut: `${dot(12, 7, 1.75)}${dot(12, 12, 1.75)}${dot(12, 17, 1.75)}`,
  // The shades are filled: too small to stay open.
  bold: '<path fill="currentColor" d="M7 5.75H4L7 9zM17 5.75h3L17 9zM7 12.75H4L7 16zM17 12.75h3L17 16z"/>',
});
export const TrafficConeIcon = /* @__PURE__ */ icon("traffic-cone", {
  body: p("M10.6 3.9a1.5 1.5 0 0 1 2.8 0L18 20.5H6z"),
  split: p("M8.98 9.75h6.04M7.8 14h8.4"),
  pieces: `${p("M10.6 3.9a1.5 1.5 0 0 1 2.8 0l1.27 4.6H9.33z")}${p("M8.17 12.75h7.66L18 20.5H6z")}`,
  bold: GROUND,
});
export const SteeringWheelIcon = /* @__PURE__ */ icon("steering-wheel", {
  body: c(12, 12, 2.5),
  bold: `${DISC}${p("M9.5 11.5 3.1 10.75M14.5 11.5l6.4-.75M12 14.5V21")}`,
});
export const AnchorIcon = /* @__PURE__ */ icon("anchor", {
  bold: `${c(12, 5.25, 2.5)}${p("M12 7.75V21M8.25 11.75h7.5M6.5 13.5H3.75a8.25 7.5 0 0 0 16.5 0H17.5")}`,
});
export const LifeBuoyIcon = /* @__PURE__ */ icon("life-buoy", {
  body: `${DISC}${c(12, 12, 4)}`,
  split: p("M14.83 14.83l3.53 3.53M9.17 14.83l-3.53 3.53M9.17 9.17 5.64 5.64M14.83 9.17l3.53-3.53"),
  pieces: p(
    "M19.48 6.99a9 9 0 0 1 0 10.02l-3.7-3.7a4 4 0 0 0 0-2.62zM17.01 19.48a9 9 0 0 1-10.02 0l3.7-3.7a4 4 0 0 0 2.62 0zM4.52 17.01a9 9 0 0 1 0-10.02l3.7 3.7a4 4 0 0 0 0 2.62zM6.99 4.52a9 9 0 0 1 10.02 0l-3.7 3.7a4 4 0 0 0-2.62 0z",
  ),
});
export const UfoIcon = /* @__PURE__ */ icon("ufo", {
  body: `${p("M12 11.5c5 0 9.25 1.75 9.25 4s-4.25 4-9.25 4-9.25-1.75-9.25-4 4.25-4 9.25-4z")}${p("M7.25 12.1V9.25a4.75 4.75 0 0 1 9.5 0v2.85")}`,
  pieces: `${p("M12 11.75c5 0 9.25 1.65 9.25 3.85s-4.25 3.9-9.25 3.9-9.25-1.65-9.25-3.9 4.25-3.85 9.25-3.85z")}${p("M7.4 7.75a4.75 4.75 0 0 1 9.2 0z")}`,
  cut: `${dot(8, 15.5)}${dot(12, 15.5)}${dot(16, 15.5)}`,
});
export const HotAirBalloonIcon = /* @__PURE__ */ icon("hot-air-balloon", {
  body: p(
    "M12 2.25A7.5 7.5 0 0 1 19.5 9.6c0 2.6-2.25 4.4-4.75 6.15h-5.5C6.75 14 4.5 12.2 4.5 9.6A7.5 7.5 0 0 1 12 2.25z",
  ),
  split: p("M10.75 2.4C8.75 5.25 8.75 12 10.75 15.6M13.25 2.4c2 2.85 2 9.6 0 13.2"),
  pieces: p(
    "M6.7 4.45C5.35 5.75 4.5 7.55 4.5 9.6c0 2.2 1.6 3.85 3.5 5.3-1.35-3.4-1.8-7.1-1.3-10.45zM17.3 4.45c1.35 1.3 2.2 3.1 2.2 5.15 0 2.2-1.6 3.85-3.5 5.3 1.35-3.4 1.8-7.1 1.3-10.45zM10.8 2.5h2.4c1.15 3.6.85 9.2-.85 13h-.7c-1.7-3.8-2-9.4-.85-13z",
  ),
  // The basket is filled: too small to stay open.
  bold: '<path fill="currentColor" d="M10 19.75h4V21h-4z"/>',
});
export const ParachuteIcon = /* @__PURE__ */ icon("parachute", {
  body: p(
    "M12 2.75a9 8.5 0 0 1 9 8.5c-1.5-1.25-4.5-1.25-6 0-1.5-1.25-4.5-1.25-6 0-1.5-1.25-4.5-1.25-6 0a9 8.5 0 0 1 9-8.5z",
  ),
  bold: `${p("M3.7 11.9 12 20l8.3-8.1")}${dot(12, 19.75, 1.75)}`,
});
