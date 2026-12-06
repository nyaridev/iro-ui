import { type ComponentProps, type MouseEvent, type ReactNode } from "react";
export interface ImageStripProps extends Omit<ComponentProps<"div">, "children"> {
    count: number;
    /** The picture on show. */
    index: number;
    onIndexChange: (index: number) => void;
    /** A tile's picture: an `img` fills the tile; the strip draws the frame. */
    renderTile: (index: number, active: boolean) => ReactNode;
    /** A tile's accessible name: "Image 3". */
    tileLabel: (index: number) => string;
    tileTitle?: (index: number) => string | undefined;
    /** A middle click on a tile (open it elsewhere). */
    onTileAuxClick?: (index: number, event: MouseEvent) => void;
    /** More classes for a tile (a queued one dimmed). */
    tileClassName?: (index: number) => string | false | undefined;
    /** A tile's size in pixels (default 64 × 64); the strip is as tall as a tile. */
    tile?: {
        width: number;
        height: number;
    };
    /** ← / → anywhere on the page while the strip is on screen. */
    keys?: boolean;
    previousLabel?: string;
    nextLabel?: string;
}
/** A row of picture tiles with wrap-around side buttons, drawing only the tiles in view. */
export declare function ImageStrip({ count, index, onIndexChange, renderTile, tileLabel, tileTitle, onTileAuxClick, tileClassName, tile, keys, previousLabel, nextLabel, className, style, ...rest }: ImageStripProps): import("react").JSX.Element;
