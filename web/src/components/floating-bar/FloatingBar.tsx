// FloatingBar: the bar that floats at the bottom of the window while things are picked, so the list never moves
// under the pointer between clicks: a count, then its buttons. `inline` keeps it where it's placed.

// ── Dependencies ──────────────────────────
import type { ComponentProps } from "react";
import { createPortal } from "react-dom";
import { useIroLayer } from "../../root/IroRoot";
import { cx } from "../shared/cx";

// ── Types ─────────────────────────────────
export interface FloatingBarProps extends ComponentProps<"div"> {
  /** Stay in place instead of floating at the bottom of the window. */
  inline?: boolean;
}

// ── Public API ────────────────────────────
/** A raised bar at the bottom middle of the window (or in place with `inline`). */
export function FloatingBar({ inline = false, className, ...rest }: FloatingBarProps) {
  const layer = useIroLayer();
  const bar = <div data-inline={inline || undefined} className={cx("iro-floating-bar", className)} {...rest} />;
  // Floating, it lives in the IroRoot's layer, so a transformed or clipped parent can't move or cut it.
  return inline || !layer ? bar : createPortal(bar, layer);
}
