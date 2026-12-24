// Calendar's moving of entries: drag one with a mouse or pen, or press Shift and an arrow on it. A view marks its days
// with `data-day` inside a `data-days` box, and a time axis with `data-track`; without one, only the day changes.

// ── Dependencies ──────────────────────────
import {
  type CSSProperties,
  type KeyboardEvent,
  type MouseEvent,
  type PointerEvent,
  useEffect,
  useRef,
  useState,
} from "react";
import { addDays, type Entry } from "./company";

// ── Constants ─────────────────────────────
/** The hours a day's timeline shows, in minutes. */
export const OPEN = 8 * 60;
export const CLOSE = 24 * 60;
/** Times snap to this many minutes. */
const SNAP = 15;
/** A press that moves less than this, in px, is a click. */
const SLACK = 5;

// ── Types ─────────────────────────────────
export interface Drag {
  id: string;
  /** How far the pointer has gone, in px. */
  x: number;
  y: number;
  /** Where it would land. */
  day: string;
  minutes: number;
}

export interface EntryMoves {
  drag: Drag | null;
  /** What an entry's button needs, with the style it already has. `timed` when left and right change its time. */
  propsFor: (entry: Entry, timed: boolean, style?: CSSProperties) => object;
}

interface MoveOptions {
  onMove: (entry: Entry, day: string, minutes: number, by: "drag" | "keys") => void;
  onOpen: (entry: Entry) => void;
}

// ── Private helpers ───────────────────────
/** A shift in minutes, kept inside the day. */
const within = ({ from, to }: Entry, minutes: number) => Math.min(CLOSE - to, Math.max(OPEN - from, minutes));

// ── Public API ────────────────────────────
/** Dragging and keyboard moves for the entries inside `root`. */
export function useEntryMoves(root: { current: HTMLElement | null }, { onMove, onOpen }: MoveOptions): EntryMoves {
  const [drag, setDrag] = useState<Drag | null>(null);
  const start = useRef<{ x: number; y: number; id: string } | null>(null);
  /** A drag ends in a click too, which must not open the entry. */
  const dragged = useRef(false);
  const refocus = useRef<string | null>(null);

  // A moved entry is drawn somewhere else, as a new button: the focus follows it there.
  useEffect(() => {
    if (!refocus.current) return;
    const id = refocus.current;
    refocus.current = null;
    const active = root.current?.ownerDocument.activeElement;
    if (active instanceof HTMLElement && active.dataset.entry === id) return;
    root.current?.querySelector<HTMLElement>(`[data-entry="${id}"]`)?.focus();
  });

  const landing = (entry: Entry, event: PointerEvent<HTMLElement>) => {
    const button = event.currentTarget;
    const days = button.closest("[data-days]")?.querySelectorAll<HTMLElement>("[data-day]") ?? [];
    const under = [...days].find((each) => {
      const box = each.getBoundingClientRect();
      return (
        event.clientX >= box.left && event.clientX < box.right && event.clientY >= box.top && event.clientY < box.bottom
      );
    });
    const track = button.closest<HTMLElement>("[data-track]");
    const moved = event.clientX - (start.current?.x ?? event.clientX);
    const minutes = track ? Math.round(((moved / track.clientWidth) * (CLOSE - OPEN)) / SNAP) * SNAP : 0;
    return { day: under?.dataset.day ?? entry.day, minutes: within(entry, minutes) };
  };
  const stop = () => {
    start.current = null;
    setDrag(null);
  };

  const propsFor = (entry: Entry, timed: boolean, style?: CSSProperties) => ({
    "data-entry": entry.id,
    "data-dragging": drag?.id === entry.id || undefined,
    style:
      drag?.id === entry.id
        ? ({ ...style, "--drag-x": `${drag.x}px`, "--drag-y": `${drag.y}px` } as CSSProperties)
        : style,
    onPointerDown: (event: PointerEvent<HTMLElement>) => {
      dragged.current = false;
      // A finger scrolls the page: on a touch screen the day and time change in the entry's window.
      if (event.button !== 0 || event.pointerType === "touch") return;
      start.current = { x: event.clientX, y: event.clientY, id: entry.id };
      event.currentTarget.setPointerCapture(event.pointerId);
    },
    onPointerMove: (event: PointerEvent<HTMLElement>) => {
      if (start.current?.id !== entry.id) return;
      const x = event.clientX - start.current.x;
      const y = event.clientY - start.current.y;
      if (!dragged.current && Math.hypot(x, y) < SLACK) return;
      dragged.current = true;
      setDrag({ id: entry.id, x, y, ...landing(entry, event) });
    },
    onPointerUp: (event: PointerEvent<HTMLElement>) => {
      if (start.current?.id === entry.id && dragged.current) {
        const { day, minutes } = landing(entry, event);
        if (day !== entry.day || minutes) onMove(entry, day, minutes, "drag");
      }
      stop();
    },
    onPointerCancel: stop,
    onClick: (event: MouseEvent) => {
      // A click from the keyboard has no `detail`, and never ends a drag.
      if (!dragged.current || event.detail === 0) onOpen(entry);
      dragged.current = false;
    },
    onKeyDown: (event: KeyboardEvent<HTMLElement>) => {
      if (event.key === "Escape" && drag) {
        event.preventDefault();
        return stop();
      }
      if (!event.shiftKey || !event.key.startsWith("Arrow")) return;
      event.preventDefault();
      const back = event.key === "ArrowLeft" || event.key === "ArrowUp" ? -1 : 1;
      const sideways = event.key === "ArrowLeft" || event.key === "ArrowRight";
      const days = sideways ? (timed ? 0 : back) : back * (timed ? 1 : 7);
      const minutes = sideways && timed ? within(entry, back * SNAP) : 0;
      if (!days && !minutes) return;
      refocus.current = entry.id;
      onMove(entry, addDays(entry.day, days), minutes, "keys");
    },
  });

  return { drag, propsFor };
}
