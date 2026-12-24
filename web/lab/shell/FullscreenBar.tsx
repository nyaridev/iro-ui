// The bar over a column that fills the window: which look it is, the arrows to the others and the way out. It shows for
// a moment, then tucks itself away at the top edge, where the pointer (or a tap, or Tab) brings it back.

// ── Dependencies ──────────────────────────
import { useCallback, useEffect, useRef, useState } from "react";
import { Icon, IconButton } from "../../src";
import { ChevronLeftIcon, ChevronRightIcon, FullscreenExitIcon } from "../../src/icons";
import type { Look } from "./looks";

// ── Constants ─────────────────────────────
/** How long it stays by itself. */
const LINGER = 2500;
/** How close to the top edge the pointer calls it. */
const EDGE = 12;

// ── Types ─────────────────────────────────
interface FullscreenBarProps {
  open: boolean;
  /** The look shown. */
  look?: Look;
  /** Left out when there's no other column to go to. */
  onStep?: (by: 1 | -1) => void;
  onClose: () => void;
}

// ── Public API ────────────────────────────
/** The arrows and the way out, over the column that fills the window. */
export function FullscreenBar({ open, look, onStep, onClose }: FullscreenBarProps) {
  const bar = useRef<HTMLDivElement>(null);
  const timer = useRef(0);
  const [awake, setAwake] = useState(false);

  const wake = useCallback(() => {
    clearTimeout(timer.current);
    setAwake(true);
    timer.current = window.setTimeout(() => setAwake(false), LINGER);
  }, []);

  useEffect(() => {
    if (!open) return;
    // The button that opened it is covered now; the arrows and Tab go on from here.
    bar.current?.focus({ preventScroll: true });
    const onPointer = (event: PointerEvent) => {
      if (event.clientY <= EDGE) wake();
    };
    window.addEventListener("pointermove", onPointer);
    window.addEventListener("pointerdown", onPointer);
    return () => {
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("pointerdown", onPointer);
      clearTimeout(timer.current);
      setAwake(false);
    };
  }, [open, wake]);

  // Another look says its name.
  // biome-ignore lint/correctness/useExhaustiveDependencies: `look` is what it answers to.
  useEffect(() => {
    if (open) wake();
  }, [open, look?.id, wake]);

  return (
    // biome-ignore lint/a11y/useSemanticElements: a group of buttons, not of form fields.
    <div
      ref={bar}
      role="group"
      aria-label="Fullscreen"
      tabIndex={-1}
      className="lab-full-bar"
      data-open={open}
      data-awake={awake || undefined}
      onPointerLeave={wake}
    >
      {onStep && (
        <IconButton
          size="sm"
          icon={<Icon icon={ChevronLeftIcon} />}
          label="Previous column"
          shortcut="←"
          onClick={() => onStep(-1)}
        />
      )}
      <span className="lab-full-look" aria-live="polite">
        <strong>{look?.style}</strong> {look?.theme}
      </span>
      {onStep && (
        <IconButton
          size="sm"
          icon={<Icon icon={ChevronRightIcon} />}
          label="Next column"
          shortcut="→"
          onClick={() => onStep(1)}
        />
      )}
      <IconButton
        size="sm"
        icon={<Icon icon={FullscreenExitIcon} />}
        label="Leave fullscreen"
        shortcut="Esc"
        onClick={onClose}
      />
    </div>
  );
}
