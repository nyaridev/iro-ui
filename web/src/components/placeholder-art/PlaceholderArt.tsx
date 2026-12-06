// PlaceholderArt: a made-up picture for previews, empty states and the Lab, seeded so each seed always looks the same.
// Children sit on top of it.

// ── Dependencies ──────────────────────────
import { type ComponentProps, type CSSProperties, useMemo } from "react";
import { cx } from "../shared/cx";
import { artStyle } from "./art";

// ── Types ─────────────────────────────────
export interface PlaceholderArtProps extends ComponentProps<"div"> {
  /** Picks the picture: the same seed, the same picture. */
  seed: string;
  /** Width over height, as a number (832 / 1216) or CSS ("3 / 4"); leave it out and give it a size. */
  ratio?: number | string;
}

// ── Public API ────────────────────────────
/** A seeded placeholder picture. */
export function PlaceholderArt({ seed, ratio, className, style, ...rest }: PlaceholderArtProps) {
  const art = useMemo(() => artStyle(seed), [seed]);
  return (
    <div
      className={cx("iro-placeholder-art", className)}
      style={{ ...art, aspectRatio: ratio === undefined ? undefined : String(ratio), ...style } as CSSProperties}
      {...rest}
    />
  );
}
