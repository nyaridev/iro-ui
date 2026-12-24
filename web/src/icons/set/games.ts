// Sports and games icons: balls, dice, cards, chess, weapons, loot and fishing.

// ── Dependencies ──────────────────────────
import { c, dot, icon, p, r } from "../icon";
import { block, DISC, leaning, SQUARE } from "../shapes";

// ── Constants ─────────────────────────────
// The tennis ball's and the volleyball's seams reach the edge in the line drawing (`split`). In the solid one they stop
// short of it (`cut`), or they'd notch it.
/** The same lines, turned evenly around the middle. */
const around = (markup: string, times: number) =>
  Array.from({ length: times }, (_, i) => `<g transform="rotate(${(360 / times) * i} 12 12)">${markup}</g>`).join("");
/** A die's face, its pips on the places of `dice`. */
const die = (...pips: [number, number][]) => ({ body: SQUARE, cut: pips.map(([x, y]) => dot(x, y)).join("") });
/** What every chess piece stands on. */
const CHESS_BASE = r(5.5, 17, 13, 3.75, 1.5);
const CARD_STEM = p("M12 14.5v6.25M8.75 20.75h6.5");
/** A quarter, mirrored into the other three. */
const quarters = (markup: string) => {
  const half = `${markup}<g transform="matrix(-1 0 0 1 24 0)">${markup}</g>`;
  return `${half}<g transform="matrix(1 0 0 -1 0 24)">${half}</g>`;
};

// ── Public API ────────────────────────────
export const SoccerBallIcon = /* @__PURE__ */ icon("soccer-ball", {
  body: DISC,
  split: `<path fill="currentColor" d="M12 7.6l4.18 3.04-1.6 4.92H9.42l-1.6-4.92z"/>${around(p("M12 7.6V3"), 5)}`,
  // The solid ball's seams are gaps: a dark patch and the five panels around it. Cut out white, the patch is a star.
  pieces: `${p("M12 8.84l3 2.18-1.14 3.54h-3.72L9 11.02z")}${around(`<g transform="rotate(36 12 12)">${p("M9.68 6.25h4.64L16 3.94a9 9 0 0 0-8 0z")}</g>`, 5)}`,
});
export const BasketballIcon = /* @__PURE__ */ icon("basketball", {
  body: DISC,
  split: p("M12 3v18M3 12h18M5.1 6.2a9.6 9.6 0 0 1 0 11.6M18.9 6.2a9.6 9.6 0 0 0 0 11.6"),
  pieces: quarters(
    p(
      "M10.5 3.13V10.5H9a12.4 12.4 0 0 0-1.95-6A9 9 0 0 1 10.5 3.13zM4.6 6.9a9 9 0 0 0-1.5 3.6H6a9.4 9.4 0 0 0-1.4-3.6z",
    ),
  ),
});
export const TennisBallIcon = /* @__PURE__ */ icon("tennis-ball", {
  body: DISC,
  cut: around(p("M6.5 7.67a7 7 0 0 1 0 8.66"), 2),
  split: around(p("M6.5 7.67A7 7 0 0 0 5.05 6.28M6.5 16.33a7 7 0 0 1-1.45 1.39"), 2),
});
export const VolleyballIcon = /* @__PURE__ */ icon("volleyball", {
  body: DISC,
  cut: around(p("M12 12a9 9 0 0 1 2.72-6.45M8.02 13.15a13 13 0 0 1 1.81-7.8"), 3),
  split: around(p("M14.72 5.55A9 9 0 0 1 16.5 4.2M9.83 5.35A13 13 0 0 1 11.6 3"), 3),
});
export const FootballIcon = /* @__PURE__ */ icon("football", {
  body: leaning(
    p(
      "M11 .9a1.5 1.5 0 0 1 2 0c3.4 3 5.25 6.85 5.25 11.1s-1.85 8.1-5.25 11.1a1.5 1.5 0 0 1-2 0c-3.4-3-5.25-6.85-5.25-11.1S7.6 3.9 11 .9z",
    ),
  ),
  split: leaning(p("M7.1 6.25h9.8M7.1 17.75h9.8")),
  pieces: leaning(
    p(
      "M11 .9a1.5 1.5 0 0 1 2 0c1.25 1.1 2.3 2.35 3.1 3.6H7.9c.8-1.25 1.85-2.5 3.1-3.6zM6.75 8h10.5c1.3 2.6 1.3 5.4 0 8H6.75c-1.3-2.6-1.3-5.4 0-8zM11 23.1a1.5 1.5 0 0 0 2 0c1.25-1.1 2.3-2.35 3.1-3.6H7.9c.8 1.25 1.85 2.5 3.1 3.6z",
    ),
  ),
  cut: leaning(p("M12 9.75v4.5M10.75 12h2.5")),
});
export const GolfIcon = /* @__PURE__ */ icon("golf", {
  body: `${p("M7.5 3l9.1 3.6a.75.75 0 0 1 0 1.4L7.5 11.75z")}${c(18.25, 18.25, 2.25)}`,
  bold: p("M7.5 2.75V20.5M2.75 20.5h9.5"),
});
export const BowlingIcon = /* @__PURE__ */ icon("bowling", {
  body: `${p("M6.5 2.75A2.25 2.25 0 0 1 8.75 5c0 1.75-.55 2.75-.55 4.25 0 2 1.55 3.25 1.55 6.25 0 1.9-.4 3.4-1 4.7a1 1 0 0 1-.9.55h-2.7a1 1 0 0 1-.9-.55c-.6-1.3-1-2.8-1-4.7 0-3 1.55-4.25 1.55-6.25 0-1.5-.55-2.5-.55-4.25A2.25 2.25 0 0 1 6.5 2.75z")}${c(17.25, 16.5, 4.25)}`,
  cut: dot(16.7, 15.95),
});
export const DumbbellIcon = /* @__PURE__ */ icon("dumbbell", {
  body: `${r(4.75, 6, 4.5, 12, 1.5)}${r(14.75, 6, 4.5, 12, 1.5)}`,
  bold: p("M9.25 12h5.5M4.75 12H2M19.25 12H22"),
});
export const PodiumIcon = /* @__PURE__ */ icon("podium", {
  body: p(
    "M7.75 5A1.5 1.5 0 0 1 9.25 3.5L14.75 3.5A1.5 1.5 0 0 1 16.25 5L16.25 11.5A.5 .5 0 0 0 16.75 12L20 12A1.5 1.5 0 0 1 21.5 13.5L21.5 19A1.5 1.5 0 0 1 20 20.5L4 20.5A1.5 1.5 0 0 1 2.5 19L2.5 10.5A1.5 1.5 0 0 1 4 9L7.25 9A.5 .5 0 0 0 7.75 8.5z",
  ),
  split: p("M7.75 9v11.5M16.25 12v8.5"),
  cut: p("M11.25 8.75l1.5-1v7"),
});
export const WhistleIcon = /* @__PURE__ */ icon("whistle", {
  body: p("M3.5 8.75h11.25a6.1 6.1 0 1 1-6.05 6.9L3.35 14.4a1.1 1.1 0 0 1-.85-1.05V9.75a1 1 0 0 1 1-1z"),
  cut: dot(14.75, 14.85, 1.75),
  bold: p("M14.75 2.25V4.5M9.75 2.9l.9 2.1M19.75 2.9l-.9 2.1"),
});
export const SkateboardIcon = /* @__PURE__ */ icon("skateboard", {
  body: `${c(7.25, 15.25, 2)}${c(16.75, 15.25, 2)}`,
  bold: p("M2.25 6.9l1.6 2.1a3 3 0 0 0 2.4 1.2h11.5a3 3 0 0 0 2.4-1.2l1.6-2.1M7.25 10.2v3.05M16.75 10.2v3.05"),
});
export const TableTennisIcon = /* @__PURE__ */ icon("table-tennis", {
  body: leaning(p("M9.75 15.75a7 7 0 1 1 4.5 0v5.35a1.75 1.75 0 0 1-1.75 1.75h-1a1.75 1.75 0 0 1-1.75-1.75z")),
  split: leaning(p("M5.65 12.1h12.7")),
  pieces: leaning(
    `${p("M6.35 12.75a7 7 0 1 1 11.3 0z")}${p("M9.75 16.75h4.5v4.35a1.75 1.75 0 0 1-1.75 1.75h-1a1.75 1.75 0 0 1-1.75-1.75z")}`,
  ),
  bold: dot(18.5, 20.25, 1.75),
});
export const EightBallIcon = /* @__PURE__ */ icon("eight-ball", {
  body: DISC,
  cut: `${c(12, 9.35, 2.1)}${c(12, 14.1, 2.65)}`,
});
export const DiceOneIcon = /* @__PURE__ */ icon("dice-one", { body: SQUARE, cut: dot(12, 12, 1.75) });
export const DiceTwoIcon = /* @__PURE__ */ icon("dice-two", die([16, 8], [8, 16]));
export const DiceThreeIcon = /* @__PURE__ */ icon("dice-three", die([16, 8], [12, 12], [8, 16]));
export const DiceFourIcon = /* @__PURE__ */ icon("dice-four", die([8, 8], [16, 8], [8, 16], [16, 16]));
export const DiceSixIcon = /* @__PURE__ */ icon("dice-six", die([8, 8], [16, 8], [8, 12], [16, 12], [8, 16], [16, 16]));
export const DicesIcon = /* @__PURE__ */ icon("dices", {
  body: `${r(2.5, 11.75, 9.75, 9.75, 3)}<g transform="rotate(45 17 7)">${r(12.75, 2.75, 8.5, 8.5, 3)}</g>`,
  cut: `${dot(5.9, 15.15)}${dot(8.85, 18.1)}${dot(17, 7)}`,
});
export const DominoIcon = /* @__PURE__ */ icon("domino", {
  body: r(6, 2.5, 12, 19, 3),
  split: p("M6 12h12"),
  pieces: `${block(6, 2.5, 12, 7.5, [3, 3, 0.5, 0.5])}${block(6, 14, 12, 7.5, [0.5, 0.5, 3, 3])}`,
  cut: `${dot(12, 7.25)}${dot(14.25, 15.6)}${dot(9.75, 18)}`,
});
export const PlayingCardsIcon = /* @__PURE__ */ icon("playing-cards", {
  body: r(10, 6, 10.75, 15, 3),
  cut: '<path fill="currentColor" d="M15.38 16.2s-2.2-1.35-2.2-2.9a1.2 1.2 0 0 1 2.2-.55 1.2 1.2 0 0 1 2.2.55c0 1.55-2.2 2.9-2.2 2.9z"/>',
  // The card behind leans away: side by side, the two would be `copy`.
  bold: `<g transform="rotate(-16 9 12)">${p("M4.25 15.25V6a3 3 0 0 1 3-3h5")}</g>`,
});
export const ClubIcon = /* @__PURE__ */ icon("club", {
  body: p("M7.71 8.66a4.6 4.6 0 1 1 8.58 0A4.6 4.6 0 1 1 12 13.25 4.6 4.6 0 1 1 7.71 8.66z"),
  bold: CARD_STEM,
});
export const ChessPawnIcon = /* @__PURE__ */ icon("chess-pawn", {
  body: `${c(12, 6.25, 3.5)}${p("M10 9.75h4c.2 3.5 1 5.75 3 7.25H7c2-1.5 2.8-3.75 3-7.25z")}${CHESS_BASE}`,
});
export const ChessRookIcon = /* @__PURE__ */ icon("chess-rook", {
  body: `${p("M5 4a.75.75 0 0 1 .75-.75h.75a.75.75 0 0 1 .75.75v2h3V4a.75.75 0 0 1 .75-.75h2a.75.75 0 0 1 .75.75v2h3V4a.75.75 0 0 1 .75-.75h.75A.75.75 0 0 1 19 4v4.96a.75.75 0 0 1-.51.71l-2.55.77L16.5 17h-9l.56-6.56-2.55-.77A.75.75 0 0 1 5 8.96z")}${CHESS_BASE}`,
});
export const ChessKingIcon = /* @__PURE__ */ icon("chess-king", {
  body: `${p("M9.5 8.5h5a3.1 3.1 0 0 1 3.1 3.1c0 2.4-1.6 3.4-1.85 5.4h-7.5c-.25-2-1.85-3-1.85-5.4A3.1 3.1 0 0 1 9.5 8.5z")}${CHESS_BASE}`,
  bold: p("M12 8.5V2.75M9.5 5h5"),
});
export const DPadIcon = /* @__PURE__ */ icon("d-pad", {
  body: p(
    "M8.1 4.25a1.5 1.5 0 0 1 1.5-1.5h4.8a1.5 1.5 0 0 1 1.5 1.5V8.1h3.85a1.5 1.5 0 0 1 1.5 1.5v4.8a1.5 1.5 0 0 1-1.5 1.5H15.9v3.85a1.5 1.5 0 0 1-1.5 1.5H9.6a1.5 1.5 0 0 1-1.5-1.5V15.9H4.25a1.5 1.5 0 0 1-1.5-1.5V9.6a1.5 1.5 0 0 1 1.5-1.5H8.1z",
  ),
  cut: around('<path fill="currentColor" d="M12 6.5l.6.9h-1.2z"/>', 4),
});
export const SwordIcon = /* @__PURE__ */ icon("sword", {
  body: leaning(p("M9.75 15V3L12-.25 14.25 3V15z")),
  bold: leaning(`${p("M7 15h10M12 15v6")}${dot(12, 21.75, 1.75)}`),
});
export const SwordsIcon = /* @__PURE__ */ icon("swords", {
  bold: p("M3.5 3.5l17 17M20.5 3.5l-17 17M19.25 13.75l-5.5 5.5M4.75 13.75l5.5 5.5"),
});
export const BowIcon = /* @__PURE__ */ icon("bow", {
  bold: leaning(p("M2.5 15.25C3.5 10.75 7 7.75 12 7.75s8.5 3 9.5 7.5zM12 22.5V-.5M8.75 2.75L12-.5l3.25 3.25")),
});
export const KnightHelmetIcon = /* @__PURE__ */ icon("knight-helmet", {
  body: p(
    "M4.75 10.25a7.25 7.25 0 0 1 14.5 0v7a1.5 1.5 0 0 1-.85 1.35l-5.75 2.7a1.5 1.5 0 0 1-1.3 0L5.6 18.6a1.5 1.5 0 0 1-.85-1.35z",
  ),
  cut: '<path fill="currentColor" d="M8.4 9.1l2.85 1.4h1.5l2.85-1.4v1.9a1.25 1.25 0 0 1-1.25 1.25h-1.6V17h-1.5v-4.75h-1.6A1.25 1.25 0 0 1 8.4 11z"/>',
});
export const BombIcon = /* @__PURE__ */ icon("bomb", {
  body: c(9.75, 14.25, 7),
  cut: p("M6.4 14.25a3.35 3.35 0 0 1 3.35-3.35"),
  bold: `${p("M14.15 7.55l2.3 2.3M15.3 8.7c.9-1.5 1.5-2.4 2.45-2.65")}${dot(21, 2.9, 1.75)}`,
});
export const PotionIcon = /* @__PURE__ */ icon("potion", {
  body: p("M9.5 3.5v4.4a7 7 0 1 0 5 0V3.5z"),
  split: p("M5.1 13h13.8"),
  pieces: `<path fill="none" d="M9.5 3.5v4.4a7 7 0 1 0 5 0V3.5z"/>${p("M5.1 13.25h13.8a7 7 0 1 1-13.8 0z")}`,
  cut: dot(12, 17.1, 1.75),
  bold: p("M8 3.5h8"),
});
export const TreasureChestIcon = /* @__PURE__ */ icon("treasure-chest", {
  body: p("M3 9a5 5 0 0 1 5-5h8a5 5 0 0 1 5 5v9a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 18z"),
  split: `${p("M3 11h7M14 11h7")}${r(10, 9, 4, 5, 1)}`,
  pieces: `${p("M3 9a5 5 0 0 1 5-5h8a5 5 0 0 1 5 5z")}${p("M3 13h5v1a3 3 0 0 0 3 3h2a3 3 0 0 0 3-3v-1h5v5a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 18z")}${r(11.5, 12.5, 1, 1, 0.5)}`,
});
export const CrystalBallIcon = /* @__PURE__ */ icon("crystal-ball", {
  body: `${c(12, 9.75, 7)}${p("M7.75 15.35 6 19.4a1 1 0 0 0 .9 1.35h10.2a1 1 0 0 0 .9-1.35l-1.75-4.05")}`,
  cut: '<path fill="currentColor" d="M12 6.75c.35 2 1 2.65 3 3-2 .35-2.65 1-3 3-.35-2-1-2.65-3-3 2-.35 2.65-1 3-3z"/>',
});
export const TorchIcon = /* @__PURE__ */ icon("torch", {
  body: p(
    "M12.4 1.75c.2 1.7 2.85 2.75 2.85 5a3.25 3.25 0 0 1-6.5 0c0-1 .25-1.75.65-2.5.3.75.75 1.2 1.3 1.35.05-1.35.6-2.8 1.7-3.85zM7 13.25h10l-1.5 3.25h-7zM9.25 16.5h5.5l-1 4.6a1 1 0 0 1-1 .8h-1.5a1 1 0 0 1-1-.8z",
  ),
});
export const CampfireIcon = /* @__PURE__ */ icon("campfire", {
  body: p(
    "M12.75 2.25c.2 2.5 4.25 4 4.25 8.25a5 5 0 0 1-10 0c0-1.75.35-3 .9-4.25.35 1.5 1.1 2.65 2.6 3 -.35-2.5.35-5.25 2.25-7z",
  ),
  bold: p("M4 21.25l16-3.5M4 17.75l16 3.5"),
});
export const FishingRodIcon = /* @__PURE__ */ icon("fishing-rod", {
  bold: p("M3.75 21C5.75 12 10.75 4.5 20.25 3.25V14.5a3 3 0 0 1-6 0V13M5.4 16.43l2.85 1.32"),
});
export const FishHookIcon = /* @__PURE__ */ icon("fish-hook", {
  body: c(16.25, 5.25, 2.25),
  bold: p("M16.25 7.5v7.75a5.25 5.25 0 0 1-10.5 0V10.5l3.5 3.25"),
});
export const SpadeIcon = /* @__PURE__ */ icon("spade", {
  body: p("M12 2.75C13.5 6 20.5 8.5 20.5 13.1A4.4 4.4 0 0 1 12 15a4.4 4.4 0 0 1-8.5-1.9C3.5 8.5 10.5 6 12 2.75z"),
  bold: CARD_STEM,
});
