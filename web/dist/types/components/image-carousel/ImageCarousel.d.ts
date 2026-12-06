import { type ComponentProps, type ReactNode } from "react";
export interface ImageCarouselImage {
    /** The small picture: the strip's tile, and the stage's until the large one is ready. */
    thumb: string;
    /** The large picture, for the stage. */
    full: string;
    nsfw?: boolean;
    video?: boolean;
}
export interface ImageCarouselProps extends Omit<ComponentProps<"div">, "children"> {
    images: ImageCarouselImage[];
    /** What it shows, for screen readers: "Sample images". */
    label: string;
    /** Veil NSFW pictures until clicked (default true). */
    blurNsfw?: boolean;
    /** Width over height of the stage (default 4 / 5). */
    ratio?: number;
    /** Shown in the stage when there are no pictures. */
    empty?: ReactNode;
    /** The picture on the stage changed (pass a stable function, such as a state setter). */
    onIndexChange?: (index: number) => void;
    previousLabel?: string;
    nextLabel?: string;
}
/** A picture stage with wrap-around buttons and a strip of every picture. */
export declare function ImageCarousel({ images, label, blurNsfw, ratio, empty, onIndexChange, previousLabel, nextLabel, className, style, ...rest }: ImageCarouselProps): import("react").JSX.Element;
