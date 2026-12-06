import type { ComponentProps } from "react";
export interface KbdProps extends ComponentProps<"kbd"> {
    /** On a filled button (the main action): drawn in that button's text color. */
    onFill?: boolean;
}
/** A key cap: `<Kbd>Ctrl</Kbd> <Kbd>K</Kbd>`. */
export declare function Kbd({ onFill, className, ...rest }: KbdProps): import("react").JSX.Element;
