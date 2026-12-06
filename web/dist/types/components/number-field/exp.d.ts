/** A typed rate, e-notation too ("1.5e-5", "0,0001"); null when it isn't a number. */
export declare function parseExp(text: string): number | null;
/** A rate written out in full: six significant digits, no grouping ("0.0001", not "1e-4"). */
export declare function formatPlain(value: number): string;
/** What a rate box keeps of what's typed: digits, one dot (a comma becomes one), one "e" after a digit with a sign
 *  right after it, and a minus at the start when the range goes below zero. */
export declare function cleanExpText(text: string, min: number): string;
/** The value as people write a rate ("1e-4", "1.5e-4"), up to four significant digits; null for 0 and from 1 up. */
export declare function formatExp(value: number): string | null;
/** One step of a rate: its leading digit up or down at its own power (2e-4 → 3e-4, 1e-4 → 9e-5), or ×10 / ÷10 with
 *  `big`; kept inside min and max. */
export declare function bumpExp(value: number, dir: 1 | -1, min: number, max: number, big?: boolean): number;
