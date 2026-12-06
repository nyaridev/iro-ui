export interface ZoomView {
    scale: number;
    /** Pixels the picture is moved from its place. */
    x: number;
    y: number;
}
/** Fitted: the picture at its place and size. */
export declare const FIT: ZoomView;
export declare const MAX_ZOOM = 8;
/** Trackpads send small pixel steps: they add up to one picture per this many pixels. */
export declare const TRACKPAD_STEP = 100;
/** The view after a wheel turn of `deltaY` at a point `dx`, `dy` from the picture's center (1× to 8×). */
export declare function zoomAt(view: ZoomView, deltaY: number, dx: number, dy: number): ZoomView;
/**
 * A wheel turn beside the picture: a mouse notch (lines, or 50 px and more) is one picture however fast it turns; a
 * trackpad's small steps add up in `carry`. `dir` is 0 while they haven't reached a step.
 */
export declare function wheelStep(delta: number, lines: boolean, carry: number): {
    dir: -1 | 0 | 1;
    carry: number;
};
