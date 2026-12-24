import type { RefObject } from "react";
/** Base UI's `initialFocus` for a popup: the field `body` begins with, else its own pick. A finger opens it on the popup
 *  itself, so no keyboard covers it. */
export declare function firstFocus(popup: RefObject<HTMLElement | null>, body: RefObject<HTMLElement | null>): (openedBy: string) => HTMLElement | true;
