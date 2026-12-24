import type { EffectOptions } from "../options";
/** Peels `node` off into a roll that slips away; it stays hidden (`opacity: 0`) until an open effect. */
export declare function closePeel(node: HTMLElement, options?: EffectOptions): Promise<void>;
/** Rolls a hidden `node` back out flat. Shown elements are left as they are. */
export declare function openPeel(node: HTMLElement, options?: EffectOptions): Promise<void>;
