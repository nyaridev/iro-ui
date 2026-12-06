// Lightbox: pictures one at a time over a dimmed, blurred page, as large as the window allows. Arrows, the arrow keys
// and the wheel beside the picture step through them (wrapping at the ends; a wheel notch is one picture), a count shows
// where you are, captions sit under the picture, and Esc or a click beside the picture closes it. The wheel on the
// picture zooms around the pointer and a drag moves it; while zoomed in, the wheel anywhere zooms, and a double click
// fits it again (ADR-0019). A picture with a `preview` and its size shows the preview at once in the box the large one
// will have, and swaps the large one in when it's decoded; a `video` plays in the picture's place. On Base UI's dialog,
// so focus stays inside while it's open.

// ── Dependencies ──────────────────────────
import { Dialog as BaseDialog } from "@base-ui/react/dialog";
import { type MouseEvent, type ReactElement, type ReactNode, useCallback, useEffect, useRef, useState } from "react";
import { useIroLayer } from "../../root/IroRoot";
import { IconButton } from "../icon-button/IconButton";
import { cx } from "../shared/cx";
import { ChevronLeftGlyph, ChevronRightGlyph, CloseGlyph } from "../shared/glyphs";
import { useZoom } from "./useZoom";
import { FIT, wheelStep } from "./zoom";

// ── Types ─────────────────────────────────
export interface LightboxImage {
  src: string;
  alt: string;
  caption?: ReactNode;
  /** A small picture already loaded (a thumbnail), shown until `src` is ready; needs `width` and `height`. */
  preview?: string;
  /** The large picture's size in pixels, so the preview fills the box it will have. */
  width?: number;
  height?: number;
  /** A video to play in the picture's place (looped, with the browser's controls, the picture as its poster). */
  video?: string;
}

export interface LightboxProps {
  images: LightboxImage[];
  /** The element that opens it; leave it out and control `open` instead. */
  trigger?: ReactElement;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** The picture shown, when the app keeps it (a gallery opens at the one clicked). */
  index?: number;
  onIndexChange?: (index: number) => void;
  /** The picture shown first, when the lightbox keeps it. */
  defaultIndex?: number;
  /** Buttons for the picture on show, in the top bar beside Close ("Add to gallery"). */
  actions?: (index: number) => ReactNode;
  /** A middle click on the picture (open it in a new tab). */
  onOpenTab?: (image: LightboxImage) => void;
  closeLabel?: string;
  previousLabel?: string;
  nextLabel?: string;
  className?: string;
}

// ── Private helpers ───────────────────────
/** The size the large picture shows at: fitted to the frame, never past its own pixels. */
function boxFor(image: LightboxImage, frame: { width: number; height: number }) {
  const width = image.width ?? 1;
  const height = image.height ?? 1;
  const scale = Math.min(1, frame.width / width, frame.height / height);
  return { width: width * scale, height: height * scale };
}

// ── Public API ────────────────────────────
/** A full-window viewer for a set of pictures. */
export function Lightbox({
  images,
  trigger,
  open,
  onOpenChange,
  index,
  onIndexChange,
  defaultIndex = 0,
  actions,
  onOpenTab,
  closeLabel = "Close",
  previousLabel = "Previous",
  nextLabel = "Next",
  className,
}: LightboxProps) {
  const layer = useIroLayer();
  const [ownOpen, setOwnOpen] = useState(false);
  const shown = open ?? ownOpen;
  const [own, setOwn] = useState(defaultIndex);
  const count = images.length;
  const current = Math.min(index ?? own, count - 1);
  const image = images[current];

  // The wheel steps through a native listener, so it counts from the picture just stepped to, before React renders.
  const live = useRef({ current, carry: 0 });
  live.current.current = current;
  const go = (step: number) => {
    const next = (live.current.current + step + count) % count;
    live.current.current = next;
    setOwn(next);
    onIndexChange?.(next);
  };
  const picture = useRef<HTMLImageElement>(null);
  const zoom = useZoom(picture, (event) => {
    if (count < 2) return;
    const turn = wheelStep(event.deltaY || event.deltaX, event.deltaMode !== 0, live.current.carry);
    live.current.carry = turn.carry;
    if (turn.dir) go(turn.dir);
  });
  // Another picture starts fitted.
  const [fitted, setFitted] = useState(current);
  if (fitted !== current) {
    setFitted(current);
    zoom.setView(FIT);
  }

  // The frame's size, for the preview's box.
  const [frame, setFrame] = useState({ width: 0, height: 0 });
  const frameRef = useCallback((node: HTMLDivElement | null) => {
    if (!node) return;
    const read = () => setFrame({ width: node.clientWidth, height: node.clientHeight });
    read();
    const resize = new ResizeObserver(read);
    resize.observe(node);
    return () => resize.disconnect();
  }, []);

  // Load and decode the large picture off the main thread, then swap it in. Keyed by the address: apps often build the
  // list anew on every render.
  const progressive = Boolean(image?.preview && image.width && image.height && !image.video);
  const large = shown && progressive ? image?.src : undefined;
  const [ready, setReady] = useState<string | null>(null);
  useEffect(() => {
    if (!large) return;
    let alive = true;
    const img = new window.Image();
    img.decoding = "async";
    img.src = large;
    // A failed decode still swaps: the img then shows whatever the browser can.
    const done = () => alive && setReady(large);
    img.decode().then(done, done);
    return () => {
      alive = false;
      if (!img.complete) img.src = "";
    };
  }, [large]);

  const middle = (event: MouseEvent) => {
    if (event.button !== 1 || !onOpenTab || !image) return;
    event.preventDefault();
    onOpenTab(image);
  };

  return (
    <BaseDialog.Root
      open={open}
      onOpenChange={(next) => {
        setOwnOpen(next);
        onOpenChange?.(next);
      }}
    >
      {trigger ? <BaseDialog.Trigger render={trigger} /> : null}
      <BaseDialog.Portal container={layer}>
        <BaseDialog.Backdrop ref={zoom.root} className="iro-lightbox-backdrop" />
        <BaseDialog.Popup
          ref={zoom.root}
          className={cx("iro-lightbox", className)}
          onKeyDown={(event) => {
            if (count < 2) return;
            if (event.key === "ArrowLeft") go(-1);
            if (event.key === "ArrowRight") go(1);
          }}
        >
          <header className="iro-lightbox-bar">
            <span className="iro-lightbox-count" aria-hidden="true">
              {count > 1 ? `${current + 1} / ${count}` : null}
            </span>
            <BaseDialog.Title className="iro-lightbox-title">{image?.alt}</BaseDialog.Title>
            <div className="iro-lightbox-tools">
              {image ? actions?.(current) : null}
              <BaseDialog.Close
                render={
                  <IconButton icon={<CloseGlyph />} label={closeLabel} shortcut="Esc" className="iro-lightbox-close" />
                }
              />
            </div>
          </header>
          {image ? (
            <figure className="iro-lightbox-stage">
              <div ref={frameRef} className="iro-lightbox-frame">
                {image.video ? (
                  // biome-ignore lint/a11y/useMediaCaption: apps' videos come without captions.
                  <video
                    key={image.video}
                    src={image.video}
                    poster={image.preview ?? image.src}
                    aria-label={image.alt}
                    controls
                    autoPlay
                    loop
                    playsInline
                    onAuxClick={middle}
                    className="iro-lightbox-video"
                    style={image.width && image.height ? boxFor(image, frame) : undefined}
                  />
                ) : (
                  <img
                    // By place, not address: the preview and the large picture are one element, so zoom and drag stay.
                    key={current}
                    ref={picture}
                    src={progressive && ready !== image.src ? image.preview : image.src}
                    alt={image.alt}
                    draggable={false}
                    onMouseDown={(event) => {
                      // Keeps the browser's autoscroll from starting on a middle click.
                      if (event.button === 1) event.preventDefault();
                    }}
                    onAuxClick={middle}
                    {...zoom.handlers}
                    data-dragging={zoom.dragging || undefined}
                    className="iro-lightbox-img"
                    style={{ ...(progressive ? boxFor(image, frame) : null), ...zoom.style }}
                  />
                )}
              </div>
              {image.caption ? <figcaption className="iro-lightbox-caption">{image.caption}</figcaption> : null}
            </figure>
          ) : null}
          {count > 1 ? (
            <>
              <IconButton
                icon={<ChevronLeftGlyph />}
                label={previousLabel}
                shortcut="←"
                size="lg"
                className="iro-lightbox-step"
                data-side="previous"
                onClick={() => go(-1)}
              />
              <IconButton
                icon={<ChevronRightGlyph />}
                label={nextLabel}
                shortcut="→"
                size="lg"
                className="iro-lightbox-step"
                data-side="next"
                onClick={() => go(1)}
              />
            </>
          ) : null}
        </BaseDialog.Popup>
      </BaseDialog.Portal>
    </BaseDialog.Root>
  );
}
