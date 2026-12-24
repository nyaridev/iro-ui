// Button: the one text button, in six variants or a color of its own, and three sizes. `pressed` makes it a toggle.

// ── Dependencies ──────────────────────────
import type { ComponentProps, CSSProperties, ReactNode } from "react";
import { cx } from "../shared/cx";
import { Spinner } from "../spinner/Spinner";

// ── Types ─────────────────────────────────
export interface ButtonProps extends ComponentProps<"button"> {
  /** `primary` for the main action, `secondary` (default) for the rest, `danger` for destructive ones; `action` for
   *  the one button that starts a screen's job (Generate, Render), in the style's action color. */
  variant?: "primary" | "secondary" | "outline" | "ghost" | "danger" | "action";
  /** Fills it with a color of its own (a CSS color) in place of the variant's; `ink` is the text on it. */
  fill?: string;
  /** The text on `fill`: pick one that reads on it (4.5:1). `on-accent` when left out. */
  ink?: string;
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
  fill,
  ink = "var(--iro-on-accent)",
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
  style,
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
      data-variant={fill ? "fill" : variant}
      data-size={size}
      data-tone={tone === "accent" ? undefined : tone}
      className={cx("iro-button", className)}
      style={fill ? ({ "--button-fill": fill, "--button-ink": ink, ...style } as CSSProperties) : style}
      {...rest}
    >
      {loading ? <Spinner /> : icon}
      {children}
      {iconEnd ? <span className="iro-button-end">{iconEnd}</span> : null}
    </button>
  );
}
