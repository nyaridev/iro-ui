// One column over the whole window. It leaves its place in the frame and grows from there, laid out at every size on the
// way, while the rest of the Lab stays put under it; closing takes it back. The arrows wipe to the next column at the
// same scroll position, so two looks can be compared in place. Meanwhile the column does its own scrolling, and hands
// the position back to the stage.

// ── Dependencies ──────────────────────────
import { type RefObject, useCallback, useEffect, useLayoutEffect, useState } from "react";
import { flushSync } from "react-dom";
import type { Look } from "./looks";
import { timingOf } from "./timing";

// ── Constants ─────────────────────────────
const ID = "lab-fullscreen";
/** Keys belong to these while they have the focus. */
const TYPING = "input, textarea, select, [contenteditable]:not([contenteditable='false'])";
const TAKES_ARROWS = `${TYPING}, audio, video, [role="slider"], [role="tablist"], [role="radiogroup"], [role="listbox"], [role="grid"], [role="tree"], [role="menu"], [role="menubar"], [role="toolbar"]`;
/** What a template opens over itself, which Escape closes first. */
const POPUPS = `.iro-root-layer :is([role="dialog"], [role="alertdialog"], [role="menu"], [role="listbox"])`;

// ── Types ─────────────────────────────────
export interface Fullscreen {
  /** The look of the column that fills the window. */
  id: number;
  /** The column it's being wiped over. */
  under?: number;
  phase: "opening" | "open" | "closing";
}

// ── Private helpers ───────────────────────
const px = ({ top, left, width, height }: Pick<DOMRect, "top" | "left" | "width" | "height">) => ({
  top: `${top}px`,
  left: `${left}px`,
  width: `${width}px`,
  height: `${height}px`,
});

/** Whether there's more than fits. */
const scrolls = (part: Element) => part.scrollHeight > part.clientHeight + 1;

/** Where a column sits in the frame: under its header, down to the stage's end. */
function placeOf(stage: HTMLElement, head: Element, hasBar: boolean) {
  const bar = head.getBoundingClientRect();
  const room = stage.getBoundingClientRect();
  // The last column's own scrollbar goes where the stage's is.
  const isLast = Math.abs(room.left + stage.clientWidth - bar.right) < 1;
  const right = isLast && hasBar ? room.right : bar.right;
  const height = room.top + stage.clientHeight - bar.bottom;
  return px({ top: bar.bottom, left: bar.left, width: right - bar.left, height });
}

/** Animates a column in place of whatever moved it before; `done` runs once it's there. */
function play(column: HTMLElement, clock: Element, frames: Keyframe[], done: () => void): void {
  settle(column);
  const trip = column.animate(frames, { id: ID, ...timingOf(clock), fill: "forwards" });
  trip.onfinish = () => {
    done();
    trip.cancel();
  };
}

/** Drops what's moving a column, unfinished. */
function settle(column: Element): void {
  for (const each of column.getAnimations()) if (each.id === ID) each.cancel();
}

// ── Public API ────────────────────────────
/** The column that fills the window, if one does, and what opens, changes and closes it. */
export function useFullscreen(looks: Look[], stage: RefObject<HTMLElement | null>) {
  const [full, setFull] = useState<Fullscreen | null>(null);

  const partsOf = useCallback(
    (id: number) => {
      const find = (part: string) => stage.current?.querySelector<HTMLElement>(`.lab-${part}[data-look="${id}"]`);
      const [column, head] = [find("column"), find("column-head")];
      return stage.current && column && head ? { stage: stage.current, column, head } : null;
    },
    [stage],
  );

  const open = useCallback(
    (id: number) => {
      const parts = partsOf(id);
      if (!parts) return;
      const { stage, column, head } = parts;
      // One still on its way back turns round where it is.
      const isBack = column.dataset.full === "";
      const from = isBack ? px(column.getBoundingClientRect()) : null;
      const { scrollTop } = isBack ? column : stage;
      const hasBar = scrolls(stage);
      for (const each of stage.querySelectorAll(".lab-column")) settle(each);
      flushSync(() => setFull({ id, phase: "opening" }));
      const whole = px({ top: 0, left: 0, width: innerWidth, height: innerHeight });
      play(column, head, [from ?? placeOf(stage, head, hasBar), whole], () =>
        flushSync(() => setFull({ id, phase: "open" })),
      );
      column.scrollTop = scrollTop;
    },
    [partsOf],
  );

  const close = useCallback(() => {
    const parts = full && full.phase !== "closing" && partsOf(full.id);
    if (!parts) return;
    const { stage, column, head } = parts;
    const { scrollTop } = column;
    const from = px(column.getBoundingClientRect());
    flushSync(() => setFull({ id: full.id, phase: "closing" }));
    // With more columns than fit, the one shown last can be out of the stage's sight.
    const [room, bar] = [stage, head].map((part) => part.getBoundingClientRect());
    if (bar.left < room.left || bar.right > room.right) stage.scrollLeft += bar.left - room.left;
    stage.scrollTop = scrollTop;
    play(column, head, [from, placeOf(stage, head, scrolls(column))], () => {
      const { scrollTop } = column;
      flushSync(() => setFull(null));
      stage.scrollTop = scrollTop;
    });
    column.scrollTop = scrollTop;
    head.querySelector<HTMLElement>("[data-fullscreen]")?.focus({ preventScroll: true });
  }, [full, partsOf]);

  /** Shows the next column (1) or the one before (-1), round and round. */
  const step = useCallback(
    (by: 1 | -1) => {
      if (!full || full.phase === "closing" || looks.length < 2) return;
      const at = looks.findIndex(({ id }) => id === full.id);
      const { id } = looks[(at + by + looks.length) % looks.length];
      const [old, next] = [partsOf(full.id), partsOf(id)];
      if (!old || !next) return;
      const { scrollTop } = old.column;
      // A quick second press goes on from the whole column, not from half of one.
      settle(old.column);
      flushSync(() => setFull({ id, under: full.id, phase: "open" }));
      const hidden = by > 0 ? "inset(0 0 0 100%)" : "inset(0 100% 0 0)";
      play(next.column, next.head, [{ clipPath: hidden }, { clipPath: "inset(0 0 0 0)" }], () =>
        flushSync(() => setFull({ id, phase: "open" })),
      );
      next.column.scrollTop = scrollTop;
    },
    [full, looks, partsOf],
  );

  // A screen that fills the page fills the column instead, whatever size it's at.
  const [id, under] = [full?.id, full?.under];
  useLayoutEffect(() => {
    const columns = [id, under].flatMap((each) => (each === undefined ? [] : (partsOf(each)?.column ?? [])));
    const measure = () => {
      for (const column of columns) column.style.setProperty("--lab-room", `${column.clientHeight}px`);
    };
    measure();
    const observer = new ResizeObserver(measure);
    for (const column of columns) observer.observe(column);
    return () => {
      observer.disconnect();
      for (const column of columns) column.style.removeProperty("--lab-room");
    };
  }, [id, under, partsOf]);

  // The template's own keys come first: the arrows in a slider, Escape in a menu.
  useEffect(() => {
    if (!full) return;
    const onKey = (event: KeyboardEvent) => {
      const { key, target, altKey, ctrlKey, metaKey, shiftKey } = event;
      const by = { ArrowLeft: -1, ArrowRight: 1 }[key] as 1 | -1 | undefined;
      if (event.defaultPrevented || altKey || ctrlKey || metaKey || shiftKey || (key !== "Escape" && !by)) return;
      if (partsOf(full.id)?.column.querySelector(POPUPS)) return;
      const focused = target instanceof HTMLElement ? target : null;
      if (by) {
        if (!focused?.closest(TAKES_ARROWS)) step(by);
      } else if (focused?.closest(TYPING)) focused.blur();
      else close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [full, partsOf, step, close]);

  return { full, open, close, step };
}
