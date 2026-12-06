export type ImageFrameResize = "crop" | "fit" | "stretch";
export interface ImageFrame {
    resize: ImageFrameResize;
    /** On top of the scale that fills (crop) or fits (fit) the canvas, 1 to 4; stretch ignores it. */
    zoom: number;
    /** Where the picture sits in the room it has to move: -1 is one edge, 0 centered, 1 the other. */
    x: number;
    y: number;
}
export interface FrameSize {
    width: number;
    height: number;
}
/** The scaled picture on the canvas, in canvas pixels (it may reach past the edges). */
export interface FramePlacement extends FrameSize {
    left: number;
    top: number;
}
export declare const MAX_ZOOM = 4;
/** Where the scaled picture sits on the canvas. */
export declare function framePlacement(image: FrameSize, canvas: FrameSize, frame: ImageFrame): FramePlacement;
/** The room the picture has to move, in canvas pixels per axis (0: it can't move that way). */
export declare function frameRoom(image: FrameSize, canvas: FrameSize, frame: ImageFrame): FrameSize;
