// PickerField: a field that shows what's picked (its picture, name and a second line such as a path) and opens a
// picker when pressed: a dialog of cards, a file browser. Empty, it shows the placeholder and an icon in place of the
// picture.

// ── Dependencies ──────────────────────────
import type { ComponentProps, ReactNode } from "react";
import { cx } from "../shared/cx";
import { ChevronDownGlyph, StackGlyph } from "../shared/glyphs";

// ── Types ─────────────────────────────────
export interface PickerFieldProps extends Omit<ComponentProps<"button">, "title" | "children"> {
  /** The picked item's name; null shows the placeholder. */
  title: string | null;
  /** A second line under the name, in monospace: a path, an id. */
  detail?: string | null;
  /** The picked item's picture (an image URL); without one, `icon` shows. */
  thumb?: string | null;
  /** Shown while nothing is picked. */
  placeholder: string;
  /** Shown in place of a picture; a stack by default. */
  icon?: ReactNode;
}

// ── Public API ────────────────────────────
/** A button that shows the picked item and opens a picker. */
export function PickerField({
  title,
  detail,
  thumb,
  placeholder,
  icon,
  type = "button",
  className,
  ...rest
}: PickerFieldProps) {
  return (
    <button
      type={type}
      className={cx("iro-picker-field", className)}
      data-empty={title === null || undefined}
      {...rest}
    >
      <span className="iro-picker-field-thumb">{thumb ? <img src={thumb} alt="" /> : (icon ?? <StackGlyph />)}</span>
      <span className="iro-picker-field-text">
        <span className="iro-picker-field-title">{title ?? placeholder}</span>
        {detail ? <span className="iro-picker-field-detail">{detail}</span> : null}
      </span>
      <span className="iro-picker-field-chevron">
        <ChevronDownGlyph />
      </span>
    </button>
  );
}
