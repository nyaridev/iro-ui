import { type ComponentProps } from "react";
export interface PlaceholderArtProps extends ComponentProps<"div"> {
    /** Picks the picture: the same seed, the same picture. */
    seed: string;
    /** Width over height, as a number (832 / 1216) or CSS ("3 / 4"); leave it out and give it a size. */
    ratio?: number | string;
}
/** A seeded placeholder picture. */
export declare function PlaceholderArt({ seed, ratio, className, style, ...rest }: PlaceholderArtProps): import("react").JSX.Element;
