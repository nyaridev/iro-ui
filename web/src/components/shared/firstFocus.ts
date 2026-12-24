// Where the keyboard starts in a window with a × in its header (Dialog, Sheet): in the field its body begins with, so
// Enter right after opening doesn't press ×.

import type { RefObject } from "react";

// ── Constants ─────────────────────────────
/** What Tab stops at; the hidden inputs under checkboxes and switches aren't. */
const TAB_STOP = ["a[href]", "button", "input", "select", "textarea", "[tabindex]"]
  .map((each) => `${each}:not([tabindex="-1"], [aria-hidden="true"], :disabled)`)
  .join(", ");
/** What takes typing or a choice, where Enter does no harm. */
const FIELD = [
  'input:not([type="file"], [type="button"], [type="submit"])',
  "select",
  "textarea",
  ...["combobox", "checkbox", "radio", "switch"].map((role) => `[role="${role}"]`),
].join(", ");

// ── Public API ────────────────────────────
/** Base UI's `initialFocus` for a popup: the field `body` begins with, else its own pick. A finger opens it on the popup
 *  itself, so no keyboard covers it. */
export function firstFocus(popup: RefObject<HTMLElement | null>, body: RefObject<HTMLElement | null>) {
  return (openedBy: string): HTMLElement | true => {
    if (openedBy === "touch") return popup.current ?? true;
    const first = body.current?.querySelector<HTMLElement>(TAB_STOP);
    return first?.matches(FIELD) ? first : true;
  };
}
