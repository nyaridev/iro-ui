import type { BlackHoleOptions, EffectOptions } from "../options";
/** Drops `node` into a black hole at its center; it stays hidden (`opacity: 0`) until an open effect. */
export declare function closeBlackHole(node: HTMLElement, options?: BlackHoleOptions): Promise<void>;
/** Brings a hidden `node` back out of a black hole, unwinding as it comes. Shown elements are left as they are. */
export declare function openBlackHole(node: HTMLElement, options?: EffectOptions): Promise<void>;
