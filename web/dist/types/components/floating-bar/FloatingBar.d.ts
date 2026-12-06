import type { ComponentProps } from "react";
export interface FloatingBarProps extends ComponentProps<"div"> {
    /** Stay in place instead of floating at the bottom of the window. */
    inline?: boolean;
}
/** A raised bar at the bottom middle of the window (or in place with `inline`). */
export declare function FloatingBar({ inline, className, ...rest }: FloatingBarProps): import("react").JSX.Element;
