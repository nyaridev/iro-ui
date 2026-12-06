// ImageCarousel: one large picture with previous and next buttons and an image strip under it. The arrow keys step
// while the picture has focus, and both ends wrap. Pictures marked NSFW stay veiled until clicked when `blurNsfw` is on;
// a revealed one stays revealed while the carousel is open. A video shows its first frame. The stage shows the small
// picture at once and swaps in the large one when it's ready.

// ── Dependencies ──────────────────────────
import { type ComponentProps, type CSSProperties, type ReactNode, useEffect, useRef, useState } from "react";
import { IconButton } from "../icon-button/IconButton";
import { useSharp } from "../image/useSharp";
import { ImageStrip } from "../image-strip/ImageStrip";
import { cx } from "../shared/cx";
import { ChevronLeftGlyph, ChevronRightGlyph, PlayGlyph } from "../shared/glyphs";
import { Veil } from "../veil/Veil";

// ── Types ─────────────────────────────────
export interface ImageCarouselImage {
  /** The small picture: the strip's tile, and the stage's until the large one is ready. */
  thumb: string;
  /** The large picture, for the stage. */
  full: string;
  nsfw?: boolean;
  video?: boolean;
}

export interface ImageCarouselProps extends Omit<ComponentProps<"div">, "children"> {
  images: ImageCarouselImage[];
  /** What it shows, for screen readers: "Sample images". */
  label: string;
  /** Veil NSFW pictures until clicked (default true). */
  blurNsfw?: boolean;
  /** Width over height of the stage (default 4 / 5). */
  ratio?: number;
  /** Shown in the stage when there are no pictures. */
  empty?: ReactNode;
  /** The picture on the stage changed (pass a stable function, such as a state setter). */
  onIndexChange?: (index: number) => void;
  previousLabel?: string;
  nextLabel?: string;
}

// ── Private helpers ───────────────────────
/** The picture on the stage: the small one at once, the large one over it once it's decoded. */
function StagePicture({ image, fade }: { image: ImageCarouselImage; fade: boolean }) {
  const box = useRef<HTMLSpanElement>(null);
  const [small, setSmall] = useState<{ src: string; width: number; height: number } | null>(null);
  const sharp = useSharp(image.full, box, small?.src === image.thumb ? small : null);
  return (
    <span ref={box} className="iro-image-carousel-picture" data-fade={fade || undefined}>
      <img
        src={image.thumb}
        alt=""
        decoding="async"
        draggable={false}
        onLoad={(event) =>
          setSmall({
            src: image.thumb,
            width: event.currentTarget.naturalWidth,
            height: event.currentTarget.naturalHeight,
          })
        }
      />
      {sharp ? <img src={image.full} alt="" aria-hidden="true" draggable={false} /> : null}
    </span>
  );
}

// ── Public API ────────────────────────────
/** A picture stage with wrap-around buttons and a strip of every picture. */
export function ImageCarousel({
  images,
  label,
  blurNsfw = true,
  ratio = 4 / 5,
  empty,
  onIndexChange,
  previousLabel = "Previous image",
  nextLabel = "Next image",
  className,
  style,
  ...rest
}: ImageCarouselProps) {
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState<Set<number>>(() => new Set());
  // Switching the blur forgets what was clicked open, so switching it back veils everything.
  const [blurWas, setBlurWas] = useState(blurNsfw);
  if (blurWas !== blurNsfw) {
    setBlurWas(blurNsfw);
    setRevealed(new Set());
  }
  // A new set of pictures starts at the first one.
  const [imagesWas, setImagesWas] = useState(images);
  if (imagesWas !== images) {
    setImagesWas(images);
    setIndex(0);
    setRevealed(new Set());
  }
  const count = images.length;
  const at = Math.max(0, Math.min(index, count - 1));
  const current = images[at];
  // The first picture is just there; each one after it fades in.
  const [first] = useState(current?.full);

  useEffect(() => onIndexChange?.(at), [at, onIndexChange]);

  const go = (delta: number) => {
    if (count > 0) setIndex((was) => (was + delta + count) % count);
  };
  const veiled = (i: number) => Boolean(images[i]?.nsfw && blurNsfw && !revealed.has(i));
  const shape = { "--image-carousel-ratio": ratio } as CSSProperties;

  if (!current)
    return (
      <div className={cx("iro-image-carousel-empty", className)} style={{ ...shape, ...style }} {...rest}>
        {empty}
      </div>
    );

  return (
    <div className={cx("iro-image-carousel", className)} style={{ ...shape, ...style }} {...rest}>
      <section
        aria-roledescription="carousel"
        aria-label={label}
        // biome-ignore lint/a11y/noNoninteractiveTabindex: the stage takes the arrow keys while focused.
        tabIndex={0}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") go(1);
          else if (event.key === "ArrowLeft") go(-1);
          else return;
          event.preventDefault();
        }}
        className="iro-image-carousel-stage"
      >
        <Veil key={at} active={veiled(at)} onReveal={() => setRevealed((was) => new Set(was).add(at))}>
          <StagePicture key={current.full} image={current} fade={current.full !== first} />
        </Veil>
        {count > 1 ? (
          <>
            <IconButton
              icon={<ChevronLeftGlyph />}
              label={previousLabel}
              variant="secondary"
              size="sm"
              className="iro-image-carousel-step"
              data-side="previous"
              onClick={() => go(-1)}
            />
            <IconButton
              icon={<ChevronRightGlyph />}
              label={nextLabel}
              variant="secondary"
              size="sm"
              className="iro-image-carousel-step"
              data-side="next"
              onClick={() => go(1)}
            />
          </>
        ) : null}
        <div className="iro-image-carousel-bar">
          {current.video ? (
            <span className="iro-image-carousel-video">
              <PlayGlyph />
              Video · first frame
            </span>
          ) : null}
          <span className="iro-image-carousel-count">
            {at + 1} / {count}
          </span>
        </div>
      </section>
      {count > 1 ? (
        <ImageStrip
          count={count}
          index={at}
          onIndexChange={setIndex}
          tile={{ width: 44, height: 56 }}
          tileLabel={(i) => `Image ${i + 1}${images[i]?.nsfw ? " (NSFW)" : ""}`}
          renderTile={(i) => {
            const image = images[i];
            if (!image) return null;
            return (
              <>
                <img src={image.thumb} alt="" loading="lazy" decoding="async" data-veiled={veiled(i) || undefined} />
                {image.video ? (
                  <span className="iro-image-carousel-tile-play">
                    <PlayGlyph />
                  </span>
                ) : null}
              </>
            );
          }}
        />
      ) : null}
    </div>
  );
}
