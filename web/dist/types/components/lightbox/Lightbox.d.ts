import { type ReactElement, type ReactNode } from "react";
export interface LightboxImage {
    src: string;
    alt: string;
    caption?: ReactNode;
    /** A small picture already loaded (a thumbnail), shown until `src` is ready; needs `width` and `height`. */
    preview?: string;
    /** The large picture's size in pixels, so the preview fills the box it will have. */
    width?: number;
    height?: number;
    /** A video to play in the picture's place (looped, with the browser's controls, the picture as its poster). */
    video?: string;
}
export interface LightboxProps {
    images: LightboxImage[];
    /** The element that opens it; leave it out and control `open` instead. */
    trigger?: ReactElement;
    open?: boolean;
    onOpenChange?: (open: boolean) => void;
    /** The picture shown, when the app keeps it (a gallery opens at the one clicked). */
    index?: number;
    onIndexChange?: (index: number) => void;
    /** The picture shown first, when the lightbox keeps it. */
    defaultIndex?: number;
    /** Buttons for the picture on show, in the top bar beside Close ("Add to gallery"). */
    actions?: (index: number) => ReactNode;
    /** A middle click on the picture (open it in a new tab). */
    onOpenTab?: (image: LightboxImage) => void;
    closeLabel?: string;
    previousLabel?: string;
    nextLabel?: string;
    className?: string;
}
/** A full-window viewer for a set of pictures. */
export declare function Lightbox({ images, trigger, open, onOpenChange, index, onIndexChange, defaultIndex, actions, onOpenTab, closeLabel, previousLabel, nextLabel, className, }: LightboxProps): import("react").JSX.Element;
