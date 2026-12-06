import { type ComponentProps } from "react";
import { type CropRect, type PictureSize } from "./geometry";
export type { CropRect };
export interface CropBoxProps extends Omit<ComponentProps<"div">, "children" | "onChange"> {
    src: string;
    alt: string;
    /** A small copy shown until `src` loads (a thumbnail). */
    placeholder?: string;
    /** The picture's size in pixels, upright. */
    size: PictureSize;
    value: CropRect;
    onChange?: (rect: CropRect) => void;
    /** Width over height to keep, or free. */
    ratio?: number | null;
    /** The size the crop should have at least: a number is a short side, a width × height counts each side. */
    min?: PictureSize | number | null;
    readOnly?: boolean;
}
/** A crop box over a picture: move, resize, draw anew, or only show it. */
export declare function CropBox({ src, alt, placeholder, size, value, onChange, ratio, min, readOnly, className, ...rest }: CropBoxProps): import("react").JSX.Element;
