import type { ComponentProps } from "react";
export interface IconWellProps extends ComponentProps<"span"> {
    /** Width and height in px (default 42); the icon is half of it. */
    size?: number;
    /** Glows in the accent: what it stands for is at work. Say it in text too. */
    lit?: boolean;
}
/** A tile around a big icon; the icon is its child. */
export declare function IconWell({ size, lit, className, style, ...rest }: IconWellProps): import("react").JSX.Element;
