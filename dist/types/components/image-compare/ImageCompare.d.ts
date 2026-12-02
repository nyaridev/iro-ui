import { type ComponentProps } from "react";
export type ImageCompareMode = "flip" | "slider" | "side";
export interface ImageCompareSide {
    src: string;
    /** Its tag and alt text: "A · euler". */
    label: string;
}
export interface ImageCompareProps extends Omit<ComponentProps<"div">, "children"> {
    a: ImageCompareSide;
    b: ImageCompareSide;
    mode: ImageCompareMode;
    /** The slider handle's accessible name. */
    handleLabel?: string;
}
/** Two pictures in one box: flip between them, slide a line across, or side by side. */
export declare function ImageCompare({ a, b, mode, handleLabel, className, ...rest }: ImageCompareProps): import("react").JSX.Element;
