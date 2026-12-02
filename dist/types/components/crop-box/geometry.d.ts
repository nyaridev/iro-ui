export interface CropRect {
    x: number;
    y: number;
    w: number;
    h: number;
}
export interface PictureSize {
    width: number;
    height: number;
}
/** A handle: the edges it moves (n, s, e, w, or a corner). */
export type Handle = "n" | "s" | "e" | "w" | "ne" | "nw" | "se" | "sw";
export declare const HANDLES: Handle[];
/** The smallest side a crop can have. */
export declare const MIN_CROP = 16;
/** The box moved by (dx, dy), kept inside the picture. */
export declare function moveRect(r: CropRect, dx: number, dy: number, b: PictureSize): CropRect;
/**
 * A box from a fixed corner `a` to the point `p` (clamped to the picture), either way round. With a ratio (width /
 * height) the box is the largest of that shape inside that span.
 */
export declare function spanRect(a: {
    x: number;
    y: number;
}, p: {
    x: number;
    y: number;
}, b: PictureSize, ratio: number | null, min?: number): CropRect;
/** The box after dragging `handle` by (dx, dy) from where it was (`r`). */
export declare function resizeRect(r: CropRect, handle: Handle, dx: number, dy: number, b: PictureSize, ratio: number | null, min?: number): CropRect;
/** Whole pixels, inside the picture. */
export declare function settle(r: CropRect, b: PictureSize): CropRect;
