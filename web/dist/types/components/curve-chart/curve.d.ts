/** An exponential moving average, debiased so the curve doesn't start at 0. `weight` 0 is the raw curve, 0.99 very
 * smooth (the smoothing training dashboards use). */
export declare function smooth(values: number[], weight: number): number[];
/** About `count` round ticks from `min` to `max`: 1, 2 or 5 × 10ⁿ apart, whichever count comes closest. */
export declare function roundTicks(min: number, max: number, count?: number): number[];
/** Ticks for a log axis (`min` > 0): powers of ten, or 1, 2 and 5 × 10ⁿ when the range spans less than two. */
export declare function logTicks(min: number, max: number): number[];
/** A value in 3 significant digits; tiny or huge ones as 1.2e-4. */
export declare function formatSignificant(value: number): string;
/** A step in full under 10,000 (1,250), compact above (12K). */
export declare const formatStep: (step: number) => string;
/** The index in `xs` (ascending) closest to `x`; -1 for an empty list. */
export declare function nearestIndex(xs: number[], x: number): number;
