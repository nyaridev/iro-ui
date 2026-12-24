// Food and drink icons: fruit, meals, sweets, drinks and what's in the kitchen.

// ── Dependencies ──────────────────────────
import { c, dot, icon, p } from "../icon";
import { block, DISC, leaning } from "../shapes";

// ── Constants ─────────────────────────────
const BOWL = p("M3 12.5h18a9 8 0 0 1-9 8 9 8 0 0 1-9-8z");
/** Steam rising from a height, a wavy line at each place. */
const steam = (y: number, ...places: number[]) => p(places.map((x) => `M${x} ${y}c-1.25-1.6 1.25-2.9 0-4.5`).join(""));
/** A grape, filled: too small to stay open. */
const grape = (x: number, y: number) => `<circle fill="currentColor" cx="${x}" cy="${y}" r="1"/>`;
/** A slice's outline, seen from its cut side: cheese and cake. */
const WEDGE = p("M3 11.5 14.25 4.9a2 2 0 0 1 1.25-.25C18.6 5.1 21 8 21 11.5v6.25a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z");
const WEDGE_LINE = p("M3 11.5h18");
const WEDGE_PIECES = `${p("M6.4 9.5l7.85-4.6a2 2 0 0 1 1.25-.25c2.35.35 4.25 2.2 5.1 4.85z")}${block(3, 13.5, 18, 6.25, [0.5, 0.5, 2, 2])}`;

// ── Public API ────────────────────────────
export const AppleIcon = /* @__PURE__ */ icon("apple", {
  body: p(
    "M12 7.5c-1-.75-2.25-1-3.5-1-3 0-4.75 2.5-4.75 6 0 4.5 2.75 8.5 5.5 8.5 1 0 1.75-.5 2.75-.5s1.75.5 2.75.5c2.75 0 5.5-4 5.5-8.5 0-3.5-1.75-6-4.75-6-1.25 0-2.5.25-3.5 1z",
  ),
  bold: p("M12 7.5c0-2 .75-3.75 2.5-4.75"),
});
export const BananaIcon = /* @__PURE__ */ icon("banana", {
  body: p(
    "M6 2.75h2.25v3C8.25 12 12.5 15.25 19.75 15.75a1.25 1.25 0 0 1 .95 2c-1.6 2.1-4.2 3-6.95 3-6 0-10.25-4.25-10.25-9.75 0-2 .6-3.6 1.5-5 .6-.95 1-2 1-3.25z",
  ),
});
export const CherryIcon = /* @__PURE__ */ icon("cherry", {
  body: `${c(6.75, 16.75, 3.75)}${c(17.25, 16.25, 3.75)}`,
  bold: p("M7 13c.5-4.25 3-7.75 7-9.75.4 3.75 1.25 6.5 2.75 9.25M14 3.25h4.5"),
});
export const GrapeIcon = /* @__PURE__ */ icon("grape", {
  bold: `${grape(6.25, 9)}${grape(12, 9)}${grape(17.75, 9)}${grape(9.1, 14.25)}${grape(14.9, 14.25)}${grape(12, 19.5)}${p("M12 4.25c0-1 .9-1.6 2.75-1.75")}`,
});
export const LemonIcon = /* @__PURE__ */ icon("lemon", {
  body: `<g transform="rotate(-45 12 12)">${p("M1.75 12c1.4 0 1.9-.7 2.6-1.9A8.8 8.8 0 0 1 12 5.25a8.8 8.8 0 0 1 7.65 4.85c.7 1.2 1.2 1.9 2.6 1.9-1.4 0-1.9.7-2.6 1.9A8.8 8.8 0 0 1 12 18.75a8.8 8.8 0 0 1-7.65-4.85c-.7-1.2-1.2-1.9-2.6-1.9z")}</g>`,
  cut: p("M9 11a5 5 0 0 1 3.75-2.75"),
});
export const StrawberryIcon = /* @__PURE__ */ icon("strawberry", {
  body: p("M12 21c-4-1.5-8-6-8-10.25A3.75 3.75 0 0 1 7.75 7h8.5A3.75 3.75 0 0 1 20 10.75C20 15 16 19.5 12 21z"),
  cut: `${dot(12, 11)}${dot(9.25, 14.25)}${dot(14.75, 14.25)}`,
  bold: p("M8 3.5 12 7l4-3.5M12 7V2.75"),
});
export const WatermelonIcon = /* @__PURE__ */ icon("watermelon", {
  body: `<g transform="translate(10.35 10.35) rotate(-45)">${p("M-7.6 0H7.6A7.6 7.6 0 0 1-7.6 0z")}</g>`,
  cut: `<g transform="translate(10.35 10.35) rotate(-45)">${dot(-2.05, 3.6)}${dot(2.05, 3.6)}</g>`,
  bold: `<g transform="translate(10.35 10.35) rotate(-45)">${p("M-11.25 0a11.25 11.25 0 0 0 22.5 0")}</g>`,
});
export const AvocadoIcon = /* @__PURE__ */ icon("avocado", {
  body: p(
    "M12 2.75c2.5 0 3.5 2 4 4.25.5 2 2.75 3.5 2.75 7.25a6.75 6.75 0 0 1-13.5 0C5.25 10.5 7.5 9 8 7c.5-2.25 1.5-4.25 4-4.25z",
  ),
  hole: c(12, 14.25, 2.5),
});
export const CarrotIcon = /* @__PURE__ */ icon("carrot", {
  body: leaning(
    p("M7.75 9a4.25 4.25 0 0 1 8.5 0c0 4.75-1.5 9.5-3.4 13.5a.95.95 0 0 1-1.7 0C9.25 18.5 7.75 13.75 7.75 9z"),
  ),
  cut: leaning(p("M11.4 10.5h1.2M11.75 14.5h.5")),
  bold: leaning(p("M12 4.75V2M12 4.75 9.25 2.5M12 4.75l2.75-2.25")),
});
export const PepperIcon = /* @__PURE__ */ icon("pepper", {
  body: p(
    "M14.5 7.5h1.75a4 4 0 0 1 4 4C20.25 17 14 20.75 4 20.25a.75.75 0 0 1-.2-1.45c4.95-1.3 7.2-4.05 7.2-7.8a3.5 3.5 0 0 1 3.5-3.5z",
  ),
  bold: p("M15.5 7.5c0-2 .5-3.5 2.5-4.5"),
});
export const PizzaIcon = /* @__PURE__ */ icon("pizza", {
  body: p("M3.75 9c5.5-1.9 11-1.9 16.5 0L13 20.6a1.2 1.2 0 0 1-2 0z"),
  cut: `${dot(9.95, 11.6)}${dot(14.05, 11.6)}${dot(12, 15)}`,
  bold: p("M3 5.25c6-2.5 12-2.5 18 0"),
});
export const BurgerIcon = /* @__PURE__ */ icon("burger", {
  body: `${p("M3.5 9.25A6.25 6.25 0 0 1 9.75 3.5h4.5a6.25 6.25 0 0 1 6.25 5.75.75.75 0 0 1-.75.75H4.25a.75.75 0 0 1-.75-.75z")}${p("M3.75 17.5h16.5V18a2.75 2.75 0 0 1-2.75 2.75h-11A2.75 2.75 0 0 1 3.75 18z")}`,
  bold: p("M3 13.75h18"),
});
export const DrumstickIcon = /* @__PURE__ */ icon("drumstick", {
  body: p("M9.25 17.25 6.75 14.75C5.5 9.25 9.25 3.25 15 3.25A5.75 5.75 0 0 1 20.75 9c0 5.75-6 9.5-11.5 8.25z"),
  bold: `${p("M8 16l-3 3")}${dot(3.9, 18.1, 1.75)}${dot(5.9, 20.1, 1.75)}`,
});
export const FriedEggIcon = /* @__PURE__ */ icon("fried-egg", {
  body: p(
    "M12 3.25c3.5 0 4.25 2.5 6.25 4.25s3.4 3.5 2.65 6.5-3.5 3.5-6 4.75-4.9 2.75-7.65 1.25-2.25-3.25-3.5-6S2.25 9.25 4.75 7.25 8.5 3.25 12 3.25z",
  ),
  hole: c(11.5, 11.5, 3),
});
export const BreadIcon = /* @__PURE__ */ icon("bread", {
  body: p("M7.25 4h9.5a4 4 0 0 1 2.5 7.15V18a2.5 2.5 0 0 1-2.5 2.5h-9.5a2.5 2.5 0 0 1-2.5-2.5v-6.85A4 4 0 0 1 7.25 4z"),
});
export const CroissantIcon = /* @__PURE__ */ icon("croissant", {
  body: p(
    "M2.6 17.4C2 10.5 6.25 5 12 5s10 5.5 9.4 12.4a1.25 1.25 0 0 1-1.9 1c-1.25-.7-2-1.65-2.6-2.9-1-1.75-2.65-2.5-4.9-2.5s-3.9.75-4.9 2.5c-.6 1.25-1.35 2.2-2.6 2.9a1.25 1.25 0 0 1-1.9-1z",
  ),
  split: p("M8.5 5.75 10 13.2M15.5 5.75 14 13.2M3.9 11.1l3.6 3.6M20.1 11.1l-3.6 3.6"),
  cut: p("M9 8.1l.55 2.7M15 8.1l-.55 2.7"),
});
export const CheeseIcon = /* @__PURE__ */ icon("cheese", {
  body: WEDGE,
  split: WEDGE_LINE,
  pieces: WEDGE_PIECES,
  cut: `${dot(8.25, 15.9, 1.75)}${dot(14.5, 15.4)}`,
});
export const CakeIcon = /* @__PURE__ */ icon("cake", {
  body: p("M4 20.5V14a2.5 2.5 0 0 1 2.5-2.5h11A2.5 2.5 0 0 1 20 14v6.5z"),
  split: p("M4 15.25c1.35 1.5 2.65 1.5 4 0s2.65 1.5 4 0 2.65 1.5 4 0 2.65 1.5 4 0"),
  bold: p("M3 20.5h18M7.5 11.5v-3M12 11.5v-3M16.5 11.5v-3M7.5 4.25v.25M12 4.25v.25M16.5 4.25v.25"),
});
export const CakeSliceIcon = /* @__PURE__ */ icon("cake-slice", {
  body: WEDGE,
  split: WEDGE_LINE,
  pieces: WEDGE_PIECES,
  cut: p("M6.5 15.75h11"),
  bold: dot(7.25, 4.25, 1.75),
});
export const CookieIcon = /* @__PURE__ */ icon("cookie", {
  body: p("M12 3a9 9 0 1 0 9 9 3.75 3.75 0 0 1-4.6-3.9A4.25 4.25 0 0 1 12 3z"),
  cut: `${dot(8.5, 10)}${dot(9.5, 15.5)}${dot(14.5, 14)}`,
});
export const DonutIcon = /* @__PURE__ */ icon("donut", {
  body: DISC,
  hole: c(12, 12, 2.5),
  cut: p("M14.6 6.85l.6.35M17.75 12.7l-.15.7M12.9 17.7l-.7.05M7.2 15.2l-.35-.6M6.9 9.35l.3-.6"),
});
export const CandyIcon = /* @__PURE__ */ icon("candy", {
  body: `<g transform="rotate(-45 12 12)">${c(12, 12, 4.75)}${p("M7.25 12l-4.9-4v8zM16.75 12l4.9-4v8z")}</g>`,
  cut: p("M12 11v2"),
});
export const LollipopIcon = /* @__PURE__ */ icon("lollipop", {
  body: c(12, 8.75, 6.25),
  cut: p("M9 8.75a3 3 0 1 1 3 3"),
  bold: p("M12 15v6.5"),
});
export const IceCreamIcon = /* @__PURE__ */ icon("ice-cream", {
  body: `${p("M6.5 9.75a1 1 0 0 1-1-1 6.5 6.5 0 0 1 13 0 1 1 0 0 1-1 1z")}${p("M6.75 9.75l4.6 11a.7.7 0 0 0 1.3 0l4.6-11")}`,
  pieces: `${p("M6.5 9a1 1 0 0 1-1-1 6.5 6 0 0 1 13 0 1 1 0 0 1-1 1z")}${p("M7.9 12.75h8.2l-3.45 8a.7.7 0 0 1-1.3 0z")}`,
});
export const PopsicleIcon = /* @__PURE__ */ icon("popsicle", {
  body: p("M6.75 7.75a5.25 5.25 0 0 1 10.5 0V15a1.5 1.5 0 0 1-1.5 1.5h-7.5a1.5 1.5 0 0 1-1.5-1.5z"),
  cut: p("M10.25 8v4.5M13.75 8v4.5"),
  bold: p("M12 16.5v5"),
});
export const PopcornIcon = /* @__PURE__ */ icon("popcorn", {
  body: p("M4.5 11.75h15l-1.7 7.9a2 2 0 0 1-1.95 1.6h-7.7a2 2 0 0 1-1.95-1.6z"),
  split: p("M9.5 11.75l.75 9.5M14.5 11.75l-.75 9.5"),
  pieces: p(
    "M4.5 12.1h2.65l.9 9.15a2 2 0 0 1-1.85-1.6zM10.7 12.1h2.6l-.5 9.15h-1.6zM16.85 12.1h2.65l-1.7 7.55a2 2 0 0 1-1.85 1.6z",
  ),
  bold: `${dot(6.5, 7.75, 1.75)}${dot(12, 7.75, 1.75)}${dot(17.5, 7.75, 1.75)}${dot(9.25, 3.1, 1.75)}${dot(14.75, 3.1, 1.75)}`,
});
export const SaladIcon = /* @__PURE__ */ icon("salad", {
  body: `${BOWL}${p("M11 8.75C6.75 9 4.5 7 4.25 3 8.5 2.75 11 4.75 11 8.75z")}${p("M14.5 8.75a3 3 0 0 1 6 0z")}`,
});
export const SoupIcon = /* @__PURE__ */ icon("soup", { body: BOWL, bold: steam(8.5, 7.5, 12, 16.5) });
export const CoffeeIcon = /* @__PURE__ */ icon("coffee", {
  body: p("M3.75 10.75h12.5V17a4 4 0 0 1-4 4h-4.5a4 4 0 0 1-4-4z"),
  bold: `${p("M16.25 12.25h1.25a3 3 0 0 1 0 6h-1.5")}${steam(7.25, 7.75, 12.25)}`,
});
export const CupStrawIcon = /* @__PURE__ */ icon("cup-straw", {
  body: p("M6 9h12l-1.2 10.2a2 2 0 0 1-2 1.8H9.2a2 2 0 0 1-2-1.8z"),
  split: p("M6.5 13.5h11"),
  pieces: p("M6.45 12.75h11.1l-.75 6.45a2 2 0 0 1-2 1.8H9.2a2 2 0 0 1-2-1.8z"),
  bold: p("M4.5 9h15M12 9l1-6h3.5"),
});
export const GlassIcon = /* @__PURE__ */ icon("glass", {
  split: p("M6.25 9h11.5"),
  // What's in it, filled; the glass above it stays open.
  pieces: p("M6.4 9.4h11.2l-.75 9.8a2 2 0 0 1-2 1.8h-5.7a2 2 0 0 1-2-1.8z"),
  bold: p("M5.75 3h12.5l-1.4 16.2a2 2 0 0 1-2 1.8h-5.7a2 2 0 0 1-2-1.8z"),
});
export const WineIcon = /* @__PURE__ */ icon("wine", {
  split: p("M6.25 8.25h11.5"),
  pieces: p("M6.4 8.6h11.2a5.8 5.8 0 0 1-11.2 0z"),
  bold: p("M7 2.75h10l.75 5.5a5.8 5.8 0 0 1-11.5 0zM12 13.5V21M8 21h8"),
});
export const BeerIcon = /* @__PURE__ */ icon("beer", {
  body: `${p("M4.1 8.75a2.9 2.9 0 0 1 1.1-4.6 3 3 0 0 1 2.9.1 3 3 0 0 1 4 0 3 3 0 0 1 2.9-.1 2.9 2.9 0 0 1 1.1 4.6z")}${p("M4.1 8.75h12V18a2.75 2.75 0 0 1-2.75 2.75h-6.5A2.75 2.75 0 0 1 4.1 18z")}`,
  pieces: `${p("M4.1 7.25a2.9 2.9 0 0 1 1.1-3.1 3 3 0 0 1 2.9.1 3 3 0 0 1 4 0 3 3 0 0 1 2.9-.1 2.9 2.9 0 0 1 1.1 3.1z")}${p("M4.1 11h12v7a2.75 2.75 0 0 1-2.75 2.75h-6.5A2.75 2.75 0 0 1 4.1 18z")}`,
  cut: p("M8.1 13.5v4M12.1 13.5v4"),
  bold: p("M16.1 11.5h1.75a2 2 0 0 1 2 2v2.75a2 2 0 0 1-2 2H16.1"),
});
export const CocktailIcon = /* @__PURE__ */ icon("cocktail", {
  split: p("M7.2 7.75h9.6"),
  pieces: p("M7.4 8h9.2L12 13.25z"),
  bold: p("M3.5 3.5h17L12 13.25zM12 13.25V21M8 21h8"),
});
export const BottleIcon = /* @__PURE__ */ icon("bottle", {
  body: p(
    "M10 2.5h4v4c0 1 .5 1.75 1.25 2.65.75 1 1.25 1.85 1.25 3.1V19a2.5 2.5 0 0 1-2.5 2.5h-4A2.5 2.5 0 0 1 7.5 19v-6.75c0-1.25.5-2.1 1.25-3.1C9.5 8.25 10 7.5 10 6.5z",
  ),
  split: p("M7.5 12.75h9M7.5 17.25h9"),
  pieces: `${p("M10 2.5h4v4c0 1 .5 1.75 1.25 2.65.6.75 1 1.5 1.2 2.35H7.55c.2-.85.6-1.6 1.2-2.35C9.5 8.25 10 7.5 10 6.5z")}${p("M7.5 15.5h9V19a2.5 2.5 0 0 1-2.5 2.5h-4A2.5 2.5 0 0 1 7.5 19z")}`,
});
export const MilkIcon = /* @__PURE__ */ icon("milk", {
  body: p("M4 10.5 7 5.75V3h10v2.75l3 4.75V19a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"),
  split: p("M4 10.5h10L17 5.75M14 10.5V21"),
  pieces: `${p("M7 3h9.5v2.4l-2.3 3.1H5.3L7 5.75z")}${block(4, 12.5, 8, 8.5, [0.5, 0.5, 0.5, 2])}${p("M16 11.6l1.9-2.7 2.1 2.9V19a2 2 0 0 1-2 2h-2z")}`,
});
export const UtensilsIcon = /* @__PURE__ */ icon("utensils", {
  body: p("M19.25 14.5V3C16.5 4.25 15 7.25 15 11.25v1.75a1.5 1.5 0 0 0 1.5 1.5z"),
  // The blade reaches a little further right here, as far as the handle's heavier line.
  pieces: p("M19.6 14.5V3C16.5 4.25 15 7.25 15 11.25v1.75a1.5 1.5 0 0 0 1.5 1.5z"),
  bold: p("M19.25 14.5V21M8 3v18M4.5 3v4.5a3.5 3.5 0 0 0 7 0V3"),
});
export const ChefHatIcon = /* @__PURE__ */ icon("chef-hat", {
  body: p("M7 20.75V14.9a4.25 4.25 0 0 1-1-8.15 6.2 5.75 0 0 1 12 0 4.25 4.25 0 0 1-1 8.15v5.85z"),
  split: p("M7 17h10"),
  pieces: `${p("M7 14.9a4.25 4.25 0 0 1-1-8.15 6.2 5.75 0 0 1 12 0 4.25 4.25 0 0 1-1 8.15z")}${block(7, 18.75, 10, 2, [0.5, 0.5, 0.5, 0.5])}`,
});
export const CookingPotIcon = /* @__PURE__ */ icon("cooking-pot", {
  body: p("M4.75 10.5h14.5v7a3 3 0 0 1-3 3h-8.5a3 3 0 0 1-3-3z"),
  bold: p("M3.75 6.75h16.5M12 6.75V3.5M4.75 13.5h-2.5M19.25 13.5h2.5"),
});
export const FryingPanIcon = /* @__PURE__ */ icon("frying-pan", {
  body: p("M2.75 12.5H16V15a4.5 4.5 0 0 1-4.5 4.5H7.25A4.5 4.5 0 0 1 2.75 15z"),
  bold: `${p("M16 14l5.75-2.5")}${steam(8.75, 7.25, 11.75)}`,
});
