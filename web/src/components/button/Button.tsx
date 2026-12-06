// Button: the one text button, in five variants and three sizes. `pressed` makes it a toggle.

// ── Dependencies ──────────────────────────
import type { ComponentProps, ReactNode } from "react";
import { cx } from "../shared/cx";
import { Spinner } from "../spinner/Spinner";

// ── Types ─────────────────────────────────
export interface ButtonProps extends ComponentProps<"button"> {
  /** `primary` for the main action, `secondary` (default) for the rest, `danger` for destructive ones; `action` for
   *  the one button that starts a screen's job (Generate, Render), in the style's action color. */
  variant?: "primary" | "secondary" | "outline" | "ghost" | "danger" | "action";
  size?: "sm" | "md" | "lg";
  /** An icon before the text. */
  icon?: ReactNode;
  /** An icon after the text (a chevron, an external-link mark). */
  iconEnd?: ReactNode;
  /** Working: a spinner in place of the icon, and no clicks until it's done. */
  loading?: boolean;
  /** Makes it a toggle (`aria-pressed`): a tinted fill while on. */
  pressed?: boolean;
  /** The pressed tint: the accent (default), or the action color for toggles that belong to the main action. */
  tone?: "accent" | "action";
  /** What it shows is wrong (a picked file that's gone): a red outline on a red tint, kept while disabled. Pair it
   * with an icon or a word. */
  invalid?: boolean;
}

// ── Public API ────────────────────────────
/** A button with text, and optionally icons. */
export function Button({
  variant = "secondary",
  size = "md",
  icon,
  iconEnd,
  loading = false,
  pressed,
  tone = "accent",
  invalid,
  disabled,
  type = "button",
  className,
  children,
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      aria-pressed={pressed}
      aria-invalid={invalid || undefined}
      aria-busy={loading || undefined}
      data-variant={variant}
      data-size={size}
      data-tone={tone === "accent" ? undefined : tone}
      className={cx("iro-button", className)}
      {...rest}
    >
      {loading ? <Spinner /> : icon}
      {children}
      {iconEnd ? <span className="iro-button-end">{iconEnd}</span> : null}
    </button>
  );
}
