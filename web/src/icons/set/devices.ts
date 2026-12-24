// Devices icons: screens, input, servers, chips and other hardware.

// ── Dependencies ──────────────────────────
import { c, dot, icon, p, r } from "../icon";
import { cross, leaning, SCREEN, SQUARE, STAND } from "../shapes";

// ── Constants ─────────────────────────────
const CHIP = r(5.5, 5.5, 13, 13, 3);
const PINS = p("M9 2.5v3M15 2.5v3M9 18.5v3M15 18.5v3M2.5 9h3M2.5 15h3M18.5 9h3M18.5 15h3");
const BATTERY = r(2.25, 6, 15.75, 12, 3);
/** A battery holding this much, from 0 to 8.25. The case stays open in the solid drawing too, or a low one would look
 *  full. */
const charged = (level: number) => ({
  bold: `${BATTERY}${p("M21.75 10.25v3.5")}<g fill="currentColor">${r(6, 10, level, 4, 0.5)}</g>`,
});
/** The fan's three blades, from the one on top. */
const blades = (blade: string) =>
  [0, 120, 240].map((turn) => `<g transform="rotate(${turn} 12 13)">${p(blade)}</g>`).join("");
const PHONE = r(6, 2.5, 12, 19, 3);

// ── Public API ────────────────────────────
export const MonitorIcon = /* @__PURE__ */ icon("monitor", { body: SCREEN, bold: STAND });
export const SmartphoneIcon = /* @__PURE__ */ icon("smartphone", { body: PHONE, cut: p("M10.75 17.5h2.5") });
export const KeyboardIcon = /* @__PURE__ */ icon("keyboard", {
  body: r(2.5, 5.5, 19, 13, 3),
  cut: `${dot(7.5, 9.75)}${dot(12, 9.75)}${dot(16.5, 9.75)}${p("M8.5 14.25h7")}`,
});
export const CursorIcon = /* @__PURE__ */ icon("cursor", {
  body: p("m4.6 6.1 4.3 12.3c.35 1 1.75 1 2.1 0l1.9-5.5 5.5-1.9c1-.35 1-1.75 0-2.1L6.1 4.6a1.15 1.15 0 0 0-1.5 1.5z"),
  bold: p("m14 14 6 6"),
});
export const ServerIcon = /* @__PURE__ */ icon("server", {
  body: `${r(3.5, 3.5, 17, 6.75, 1.5)}${r(3.5, 13.75, 17, 6.75, 1.5)}`,
  cut: `${dot(16.5, 6.875)}${dot(16.5, 17.125)}${p("M7.5 6.875h4M7.5 17.125h4")}`,
});
export const ChipIcon = /* @__PURE__ */ icon("chip", {
  body: CHIP,
  hole: r(9.5, 9.5, 5, 5, 1),
  bold: PINS,
});
export const ChipDownIcon = /* @__PURE__ */ icon("chip-down", {
  body: CHIP,
  cut: p("M12 8.75v6.5M9.25 12.5 12 15.25l2.75-2.75"),
  bold: PINS,
});
export const GamepadIcon = /* @__PURE__ */ icon("gamepad", {
  body: p(
    "M8 6h8a5 5 0 0 1 4.9 4.1l.85 4.9a2.8 2.8 0 0 1-4.8 2.4L15 15.5H9l-1.95 1.9a2.8 2.8 0 0 1-4.8-2.4l.85-4.9A5 5 0 0 1 8 6z",
  ),
  cut: `${p("M8.25 9.25v3M6.75 10.75h3")}${dot(14, 12)}${dot(16.75, 9.6)}`,
});
export const RobotIcon = /* @__PURE__ */ icon("robot", {
  body: r(4.5, 8, 15, 12.5, 3),
  cut: `${dot(9, 12.5)}${dot(15, 12.5)}${p("M10 16.5h4")}`,
  bold: `${p("M12 8V4.5M2.25 14.25H4.5M19.5 14.25h2.25")}${dot(12, 3.5, 1.75)}`,
});
export const PlugIcon = /* @__PURE__ */ icon("plug", {
  body: p("M6.5 10A1.5 1.5 0 0 1 8 8.5h8a1.5 1.5 0 0 1 1.5 1.5v1.5a5.5 5.5 0 0 1-11 0z"),
  bold: p("M9 3v5.5M15 3v5.5M12 17v4"),
});
export const LaptopIcon = /* @__PURE__ */ icon("laptop", { body: r(4.5, 4.5, 15, 11.5, 3), bold: p("M2.5 19.75h19") });
export const TabletIcon = /* @__PURE__ */ icon("tablet", { body: r(4, 2.75, 16, 18.5, 3), cut: dot(12, 17.25, 1.75) });
export const WatchIcon = /* @__PURE__ */ icon("watch", {
  body: `${r(6, 6, 12, 12, 3)}${p("M8.75 6 9.4 3.3a1 1 0 0 1 1-.8h3.2a1 1 0 0 1 1 .8L15.25 6M8.75 18l.65 2.7a1 1 0 0 0 1 .8h3.2a1 1 0 0 0 1-.8l.65-2.7")}`,
  cut: p("M12 9.75V12l1.5 1.25"),
});
export const TvIcon = /* @__PURE__ */ icon("tv", {
  body: r(3, 7.5, 18, 12.5, 3),
  bold: p("M7.75 3.25 12 7.5l4.25-4.25"),
});
export const DesktopTowerIcon = /* @__PURE__ */ icon("desktop-tower", {
  body: r(6, 3, 12, 18, 3),
  cut: `${p("M10 7.25h4M10 11h4")}${dot(12, 16.75, 1.75)}`,
});
export const PrinterIcon = /* @__PURE__ */ icon("printer", {
  body: `${p("M7 8.5V4.5a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v4")}${p("M7 17.5H6a3 3 0 0 1-3-3v-3a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v3a3 3 0 0 1-3 3h-1")}${r(7, 14, 10, 7, 1)}`,
  pieces: `${r(7, 3, 10, 3, 1)}${p("M6 9h12a3 3 0 0 1 3 3v2.5a3 3 0 0 1-1.5 2.6V14a2 2 0 0 0-2-2h-11a2 2 0 0 0-2 2v3.1A3 3 0 0 1 3 14.5V12a3 3 0 0 1 3-3z")}${r(7.5, 15, 9, 6, 1)}`,
});
export const MouseIcon = /* @__PURE__ */ icon("mouse", {
  body: p("M12 2.5a6 6 0 0 1 6 6v7a6 6 0 0 1-12 0v-7a6 6 0 0 1 6-6z"),
  cut: p("M12 6.75V10"),
});
export const WebcamIcon = /* @__PURE__ */ icon("webcam", {
  body: c(12, 10, 7),
  hole: c(12, 10, 2.5),
  bold: p("M12 17v3.5M7 20.5h10"),
});
export const RouterIcon = /* @__PURE__ */ icon("router", {
  body: r(3, 13, 18, 7.5, 3),
  cut: `${dot(7.5, 16.75)}${p("M12 16.75h4.5")}`,
  bold: p("M8 13 5.5 4M16 13l2.5-9"),
});
export const BatteryIcon = /* @__PURE__ */ icon("battery", { body: BATTERY, bold: p("M21.75 10.25v3.5") });
export const BatteryLowIcon = /* @__PURE__ */ icon("battery-low", charged(0.75));
export const BatteryMediumIcon = /* @__PURE__ */ icon("battery-medium", charged(4));
export const BatteryFullIcon = /* @__PURE__ */ icon("battery-full", charged(8.25));
export const BatteryChargingIcon = /* @__PURE__ */ icon("battery-charging", {
  // Open around the bolt, and the same in the solid drawing, like the other levels.
  bold: p(
    "M5.25 18a3 3 0 0 1-3-3V9a3 3 0 0 1 3-3h1M15 6a3 3 0 0 1 3 3v6a3 3 0 0 1-3 3h-1M21.75 10.25v3.5M11 6.25 7.5 12h5.25L9.25 17.75",
  ),
});
export const MemoryIcon = /* @__PURE__ */ icon("memory", {
  body: r(2.5, 5.75, 19, 9.5, 1.5),
  cut: p("M7 9v3M12 9v3M17 9v3"),
  bold: p("M6 15.25v3M10 15.25v3M14 15.25v3M18 15.25v3"),
});
export const GraphicsCardIcon = /* @__PURE__ */ icon("graphics-card", {
  body: r(3.5, 5.75, 17.5, 11.5, 1.5),
  hole: c(13.5, 11.5, 2.5),
  bold: p("M3.5 3.25V20.5M9 17.25V20M13 17.25V20"),
});
export const UsbIcon = /* @__PURE__ */ icon("usb", {
  bold: `${dot(12, 20, 1.75)}${dot(5.25, 10, 1.75)}${p("M12 20V3M9.25 5.75 12 3l2.75 2.75M12 17.25l-5.4-2.6a2.4 2.4 0 0 1-1.35-2.15V10M12 14.25l5.4-2.6a2.4 2.4 0 0 0 1.35-2.15V9")}<path fill="currentColor" d="M17.75 7.5h2v2h-2z"/>`,
});
export const CableIcon = /* @__PURE__ */ icon("cable", {
  body: `${r(3.75, 15, 5.5, 5.5, 1.5)}${r(14.75, 3.5, 5.5, 5.5, 1.5)}`,
  bold: p("M6.5 15V6.25a2.75 2.75 0 0 1 5.5 0v11.5a2.75 2.75 0 0 0 5.5 0V9"),
});
export const PlugOffIcon = /* @__PURE__ */ icon("plug-off", {
  body: p("M2.75 9.5a1.5 1.5 0 0 1 1.5-1.5h7a1.5 1.5 0 0 1 1.5 1.5v1.25a5 5 0 0 1-10 0z"),
  bold: `${p("M5.25 2.75V8M10.25 2.75V8M7.75 15.75v4.75")}${cross(18.75, 18.5)}`,
});
export const PlugsConnectedIcon = /* @__PURE__ */ icon("plugs-connected", {
  body: leaning(`${p("M7.5 10.25V9.5a4.5 4.5 0 0 1 9 0v.75z")}${p("M7.5 13.75v.75a4.5 4.5 0 0 0 9 0v-.75z")}`),
  bold: leaning(p("M12 5V.5M12 19v4.5")),
});
export const OutletIcon = /* @__PURE__ */ icon("outlet", {
  body: SQUARE,
  cut: `${p("M9 8.5v3M15 8.5v3")}${dot(12, 15.75, 1.75)}`,
});
export const JoystickIcon = /* @__PURE__ */ icon("joystick", {
  body: `${r(3.5, 14, 17, 6.75, 1.5)}${c(12, 5.75, 3)}`,
  cut: p("M15.5 17.4h1.25"),
  bold: p("M12 14V8.75"),
});
export const VrHeadsetIcon = /* @__PURE__ */ icon("vr-headset", {
  body: p(
    "M6 8.25h12a3 3 0 0 1 3 3v5a3 3 0 0 1-3 3h-2.15a2 2 0 0 1-1.6-.8l-.65-.85a2 2 0 0 0-3.2 0l-.65.85a2 2 0 0 1-1.6.8H6a3 3 0 0 1-3-3v-5a3 3 0 0 1 3-3z",
  ),
  bold: p("M6.25 8.25A5.5 5.5 0 0 1 11 4h2a5.5 5.5 0 0 1 4.75 4.25"),
});
export const DroneIcon = /* @__PURE__ */ icon("drone", {
  body: `${c(5.5, 5.5, 2.75)}${c(18.5, 5.5, 2.75)}${c(5.5, 18.5, 2.75)}${c(18.5, 18.5, 2.75)}`,
  bold: `${p("M7.45 7.45l9.1 9.1M16.55 7.45l-9.1 9.1")}<g fill="currentColor">${r(10, 9.25, 4, 5.5, 1)}</g>`,
});
export const RemoteIcon = /* @__PURE__ */ icon("remote", {
  body: r(6.5, 2.5, 11, 19, 3),
  cut: `${dot(12, 6.75, 1.75)}${dot(10, 11.5)}${dot(14, 11.5)}${dot(10, 15.5)}${dot(14, 15.5)}`,
});
export const CalculatorIcon = /* @__PURE__ */ icon("calculator", {
  body: r(4.5, 3, 15, 18, 3),
  cut: `${p("M8.5 7.25h7")}${dot(8.5, 12)}${dot(12, 12)}${dot(15.5, 12)}${dot(8.5, 16.5)}${dot(12, 16.5)}${dot(15.5, 16.5)}`,
});
export const RotateDeviceIcon = /* @__PURE__ */ icon("rotate-device", {
  body: r(3, 7, 9, 13.5, 1.5),
  bold: p("M8.5 3.25H15a3.5 3.5 0 0 1 3.5 3.5V14M15.75 11.25 18.5 14l2.75-2.75"),
});
export const PhoneVibrateIcon = /* @__PURE__ */ icon("phone-vibrate", {
  body: r(7.25, 3, 9.5, 18, 3),
  cut: p("M11.5 17h1"),
  bold: p("m2.5 8.5 1.25 1.75L2.5 12l1.25 1.75L2.5 15.5M21.5 8.5l-1.25 1.75L21.5 12l-1.25 1.75 1.25 1.75"),
});
export const MonitorOffIcon = /* @__PURE__ */ icon("monitor-off", {
  body: p("M12.45 15.5H5.5a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3h11a3 3 0 0 1 3 3v5.32"),
  pieces: p("M12.45 15.5H5.5a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3h11a3 3 0 0 1 3 3v5.32a7.2 7.2 0 0 0-7.05 4.18z"),
  bold: `${p("M9.5 15.5v4.25M6 19.75h5.5")}${cross(19, 18.5)}`,
});
export const MonitorPlayIcon = /* @__PURE__ */ icon("monitor-play", {
  body: SCREEN,
  cut: '<path fill="currentColor" d="M10.5 7.25v5.5l4.25-2.75z"/>',
  bold: STAND,
});
export const DevicesIcon = /* @__PURE__ */ icon("devices", {
  body: r(14.5, 9.5, 7, 11.5, 1.5),
  bold: p("M10.75 16.5H5.5a3 3 0 0 1-3-3v-7a3 3 0 0 1 3-3h11a3 3 0 0 1 3 2.25M7 20.5h3.75"),
});
export const CommandIcon = /* @__PURE__ */ icon("command", {
  bold: p(
    "M9 6.25A2.75 2.75 0 1 0 6.25 9h11.5A2.75 2.75 0 1 0 15 6.25v11.5A2.75 2.75 0 1 0 17.75 15H6.25A2.75 2.75 0 1 0 9 17.75z",
  ),
});
export const FanIcon = /* @__PURE__ */ icon("fan", {
  body: blades(
    "M12 13c-2.25-1.5-4-3.75-4-6.25A4.25 4.25 0 0 1 12.25 2.5c2.75 0 4.25 1.5 4.25 3.25 0 3-3.5 3.25-4.5 7.25z",
  ),
  // Clear of the hub, or the solid blades run together into a clover.
  pieces: blades(
    "M10.6 8.7C8.9 8 7.6 6.8 7.6 5.1c0-1.6 1.2-2.6 2.9-2.6h2.2a2.9 2.9 0 0 1 2.7 4l-.9 2.3a5 5 0 0 0-3.9-.1z",
  ),
  bold: dot(12, 13, 1.75),
});
export const FlashlightIcon = /* @__PURE__ */ icon("flashlight", {
  body: leaning(
    `${p("M8 2.75h8a1 1 0 0 1 1 1V6.5l-1.75 4h-6.5L7 6.5V3.75a1 1 0 0 1 1-1z")}${p("M8.75 10.5v10.25a1.5 1.5 0 0 0 1.5 1.5h3.5a1.5 1.5 0 0 0 1.5-1.5V10.5")}`,
  ),
  cut: leaning(p("M12 14.5v2")),
});
export const SimCardIcon = /* @__PURE__ */ icon("sim-card", {
  body: p("M8 3h4.75a2 2 0 0 1 1.4.6l4.25 4.25a2 2 0 0 1 .6 1.4V18a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3z"),
  hole: r(8.75, 11.5, 6.5, 6, 1),
});
export const WalkieTalkieIcon = /* @__PURE__ */ icon("walkie-talkie", {
  body: r(6, 7.5, 12, 14, 3),
  cut: p("M10 12.25h4M10 16.5h4"),
  bold: p("M9 7.5v-5M14.5 7.5V5.75"),
});
export const LightSwitchIcon = /* @__PURE__ */ icon("light-switch", {
  body: r(5, 3, 14, 18, 3),
  cut: `${dot(12, 6.5)}${dot(12, 17.5)}<path fill="currentColor" d="M11 10.5h2v3h-2z"/>`,
});
