import { type CSSProperties, type MouseEvent } from "react";
interface LightboxVideoProps {
    src: string;
    poster: string;
    label: string;
    /** The size it's shown at, from its own size in pixels. */
    sizeOf: (width: number, height: number) => CSSProperties;
    /** Its size in pixels, when the app knows it; else it's read from the video. */
    width?: number;
    height?: number;
    onAuxClick: (event: MouseEvent) => void;
}
/** A looping video with its own controls. */
export declare function LightboxVideo({ src, poster, label, sizeOf, width, height, onAuxClick }: LightboxVideoProps): import("react").JSX.Element;
export {};
