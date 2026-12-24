import { type PulseOptions } from "../options";
/** Pulses soft bands of light out of `node`'s edge; resolves when the last has faded. */
export declare function pulse(node: HTMLElement, options?: PulseOptions): Promise<void>;
