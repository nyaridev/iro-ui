// Prompt Corner, the made-up planning tool of a touring theatre company that Calendar, Notes and Contacts show: its mark,
// a stage seen from above with the prompt corner cut out of it, and the bar that opens each screen. Styled in
// calendar.css.

// ── Dependencies ──────────────────────────
import type { ReactNode } from "react";
import { COMPANY, PRODUCTION } from "./company";

// ── Public API ────────────────────────────
/** Prompt Corner's mark, in the text's color. */
export function PromptCornerMark({ size = 20 }: { size?: number }) {
  return (
    <svg viewBox="0 0 20 20" width={size} height={size} aria-hidden="true" style={{ flex: "none" }}>
      <path
        d="M4.500 3h11l1.400 7.200a4 4 0 0 0-3.900 5.700Q11.500 16.500 10 16.500q-4.600 0-8.500-2.300z"
        fill="currentColor"
      />
      <circle cx="16.600" cy="14.200" r="2.200" fill="currentColor" />
    </svg>
  );
}

/** The top bar: the product, the production it's open on, and the screen's own buttons. */
export function PromptCornerBar({ children }: { children?: ReactNode }) {
  return (
    <header className="tpl-calendar-bar">
      <span className="tpl-calendar-brand">
        <PromptCornerMark />
        Prompt Corner
      </span>
      <span className="tpl-calendar-production">
        {PRODUCTION}, {COMPANY}
      </span>
      {children}
    </header>
  );
}
