// CropBox: a crop box over a picture, like an image editor's. Drag inside it to move it, drag a handle to resize it (at
// a ratio when one is set), drag outside it to draw a new one; the arrow keys move it while it has focus (Shift for
// bigger steps; a pointer never gives it focus, ADR-0019). The rest of the picture is dimmed; a rule-of-thirds grid
// shows while dragging, its size in pixels while dragging or pointed at, and both turn red while it's under `min`. A drag
// shows on screen and is committed on release, so one drag is one change; the box stays where it was released until
// `value` follows (a parent that saves first answers a moment later). The picture itself never changes: the box is in
// its pixels. `readOnly` only shows the box.

// ── Dependencies ──────────────────────────
import {
  type ComponentProps,
  type KeyboardEvent,
  type PointerEvent,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { cx } from "../shared/cx";
import {
  type CropRect,
  HANDLES,
  type Handle,
  moveRect,
  type PictureSize,
  resizeRect,
  settle,
  spanRect,
} from "./geometry";

// ── Constants ─────────────────────────────
/** Where a handle sits on the box, in percent. */
const SPOT: Record<Handle, [number, number]> = {
  nw: [0, 0],
  n: [50, 0],
  ne: [100, 0],
  e: [100, 50],
  se: [100, 100],
  s: [50, 100],
  sw: [0, 100],
  w: [0, 50],
};
/** How long a released box waits for `value` to follow before it goes back to it. */
const HOLD_MS = 1500;

// ── Types ─────────────────────────────────
export type { CropRect };

export interface CropBoxProps extends Omit<ComponentProps<"div">, "children" | "onChange"> {
  src: string;
  alt: string;
  /** A small copy shown until `src` loads (a thumbnail). */
  placeholder?: string;
  /** The picture's size in pixels, upright. */
  size: PictureSize;
  value: CropRect;
  onChange?: (rect: CropRect) => void;
  /** Width over height to keep, or free. */
  ratio?: number | null;
  /** The size the crop should have at least: a number is a short side, a width × height counts each side. */
  min?: PictureSize | number | null;
  readOnly?: boolean;
}

type Drag =
  | { kind: "move"; x: number; y: number; from: CropRect }
  | { kind: "handle"; handle: Handle; x: number; y: number; from: CropRect }
  | { kind: "draw"; at: { x: number; y: number } };

// ── Private helpers ───────────────────────
const pct = (n: number, of: number) => `${(n / of) * 100}%`;
const sameRect = (a: CropRect, b: CropRect) => a.x === b.x && a.y === b.y && a.w === b.w && a.h === b.h;

// ── Public API ────────────────────────────
/** A crop box over a picture: move, resize, draw anew, or only show it. */
export function CropBox({
  src,
  alt,
  placeholder,
  size,
  value,
  onChange,
  ratio = null,
  min = null,
  readOnly = false,
  className,
  ...rest
}: CropBoxProps) {
  const root = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const drag = useRef<Drag | null>(null);
  const [draft, setDraft] = useState<CropRect | null>(null);
  const [room, setRoom] = useState({ width: 0, height: 0 });
  // Where the last drag ended, and the value it was released over: shown while `value` is still that one, so the box
  // doesn't jump back to the old crop until the parent's new value arrives.
  const [held, setHeld] = useState<{ rect: CropRect; over: CropRect } | null>(null);
  const shown = draft ?? (held && sameRect(held.over, value) ? held.rect : value);

  // Let go once the value has moved on, or when the parent didn't take the change.
  // biome-ignore lint/correctness/useExhaustiveDependencies: the value's numbers, not its identity
  useEffect(() => {
    if (!held) return;
    if (!sameRect(held.over, value)) return setHeld(null);
    const timer = setTimeout(() => setHeld(null), HOLD_MS);
    return () => clearTimeout(timer);
  }, [held, value.x, value.y, value.w, value.h]);

  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    // The room inside its padding.
    const resize = new ResizeObserver(([entry]) => {
      if (entry) setRoom({ width: entry.contentRect.width, height: entry.contentRect.height });
    });
    resize.observe(el);
    return () => resize.disconnect();
  }, []);

  // The picture as large as it fits, centered, with room around it for the handles.
  const pad = readOnly ? 0 : 12;
  const scale =
    room.width > pad && room.height > pad
      ? Math.min((room.width - pad) / size.width, (room.height - pad) / size.height)
      : 0;
  const shownW = size.width * scale;
  const shownH = size.height * scale;

  /** A pointer's place on the picture, in its pixels. */
  const at = (event: PointerEvent) => {
    const box = frame.current?.getBoundingClientRect();
    if (!box || !scale) return { x: 0, y: 0 };
    return { x: (event.clientX - box.left) / scale, y: (event.clientY - box.top) / scale };
  };

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (readOnly || event.button !== 0 || !scale) return;
    // Focus stays where it was, so the page's ← / → keep working.
    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    const target = event.target as HTMLElement;
    const handle = target.dataset.handle as Handle | undefined;
    const p = at(event);
    // From the box as it shows (one just released may still be ahead of `value`).
    if (handle) drag.current = { kind: "handle", handle, ...p, from: shown };
    else if (target.dataset.crop) drag.current = { kind: "move", ...p, from: shown };
    else drag.current = { kind: "draw", at: p };
  };
  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d) return;
    const p = at(event);
    if (d.kind === "draw") setDraft(spanRect(d.at, p, size, ratio));
    else if (d.kind === "move") setDraft(moveRect(d.from, p.x - d.x, p.y - d.y, size));
    else setDraft(resizeRect(d.from, d.handle, p.x - d.x, p.y - d.y, size, ratio));
  };
  const onPointerUp = () => {
    drag.current = null;
    if (!draft) return;
    const rect = settle(draft, size);
    onChange?.(rect);
    setHeld({ rect, over: value });
    setDraft(null);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const step = Math.max(1, Math.round(Math.max(size.width, size.height) / 200)) * (event.shiftKey ? 10 : 1);
    const arrows: Record<string, [number, number]> = {
      ArrowLeft: [-step, 0],
      ArrowRight: [step, 0],
      ArrowUp: [0, -step],
      ArrowDown: [0, step],
    };
    const arrow = arrows[event.key];
    if (!arrow || readOnly) return;
    event.preventDefault();
    event.stopPropagation();
    onChange?.(settle(moveRect(value, arrow[0], arrow[1], size), size));
  };

  const w = Math.round(shown.w);
  const h = Math.round(shown.h);
  const under = min !== null && (typeof min === "number" ? Math.min(w, h) < min : w < min.width || h < min.height);
  const minText = min === null ? "" : typeof min === "number" ? `${min}` : `${min.width}×${min.height}`;
  const dragging = draft !== null;
  const box = {
    left: pct(shown.x, size.width),
    top: pct(shown.y, size.height),
    width: pct(shown.w, size.width),
    height: pct(shown.h, size.height),
  };
  // A small box has its size under it (over it at the picture's bottom), not inside.
  const tight = shown.w * scale < 120 || shown.h * scale < 44;
  const low = (shown.y + shown.h) * scale > shownH - 24;
  const end = shown.x * scale > shownW - 110;

  return (
    // biome-ignore lint/a11y/useSemanticElements: a fieldset is for form fields; this is a picture tool.
    <div
      ref={root}
      role="group"
      tabIndex={readOnly ? undefined : 0}
      aria-label={
        readOnly
          ? `Cropped to ${w} × ${h} px`
          : `Crop box, ${w} × ${h} px${under ? `, under ${minText} px` : ""}. Drag to move or resize it, or draw a new one; arrow keys move it.`
      }
      data-readonly={readOnly || undefined}
      data-dragging={dragging || undefined}
      data-under={under || undefined}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      onKeyDown={onKeyDown}
      className={cx("iro-crop-box", className)}
      {...rest}
    >
      <div ref={frame} className="iro-crop-box-picture" style={{ width: shownW, height: shownH }}>
        {placeholder ? <img src={placeholder} alt="" draggable={false} className="iro-crop-box-placeholder" /> : null}
        <img src={src} alt={alt} draggable={false} />
        {/* The dimmed rest of the picture, clipped to it. */}
        <div aria-hidden="true" className="iro-crop-box-dim">
          <div style={box} />
        </div>
        <div data-crop="1" className="iro-crop-box-rect" style={box}>
          {readOnly ? null : (
            <>
              {dragging
                ? [1, 2].flatMap((n) => [
                    <span
                      key={`v${n}`}
                      aria-hidden="true"
                      className="iro-crop-box-grid"
                      data-axis="x"
                      style={{ left: `${(n * 100) / 3}%` }}
                    />,
                    <span
                      key={`h${n}`}
                      aria-hidden="true"
                      className="iro-crop-box-grid"
                      data-axis="y"
                      style={{ top: `${(n * 100) / 3}%` }}
                    />,
                  ])
                : null}
              {HANDLES.map((handle) => (
                <span
                  key={handle}
                  data-handle={handle}
                  aria-hidden="true"
                  className="iro-crop-box-handle"
                  style={{ left: `${SPOT[handle][0]}%`, top: `${SPOT[handle][1]}%` }}
                />
              ))}
              <span
                className="iro-crop-box-size"
                data-place={!tight ? "inside" : low ? "above" : "below"}
                data-end={end || undefined}
              >
                {w} × {h}
                {under ? ` < ${minText}` : ""}
              </span>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
