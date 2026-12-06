import { type RefObject } from "react";
export interface PictureSize {
    width: number;
    height: number;
}
/** True when a box of `box` CSS pixels shows more device pixels than `small` has. */
export declare function needsLarge(box: PictureSize, ratio: number, small: PictureSize): boolean;
/** True once `src` is loaded and decoded; `src` undefined or `small` null (its size not known yet) waits. */
export declare function useSharp(src: string | undefined, el: RefObject<HTMLElement | null>, small: PictureSize | null): boolean;
