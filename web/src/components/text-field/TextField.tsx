// TextField: a one-line text input, with optional content before and after the text (an icon, a unit, a button), a
// clear button while it has text, and valid and invalid outlines.

// ── Dependencies ──────────────────────────
import { Input } from "@base-ui/react/input";
import type { ComponentProps, ReactNode } from "react";
import { IconButton } from "../icon-button/IconButton";
import { cx } from "../shared/cx";
import { CloseGlyph } from "../shared/glyphs";

// ── Types ─────────────────────────────────
export interface TextFieldProps extends Omit<ComponentProps<"input">, "size"> {
  size?: "sm" | "md" | "lg";
  /** Before the text: a search icon, a prefix. */
  start?: ReactNode;
  /** After the text: a unit, a clear button. */
  end?: ReactNode;
  /** Marks it wrong; inside a Field, `error` does this already. */
  invalid?: boolean;
  /** Marks it confirmed good (a folder that exists): a green outline. */
  valid?: boolean;
  /** Monospace text: paths, ids, code. */
  mono?: boolean;
  /** Shows a clear button while `value` isn't empty; called when it's pressed. */
  onClear?: () => void;
  /** Accessible name of the clear button. */
  clearLabel?: string;
}

// ── Public API ────────────────────────────
/** A text input in the style's field look. `className` and `style` go on the outer box; the rest on the input. */
export function TextField({
  size = "md",
  start,
  end,
  invalid,
  valid,
  mono,
  onClear,
  clearLabel = "Clear",
  className,
  style,
  ...rest
}: TextFieldProps) {
  const filled = rest.value !== undefined ? String(rest.value) !== "" : false;
  return (
    <span
      className={cx("iro-text-field", className)}
      style={style}
      data-size={size}
      data-invalid={invalid || undefined}
      data-valid={(valid && !invalid) || undefined}
      data-mono={mono || undefined}
    >
      {start ? <span className="iro-text-field-slot">{start}</span> : null}
      <Input className="iro-text-field-input" aria-invalid={invalid || undefined} {...rest} />
      {onClear && filled && !rest.disabled ? (
        <span className="iro-text-field-slot">
          <IconButton
            size="xs"
            label={clearLabel}
            icon={<CloseGlyph />}
            tooltip={false}
            onClick={(event) => {
              // The button goes away with the text: the focus stays in the field.
              event.currentTarget.closest(".iro-text-field")?.querySelector("input")?.focus();
              onClear();
            }}
          />
        </span>
      ) : null}
      {end ? <span className="iro-text-field-slot">{end}</span> : null}
    </span>
  );
}
