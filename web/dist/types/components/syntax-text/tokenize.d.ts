export type SyntaxTokenType = "paren" | "bracket" | "weight" | "lora" | "lora-name" | "lora-strength" | "wildcard" | "choice" | "break" | "escape" | "invalid";
export interface SyntaxToken {
    from: number;
    to: number;
    type: SyntaxTokenType;
    /** Nesting depth for parens/brackets (1-based). */
    depth?: number;
    message?: string;
}
/** A group's ":1.2" weight; also ".5", "+1.2" and "1.", as ComfyUI reads them. Shared by the
 * explainer and the weight keys so all three agree. */
export declare const WEIGHT_TAIL: RegExp;
/** Every token in a prompt, sorted by where it starts (outer before inner). */
export declare function tokenizePrompt(text: string): SyntaxToken[];
