import type { SyntaxToken } from "./tokenize";
/** `iro-syntax-<type>`, and a paren's depth up to 3. */
export declare function syntaxClasses(token: SyntaxToken): string;
