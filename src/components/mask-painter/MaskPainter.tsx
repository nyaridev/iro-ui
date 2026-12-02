// MaskPainter: paint a mask over a picture: a brush and an eraser in picture pixels, undo, invert and clear. The mask
// lives in an offscreen canvas at the picture's own size, as white ink whose alpha is the mask; the visible canvas shows
// it tinted (`display`: a palette color and an opacity, from the toolbar's palette button), or alone, as it's saved
// (Mask only, B). `painterRef.toBlob()` gives the opaque black-and-white PNG to save. The picture sits in a box of a fixed
// height: the wheel zooms around the pointer, a right or middle drag pans, Fit (or 0) shows all of it again. Keys while
// it's on screen: [ and ] change the brush, X swaps brush and eraser, B shows the mask only, Ctrl+Z undoes (ADR-0019).

// ── Dependencies ──────────────────────────
import {
  type ComponentProps,
  type PointerEvent,
  type Ref,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from "react";
import {
  AspectRatioIcon,
  ContrastIcon,
  EraserIcon,
  PaletteIcon,
  PencilIcon,
  SwapHorizontalIcon,
  TrashIcon,
  UndoIcon,
} from "../../icons";
import { Button } from "../button/Button";
import { Icon } from "../icon/Icon";
import { IconButton } from "../icon-button/IconButton";
import { Popover } from "../popover/Popover";
import { Segmented } from "../segmented/Segmented";
import { cx } from "../shared/cx";
import { Slider } from "../slider/Slider";
import { defaultBrush, hasInk, inkToMask, invertInk, maskToInk, toImagePoint } from "./mask";

// ── Constants ─────────────────────────────
/** Mask data, not a UI color: image tools read white as "paint here". */
const INK = "rgb(255 255 255)";
const UNDO_STEPS = 12;
const ZOOM_MAX = 16;
const COLORS = ["accent", "blue", "purple", "pink", "red", "orange", "yellow", "green", "cyan"] as const;

// ── Types ─────────────────────────────────
export type MaskColor = (typeof COLORS)[number];

/** How the mask shows while painting; the saved mask is always black and white. */
export interface MaskDisplay {
  color: MaskColor;
  /** 0.1 to 1. */
  opacity: number;
}

export interface MaskPainterHandle {
  /** The mask as an opaque black-and-white PNG at the picture's size. */
  toBlob(): Promise<Blob | null>;
  isEmpty(): boolean;
}

export interface MaskPainterProps extends Omit<ComponentProps<"div">, "children" | "onChange"> {
  src: string;
  /** The picture's own size; the mask is painted and saved at it. */
  width: number;
  height: number;
  /** A saved mask to keep painting on. */
  initialMask?: string | null;
  /** The picture box's height (CSS, default 60vh). */
  maxHeight?: string;
  painterRef?: Ref<MaskPainterHandle>;
  /** After each stroke, undo, invert or clear: whether anything is painted. */
  onChange?: (painted: boolean) => void;
  display?: MaskDisplay;
  /** Without it, the palette button is hidden. */
  onDisplayChange?: (display: MaskDisplay) => void;
  /** The mask canvas's accessible name. */
  maskLabel?: string;
}

type Tool = "brush" | "eraser";

// ── Private helpers ───────────────────────
const clamp = (n: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, n));
const colorVar = (color: MaskColor) => `var(--iro-${color})`;
const inkOf = (canvas: HTMLCanvasElement | null) => canvas?.getContext("2d", { willReadFrequently: true }) ?? null;
/** The key belongs to a field being typed in. */
const typing = (el: EventTarget | null) =>
  el instanceof Element && Boolean(el.closest("input, textarea, [contenteditable=true]"));

// ── Public API ────────────────────────────
/** Paint a mask over a picture, at the picture's own size. */
export function MaskPainter({
  src,
  width,
  height,
  initialMask,
  maxHeight = "60vh",
  painterRef,
  onChange,
  display = { color: "accent", opacity: 0.55 },
  onDisplayChange,
  maskLabel = "The mask: painted parts are redrawn",
  className,
  ...rest
}: MaskPainterProps) {
  const root = useRef<HTMLDivElement>(null);
  const view = useRef<HTMLCanvasElement>(null);
  const mask = useRef<HTMLCanvasElement | null>(null);
  const undo = useRef<ImageData[]>([]);
  const last = useRef<{ x: number; y: number } | null>(null);
  const frame = useRef(0);
  const [tool, setTool] = useState<Tool>("brush");
  const [brush, setBrush] = useState(() => defaultBrush(width, height));
  const [cursor, setCursor] = useState<{ x: number; y: number; scale: number } | null>(null);
  const [canUndo, setCanUndo] = useState(false);
  const [bw, setBw] = useState(false);
  // Read by redraw, so a new look never rebuilds the mask (redraw is a dependency of that effect).
  const look = useRef({ bw, color: display.color });
  look.current = { bw, color: display.color };
  // The view: a zoom and a pan (screen pixels, from the box's center) on the fitted picture.
  const box = useRef<HTMLDivElement>(null);
  const sheet = useRef<HTMLDivElement>(null);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const panning = useRef<{ x: number; y: number; from: { x: number; y: number } } | null>(null);
  const maxBrush = Math.max(16, Math.round(Math.min(width, height) / 4));

  const redraw = useCallback(() => {
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      const canvas = view.current;
      const ctx = canvas?.getContext("2d");
      if (!canvas || !ctx || !mask.current) return;
      const { bw: plain, color } = look.current;
      // Resolved through `color`, so any way a style writes the token reaches the canvas as a color it can paint.
      canvas.style.color = plain ? "" : colorVar(color);
      ctx.globalCompositeOperation = "source-over";
      ctx.clearRect(0, 0, width, height);
      ctx.drawImage(mask.current, 0, 0);
      ctx.globalCompositeOperation = "source-in";
      ctx.fillStyle = plain ? INK : getComputedStyle(canvas).color || INK;
      ctx.fillRect(0, 0, width, height);
      if (plain) {
        // The mask as it's saved: white on black.
        ctx.globalCompositeOperation = "destination-over";
        ctx.fillStyle = "rgb(0 0 0)";
        ctx.fillRect(0, 0, width, height);
      }
      ctx.globalCompositeOperation = "source-over";
    });
  }, [width, height]);

  // biome-ignore lint/correctness/useExhaustiveDependencies: redraw reads the look from a ref
  useEffect(() => redraw(), [bw, display.color, redraw]);

  const changed = useCallback(() => {
    redraw();
    const c = inkOf(mask.current);
    if (c && onChange) onChange(hasInk(c.getImageData(0, 0, width, height).data));
  }, [redraw, onChange, width, height]);

  // A fresh mask canvas for each picture (and the saved mask, when there is one).
  useEffect(() => {
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    mask.current = canvas;
    undo.current = [];
    setCanUndo(false);
    setZoom(1);
    setPan({ x: 0, y: 0 });
    setBrush(defaultBrush(width, height));
    redraw();
    if (!initialMask) return;
    let live = true;
    const img = new Image();
    img.onload = () => {
      const c = canvas.getContext("2d", { willReadFrequently: true });
      if (!live || !c) return;
      c.drawImage(img, 0, 0, width, height);
      const data = c.getImageData(0, 0, width, height);
      maskToInk(data.data);
      c.putImageData(data, 0, 0);
      redraw();
    };
    img.src = initialMask;
    return () => {
      live = false;
    };
  }, [width, height, initialMask, redraw]);

  useImperativeHandle(painterRef, () => ({
    toBlob: async () => {
      const c = inkOf(mask.current);
      if (!c) return null;
      const out = document.createElement("canvas");
      out.width = width;
      out.height = height;
      const o = out.getContext("2d");
      if (!o) return null;
      const data = c.getImageData(0, 0, width, height);
      inkToMask(data.data);
      o.putImageData(data, 0, 0);
      return new Promise((resolve) => out.toBlob((blob) => resolve(blob), "image/png"));
    },
    isEmpty: () => {
      const c = inkOf(mask.current);
      return !c || !hasInk(c.getImageData(0, 0, width, height).data);
    },
  }));

  const snapshot = () => {
    const c = inkOf(mask.current);
    if (!c) return;
    undo.current = [...undo.current, c.getImageData(0, 0, width, height)].slice(-UNDO_STEPS);
    setCanUndo(true);
  };

  const stroke = (from: { x: number; y: number }, to: { x: number; y: number }) => {
    const c = inkOf(mask.current);
    if (!c) return;
    c.globalCompositeOperation = tool === "eraser" ? "destination-out" : "source-over";
    c.strokeStyle = INK;
    c.fillStyle = INK;
    c.lineCap = "round";
    c.lineJoin = "round";
    c.lineWidth = brush;
    c.beginPath();
    c.moveTo(from.x, from.y);
    c.lineTo(to.x, to.y);
    c.stroke();
    c.globalCompositeOperation = "source-over";
    redraw();
  };

  const point = (event: PointerEvent) => {
    const rect = view.current?.getBoundingClientRect();
    return rect ? toImagePoint(event.clientX, event.clientY, rect, width, height) : null;
  };

  const track = (event: PointerEvent) => {
    const rect = view.current?.getBoundingClientRect();
    const outer = box.current?.getBoundingClientRect();
    if (rect && outer)
      setCursor({ x: event.clientX - outer.left, y: event.clientY - outer.top, scale: rect.width / width });
  };

  /** Keep some of the picture in view: the pan stays within half the zoomed picture. */
  const bounded = (p: { x: number; y: number }, z: number) => {
    const el = sheet.current;
    if (!el || z <= 1) return { x: 0, y: 0 };
    const hx = (el.offsetWidth * z) / 2;
    const hy = (el.offsetHeight * z) / 2;
    return { x: clamp(p.x, -hx, hx), y: clamp(p.y, -hy, hy) };
  };

  // The wheel zooms around the pointer: a native listener, so it can keep a dialog from scrolling.
  const current = useRef({ zoom, pan, bounded });
  current.current = { zoom, pan, bounded };
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const onWheel = (event: WheelEvent) => {
      event.preventDefault();
      const r = el.getBoundingClientRect();
      const { zoom: z, pan: p, bounded: keep } = current.current;
      const next = clamp(z * Math.exp(-event.deltaY * 0.0015), 1, ZOOM_MAX);
      // The picture point under the pointer stays under it.
      const cx = event.clientX - r.left - r.width / 2;
      const cy = event.clientY - r.top - r.height / 2;
      const qx = (cx - p.x) / z;
      const qy = (cy - p.y) / z;
      setZoom(next);
      setPan(keep({ x: cx - qx * next, y: cy - qy * next }, next));
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, []);

  const onBoxDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.button !== 1 && event.button !== 2) return;
    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    panning.current = { x: event.clientX, y: event.clientY, from: pan };
    setCursor(null);
  };
  const onBoxMove = (event: PointerEvent<HTMLDivElement>) => {
    const d = panning.current;
    if (!d) return;
    setPan(bounded({ x: d.from.x + event.clientX - d.x, y: d.from.y + event.clientY - d.y }, zoom));
  };
  const onBoxUp = () => {
    panning.current = null;
  };
  const fitView = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  const onDown = (event: PointerEvent<HTMLCanvasElement>) => {
    if (event.button !== 0) return;
    const p = point(event);
    if (!p) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    snapshot();
    last.current = p;
    stroke(p, p);
  };
  const onMove = (event: PointerEvent<HTMLCanvasElement>) => {
    if (panning.current) return;
    track(event);
    if (!last.current) return;
    const p = point(event);
    if (!p) return;
    stroke(last.current, p);
    last.current = p;
  };
  const onUp = () => {
    if (!last.current) return;
    last.current = null;
    changed();
  };

  const doUndo = () => {
    const c = inkOf(mask.current);
    const prev = undo.current.at(-1);
    if (!c || !prev) return;
    undo.current = undo.current.slice(0, -1);
    c.putImageData(prev, 0, 0);
    setCanUndo(undo.current.length > 0);
    changed();
  };
  const transform = (fn: (px: Uint8ClampedArray) => void) => {
    const c = inkOf(mask.current);
    if (!c) return;
    snapshot();
    const data = c.getImageData(0, 0, width, height);
    fn(data.data);
    c.putImageData(data, 0, 0);
    changed();
  };
  const clear = () =>
    transform((px) => {
      for (let i = 3; i < px.length; i += 4) px[i] = 0;
    });

  // Keys work while the painter is on screen (the canvas can't hold focus), never while typing, while it's hidden, or
  // while an overlay that doesn't hold it is open (it's often in a dialog itself).
  const keys = useRef<(event: KeyboardEvent) => void>(() => {});
  keys.current = (event) => {
    const self = root.current;
    if (!self || typing(event.target) || !self.checkVisibility()) return;
    const overlays = document.querySelectorAll("[role=dialog], [role=alertdialog], [role=menu], [role=listbox]");
    if ([...overlays].some((overlay) => !overlay.contains(self))) return;
    const plain = !event.ctrlKey && !event.metaKey && !event.altKey;
    const key = event.key.toLowerCase();
    if ((event.ctrlKey || event.metaKey) && key === "z") {
      event.preventDefault();
      doUndo();
    } else if (event.key === "[" || event.key === "]") {
      event.preventDefault();
      const step = Math.max(1, Math.round(brush * 0.15));
      setBrush((was) => Math.min(maxBrush, Math.max(1, was + (event.key === "]" ? step : -step))));
    } else if (key === "x" && plain) {
      setTool((was) => (was === "brush" ? "eraser" : "brush"));
    } else if (key === "b" && plain) {
      setBw((was) => !was);
    } else if (event.key === "0" && !event.ctrlKey && !event.metaKey) {
      fitView();
    }
  };
  useEffect(() => {
    const on = (event: KeyboardEvent) => keys.current(event);
    window.addEventListener("keydown", on);
    return () => window.removeEventListener("keydown", on);
  }, []);

  return (
    <div ref={root} className={cx("iro-mask-painter", className)} {...rest}>
      <div className="iro-mask-painter-tools">
        <Segmented
          size="sm"
          aria-label="Tool"
          value={tool}
          onValueChange={setTool}
          options={[
            { value: "brush", label: "Brush", icon: <Icon icon={PencilIcon} />, title: "Brush (X swaps)" },
            { value: "eraser", label: "Eraser", icon: <Icon icon={EraserIcon} />, title: "Eraser (X swaps)" },
          ]}
        />
        <Slider
          aria-label="Brush size"
          size="sm"
          value={brush}
          onValueChange={setBrush}
          min={1}
          max={maxBrush}
          unit="px"
          className="iro-mask-painter-brush"
        />
        <span className="iro-mask-painter-actions">
          {zoom > 1 ? (
            <Button size="sm" variant="ghost" icon={<Icon icon={AspectRatioIcon} />} onClick={fitView}>
              Fit · {Math.round(zoom * 100)}%
            </Button>
          ) : null}
          <IconButton
            icon={<Icon icon={ContrastIcon} />}
            label="Mask only"
            shortcut="B"
            active={bw}
            onClick={() => setBw((was) => !was)}
          />
          {onDisplayChange ? (
            <Popover
              side="bottom"
              align="end"
              trigger={<IconButton icon={<Icon icon={PaletteIcon} />} label="Mask color" />}
            >
              <div className="iro-mask-painter-display">
                <div className="iro-mask-painter-colors">
                  {COLORS.map((color) => (
                    <button
                      key={color}
                      type="button"
                      aria-label={color === "accent" ? "The accent" : color}
                      aria-pressed={color === display.color}
                      title={color === "accent" ? "The accent" : color}
                      onClick={() => onDisplayChange({ ...display, color })}
                      className="iro-mask-painter-color"
                      style={{ background: colorVar(color) }}
                    />
                  ))}
                </div>
                <Slider
                  label="Opacity"
                  size="sm"
                  value={Math.round(display.opacity * 100)}
                  onValueChange={(value) => onDisplayChange({ ...display, opacity: value / 100 })}
                  min={10}
                  max={100}
                  unit="%"
                />
              </div>
            </Popover>
          ) : null}
          <IconButton
            icon={<Icon icon={UndoIcon} />}
            label="Undo"
            shortcut="Ctrl+Z"
            disabled={!canUndo}
            onClick={doUndo}
          />
          <IconButton
            icon={<Icon icon={SwapHorizontalIcon} />}
            label="Invert the mask"
            onClick={() => transform(invertInk)}
          />
          <IconButton icon={<Icon icon={TrashIcon} />} label="Clear the mask" onClick={clear} />
        </span>
      </div>
      {/* biome-ignore lint/a11y/noStaticElementInteractions: right and middle drags pan; the keys above cover the rest. */}
      <div
        ref={box}
        className="iro-mask-painter-box"
        style={{ height: maxHeight }}
        onPointerDown={onBoxDown}
        onPointerMove={onBoxMove}
        onPointerUp={onBoxUp}
        onPointerCancel={onBoxUp}
        onContextMenu={(event) => event.preventDefault()}
      >
        <div
          ref={sheet}
          className="iro-mask-painter-sheet"
          style={{
            width: `min(100%, calc(${maxHeight} * ${width / height}))`,
            aspectRatio: `${width} / ${height}`,
            transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
          }}
        >
          {bw ? null : <img src={src} alt="" draggable={false} />}
          <canvas
            ref={view}
            width={width}
            height={height}
            role="img"
            aria-label={maskLabel}
            style={{ opacity: bw ? 1 : display.opacity }}
            onPointerDown={onDown}
            onPointerMove={onMove}
            onPointerUp={onUp}
            onPointerCancel={onUp}
            onPointerLeave={() => setCursor(null)}
          />
        </div>
        {cursor ? (
          <span
            aria-hidden="true"
            className="iro-mask-painter-cursor"
            style={{ left: cursor.x, top: cursor.y, width: brush * cursor.scale, height: brush * cursor.scale }}
          />
        ) : null}
      </div>
    </div>
  );
}
