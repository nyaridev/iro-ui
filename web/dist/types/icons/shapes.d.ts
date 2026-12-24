/** The size of every round icon. */
export declare const DISC: string;
/** The size of every wide icon: windows, pictures, mail. */
export declare const FRAME: string;
/** A screen on a stand. */
export declare const SCREEN: string;
export declare const STAND: string;
export declare const CLOUD: string;
/** The size of every square icon. */
export declare const SQUARE: string;
export declare const TRIANGLE: string;
/** The octagon: its flat sides are long, so it can't pass for `DISC` when small. */
export declare const OCTAGON: string;
/** The pencil: its outline, its band, and what the band leaves of it. */
export declare const PENCIL: string;
export declare const PENCIL_CAP: string;
export declare const PENCIL_PIECES: string;
/** The strike of every "off" icon. */
export declare const STRIKE: string;
/** The tray an arrow goes into or comes out of. */
export declare const TRAY: string;
/** The eraser and the line it leaves: its outline, its band, and what the band leaves of it. */
export declare const ERASER: string;
export declare const ERASER_BAND: string;
export declare const ERASER_PIECES: string;
/** A seal with eight scallops, between radius 8.2 and 9.6. */
export declare const SEAL: string;
/** The four corner brackets around what a camera or a scan looks at. */
export declare const BRACKETS: string;
/** A rectangle with a radius per corner, clockwise from the top left: a piece of a divided frame, tight where it was
 *  divided. */
export declare const block: (x: number, y: number, w: number, h: number, [tl, tr, br, bl]: [number, number, number, number]) => string;
/** A plus centered on a point: the one inside or beside a shape. */
export declare const plus: (x: number, y: number) => string;
/** A minus the width of `plus`. */
export declare const minus: (x: number, y: number) => string;
/** A cross centered on a point, as heavy as `plus`. */
export declare const cross: (x: number, y: number) => string;
/** A check centered on a point, inside a shape. */
export declare const check: (x: number, y: number) => string;
/** A digit of strokes, 7 tall, centered on a point. */
export declare const digit: (n: 0 | 1 | 2 | 3, x: number, y: number) => string;
/** Leans an upright tool to the right, its top up. */
export declare const leaning: (markup: string) => string;
/** An arrow down centered on a point, as tall as `plus`. */
export declare const down: (x: number, y: number) => string;
/** An arrow up centered on a point, as tall as `plus`. */
export declare const up: (x: number, y: number) => string;
/** An exclamation mark centered on a point. */
export declare const alert: (x: number, y: number) => string;
/** A heart centered on a point, filled: too small to stay open. */
export declare const heart: (x: number, y: number) => string;
/** A star centered on a point, filled. */
export declare const star: (x: number, y: number) => string;
/** A head and shoulders centered on a point, filled. */
export declare const person: (x: number, y: number) => string;
/** One arrow going around a point: syncing. */
export declare const sync: (x: number, y: number) => string;
export declare const BADGE_CLOCK: string;
export declare const BADGE_HANDS: string;
export declare const BADGE_PENCIL: string;
/** A gear: the ring goes with the body, unfilled, and the teeth with the bold lines. */
export declare const BADGE_GEAR = "<circle fill=\"none\" cx=\"16.25\" cy=\"16.75\" r=\"2.75\"/>";
export declare const BADGE_TEETH: string;
export declare const BADGE_LENS: string;
export declare const BADGE_HANDLE: string;
export declare const BADGE_LOCK: string;
export declare const BADGE_SHACKLE: string;
/** An arrow up and out: a shortcut to somewhere else. */
export declare const BADGE_ARROW: string;
