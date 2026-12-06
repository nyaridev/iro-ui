/** A saved mask (black and white) → painting ink: white, with the brightness as alpha. In place. */
export declare function maskToInk(px: Uint8ClampedArray): Uint8ClampedArray;
/** Painting ink → the mask to save: the alpha as gray, fully opaque. In place. */
export declare function inkToMask(px: Uint8ClampedArray): Uint8ClampedArray;
/** Painting ink with every pixel's alpha flipped (what was masked is kept). In place. */
export declare function invertInk(px: Uint8ClampedArray): Uint8ClampedArray;
/** Whether any pixel is painted. */
export declare function hasInk(px: Uint8ClampedArray): boolean;
/** A pointer position on the shown picture → image pixels (the picture may be scaled). */
export declare function toImagePoint(clientX: number, clientY: number, rect: Pick<DOMRect, "left" | "top" | "width" | "height">, width: number, height: number): {
    x: number;
    y: number;
};
/** A brush size that suits the image: 4% of its shorter side, at least 4 px. */
export declare function defaultBrush(width: number, height: number): number;
