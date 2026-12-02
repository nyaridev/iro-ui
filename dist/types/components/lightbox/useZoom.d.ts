import { type CSSProperties, type PointerEvent, type RefObject } from "react";
import { type ZoomView } from "./zoom";
/** Zoom and drag for `target`; spread `handlers` and `style` on it and pass `root` as the ref of the areas around it. */
export declare function useZoom(target: RefObject<HTMLElement | null>, elsewhere: (event: WheelEvent) => void): {
    view: ZoomView;
    setView: import("react").Dispatch<import("react").SetStateAction<ZoomView>>;
    zoomed: boolean;
    dragging: boolean;
    root: (node: HTMLElement | null) => (() => void) | undefined;
    handlers: {
        onPointerDown: (event: PointerEvent<HTMLElement>) => void;
        onPointerMove: (event: PointerEvent<HTMLElement>) => void;
        onPointerUp: () => void;
        onPointerCancel: () => void;
        onDoubleClick: () => void;
    };
    style: CSSProperties;
};
