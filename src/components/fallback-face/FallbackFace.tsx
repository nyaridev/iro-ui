// FallbackFace: what a picture slot shows while there's no picture: a checkerboard tinted in a palette color with an
// icon on a tile of that color, so a wall of cards without pictures still reads by kind. It fills its container.

// ── Dependencies ──────────────────────────
import type { ComponentProps, CSSProperties, ReactNode } from "react";
import type { AvatarColor } from "../avatar/Avatar";
import { cx } from "../shared/cx";

// ── Types ─────────────────────────────────
export interface FallbackFaceProps extends Omit<ComponentProps<"div">, "children" | "color"> {
  /** The icon on the tile, as an element: `<Icon icon={LayersIcon} />`. */
  icon: ReactNode;
  /** A palette color for the squares and the tile (default blue). */
  color?: AvatarColor;
}

// ── Public API ────────────────────────────
/** A tinted checkerboard with an icon, in place of a missing picture. */
export function FallbackFace({ icon, color = "blue", className, style, ...rest }: FallbackFaceProps) {
  return (
    <div
      aria-hidden="true"
      className={cx("iro-fallback-face", className)}
      style={
        { "--face-color": `var(--iro-${color})`, "--face-ink": `var(--iro-${color}-ink)`, ...style } as CSSProperties
      }
      {...rest}
    >
      <span className="iro-fallback-face-tile">{icon}</span>
    </div>
  );
}
