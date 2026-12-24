import type { ReactNode } from "react";
/** One action in a menu. */
export interface MenuItem {
    /** The text; typing its first letters jumps to it. Unique within one menu. */
    label: string;
    onSelect: () => void;
    /** Give one to every action of a menu or to none: a menu with some of them shows no icons. */
    icon?: ReactNode;
    /** Shown on the right, as a reminder: `"Ctrl D"`. It doesn't bind the key. */
    shortcut?: string;
    /** Something after the label, before the shortcut: a count, a badge. */
    hint?: ReactNode;
    /** Destructive: shown in the danger color. */
    danger?: boolean;
    disabled?: boolean;
    /** One choice of several (a mode): a check at the end marks the current one. */
    checked?: boolean;
}
/** A small heading over the items after it. */
export interface MenuHeading {
    heading: string;
}
/** An item, a heading, or `"separator"` for a line between groups. */
export type MenuEntry = MenuItem | MenuHeading | "separator";
/** The rows of a menu popup. Icons show only when every action has one, so labels line up and no row has a gap. */
export declare function MenuEntries({ items }: {
    items: MenuEntry[];
}): import("react").JSX.Element[];
