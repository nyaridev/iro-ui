// useNarrow: whether a Tin Moon screen is narrower than its container queries' breakpoint, for what CSS can't do
// alone (the timelines' lists, a hidden pane kept out of reach). Calendar, Notes and Contacts share it.

// ── Dependencies ──────────────────────────
import { useEffect, useState } from "react";

// ── Public API ────────────────────────────
/** Whether the screen itself is narrower than `width` rem, not the window. */
export function useNarrow(root: { current: HTMLElement | null }, width = 48) {
  const [narrow, setNarrow] = useState(false);
  useEffect(() => {
    if (!root.current) return;
    const rem = Number.parseFloat(getComputedStyle(root.current.ownerDocument.documentElement).fontSize);
    const observer = new ResizeObserver(([{ contentRect }]) => setNarrow(contentRect.width < width * rem));
    observer.observe(root.current);
    return () => observer.disconnect();
  }, [root, width]);
  return narrow;
}
