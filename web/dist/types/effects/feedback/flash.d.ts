import { type FeedbackOptions } from "../options";
/** Sweeps a highlight across `node`; resolves when it's gone. */
export declare function flash(node: HTMLElement, options?: FeedbackOptions): Promise<void>;
