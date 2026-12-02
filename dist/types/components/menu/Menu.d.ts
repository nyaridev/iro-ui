import type { ReactElement, ReactNode } from "react";
import { type MenuEntry } from "./MenuEntries";
export interface MenuProps {
    /** The element that opens it. */
    trigger: ReactElement;
    items: MenuEntry[];
    /** Above the items: who's signed in, a search box. */
    header?: ReactNode;
    /** The popup's width (px or any CSS length); the style's menu width when left out. */
    width?: number | string;
    side?: "top" | "bottom" | "left" | "right";
    align?: "start" | "center" | "end";
    /** Goes on the popup. */
    className?: string;
}
/** A dropdown menu of actions. */
export declare function Menu({ trigger, items, header, width, side, align, className }: MenuProps): import("react").JSX.Element;
