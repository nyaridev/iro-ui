// Image: a picture that holds its shape while it loads (a pulsing placeholder), fades in when it arrives and shows
// its alt text when it can't load. `ratio` keeps the space; props other than these go to the img (srcSet, loading).
// With `preview`, the small picture shows at once and `src` swaps in over it, in the same box, once it's decoded.

// ── Dependencies ──────────────────────────
import { type ComponentProps, type CSSProperties, type ReactNode, useRef, useState } from "react";
import { cx } from "../shared/cx";
import { ImageGlyph } from "../shared/glyphs";
import { Skeleton } from "../skeleton/Skeleton";
import { type PictureSize, useSharp } from "./useSharp";

// ── Types ─────────────────────────────────
export interface ImageProps extends Omit<ComponentProps<"img">, "children"> {
  /** Required: it's read out, and shown if the image fails. */
  alt: string;
  /** Width over height, as a number (16 / 9) or CSS ("4 / 3"); keeps the space while it loads. */
  ratio?: number | string;
  /** How it fills a `ratio` box (default "cover"). */
  fit?: "cover" | "contain";
  caption?: ReactNode;
  /** In place of the icon and alt text when it fails. */
  fallback?: ReactNode;
  /**
   * A small picture (a thumbnail) shown at once; `src` is fetched only when the image is near the screen and its box
   * needs more pixels than this one has, then swaps in without a jump.
   */
  preview?: string;
}

// ── Public API ────────────────────────────
/** An img with loading and failed states. */
export function Image({
  src,
  alt,
  ratio,
  fit = "cover",
  caption,
  fallback,
  preview,
  onLoad,
  onError,
  className,
  style,
  ...rest
}: ImageProps) {
  const [state, setState] = useState<"loading" | "loaded" | "failed">("loading");
  const first = preview ?? src;
  const [shown, setShown] = useState(first);
  if (first !== shown) {
    setShown(first);
    setState("loading");
  }
  const frame = useRef<HTMLDivElement>(null);
  // The small picture's own size, once it's loaded: a tall box can need the large one while narrower than the small.
  const [small, setSmall] = useState<(PictureSize & { src: string }) | null>(null);
  const sharp = useSharp(preview ? src : undefined, frame, small?.src === preview ? small : null);

  return (
    <figure
      data-state={state}
      data-fit={fit}
      data-ratio={ratio !== undefined || undefined}
      data-preview={preview ? "" : undefined}
      className={cx("iro-image", className)}
      style={{ "--image-ratio": ratio, ...style } as CSSProperties}
    >
      <div ref={frame} className="iro-image-frame">
        {state === "loading" && !preview ? <Skeleton className="iro-image-placeholder" /> : null}
        {state === "failed" ? (
          <div className="iro-image-failed" role="img" aria-label={alt}>
            {fallback ?? (
              <>
                <ImageGlyph />
                <span>{alt}</span>
              </>
            )}
          </div>
        ) : (
          <img
            src={first}
            alt={alt}
            className="iro-image-img"
            {...rest}
            onLoad={(event) => {
              const { naturalWidth: width, naturalHeight: height } = event.currentTarget;
              if (preview) setSmall({ src: preview, width, height });
              setState("loaded");
              onLoad?.(event);
            }}
            onError={(event) => {
              setState("failed");
              onError?.(event);
            }}
          />
        )}
        {/* Already decoded, so showing it costs nothing; the same box, so nothing moves. */}
        {sharp && state === "loaded" ? (
          <img src={src} alt="" aria-hidden="true" draggable={false} className="iro-image-sharp" />
        ) : null}
      </div>
      {caption ? <figcaption className="iro-image-caption">{caption}</figcaption> : null}
    </figure>
  );
}
