import { type ComponentProps, type ReactNode } from "react";
import { type FrameSize, type ImageFrame } from "./frame";
export type { ImageFrame, ImageFrameResize } from "./frame";
export interface ImageFramerProps extends Omit<ComponentProps<"div">, "children" | "onChange"> {
    src: string;
    alt: string;
    /** The picture's size in pixels. */
    image: FrameSize;
    /** The canvas's size in pixels. */
    canvas: FrameSize;
    frame: ImageFrame;
    onChange: (frame: ImageFrame) => void;
    /** Drawn over the picture and placed with it (a mask). */
    overlay?: ReactNode;
    /** What shows where the picture doesn't cover the canvas (a CSS color). */
    fill?: string;
    /** The canvas's height at most, in pixels (default 300); it's never wider than its container. */
    maxHeight?: number;
}
/** A picture on a canvas of another size, moved and zoomed to frame it. */
export declare function ImageFramer({ src, alt, image, canvas, frame, onChange, overlay, fill, maxHeight, className, style, ...rest }: ImageFramerProps): import("react").JSX.Element;
