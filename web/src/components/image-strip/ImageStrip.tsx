// ImageStrip: the strip of small pictures under a picture: a previous and a next button on its sides as tall as the
// strip (past the last picture comes the first, and the other way round), and every picture as a tile between them,
// the one on show framed in the accent. Only the tiles in view are drawn, so it takes any number. It has no scrollbar:
// the mouse wheel scrolls it sideways, and the picked tile scrolls into view. Tiles never take focus (a click shows the
// picture and focus stays where it was). With `keys`, ← / → change the picture anywhere on the page while the strip is
// on screen, except while typing or over a dialog or menu (ADR-0019).

// ── Dependencies ──────────────────────────
import {
  type ComponentProps,
  type MouseEvent,
  type ReactNode,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { IconButton } from "../icon-button/IconButton";
import { cx } from "../shared/cx";
import { ChevronLeftGlyph, ChevronRightGlyph } from "../shared/glyphs";
import { GAP, scrollFor, tileRange } from "./window";

// ── Types ─────────────────────────────────
export interface ImageStripProps extends Omit<ComponentProps<"div">, "children"> {
  count: number;
  /** The picture on show. */
  index: number;
  onIndexChange: (index: number) => void;
  /** A tile's picture: an `img` fills the tile; the strip draws the frame. */
  renderTile: (index: number, active: boolean) => ReactNode;
  /** A tile's accessible name: "Image 3". */
  tileLabel: (index: number) => string;
  tileTitle?: (index: number) => string | undefined;
  /** A middle click on a tile (open it elsewhere). */
  onTileAuxClick?: (index: number, event: MouseEvent) => void;
  /** More classes for a tile (a queued one dimmed). */
  tileClassName?: (index: number) => string | false | undefined;
  /** A tile's size in pixels (default 64 × 64); the strip is as tall as a tile. */
  tile?: { width: number; height: number };
  /** ← / → anywhere on the page while the strip is on screen. */
  keys?: boolean;
  previousLabel?: string;
  nextLabel?: string;
}

// ── Private helpers ───────────────────────
/** The key belongs to a field being typed in. */
const typing = (el: EventTarget | null) =>
  el instanceof HTMLElement && (el.isContentEditable || el.tagName === "INPUT" || el.tagName === "TEXTAREA");

// ── Public API ────────────────────────────
/** A row of picture tiles with wrap-around side buttons, drawing only the tiles in view. */
export function ImageStrip({
  count,
  index,
  onIndexChange,
  renderTile,
  tileLabel,
  tileTitle,
  onTileAuxClick,
  tileClassName,
  tile = { width: 64, height: 64 },
  keys = false,
  previousLabel = "Previous image",
  nextLabel = "Next image",
  className,
  style,
  ...rest
}: ImageStripProps) {
  const scroller = useRef<HTMLDivElement>(null);
  const [view, setView] = useState({ scroll: 0, width: 0 });
  const pitch = tile.width + GAP;

  // The scroller's place and width decide which tiles to draw.
  useLayoutEffect(() => {
    const el = scroller.current;
    if (!el) return;
    const read = () => setView({ scroll: el.scrollLeft, width: el.clientWidth });
    read();
    const resize = new ResizeObserver(read);
    resize.observe(el);
    el.addEventListener("scroll", read, { passive: true });
    return () => {
      resize.disconnect();
      el.removeEventListener("scroll", read);
    };
  }, []);

  useEffect(() => {
    const el = scroller.current;
    if (!el || index < 0 || index >= count) return;
    const to = scrollFor(index, count, el.scrollLeft, el.clientWidth, pitch, el.scrollWidth - el.clientWidth);
    if (to !== null) el.scrollLeft = to;
  }, [index, count, pitch]);

  const go = (dir: 1 | -1) => {
    // Past the last picture comes the first, and the other way round.
    if (count > 0) onIndexChange((index + dir + count) % count);
  };
  const latest = useRef(go);
  latest.current = go;

  // The mouse wheel scrolls it sideways (native, so it can keep the page from scrolling too).
  useEffect(() => {
    const el = scroller.current;
    if (!el) return;
    const onWheel = (event: WheelEvent) => {
      if (Math.abs(event.deltaY) <= Math.abs(event.deltaX) || el.scrollWidth <= el.clientWidth) return;
      event.preventDefault();
      el.scrollLeft += event.deltaMode === 1 ? event.deltaY * 16 : event.deltaY;
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, []);

  useEffect(() => {
    if (!keys) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || typing(event.target)) return;
      // A dialog or menu over the page has its own keys; a hidden view (kept mounted) has none.
      if (document.querySelector("[role=dialog], [role=menu], [role=listbox]")) return;
      if (!scroller.current?.checkVisibility()) return;
      event.preventDefault();
      latest.current(event.key === "ArrowLeft" ? -1 : 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [keys]);

  const range = tileRange(count, view.scroll, view.width, pitch);
  const shown = range ? Array.from({ length: range[1] - range[0] + 1 }, (_, at) => range[0] + at) : [];

  return (
    <div className={cx("iro-image-strip", className)} style={{ height: tile.height, ...style }} {...rest}>
      <IconButton
        icon={<ChevronLeftGlyph />}
        label={previousLabel}
        size="tall"
        variant="secondary"
        disabled={count < 2}
        onClick={() => go(-1)}
      />
      <div ref={scroller} className="iro-image-strip-scroller">
        {/* Centered while the tiles don't fill it. */}
        <div className="iro-image-strip-track" style={{ width: Math.max(0, count * pitch - GAP), height: tile.height }}>
          {shown.map((at) => {
            const active = at === index;
            return (
              <button
                key={at}
                type="button"
                tabIndex={-1}
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => onIndexChange(at)}
                onAuxClick={onTileAuxClick ? (event) => onTileAuxClick(at, event) : undefined}
                aria-label={tileLabel(at)}
                aria-pressed={active}
                title={tileTitle?.(at)}
                className={cx("iro-image-strip-tile", tileClassName?.(at) || undefined)}
                style={{ left: at * pitch, width: tile.width, height: tile.height }}
              >
                {renderTile(at, active)}
              </button>
            );
          })}
        </div>
      </div>
      <IconButton
        icon={<ChevronRightGlyph />}
        label={nextLabel}
        size="tall"
        variant="secondary"
        disabled={count < 2}
        onClick={() => go(1)}
      />
    </div>
  );
}
