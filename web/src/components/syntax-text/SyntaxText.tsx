// SyntaxText: a prompt shown in the prompt syntax's colors, without an editor (help pages, history). It draws the same
// token classes as SyntaxEditor, nested the way CodeMirror nests its marks (a LoRA's box around its name), so both read
// alike; an error's reason shows on hover.

// ── Dependencies ──────────────────────────
import { type ComponentProps, type ReactNode, useMemo } from "react";
import { cx } from "../shared/cx";
import { syntaxClasses } from "./classes";
import { type SyntaxToken, tokenizePrompt } from "./tokenize";

// ── Types ─────────────────────────────────
export interface SyntaxTextProps extends Omit<ComponentProps<"code">, "children"> {
  text: string;
}

// ── Private helpers ───────────────────────
/** `text` from `from` to `to` with its tokens as spans; the tokenizer sorts outer before inner, so the tokens after one
 *  that start inside it are its children. */
function render(text: string, tokens: SyntaxToken[], from: number, to: number): ReactNode[] {
  const out: ReactNode[] = [];
  let at = from;
  let i = 0;
  while (i < tokens.length) {
    const token = tokens[i];
    let end = i + 1;
    while (end < tokens.length && tokens[end].from < token.to) end++;
    if (token.from > at) out.push(text.slice(at, token.from));
    out.push(
      <span key={`${token.from}-${token.type}`} className={syntaxClasses(token)} title={token.message}>
        {render(text, tokens.slice(i + 1, end), token.from, token.to)}
      </span>,
    );
    at = token.to;
    i = end;
  }
  if (at < to) out.push(text.slice(at, to));
  return out;
}

// ── Public API ────────────────────────────
/** A prompt in the syntax's colors, read-only. */
export function SyntaxText({ text, className, ...rest }: SyntaxTextProps) {
  const parts = useMemo(
    () =>
      render(
        text,
        tokenizePrompt(text).filter((token) => token.to > token.from),
        0,
        text.length,
      ),
    [text],
  );
  return (
    <code className={cx("iro-syntax-text", className)} {...rest}>
      {parts}
    </code>
  );
}
