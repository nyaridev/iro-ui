import type { EffectOptions } from "../options";
/** Opens a hidden `node` from its center. Shown elements are left as they are. */
export declare function openReveal(node: HTMLElement, options?: EffectOptions): Promise<void>;
/** Closes `node` into its center; it stays hidden (`opacity: 0`) until an open effect. */
export declare function closeReveal(node: HTMLElement, options?: EffectOptions): Promise<void>;
