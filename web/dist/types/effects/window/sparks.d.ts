/** Numbers per spark: from x and y, to x and y, how thick, how far it glows, then a color and how solid it is. */
export declare const SPARK = 10;
export interface Sparks {
    /** Draws the first `count` sparks of `list` over what's on the canvas. */
    draw: (list: Float32Array, count: number) => void;
    /** Sets the canvas's place and size, in CSS pixels, and its pixels per CSS pixel. */
    place: (from: readonly number[], size: readonly number[], ratio: number) => void;
}
/** What draws sparks on `gl`; it leaves the context as it found it. Null when the shader fails. */
export declare function sparksOn(gl: WebGL2RenderingContext): Sparks | null;
