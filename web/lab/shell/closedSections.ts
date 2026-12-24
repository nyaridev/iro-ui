// Which of the sidebar's sections are closed, remembered per browser. All are open until someone closes one, so a new
// section or page is seen.

// ── Dependencies ──────────────────────────
import { useState } from "react";

// ── Constants ─────────────────────────────
const KEY = "iro-lab-closed-sections";

// ── Private helpers ───────────────────────
/** The remembered sections; storage can be blocked or hold something else, and then none are closed. */
function remembered(): string[] {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    return Array.isArray(value) ? value.filter((each) => typeof each === "string") : [];
  } catch {
    return [];
  }
}

// ── Public API ────────────────────────────
/** The closed sections' keys, and what opens or closes one. */
export function useClosedSections(): [string[], (key: string, open: boolean) => void] {
  const [closed, setClosed] = useState(remembered);
  function setOpen(key: string, open: boolean) {
    const next = closed.filter((each) => each !== key);
    if (!open) next.push(key);
    setClosed(next);
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
    } catch {}
  }
  return [closed, setOpen];
}
