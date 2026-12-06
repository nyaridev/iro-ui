import type { CSSProperties } from "react";
/** FNV-1a: a string's 32-bit hash. */
export declare function hashString(text: string): number;
/** mulberry32: a small seeded generator of numbers in [0, 1). */
export declare function rng(seed: number | string): () => number;
/** The background that draws a seed's picture. */
export declare function artStyle(seed: string): CSSProperties;
