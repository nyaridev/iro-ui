// The classes a prompt token draws with (syntax-text.css), shared by SyntaxText's runs and SyntaxEditor's marks.

import type { SyntaxToken } from "./tokenize";

/** `iro-syntax-<type>`, and a paren's depth up to 3. */
export function syntaxClasses(token: SyntaxToken): string {
  const depth = token.type === "paren" ? ` iro-syntax-d${Math.min(token.depth ?? 1, 3)}` : "";
  return `iro-syntax-${token.type}${depth}`;
}
