// ImageFramer: a picture placed on a canvas of another size, the canvas at its aspect ratio with a rule-of-thirds grid
// and the picture where the frame puts it. Drag or the arrow keys move it within the room it has (Shift for bigger
// steps); + and − zoom; 0 centers it. A drag shows on screen and is committed on release, so one drag is one change.
// The page keeps the mouse wheel for scrolling (ADR-0019).

// ── Dependencies ──────────────────────────
import { type ComponentProps, type KeyboardEvent, type PointerEvent, type ReactNode, useRef, useState } from "react";
import { cx } from "../shared/cx";
import { type FrameSize, framePlacement, frameRoom, type ImageFrame, MAX_ZOOM } from "./frame";

// ── Types ─────────────────────────────────
export type { ImageFrame, ImageFrameResize } from "./frame";

export interface ImageFramerProps extends Omit<ComponentProps<"div">, "children" | "onChange"> {
  src: string;
  alt: string;
  /** The picture's size in pixels. */
  image: FrameSize;
  /** The canvas's size in pixels. */
  canvas: FrameSize;
  frame: ImageFrame;
  onChange: (frame: ImageFrame) => void;
  /** Drawn over the picture and placed with it (a mask). */
  overlay?: ReactNode;
  /** What shows where the picture doesn't cover the canvas (a CSS color). */
  fill?: string;
  /** The canvas's height at most, in pixels (default 300); it's never wider than its container. */
  maxHeight?: number;
}

// ── Private helpers ───────────────────────
const clamp = (n: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, n));
const pct = (n: number, of: number) => `${(n / of) * 100}%`;

// ── Public API ────────────────────────────
/** A picture on a canvas of another size, moved and zoomed to frame it. */
export function ImageFramer({
  src,
  alt,
  image,
  canvas,
  frame,
  onChange,
  overlay,
  fill,
  maxHeight = 300,
  className,
  style,
  ...rest
}: ImageFramerProps) {
  const box = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; y: number; from: ImageFrame } | null>(null);
  const [draft, setDraft] = useState<ImageFrame | null>(null);
  const shown = draft ?? frame;
  const place = framePlacement(image, canvas, shown);
  const room = frameRoom(image, canvas, shown);
  const movable = shown.resize !== "stretch" && (room.width > 0.5 || room.height > 0.5);

  /** The frame moved by a distance in canvas pixels. */
  const moved = (from: ImageFrame, dx: number, dy: number): ImageFrame => {
    const r = frameRoom(image, canvas, from);
    return {
      ...from,
      x: r.width > 0.5 ? clamp(from.x + dx / r.width, -1, 1) : from.x,
      y: r.height > 0.5 ? clamp(from.y + dy / r.height, -1, 1) : from.y,
    };
  };

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (!movable || event.button !== 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    drag.current = { x: event.clientX, y: event.clientY, from: frame };
  };
  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    const el = box.current;
    if (!d || !el) return;
    const perPixel = canvas.width / el.clientWidth;
    setDraft(moved(d.from, (event.clientX - d.x) * perPixel, (event.clientY - d.y) * perPixel));
  };
  const onPointerUp = () => {
    if (draft) onChange(draft);
    drag.current = null;
    setDraft(null);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const step = (event.shiftKey ? 0.25 : 0.05) * Math.max(canvas.width, canvas.height);
    const arrows: Record<string, [number, number]> = {
      ArrowLeft: [-step, 0],
      ArrowRight: [step, 0],
      ArrowUp: [0, -step],
      ArrowDown: [0, step],
    };
    const arrow = arrows[event.key];
    if (arrow && movable) onChange(moved(frame, arrow[0], arrow[1]));
    else if ((event.key === "+" || event.key === "=") && frame.resize !== "stretch")
      onChange({ ...frame, zoom: clamp(frame.zoom + 0.1, 1, MAX_ZOOM) });
    else if (event.key === "-" && frame.resize !== "stretch")
      onChange({ ...frame, zoom: clamp(frame.zoom - 0.1, 1, MAX_ZOOM) });
    else if (event.key === "0") onChange({ ...frame, zoom: 1, x: 0, y: 0 });
    else return;
    event.preventDefault();
  };

  return (
    // biome-ignore lint/a11y/useSemanticElements: a fieldset is for form fields; this is a picture tool.
    <div
      ref={box}
      role="group"
      // biome-ignore lint/a11y/noNoninteractiveTabindex: the canvas takes the arrow keys while focused.
      tabIndex={0}
      aria-label={`${alt} on the ${canvas.width}×${canvas.height} canvas. Arrow keys move it, plus and minus zoom, 0 centers it.`}
      data-movable={movable || undefined}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      onKeyDown={onKeyDown}
      className={cx("iro-image-framer", className)}
      style={{
        aspectRatio: `${canvas.width} / ${canvas.height}`,
        width: `min(100%, ${(maxHeight * canvas.width) / canvas.height}px)`,
        ...(fill ? { background: fill } : null),
        ...style,
      }}
      {...rest}
    >
      <div
        className="iro-image-framer-picture"
        style={{
          left: pct(place.left, canvas.width),
          top: pct(place.top, canvas.height),
          width: pct(place.width, canvas.width),
          height: pct(place.height, canvas.height),
        }}
      >
        <img src={src} alt={alt} draggable={false} />
        {overlay}
      </div>
      {/* Rule of thirds. */}
      <div aria-hidden="true" className="iro-image-framer-grid">
        {[1, 2].map((n) => (
          <span key={`v${n}`} data-axis="x" style={{ left: `${(n * 100) / 3}%` }} />
        ))}
        {[1, 2].map((n) => (
          <span key={`h${n}`} data-axis="y" style={{ top: `${(n * 100) / 3}%` }} />
        ))}
      </div>
    </div>
  );
}
