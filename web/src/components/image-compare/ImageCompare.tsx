// ImageCompare: two pictures in one box, to see what changed between them. `flip` shows one at a time and a click (or
// Space while focused) switches, so the eye catches the difference in place; `slider` puts B under A with a handle
// dragged (or moved with ← →) to reveal one or the other; `side` puts them side by side (stacked in a narrow box). Both
// fit the same box, so pictures of one size line up exactly, and a corner tag says which is which. Give it a height.

// ── Dependencies ──────────────────────────
import { type ComponentProps, type KeyboardEvent, type PointerEvent, useRef, useState } from "react";
import { SwapHorizontalIcon } from "../../icons";
import { Icon } from "../icon/Icon";
import { cx } from "../shared/cx";

// ── Types ─────────────────────────────────
export type ImageCompareMode = "flip" | "slider" | "side";

export interface ImageCompareSide {
  src: string;
  /** Its tag and alt text: "A · euler". */
  label: string;
}

export interface ImageCompareProps extends Omit<ComponentProps<"div">, "children"> {
  a: ImageCompareSide;
  b: ImageCompareSide;
  mode: ImageCompareMode;
  /** The slider handle's accessible name. */
  handleLabel?: string;
}

// ── Private helpers ───────────────────────
const clamp = (value: number) => Math.min(Math.max(value, 0), 100);

function Flip({ a, b }: { a: ImageCompareSide; b: ImageCompareSide }) {
  const [showB, setShowB] = useState(false);
  const shown = showB ? b : a;
  return (
    // Named by its tags ("A · euler Click to switch"), so the name holds the text on screen.
    <button type="button" className="iro-image-compare-flip" onClick={() => setShowB((was) => !was)}>
      {/* Both stay loaded, so switching is instant. */}
      <img src={a.src} alt="" draggable={false} data-hidden={showB || undefined} />
      <img src={b.src} alt="" draggable={false} data-hidden={!showB || undefined} />
      <span className="iro-image-compare-tag">{shown.label}</span>
      <span className="iro-image-compare-tag" data-end="">
        Click to switch
      </span>
    </button>
  );
}

function Slider({ a, b, handleLabel }: { a: ImageCompareSide; b: ImageCompareSide; handleLabel: string }) {
  const box = useRef<HTMLDivElement>(null);
  const [at, setAt] = useState(50);
  // Held from the press until the capture ends, so a style can glide the keys' moves and not the drag's.
  const [dragging, setDragging] = useState(false);
  const move = (event: PointerEvent) => {
    const rect = box.current?.getBoundingClientRect();
    if (rect) setAt(clamp(((event.clientX - rect.left) / rect.width) * 100));
  };
  const onKey = (event: KeyboardEvent) => {
    const step = event.shiftKey ? 10 : 2;
    if (event.key === "ArrowLeft") setAt((was) => clamp(was - step));
    else if (event.key === "ArrowRight") setAt((was) => clamp(was + step));
    else if (event.key === "Home") setAt(0);
    else if (event.key === "End") setAt(100);
    else return;
    event.preventDefault();
  };
  return (
    <div
      ref={box}
      className="iro-image-compare-slider"
      data-dragging={dragging || undefined}
      onPointerDown={(event) => {
        event.currentTarget.setPointerCapture(event.pointerId);
        setDragging(true);
        move(event);
      }}
      onPointerMove={(event) => {
        if (event.currentTarget.hasPointerCapture(event.pointerId)) move(event);
      }}
      onLostPointerCapture={() => setDragging(false)}
    >
      <img src={b.src} alt={b.label} draggable={false} />
      <img src={a.src} alt={a.label} draggable={false} style={{ clipPath: `inset(0 ${100 - at}% 0 0)` }} />
      <div
        role="slider"
        tabIndex={0}
        aria-label={handleLabel}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(at)}
        onKeyDown={onKey}
        className="iro-image-compare-handle"
        style={{ left: `${at}%` }}
      >
        <span className="iro-image-compare-line" />
        <span className="iro-image-compare-grip">
          <Icon icon={SwapHorizontalIcon} size={12} />
        </span>
      </div>
      <span className="iro-image-compare-tag">{a.label}</span>
      <span className="iro-image-compare-tag" data-end="">
        {b.label}
      </span>
    </div>
  );
}

// ── Public API ────────────────────────────
/** Two pictures in one box: flip between them, slide a line across, or side by side. */
export function ImageCompare({
  a,
  b,
  mode,
  handleLabel = "Where the images meet",
  className,
  ...rest
}: ImageCompareProps) {
  return (
    <div data-mode={mode} className={cx("iro-image-compare", className)} {...rest}>
      {mode === "side" ? (
        <div className="iro-image-compare-side">
          {[a, b].map((side) => (
            <div key={side.src} className="iro-image-compare-cell">
              <img src={side.src} alt={side.label} draggable={false} />
              <span className="iro-image-compare-tag">{side.label}</span>
            </div>
          ))}
        </div>
      ) : mode === "flip" ? (
        <Flip a={a} b={b} />
      ) : (
        <Slider a={a} b={b} handleLabel={handleLabel} />
      )}
    </div>
  );
}
