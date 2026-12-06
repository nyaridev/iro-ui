// Panel: a raised card for a region of a page (a settings group, a file's details). Give it padding with `className`
// or the default `padded`; put a SectionTitle at its top.

// ── Dependencies ──────────────────────────
import type { ComponentProps } from "react";
import { cx } from "../shared/cx";

// ── Types ─────────────────────────────────
export interface PanelProps extends ComponentProps<"div"> {
  /** The element: a `section` or `aside` when the panel is a landmark. */
  as?: "div" | "section" | "aside";
  /** Inner padding (default true). */
  padded?: boolean;
  /** `info`: tinted blue, for what came from somewhere else beside the app's own panels. */
  tone?: "default" | "info";
}

// ── Public API ────────────────────────────
/** A card-like surface with a border and the style's card shadow. */
export function Panel({ as: Element = "div", padded = true, tone = "default", className, ...rest }: PanelProps) {
  return (
    <Element
      data-padded={padded || undefined}
      data-tone={tone === "default" ? undefined : tone}
      className={cx("iro-panel", className)}
      {...rest}
    />
  );
}
