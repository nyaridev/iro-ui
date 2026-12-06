/** Pixels between tiles. */
export declare const GAP = 6;
/** Tiles drawn past each end of the view. */
export declare const OVERSCAN = 8;
/** The first and last tile to draw (both drawn), or null when there are none. */
export declare function tileRange(count: number, scroll: number, view: number, step: number): [number, number] | null;
/**
 * Where to scroll so tile `index` shows, or null when it already does: past the right edge it lines up on the right
 * (the last tile scrolls all the way), before the left edge on the left. `max` is the furthest it can scroll.
 */
export declare function scrollFor(index: number, count: number, scroll: number, view: number, step: number, max: number): number | null;
