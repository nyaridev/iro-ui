// The shapes many icons share, so one size changes everywhere at once (ADR-0008). Internal to the set.

// ── Dependencies ──────────────────────────
import { c, dot, p, r } from "./icon";

// ── Public API ────────────────────────────
/** The size of every round icon. */
export const DISC = c(12, 12, 9);
/** The size of every wide icon: windows, pictures, mail. */
export const FRAME = r(3, 4.5, 18, 15, 3);
/** A screen on a stand. */
export const SCREEN = r(3, 3.5, 18, 13, 3);
export const STAND = p("M12 16.5v4M8 20.5h8");
export const CLOUD = p("M7.25 19h10a4.25 4.25 0 0 0 .95-8.4 5.9 5.9 0 0 0-11.7-.4 4.45 4.45 0 0 0 .75 8.8z");
/** The size of every square icon. */
export const SQUARE = r(3.5, 3.5, 17, 17, 3);
export const TRIANGLE = p(
  "M9.85 4.4 2.9 16.5a2.5 2.5 0 0 0 2.15 3.75h13.9a2.5 2.5 0 0 0 2.15-3.75L14.15 4.4a2.5 2.5 0 0 0-4.3 0z",
);
/** The octagon: its flat sides are long, so it can't pass for `DISC` when small. */
export const OCTAGON = p("M7.6 3h8.8L21 7.6v8.8L16.4 21H7.6L3 16.4V7.6z");
/** The pencil: its outline, its band, and what the band leaves of it. */
export const PENCIL = p("M15.4 4.1a2.5 2.5 0 0 1 3.5 0l1 1a2.5 2.5 0 0 1 0 3.5L9 19.5l-5.5 1 1-5.5z");
export const PENCIL_CAP = p("m12.9 6.6 4.5 4.5");
export const PENCIL_PIECES = `${p("m14.31 5.19 1.09-1.09a2.5 2.5 0 0 1 3.5 0l1 1a2.5 2.5 0 0 1 0 3.5l-1.09 1.09z")}${p("m11.49 8.01 4.5 4.5L9 19.5l-5.5 1 1-5.5z")}`;
/** The strike of every "off" icon. */
export const STRIKE = p("m3.5 3.5 17 17");
/** The tray an arrow goes into or comes out of. */
export const TRAY = p("M3.5 15.5v2a3 3 0 0 0 3 3h11a3 3 0 0 0 3-3v-2");

/** The eraser and the line it leaves: its outline, its band, and what the band leaves of it. */
export const ERASER = p(
  "M12.5 4.2a2.5 2.5 0 0 1 3.5 0l3.3 3.3a2.5 2.5 0 0 1 0 3.5l-8.5 8.5H7.5l-3.4-3.4a2.5 2.5 0 0 1 0-3.5z",
);
export const ERASER_BAND = p("m8.25 8.45 6.8 6.8M10.8 19.5h9.7");
export const ERASER_PIECES = `${p("M9.66 7.04 12.5 4.2a2.5 2.5 0 0 1 3.5 0l3.3 3.3a2.5 2.5 0 0 1 0 3.5l-2.84 2.84z")}${p("m6.84 9.86 6.8 6.8-2.84 2.84H7.5l-3.4-3.4a2.5 2.5 0 0 1 0-3.5z")}<path fill="none" d="M10.8 19.5h9.7"/>`;
/** A seal with eight scallops, between radius 8.2 and 9.6. */
export const SEAL = p(
  "M8.86 4.42a3.44 3.44 0 0 1 6.28 0 3.44 3.44 0 0 1 4.44 4.44 3.44 3.44 0 0 1 0 6.28 3.44 3.44 0 0 1-4.44 4.44 3.44 3.44 0 0 1-6.28 0 3.44 3.44 0 0 1-4.44-4.44 3.44 3.44 0 0 1 0-6.28 3.44 3.44 0 0 1 4.44-4.44z",
);
/** The four corner brackets around what a camera or a scan looks at. */
export const BRACKETS = p(
  "M3.5 8V6.5a3 3 0 0 1 3-3H8M16 3.5h1.5a3 3 0 0 1 3 3V8M20.5 16v1.5a3 3 0 0 1-3 3H16M8 20.5H6.5a3 3 0 0 1-3-3V16",
);

/** A rectangle with a radius per corner, clockwise from the top left: a piece of a divided frame, tight where it was
 *  divided. */
export const block = (x: number, y: number, w: number, h: number, [tl, tr, br, bl]: [number, number, number, number]) =>
  p(
    `M${x + tl} ${y}h${w - tl - tr}a${tr} ${tr} 0 0 1 ${tr} ${tr}v${h - tr - br}a${br} ${br} 0 0 1 ${-br} ${br}` +
      `h${br + bl - w}a${bl} ${bl} 0 0 1 ${-bl} ${-bl}v${bl + tl - h}a${tl} ${tl} 0 0 1 ${tl} ${-tl}z`,
  );

/** A plus centered on a point: the one inside or beside a shape. */
export const plus = (x: number, y: number) => p(`M${x} ${y - 3}v6M${x - 3} ${y}h6`);
/** A minus the width of `plus`. */
export const minus = (x: number, y: number) => p(`M${x - 3} ${y}h6`);
/** A cross centered on a point, as heavy as `plus`. */
export const cross = (x: number, y: number) => p(`m${x - 2.75} ${y - 2.75} 5.5 5.5m0-5.5-5.5 5.5`);
/** A check centered on a point, inside a shape. */
export const check = (x: number, y: number) => p(`m${x - 3.75} ${y} 2.5 2.5 5-5`);
const DIGITS = [
  "m-2.25-1.25a2.25 2.25 0 0 1 4.5 0v2.5a2.25 2.25 0 0 1-4.5 0z",
  "m-1.5-2.25 2-1.25v7",
  "m-2.1-1.9a2.15 2.15 0 0 1 4.2.5c0 2-4.2 2.9-4.2 4.9h4.4",
  "m-2-3.5h3.9l-2.3 2.7a2.15 2.15 0 1 1-1.6 3.15",
];
/** A digit of strokes, 7 tall, centered on a point. */
export const digit = (n: 0 | 1 | 2 | 3, x: number, y: number) => p(`M${x} ${y}${DIGITS[n]}`);
/** Leans an upright tool to the right, its top up. */
export const leaning = (markup: string) => `<g transform="rotate(45 12 12)">${markup}</g>`;
/** An arrow down centered on a point, as tall as `plus`. */
export const down = (x: number, y: number) => p(`M${x} ${y - 3}v6m-2.75-2.75 2.75 2.75 2.75-2.75`);
/** An arrow up centered on a point, as tall as `plus`. */
export const up = (x: number, y: number) => p(`M${x} ${y + 3}v-6m-2.75 2.75 2.75-2.75 2.75 2.75`);
/** An exclamation mark centered on a point. */
export const alert = (x: number, y: number) => `${p(`M${x} ${y - 3.25}v3`)}${dot(x, y + 3.25)}`;
/** A heart centered on a point, filled: too small to stay open. */
export const heart = (x: number, y: number) =>
  `<path fill="currentColor" d="M${x} ${y + 2.75}s-3.25-1.75-3.25-4a1.75 1.75 0 0 1 3.25-.9 1.75 1.75 0 0 1 3.25.9c0 2.25-3.25 4-3.25 4z"/>`;
/** A star centered on a point, filled. */
export const star = (x: number, y: number) =>
  `<path fill="currentColor" d="M${x} ${y - 3.25}l.88 2.04 2.21.21-1.66 1.46.48 2.17-1.91-1.13-1.91 1.13.48-2.17-1.66-1.46 2.21-.21z"/>`;
/** A head and shoulders centered on a point, filled. */
export const person = (x: number, y: number) =>
  `${dot(x, y - 2.5, 1.75)}<path fill="currentColor" d="M${x - 2.75} ${y + 3}c0-1 1.2-1.65 2.75-1.65s2.75.65 2.75 1.65z"/>`;
/** One arrow going around a point: syncing. */
export const sync = (x: number, y: number) =>
  p(`M${x + 3.1} ${y + 2.17}a3.78 3.78 0 1 1-3.1-5.95 4 4 0 0 1 2.77 1.11l1 1.09m0-2.75v2.75h-2.75`);

// The badge at the lower right of a file, folder or lock: about 10 units around (16.25, 16.75). What it sits on is
// opened 8.75 around that point.
export const BADGE_CLOCK = c(16.25, 16.75, 5);
export const BADGE_HANDS = p("M16.25 15v1.75l1.2.8");
export const BADGE_PENCIL = p("m12.25 21.25.8-3.5 4.6-4.6a1.9 1.9 0 0 1 2.7 2.7l-4.6 4.6z");
/** A gear: the ring goes with the body, unfilled, and the teeth with the bold lines. */
export const BADGE_GEAR = '<circle fill="none" cx="16.25" cy="16.75" r="2.75"/>';
export const BADGE_TEETH = p(
  "M16.25 13.5V12M16.25 20v1.5M19.06 15.13l1.3-.75M13.44 18.38l-1.3.75M19.06 18.38l1.3.75M13.44 15.13l-1.3-.75",
);
export const BADGE_LENS = c(15.5, 16, 4);
export const BADGE_HANDLE = p("M18.35 18.85 21 21.5");
export const BADGE_LOCK = r(12, 15.75, 8.5, 5.75, 1.5);
export const BADGE_SHACKLE = p("M14 15.75V14a2.25 2.25 0 0 1 4.5 0v1.75");
/** An arrow up and out: a shortcut to somewhere else. */
export const BADGE_ARROW = p("m13 20.5 6.75-6.75M14.5 13.75h5.25V19");
