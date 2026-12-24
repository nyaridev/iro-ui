export type TimeUnit = "hour" | "minute" | "second" | "half";
/** One part of a time; `half` is 0 before noon and 1 after. */
export declare function partOf(time: string, unit: TimeUnit): number;
/** Whether `time` is in the limits. A `min` after `max` runs past midnight, as in the browser's own field. */
export declare function allows(time: string, min: string, max: string): boolean;
/**
 * `value` with one part changed. When the limits rule that out, the limit that has the part ("18:30" with a `max` of
 * "18:00" gives "18:00"); null when no allowed time has it.
 */
export declare function withPart(value: string, unit: TimeUnit, part: number, min?: string, max?: string): string | null;
