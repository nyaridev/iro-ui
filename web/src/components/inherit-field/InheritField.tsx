// InheritField: a setting that follows a base value until it's given its own (a stage's steps follow the main
// settings). A link at the end of the label switches between the two; while it follows, the base value shows in a
// dashed box in place of the control.

// ── Dependencies ──────────────────────────
import type { ReactNode } from "react";
import { Field, type FieldProps } from "../field/Field";
import { cx } from "../shared/cx";
import { LinkGlyph, UnlinkGlyph } from "../shared/glyphs";

// ── Types ─────────────────────────────────
export interface InheritFieldProps extends Omit<FieldProps, "action"> {
  /** The base value, shown while the field follows it. */
  inherited: ReactNode;
  /** True when the field has its own value: the control shows. */
  overridden: boolean;
  onOverriddenChange: (overridden: boolean) => void;
  /** The link's text while following (default "Base") and with its own value (default "Custom"). */
  baseLabel?: string;
  customLabel?: string;
}

// ── Public API ────────────────────────────
/** A field that follows a base value, with a link to give it its own. */
export function InheritField({
  inherited,
  overridden,
  onOverriddenChange,
  baseLabel = "Base",
  customLabel = "Custom",
  className,
  children,
  ...rest
}: InheritFieldProps) {
  return (
    <Field
      className={cx("iro-inherit-field", className)}
      action={
        <button
          type="button"
          className="iro-inherit-field-link"
          data-overridden={overridden || undefined}
          title={overridden ? "Use the base value again" : "Set a value of its own"}
          onClick={() => onOverriddenChange(!overridden)}
        >
          {overridden ? <UnlinkGlyph /> : <LinkGlyph />}
          {overridden ? customLabel : baseLabel}
        </button>
      }
      {...rest}
    >
      {overridden ? children : <div className="iro-inherit-field-value">{inherited}</div>}
    </Field>
  );
}
