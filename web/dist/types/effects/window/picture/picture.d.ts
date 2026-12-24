export interface WindowPicture {
    canvas: HTMLCanvasElement;
    /** Where the window starts in it, in CSS pixels: past its shadow, and on the same part of a pixel as on screen. */
    left: number;
    top: number;
    /** The window's layout size, in CSS pixels. */
    width: number;
    height: number;
}
/** A picture of `node` at `ratio` canvas pixels per CSS pixel, without any effect that's on it, or null when the
 *  browser can't make one. */
export declare function pictureOf(node: HTMLElement, ratio: number): Promise<WindowPicture | null>;
