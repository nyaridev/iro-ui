// Scrolling a template does for a click: it glides there, and goes at once where the look keeps still.

import { motionOf } from "../../src/effects";

const BY_HAND = ["wheel", "touchmove", "pointerdown", "keydown"] as const;

/** The `behavior` of a scroll inside `element`. */
export const pace = (element: Element | null): ScrollBehavior =>
  ["full", "smooth"].includes(motionOf(element)) ? "smooth" : "auto";

/** Scrolls the page to `target`; its `scroll-margin` keeps it clear of a sticky header. */
export const glideTo = (target: Element | null | undefined, block: ScrollLogicalPosition = "start") =>
  target?.scrollIntoView({ behavior: pace(target), block });

/** Calls `moved` when the reader scrolls by hand: until then a list keeps the part jumped to marked. Returns the undo. */
export function onScrollByHand(moved: () => void) {
  for (const each of BY_HAND) window.addEventListener(each, moved, { passive: true });
  return () => {
    for (const each of BY_HAND) window.removeEventListener(each, moved);
  };
}
