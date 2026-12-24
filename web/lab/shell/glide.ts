// The sidebar's highlight on its way from one page's row to the next. At rest the row draws its own, so it follows
// whatever the list does; only the trip is a part of its own, moved by the compositor so a page being drawn meanwhile
// can't hold it up.

// ── Dependencies ──────────────────────────
import { type RefObject, useLayoutEffect, useRef } from "react";
import { timingOf } from "./timing";

// ── Private helpers ───────────────────────
const topOf = (part: Element) => part.getBoundingClientRect().top;
/** Whether a row can be seen to be left: not filtered away, in a closed section, from the other view or scrolled past. */
function onShow(row: Element): boolean {
  const list = row.closest(".lab-nav-list")?.getBoundingClientRect();
  if (!list || getComputedStyle(row).visibility === "hidden") return false;
  const { top, bottom } = row.getBoundingClientRect();
  return bottom > list.top && top < list.bottom;
}

/** Moves the mark between two rows. One still on its way sets off again from where it is. */
function glide(mark: HTMLElement, from: Element, to: Element): void {
  const list = mark.parentElement;
  const { duration, easing } = timingOf(mark, "--iro-dur");
  const running = mark.getAnimations()[0];
  if (!list || duration === 0 || !(running || onShow(from))) return;
  const home = topOf(list);
  const start = topOf(running ? mark : from) - home;
  running?.cancel();
  // The rows' own highlights wait for it (CSS).
  list.dataset.gliding = "";
  const trip = mark.animate(
    [start, topOf(to) - home].map((y) => ({ transform: `translateY(${y}px)`, visibility: "visible" })),
    { duration, easing },
  );
  // One that's cut short leaves the rest to the next.
  trip.finished.then(
    () => delete list.dataset.gliding,
    () => undefined,
  );
}

// ── Public API ────────────────────────────
/** A ref for the mark, an element in the list that is hidden at rest; it travels whenever `shown` names another row. */
export function useGlide(shown: string): RefObject<HTMLSpanElement | null> {
  const mark = useRef<HTMLSpanElement>(null);
  const last = useRef<Element | null>(null);
  // biome-ignore lint/correctness/useExhaustiveDependencies: `shown` moves the current row, which is read from the page.
  useLayoutEffect(() => {
    const row = mark.current?.parentElement?.querySelector('[aria-current="page"]') ?? null;
    if (mark.current && last.current && row && row !== last.current) glide(mark.current, last.current, row);
    last.current = row;
  }, [shown]);
  return mark;
}
