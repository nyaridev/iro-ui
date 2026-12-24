import { type ReactElement, type ReactNode } from "react";
export interface DialogProps {
    /** The heading, with the × beside it. Leave it out for a bare window and name it with `aria-label`. */
    title?: ReactNode;
    /** A line under the title; screen readers read it with the title. */
    description?: ReactNode;
    children?: ReactNode;
    /** The actions, right-aligned: Cancel, then the main action. */
    footer?: ReactNode;
    /** The element that opens it; leave it out and control `open` instead. */
    trigger?: ReactElement;
    open?: boolean;
    onOpenChange?: (open: boolean) => void;
    size?: "sm" | "md" | "lg";
    /** The window's width (px or any CSS length) in place of `size`; it still never leaves the screen. */
    width?: number | string;
    /** No padding or scrolling of its own: the children fill the window (several panes). */
    bare?: boolean;
    /** The window's name when it has no `title`. */
    "aria-label"?: string;
    /** Accessible name of the × button. */
    closeLabel?: string;
    /** Goes on the window. */
    className?: string;
}
/** A centered modal window. */
export declare function Dialog({ title, description, children, footer, trigger, open, onOpenChange, size, width, bare, "aria-label": ariaLabel, closeLabel, className, }: DialogProps): import("react").JSX.Element;
