// Weather icons: sun, moon, clouds and what falls from them, temperature and water.

// ── Dependencies ──────────────────────────
import { c, dot, icon, p } from "../icon";
import { CLOUD, cross } from "../shapes";

// ── Constants ─────────────────────────────
/** The cloud a little smaller and higher, with room below it. */
const CLOUD_HIGH = p("M7.73 14.4h9a3.83 3.83 0 0 0 .85-7.56 5.31 5.31 0 0 0-10.53-.36 4.01 4.01 0 0 0 .67 7.92z");
/** The cloud smaller, at the lower left, with room for the sun or the moon at the upper right. */
const CLOUD_LOW = p("M5.14 21h6.8a2.9 2.9 0 0 0 .65-5.72 4.02 4.02 0 0 0-7.96-.27 3.03 3.03 0 0 0 .51 5.99z");
/** A small star with four points at a place, filled: too small to stay open. */
const twinkle = (x: number, y: number) =>
  `<path fill="currentColor" d="M${x} ${y - 3}c.35 2 1 2.65 3 3-2 .35-2.65 1-3 3-.35-2-1-2.65-3-3 2-.35 2.65-1 3-3z"/>`;
const HORIZON = p("M3 20.75h18M2.5 17h1.25M20.25 17h1.25");
const HALF_SUN = p("M7.5 17a4.5 4.5 0 0 1 9 0z");

// ── Public API ────────────────────────────
export const SunIcon = /* @__PURE__ */ icon("sun", {
  body: c(12, 12, 4),
  bold: p(
    "M12 2.5V4M12 20v1.5M2.5 12H4M20 12h1.5M5.28 5.28l1.06 1.06M17.66 17.66l1.06 1.06M5.28 18.72l1.06-1.06M17.66 6.34l1.06-1.06",
  ),
});
export const MoonIcon = /* @__PURE__ */ icon("moon", { body: p("M20.5 14.4A9 9 0 0 1 9.6 3.5a9 9 0 1 0 10.9 10.9z") });
export const CloudIcon = /* @__PURE__ */ icon("cloud", { body: CLOUD });
export const ThermometerIcon = /* @__PURE__ */ icon("thermometer", {
  body: p("M9.5 12.75V5a2.5 2.5 0 0 1 5 0v7.75a4.75 4.75 0 1 1-5 0z"),
  cut: dot(12, 16.75, 1.75),
});
export const DropletIcon = /* @__PURE__ */ icon("droplet", {
  body: p("M12 3c3.9 4.2 6.75 7.6 6.75 11.25a6.75 6.75 0 0 1-13.5 0C5.25 10.6 8.1 7.2 12 3z"),
  cut: p("M15 14.5a3 3 0 0 1-2.5 2.75"),
});
export const CloudRainIcon = /* @__PURE__ */ icon("cloud-rain", {
  body: CLOUD_HIGH,
  bold: p("m8.25 18.5-1 2.75M12.75 18.5l-1 2.75M17.25 18.5l-1 2.75"),
});
export const CloudSnowIcon = /* @__PURE__ */ icon("cloud-snow", {
  body: CLOUD_HIGH,
  bold: `${dot(7, 18.75, 1.75)}${dot(12, 20.75, 1.75)}${dot(17, 18.75, 1.75)}`,
});
export const CloudLightningIcon = /* @__PURE__ */ icon("cloud-lightning", {
  // Inside the cloud: below it there's only room for a bolt that closes up.
  body: CLOUD,
  cut: '<path fill="currentColor" d="M12.5 9l-3 3.75h2.25l-.35 3L14.5 12h-2.3z"/>',
});
export const CloudSunIcon = /* @__PURE__ */ icon("cloud-sun", {
  body: CLOUD_LOW,
  // The sun is filled: with rays there's no room for an open one.
  bold: `<circle fill="currentColor" cx="16.25" cy="8.25" r="1.5"/>${p("M16.25 3v-.5M21.5 8.25h.5M19.96 4.54l.35-.35M12.54 4.54l-.35-.35M19.96 11.96l.35.35M11 8.25h-.5")}`,
});
export const CloudMoonIcon = /* @__PURE__ */ icon("cloud-moon", {
  body: `${CLOUD_LOW}${p("M21.75 8a4.25 4.25 0 0 1-5.5-5.5 4.5 4.5 0 1 0 5.5 5.5z")}`,
});
export const CloudFogIcon = /* @__PURE__ */ icon("cloud-fog", { body: CLOUD_HIGH, bold: p("M5 18.1h14M8.5 21.85h7") });
export const CloudsIcon = /* @__PURE__ */ icon("clouds", {
  body: p("M5.65 21h8a3.4 3.4 0 0 0 .76-6.72 4.72 4.72 0 0 0-9.36-.32A3.56 3.56 0 0 0 5.65 21z"),
  bold: p("M9.25 5.9a4.9 4.9 0 0 1 9.5 1.85 3.85 3.85 0 0 1 1.1 7"),
});
export const WindIcon = /* @__PURE__ */ icon("wind", {
  bold: p(
    "M3 8.75h6.25a2.75 2.75 0 1 0-2.6-3.65M3 12.5h14.75a2.75 2.75 0 1 0-2.6-3.65M3 16.25h9a2.5 2.5 0 1 1-2.35 3.35",
  ),
});
export const TornadoIcon = /* @__PURE__ */ icon("tornado", {
  bold: p("M3.5 3.75h17M4.5 8h12.5M8.5 12.25h10M11 16.5h5.5M10 20.75h2.5"),
});
export const SnowflakeIcon = /* @__PURE__ */ icon("snowflake", {
  bold: [0, 60, 120, 180, 240, 300]
    .map((turn) => `<g transform="rotate(${turn} 12 12)">${p("M12 12V2.75M9.75 4.5 12 6.75l2.25-2.25")}</g>`)
    .join(""),
});
export const UmbrellaIcon = /* @__PURE__ */ icon("umbrella", {
  body: p("M12 3a9 9 0 0 1 9 9H3a9 9 0 0 1 9-9z"),
  bold: p("M12 12v6.75a2.25 2.25 0 0 0 4.5 0"),
});
export const RainbowIcon = /* @__PURE__ */ icon("rainbow", {
  bold: p("M2.5 17.5V16a9.5 9.5 0 0 1 19 0v1.5M6.25 17.5V16a5.75 5.75 0 0 1 11.5 0v1.5M10 17.5V16a2 2 0 0 1 4 0v1.5"),
});
export const SunriseIcon = /* @__PURE__ */ icon("sunrise", {
  body: HALF_SUN,
  bold: `${HORIZON}${p("M12 9V2.75M8.5 6.25 12 2.75l3.5 3.5")}`,
});
export const SunsetIcon = /* @__PURE__ */ icon("sunset", {
  body: HALF_SUN,
  bold: `${HORIZON}${p("M12 2.75V9M8.5 5.5 12 9l3.5-3.5")}`,
});
export const SunDimIcon = /* @__PURE__ */ icon("sun-dim", {
  body: c(12, 12, 4),
  bold: `${dot(20.5, 12)}${dot(18.01, 18.01)}${dot(12, 20.5)}${dot(5.99, 18.01)}${dot(3.5, 12)}${dot(5.99, 5.99)}${dot(12, 3.5)}${dot(18.01, 5.99)}`,
});
export const MoonStarsIcon = /* @__PURE__ */ icon("moon-stars", {
  body: p("M20.5 14.4A9 9 0 0 1 9.6 3.5a9 9 0 1 0 10.9 10.9z"),
  bold: `${twinkle(16.75, 6)}${dot(20.75, 9.75)}`,
});
export const DropletsIcon = /* @__PURE__ */ icon("droplets", {
  body: `${p("M8.36 8.04c2.81 3.02 4.86 5.47 4.86 8.1a4.86 4.86 0 0 1-9.72 0c0-2.63 2.05-5.08 4.86-8.1z")}${p("M17.13 2.75c1.95 2.1 3.37 3.8 3.37 5.63a3.38 3.38 0 0 1-6.75 0c0-1.83 1.43-3.53 3.38-5.63z")}`,
});
export const DropletOffIcon = /* @__PURE__ */ icon("droplet-off", {
  // A cross, not the strike, at the lower right: the drop is opened 7.2 around it.
  body: p("M11.27 19.78a6.55 6.55 0 0 1-8.17-6.35c0-3.54 2.77-6.84 6.55-10.91 3.25 3.5 5.75 6.43 6.39 9.43"),
  pieces: p(
    "M11.27 19.78a6.55 6.55 0 0 1-8.17-6.35c0-3.54 2.77-6.84 6.55-10.91 3.25 3.5 5.75 6.43 6.39 9.43a7.2 7.2 0 0 0-4.77 7.83z",
  ),
  bold: cross(18.4, 18.75),
});
export const CometIcon = /* @__PURE__ */ icon("comet", {
  body: c(8.25, 15.75, 5),
  bold: p("m8 7.25 4-4M14.5 9.5l6-6M16.75 16l4-4"),
});
export const WavesIcon = /* @__PURE__ */ icon("waves", {
  bold: [6, 11, 16]
    .map((y) => p(`M3 ${y}c2.25 0 2.25 2 4.5 2S9.75 ${y} 12 ${y}s2.25 2 4.5 2S18.75 ${y} 21 ${y}`))
    .join(""),
});
