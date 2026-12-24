import type { EffectOptions } from "../options";
/** Blows `node` away as grains of its own colors; it stays hidden (`opacity: 0`) until an open effect. */
export declare function closeDisperse(node: HTMLElement, options?: EffectOptions): Promise<void>;
/** Blows a hidden `node` back together. Shown elements are left as they are. */
export declare function openDisperse(node: HTMLElement, options?: EffectOptions): Promise<void>;
