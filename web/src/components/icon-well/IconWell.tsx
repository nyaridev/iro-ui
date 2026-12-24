// IconWell: the tile a big icon sits in (a project's folder, a service, an empty list). Lit, it
// glows in the accent: something's going on there.

// ── Dependencies ──────────────────────────
import type { ComponentProps, CSSProperties } from "react";
import { cx } from "../shared/cx";

// ── Types ─────────────────────────────────
export interface IconWellProps extends ComponentProps<"span"> {
  /** Width and height in px (default 42); the icon is half of it. */
  size?: number;
  /** Glows in the accent: what it stands for is at work. Say it in text too. */
  lit?: boolean;
}

// ── Public API ────────────────────────────
/** A tile around a big icon; the icon is its child. */
export function IconWell({ size = 42, lit, className, style, ...rest }: IconWellProps) {
  return (
    <span
      data-lit={lit || undefined}
      className={cx("iro-icon-well", className)}
      style={{ "--well-size": `${size}px`, ...style } as CSSProperties}
      {...rest}
    />
  );
}
