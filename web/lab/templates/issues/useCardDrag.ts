// The board's dragging of cards with a mouse or pen: which card is held, where it would land, and its glide into place.
// A column is marked `data-column`, a card `data-issue`. A finger scrolls the page; touch and keys use a card's menu.

// ── Dependencies ──────────────────────────
import {
  type CSSProperties,
  type MouseEvent,
  type PointerEvent,
  type RefObject,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { pace } from "../glide";
import type { Status } from "./data";

// ── Constants ─────────────────────────────
/** A press that moves less than this, in px, is a click. */
const SLACK = 4;

// ── Types ─────────────────────────────────
export interface Drag {
  id: string;
  /** How far the pointer has gone, in px. */
  x: number;
  y: number;
  /** The column it would land in, and the card it would land over; null is the end. */
  status: Status;
  before: string | null;
}

type Move = (id: string, status: Status, before?: string | null) => void;

// ── Public API ────────────────────────────
/** Dragging for the cards inside `board`; `move` also glides a card its menu moves. */
export function useCardDrag(board: RefObject<HTMLElement | null>, onMove: Move) {
  const [drag, setDrag] = useState<Drag | null>(null);
  const start = useRef<{ id: string; x: number; y: number } | null>(null);
  /** A drag ends in a click too, which must not open the card. */
  const dragged = useRef(false);
  /** Where a card just moved was, for its glide. */
  const left = useRef<{ id: string; box: DOMRect } | null>(null);

  const find = (id: string) => board.current?.querySelector<HTMLElement>(`[data-issue="${id}"]`);
  const move: Move = (id, status, before) => {
    const box = find(id)?.getBoundingClientRect();
    if (box) left.current = { id, box };
    onMove(id, status, before);
  };
  const stop = () => {
    start.current = null;
    setDrag(null);
  };

  useLayoutEffect(() => {
    const from = left.current;
    left.current = null;
    const card = from && find(from.id);
    if (!card || pace(card) === "auto") return;
    const to = card.getBoundingClientRect();
    const look = getComputedStyle(card);
    card.animate([{ translate: `${from.box.x - to.x}px ${from.box.y - to.y}px` }, { translate: "0 0" }], {
      duration: Number.parseFloat(look.getPropertyValue("--iro-dur")),
      easing: look.getPropertyValue("--iro-ease"),
    });
  });

  const held = drag !== null;
  useEffect(() => {
    if (!held) return;
    const cancel = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      event.preventDefault();
      start.current = null;
      setDrag(null);
    };
    // Before anything else that Escape closes.
    window.addEventListener("keydown", cancel, true);
    return () => window.removeEventListener("keydown", cancel, true);
  }, [held]);

  const landing = (id: string, event: PointerEvent): Pick<Drag, "status" | "before"> | null => {
    const column = [...(board.current?.querySelectorAll<HTMLElement>("[data-column]") ?? [])].find((each) => {
      const box = each.getBoundingClientRect();
      return (
        event.clientX >= box.left && event.clientX < box.right && event.clientY >= box.top && event.clientY < box.bottom
      );
    });
    if (!column) return null;
    const under = [...column.querySelectorAll<HTMLElement>("[data-issue]")].find((each) => {
      const box = each.getBoundingClientRect();
      return each.dataset.issue !== id && event.clientY < box.top + box.height / 2;
    });
    return { status: column.dataset.column as Status, before: under?.dataset.issue ?? null };
  };

  const propsFor = (id: string, status: Status) => ({
    "data-issue": id,
    "data-dragging": drag?.id === id || undefined,
    style: drag?.id === id ? ({ "--drag-x": `${drag.x}px`, "--drag-y": `${drag.y}px` } as CSSProperties) : undefined,
    onPointerDown: (event: PointerEvent<HTMLElement>) => {
      dragged.current = false;
      const onMenu = event.target instanceof Element && event.target.closest(".tpl-issues-card-menu");
      if (event.button !== 0 || event.pointerType === "touch" || onMenu) return;
      start.current = { id, x: event.clientX, y: event.clientY };
    },
    onPointerMove: (event: PointerEvent<HTMLElement>) => {
      if (start.current?.id !== id) return;
      // Let go outside the card, before it was held.
      if (event.buttons === 0) return stop();
      const x = event.clientX - start.current.x;
      const y = event.clientY - start.current.y;
      if (!dragged.current) {
        if (Math.hypot(x, y) < SLACK) return;
        dragged.current = true;
        event.currentTarget.setPointerCapture(event.pointerId);
      }
      setDrag({ id, x, y, ...(landing(id, event) ?? { status, before: id }) });
    },
    onPointerUp: () => {
      // Over its own place, or outside every column, it goes back.
      if (drag && drag.before !== drag.id) move(id, drag.status, drag.before);
      stop();
    },
    onPointerCancel: stop,
    onClickCapture: (event: MouseEvent) => {
      // A click from the keyboard has no `detail`, and never ends a drag.
      if (dragged.current && event.detail !== 0) event.stopPropagation();
      dragged.current = false;
    },
  });

  return { drag, move, propsFor };
}
