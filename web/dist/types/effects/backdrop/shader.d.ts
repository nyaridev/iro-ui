import type { PointerTrack } from "./pointer";
export interface ShaderOptions {
    /** The fragment shader. It may read `resolution`, `scale` (canvas pixels per CSS pixel), `time`, `dark` (1 on a
     *  dark background), `pointer` (x and y in CSS pixels from the top left, and how lit, 0–1), `drift` (the pointer's
     *  eased speed, CSS pixels a second), a vec3 for each of `colors` and a float for each of `values`. */
    fragment: string;
    /** Uniform name → CSS color, resolved in the canvas's parent. Read again by `refresh`. */
    colors: Record<string, string>;
    /** Uniform name → number, sent with every frame, so a change shows at the next one. */
    values?: Record<string, number>;
    /** Canvas pixels per device pixel. */
    density: number;
    /** Draws with transparency (premultiplied alpha); otherwise opaque. */
    transparent?: boolean;
    /** How fast `time` runs (1 by default), on top of the motion mode. Read every frame. */
    speed?: number;
    /** Nothing in it moves on its own: it draws only when its size, colors, values or the pointer change. Read every
     *  frame. */
    still?: boolean;
    /** Runs each frame before drawing, with the seconds that passed scaled by the motion mode, to move clocks of the
     *  caller's own in `values`. */
    tick?: (seconds: number) => void;
    /** Passes the pointer to the shader, eased. */
    pointer?: PointerTrack;
}
export interface ShaderHandle {
    /** Stops drawing and frees the shader. */
    stop: () => void;
    /** Reads `colors` again and draws, for changes made while nothing moves. */
    refresh: () => void;
}
/** Draws a running shader's `canvas` again at once, so its pixels can be read before the page is next drawn. */
export declare function repaint(canvas: HTMLCanvasElement): void;
/** Starts `options.fragment` on `canvas` (already in the document) while it's in view, or nearly. Out of view it stops
 *  and gives its WebGL context back: a browser keeps only about 16, and drops the oldest past that. Returns its handle,
 *  or null without WebGL2. A shader that fails removes its canvas. */
export declare function startShader(canvas: HTMLCanvasElement, options: ShaderOptions): ShaderHandle | null;
