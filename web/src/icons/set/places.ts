// Places icons: buildings, maps, ways around and travel.

// ── Dependencies ──────────────────────────
import { c, dot, icon, p, r } from "../icon";
import { block, cross, DISC, plus, SQUARE } from "../shapes";

// ── Constants ─────────────────────────────
const PIN = p("M12 21.5S4.75 16 4.75 9.9a7.25 7.25 0 0 1 14.5 0c0 6.1-7.25 11.6-7.25 11.6z");
const GROUND = p("M3 20.5h18");

// ── Public API ────────────────────────────
export const HomeIcon = /* @__PURE__ */ icon("home", {
  body: p(
    "M3.5 10.9a3 3 0 0 1 1.1-2.3l5.5-4.45a3 3 0 0 1 3.8 0l5.5 4.45a3 3 0 0 1 1.1 2.3v6.6a3 3 0 0 1-3 3h-11a3 3 0 0 1-3-3z",
  ),
  split: p("M9.5 20.5V16a1.5 1.5 0 0 1 1.5-1.5h2a1.5 1.5 0 0 1 1.5 1.5v4.5"),
  pieces: p(
    "M3.5 10.9a3 3 0 0 1 1.1-2.3l5.5-4.45a3 3 0 0 1 3.8 0l5.5 4.45a3 3 0 0 1 1.1 2.3v6.6a3 3 0 0 1-3 3H15v-4a1.5 1.5 0 0 0-1.5-1.5h-3A1.5 1.5 0 0 0 9 16.5v4H6.5a3 3 0 0 1-3-3z",
  ),
});
export const StoreIcon = /* @__PURE__ */ icon("store", {
  body: `${p("M5.5 3.5h13L21 9.25a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0z")}${p("M5 12.1v5.4a3 3 0 0 0 3 3h8a3 3 0 0 0 3-3v-5.4")}`,
  split: `${p("M4.3 11.72A3 3 0 0 0 9 9.25a3 3 0 0 0 6 0 3 3 0 0 0 4.7 2.47")}${p("M9.75 20.5V16h4.5v4.5")}`,
  pieces: `${p("M5.5 3.5h13l2.5 3a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0z")}${p("M5 13.5h14v4a3 3 0 0 1-3 3h-1v-3a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v3H8a3 3 0 0 1-3-3z")}`,
});
export const GlobeIcon = /* @__PURE__ */ icon("globe", {
  body: DISC,
  split: p("M3 12h18M12 3a11.65 11.65 0 0 1 0 18 11.65 11.65 0 0 1 0-18z"),
  pieces: `${p("M15.42 3.68A9 9 0 0 1 20.77 10H18.1a13.65 13.65 0 0 0-2.68-6.32zM15.42 20.32A9 9 0 0 0 20.77 14H18.1a13.65 13.65 0 0 1-2.68 6.32z")}${p("M8.58 3.68A9 9 0 0 0 3.23 10H5.9a13.65 13.65 0 0 1 2.68-6.32zM8.58 20.32A9 9 0 0 1 3.23 14H5.9a13.65 13.65 0 0 0 2.68 6.32z")}${p("M12 5.81A9.65 9.65 0 0 1 14.04 10H9.96A9.65 9.65 0 0 1 12 5.81zM12 18.19A9.65 9.65 0 0 0 14.04 14H9.96A9.65 9.65 0 0 0 12 18.19z")}`,
});
export const MapPinIcon = /* @__PURE__ */ icon("map-pin", {
  body: PIN,
  hole: c(12, 9.9, 2.5),
});
export const MapIcon = /* @__PURE__ */ icon("map", {
  body: p(
    "M3.5 7.25a1 1 0 0 1 .55-.9L9 4l6 3 4.05-2.05a1 1 0 0 1 1.45.9v10.9a1 1 0 0 1-.55.9L15 20l-6-3-4.05 2.05a1 1 0 0 1-1.45-.9z",
  ),
  split: p("M9 4v13M15 7v13"),
  // Whole in solid, the folds as slits: three pieces are columns when small.
  cut: p("M9 7.75v5.5M15 10.75v5.5"),
});
export const MapPinPlusIcon = /* @__PURE__ */ icon("map-pin-plus", { body: PIN, cut: plus(12, 9.9) });
export const MapPinCheckIcon = /* @__PURE__ */ icon("map-pin-check", { body: PIN, cut: p("m9 10 2.15 2.15L15.25 8") });
export const MapPinOffIcon = /* @__PURE__ */ icon("map-pin-off", { body: PIN, cut: cross(12, 9.9) });
export const RouteIcon = /* @__PURE__ */ icon("route", {
  body: `${c(6, 18.5, 2.5)}${c(18, 5.5, 2.5)}`,
  bold: p("M8.5 18.5h7.25a3.25 3.25 0 0 0 0-6.5h-7.5a3.25 3.25 0 0 1 0-6.5h7.25"),
});
export const CompassIcon = /* @__PURE__ */ icon("compass", {
  body: DISC,
  cut: '<path fill="currentColor" d="M15.75 8.25l-2.25 5.25-5.25 2.25 2.25-5.25z"/>',
});
export const NavigationIcon = /* @__PURE__ */ icon("navigation", {
  body: p("M11.05 3.6a1 1 0 0 1 1.9 0l6.3 15.2a1 1 0 0 1-1.35 1.3L12 17.5l-5.9 2.6a1 1 0 0 1-1.35-1.3z"),
});
export const SignpostIcon = /* @__PURE__ */ icon("signpost", {
  body: `${p("M6 3.5h10.5L20 6.25 16.5 9H6a1 1 0 0 1-1-1V4.5a1 1 0 0 1 1-1z")}${p("M18 12.5H7.5L4 15.25 7.5 18H18a1 1 0 0 0 1-1v-3.5a1 1 0 0 0-1-1z")}`,
  bold: p("M12 9v3.5M12 18v2.75"),
});
export const BuildingIcon = /* @__PURE__ */ icon("building", {
  body: p("M6 20.5V6a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3v14.5z"),
  cut: `${dot(10, 7.75)}${dot(14, 7.75)}${dot(10, 12)}${dot(14, 12)}${p("M12 16.5v4")}`,
  bold: GROUND,
});
export const BuildingsIcon = /* @__PURE__ */ icon("buildings", {
  body: `${p("M4 20.5V6a3 3 0 0 1 3-3h4a3 3 0 0 1 3 3v14.5z")}${p("M14 9.5h3.5a2.5 2.5 0 0 1 2.5 2.5v8.5h-6")}`,
  pieces: `${p("M4 20.5V6a3 3 0 0 1 3-3h2a3 3 0 0 1 3 3v14.5z")}${p("M16 9.5h1.5A2.5 2.5 0 0 1 20 12v8.5h-4z")}`,
  cut: `${dot(8, 8)}${dot(8, 12)}${dot(8, 16)}`,
  bold: GROUND,
});
export const FactoryIcon = /* @__PURE__ */ icon("factory", {
  body: p(
    "M3.5 19v-8.6a.75.75 0 0 1 1.15-.63l4.6 2.98V10.4a.75.75 0 0 1 1.15-.63L15 12.75V4.5a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1V19a1.5 1.5 0 0 1-1.5 1.5H5A1.5 1.5 0 0 1 3.5 19z",
  ),
  cut: p("M8 16.75h1.5M14.5 16.75H16"),
});
export const WarehouseIcon = /* @__PURE__ */ icon("warehouse", {
  body: p(
    "M3 19V9.75a2 2 0 0 1 1.15-1.8l7-3.25a2 2 0 0 1 1.7 0l7 3.25A2 2 0 0 1 21 9.75V19a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 19z",
  ),
  split: p("M7.5 20.5v-8h9v8M7.5 16.5h9"),
  pieces: `${p("M3 19V9.75a2 2 0 0 1 1.15-1.8l7-3.25a2 2 0 0 1 1.7 0l7 3.25A2 2 0 0 1 21 9.75V19a1.5 1.5 0 0 1-1.5 1.5H19V13a1.5 1.5 0 0 0-1.5-1.5h-11A1.5 1.5 0 0 0 5 13v7.5h-.5A1.5 1.5 0 0 1 3 19z")}${p("M8 14.75h8M8 19.25h8")}`,
});
export const HospitalIcon = /* @__PURE__ */ icon("hospital", {
  body: p("M3 20.5v-5a2 2 0 0 1 2-2h1v-8a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v8h1a2 2 0 0 1 2 2v5z"),
  split: p("M12 17v3.5"),
  pieces: p("M3 20.5v-5a2 2 0 0 1 2-2h1v-8a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v8h1a2 2 0 0 1 2 2v5h-7.25V17.5h-3.5v3z"),
  cut: p("M12 6.75v5.5M9.25 9.5h5.5"),
});
export const SchoolIcon = /* @__PURE__ */ icon("school", {
  body: p("M3 20.5v-6a2 2 0 0 1 2-2h2.5v-2L12 7.25l4.5 3.25v2H19a2 2 0 0 1 2 2v6z"),
  split: p("M12 17v3.5"),
  pieces: p("M3 20.5v-6a2 2 0 0 1 2-2h2.5v-2L12 7.25l4.5 3.25v2H19a2 2 0 0 1 2 2v6h-7.25V17.5h-3.5v3z"),
  cut: dot(12, 13, 1.75),
  bold: p("M12 7.25V2.75h4"),
});
export const BankIcon = /* @__PURE__ */ icon("bank", {
  body: p("M11.1 3.7a2 2 0 0 1 1.8 0l7.3 3.9a.75.75 0 0 1-.35 1.4H4.15a.75.75 0 0 1-.35-1.4z"),
  bold: `${p("M6 12.75v4M10 12.75v4M14 12.75v4M18 12.75v4")}${GROUND}`,
});
export const CastleIcon = /* @__PURE__ */ icon("castle", {
  body: p("M4 4.5h3v3.25h3.5V4.5h3v3.25H17V4.5h3V19a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 19z"),
  split: p("M9.25 20.5V16a2.75 2.75 0 0 1 5.5 0v4.5"),
  pieces: p(
    "M4 4.5h3v3.25h3.5V4.5h3v3.25H17V4.5h3V19a1.5 1.5 0 0 1-1.5 1.5H15.25V16a3.25 3.25 0 0 0-6.5 0v4.5H5.5A1.5 1.5 0 0 1 4 19z",
  ),
});
export const TentIcon = /* @__PURE__ */ icon("tent", {
  body: p("M11.15 4a1 1 0 0 1 1.7 0l8.2 14.5a1.35 1.35 0 0 1-1.2 2H4.15a1.35 1.35 0 0 1-1.2-2z"),
  split: p("M8 20.5l4-7.5 4 7.5"),
  pieces: `${p("M11.15 4a1 1 0 0 1 1.7 0l8.2 14.5a1.35 1.35 0 0 1-1.2 2H18L12.9 11a1 1 0 0 0-1.8 0L6 20.5H4.15a1.35 1.35 0 0 1-1.2-2z")}${p("M12 16.25l2.2 4.25H9.8z")}`,
});
export const LighthouseIcon = /* @__PURE__ */ icon("lighthouse", {
  body: `${p("M9.25 10.5h5.5l1.5 10h-8.5z")}${p("M9.25 10.5V6L12 3l2.75 3v4.5")}`,
  pieces: `${p("M9.1 12h5.8l1.35 8.5h-8.5z")}${p("M9.25 8V6L12 3l2.75 3v2z")}`,
  bold: p("M5.5 5.75 3 4.5M5.5 9.5 3 10.75M18.5 5.75 21 4.5M18.5 9.5l2.5 1.25M5 20.5h14"),
});
export const BridgeIcon = /* @__PURE__ */ icon("bridge", {
  bold: p(
    "M3 16.5h18M7.25 4.5v15.5M16.75 4.5v15.5M7.25 5.5c1.25 4.5 2.75 6.25 4.75 6.25s3.5-1.75 4.75-6.25M3 12c2-1 3.5-3.25 4.25-6.5M21 12c-2-1-3.5-3.25-4.25-6.5",
  ),
});
export const RoadIcon = /* @__PURE__ */ icon("road", {
  body: p(
    "M8.6 4.7a1.5 1.5 0 0 1 1.47-1.2h3.86a1.5 1.5 0 0 1 1.47 1.2l2.9 14a1.5 1.5 0 0 1-1.47 1.8H7.17a1.5 1.5 0 0 1-1.47-1.8z",
  ),
  cut: p("M12 7v1.25M12 11.5v1.25M12 16v.9"),
});
export const DoorIcon = /* @__PURE__ */ icon("door", {
  body: p("M6 20.5V6a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3v14.5z"),
  cut: dot(14, 12.5, 1.75),
  bold: GROUND,
});
export const DoorOpenIcon = /* @__PURE__ */ icon("door-open", {
  body: p("M5.5 6.1a1.5 1.5 0 0 1 1.1-1.45l5.6-1.6a1 1 0 0 1 1.3.95v16.5h-8z"),
  cut: dot(10, 12.5),
  bold: `${p("M13.5 5H16a2 2 0 0 1 2 2v13.5")}${GROUND}`,
});
export const WindowIcon = /* @__PURE__ */ icon("window", {
  body: p("M5 20.5V5a1.5 1.5 0 0 1 1.5-1.5h11A1.5 1.5 0 0 1 19 5v15.5z"),
  split: p("M12 3.5v17M5 12h14"),
  pieces: `${block(5, 3.5, 5.4, 6.9, [1.5, 0.5, 0.5, 0.5])}${block(13.6, 3.5, 5.4, 6.9, [0.5, 1.5, 0.5, 0.5])}${block(5, 13.6, 5.4, 6.9, [0.5, 0.5, 0.5, 0.5])}${block(13.6, 13.6, 5.4, 6.9, [0.5, 0.5, 0.5, 0.5])}`,
  bold: GROUND,
});
export const ElevatorIcon = /* @__PURE__ */ icon("elevator", {
  body: SQUARE,
  cut: '<path fill="currentColor" d="M8.5 10 7 14h3zM15.5 14 14 10h3z"/>',
});
export const SuitcaseIcon = /* @__PURE__ */ icon("suitcase", {
  body: r(5, 7, 14, 12.5, 3),
  cut: p("M9.5 11v4.5M14.5 11v4.5"),
  bold: p("M9 7V3h6v4M8 19.5v2M16 19.5v2"),
});
export const BriefcaseIcon = /* @__PURE__ */ icon("briefcase", {
  body: r(3, 7.5, 18, 13, 3),
  split: p("M3 13.5h18"),
  pieces: `${block(3, 7.5, 18, 4, [3, 3, 0.5, 0.5])}${block(3, 15.5, 18, 5, [0.5, 0.5, 3, 3])}`,
  bold: p("M8.5 7.5V5.5a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v2"),
});
export const BackpackIcon = /* @__PURE__ */ icon("backpack", {
  body: p("M5 13a7 7 0 0 1 14 0v5a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3z"),
  cut: `${p("M10.25 10.25h3.5")}${p("M8.5 14h7v2.25a1.5 1.5 0 0 1-1.5 1.5h-4a1.5 1.5 0 0 1-1.5-1.5z")}`,
  bold: p("M9 6.7V4a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 15 4v2.7"),
});
export const ParkingIcon = /* @__PURE__ */ icon("parking", {
  body: SQUARE,
  cut: p("M9.75 16.75v-9.5H13a3 3 0 0 1 0 6H9.75"),
});
export const GasPumpIcon = /* @__PURE__ */ icon("gas-pump", {
  body: p("M4.5 20.5V6a2.5 2.5 0 0 1 2.5-2.5h4.5A2.5 2.5 0 0 1 14 6v14.5z"),
  cut: '<path fill="currentColor" d="M8 7.5h2.5V9H8z"/>',
  bold: p("M2.75 20.5h13M14 12h1.25a1.5 1.5 0 0 1 1.5 1.5v3a1.9 1.9 0 0 0 3.75 0V8.75L17.25 5.5"),
});
export const IslandIcon = /* @__PURE__ */ icon("island", {
  body: p("M4.1 20.5a1 1 0 0 1-.8-1.6c1.8-2.4 5-3.9 8.7-3.9s6.9 1.5 8.7 3.9a1 1 0 0 1-.8 1.6z"),
  bold: p(
    "M12 15c.25-3 .75-5.5 1.75-7.75M13.75 7.25C12 5.25 9.25 5 7.25 7M13.75 7.25c-3 0-4.75 1.75-5 4.25M13.75 7.25c.5-2.5 3-4 5.5-3.25M13.75 7.25c2.5-.5 4.75.75 5.5 3.25",
  ),
});
export const TowerIcon = /* @__PURE__ */ icon("tower", {
  bold: p("M12 2.5v6.75M8.75 9.25h6.5M10.25 9.25C9.6 14 7.9 17.75 5 21M13.75 9.25C14.4 14 16.1 17.75 19 21M9 16h6"),
});
