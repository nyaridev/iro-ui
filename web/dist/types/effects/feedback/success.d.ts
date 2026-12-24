import { type FeedbackOptions } from "../options";
/** Runs light around `node`, then lifts it and lets the light go; resolves when it has faded. */
export declare function success(node: HTMLElement, options?: FeedbackOptions): Promise<void>;
