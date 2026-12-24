// Science and learning icons: labs, space, forces, hazards and the classroom.

// ── Dependencies ──────────────────────────
import { c, dot, e, icon, p, r } from "../icon";
import { DISC, leaning } from "../shapes";

// ── Constants ─────────────────────────────
/** The same shape three times around a point. */
const thrice = (markup: string, x: number, y: number) =>
  [0, 120, 240].map((turn) => `<g transform="rotate(${turn} ${x} ${y})">${markup}</g>`).join("");
/** The ring in front of the planet, level. */
const PLANET_RING = p("M-5.73-2.86A12 3.25 0 1 0 5.73-2.86");
const tilted = (markup: string) => `<g transform="translate(12 12) rotate(-35)">${markup}</g>`;
/** The magnet leans, its poles up: upright, the solid one is a smiling face. */
const magnetized = (markup: string) => `<g transform="translate(-1.5 1.6)">${leaning(markup)}</g>`;

// ── Public API ────────────────────────────
export const AtomIcon = /* @__PURE__ */ icon("atom", {
  bold: `<g transform="rotate(45 12 12)">${e(12, 12, 10.5, 4.35)}${e(12, 12, 4.35, 10.5)}</g>${dot(12, 12, 1.75)}`,
});
export const BeakerIcon = /* @__PURE__ */ icon("beaker", {
  // The rim runs out into a spout on the left.
  body: p("M3.75 3.5c1.25.5 2 1.4 2 2.75v11.5a3 3 0 0 0 3 3h7a3 3 0 0 0 3-3V3.5z"),
  split: p("M5.75 11.5h13"),
  pieces: `<path fill="none" d="M5.75 12V6.25c0-1.35-.75-2.25-2-2.75h15V12"/>${p("M5.75 11.5h13v6.25a3 3 0 0 1-3 3h-7a3 3 0 0 1-3-3z")}`,
  cut: p("M15 16.25h-2.5"),
  bold: p("M3.75 3.5h16.5"),
});
export const TestTubeIcon = /* @__PURE__ */ icon("test-tube", {
  body: leaning(p("M8.25 4.25v14.5a3.75 3.75 0 0 0 7.5 0V4.25z")),
  split: leaning(p("M8.25 12h7.5")),
  pieces: leaning(
    `<path fill="none" d="M8.25 12V4.25M15.75 12V4.25"/>${p("M8.25 12h7.5v6.75a3.75 3.75 0 0 1-7.5 0z")}`,
  ),
  bold: leaning(p("M6.75 4.25h10.5")),
});
export const MicroscopeIcon = /* @__PURE__ */ icon("microscope", {
  body: `<g transform="rotate(-22 8.5 7.5)">${r(6, 2.75, 5, 9.5, 1.5)}</g>`,
  bold: p("M15 7.75a6.4 6.4 0 0 1 0 12.75M4 20.5h16.5M6 16.5h6.5"),
});
export const TelescopeIcon = /* @__PURE__ */ icon("telescope", {
  body: `<g transform="translate(-.3 .5) rotate(-22 12 9)">${r(15.25, 4.25, 5.5, 9, 1.5)}${p("M15.25 5.75h-7v6h7z")}${p("M8.25 6.75h-4a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1h4z")}</g>`,
  bold: p("M11.75 14l-4 7M11.75 14l4 7"),
});
export const MagnetIcon = /* @__PURE__ */ icon("magnet", {
  body: magnetized(p("M4.5 4.4h4.75V12a2.75 2.75 0 0 0 5.5 0V4.4h4.75V12a7.5 7.5 0 0 1-15 0z")),
  split: magnetized(p("M4.5 8.25h4.75M14.75 8.25h4.75")),
  pieces: magnetized(
    `${r(4.5, 3.9, 4.75, 2.6, 0.5)}${r(14.75, 3.9, 4.75, 2.6, 0.5)}${p("M4.5 10.5h4.75V12a2.75 2.75 0 0 0 5.5 0v-1.5h4.75V12a7.5 7.5 0 0 1-15 0z")}`,
  ),
});
export const PlanetIcon = /* @__PURE__ */ icon("planet", { body: tilted(c(0, 0, 6.4)), bold: tilted(PLANET_RING) });
export const RadiationIcon = /* @__PURE__ */ icon("radiation", {
  // In a disc: three loose blades around a dot are a fan.
  body: DISC,
  cut: `${thrice('<path fill="currentColor" d="M11.1 8.5 10.1 6.75a.35.35 0 0 1 .2-.5 6 6 0 0 1 3.4 0 .35.35 0 0 1 .2.5l-1 1.75a3.6 3.6 0 0 0-1.8 0z"/>', 12, 12)}${dot(12, 12)}`,
});
export const BiohazardIcon = /* @__PURE__ */ icon("biohazard", {
  // The disc closes the crumbs of holes where the three rings meet.
  bold: `${thrice(p("M9.4 4.2a4 4 0 1 0 5.2 0"), 12, 12.75)}<circle fill="currentColor" cx="12" cy="12.75" r="1.25"/>`,
});
export const GraduationCapIcon = /* @__PURE__ */ icon("graduation-cap", {
  // The tassel goes with the body, unfilled: as a bold line it would stick out past the board's corner.
  body: `${p("M12 4 2.5 8.75 12 13.5l9.5-4.75z")}${p("M6.25 10.75v5.5c1.25 1.75 3.25 2.75 5.75 2.75s4.5-1 5.75-2.75v-5.5L12 13.5z")}<path fill="none" d="M21.5 8.75v6"/>`,
  pieces: `${p("M12 4 2.5 8.75 12 13.5l9.5-4.75z")}${p("M6.25 14.75v1.75c1.25 1.75 3.25 2.75 5.75 2.75s4.5-1 5.75-2.75v-1.75L12 17.6z")}<path fill="none" d="M21.5 8.75v6"/>`,
});
export const ChalkboardIcon = /* @__PURE__ */ icon("chalkboard", {
  body: r(3, 5, 18, 11.5, 1.5),
  cut: p("M7 9h5.5M7 12.75h3"),
  bold: p("M12 5V2.75M7.75 16.5l-2 4.75M16.25 16.5l2 4.75M12 16.5v3"),
});
