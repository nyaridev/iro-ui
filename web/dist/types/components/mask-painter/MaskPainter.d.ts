import { type ComponentProps, type Ref } from "react";
declare const COLORS: readonly ["accent", "blue", "purple", "pink", "red", "orange", "yellow", "green", "cyan"];
export type MaskColor = (typeof COLORS)[number];
/** How the mask shows while painting; the saved mask is always black and white. */
export interface MaskDisplay {
    color: MaskColor;
    /** 0.1 to 1. */
    opacity: number;
}
export interface MaskPainterHandle {
    /** The mask as an opaque black-and-white PNG at the picture's size. */
    toBlob(): Promise<Blob | null>;
    isEmpty(): boolean;
}
export interface MaskPainterProps extends Omit<ComponentProps<"div">, "children" | "onChange"> {
    src: string;
    /** The picture's own size; the mask is painted and saved at it. */
    width: number;
    height: number;
    /** A saved mask to keep painting on. */
    initialMask?: string | null;
    /** The picture box's height (CSS, default 60vh). */
    maxHeight?: string;
    painterRef?: Ref<MaskPainterHandle>;
    /** After each stroke, undo, invert or clear: whether anything is painted. */
    onChange?: (painted: boolean) => void;
    display?: MaskDisplay;
    /** Without it, the palette button is hidden. */
    onDisplayChange?: (display: MaskDisplay) => void;
    /** The mask canvas's accessible name. */
    maskLabel?: string;
}
/** Paint a mask over a picture, at the picture's own size. */
export declare function MaskPainter({ src, width, height, initialMask, maxHeight, painterRef, onChange, display, onDisplayChange, maskLabel, className, ...rest }: MaskPainterProps): import("react").JSX.Element;
export {};
