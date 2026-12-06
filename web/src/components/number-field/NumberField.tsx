// NumberField: a number input with steppers: − and + at its ends, or arrows stacked at its end, as the style lays them
// out. Click to type, wheel while focused, arrow keys to step (Shift for larger steps). Base UI clamps to min and max.
// `exp` is for rates: the number written out in full with its e-notation beside it, stepped by its leading digit.

// ── Dependencies ──────────────────────────
import { NumberField as BaseNumberField } from "@base-ui/react/number-field";
import { useState } from "react";
import { cx } from "../shared/cx";
import { ChevronDownGlyph, ChevronUpGlyph, MinusGlyph, PlusGlyph } from "../shared/glyphs";
import { ExpField } from "./ExpField";

// ── Constants ─────────────────────────────
const PLAIN: Intl.NumberFormatOptions = { useGrouping: false };

// ── Types ─────────────────────────────────
export interface NumberFieldProps {
  value?: number | null;
  defaultValue?: number;
  /** Called with the new number, or null when the input is emptied. */
  onValueChange?: (value: number | null) => void;
  min?: number;
  max?: number;
  step?: number;
  /** The step with Shift held or Page Up / Down. */
  largeStep?: number;
  /** How the number shows: `{ style: "percent" }`, `{ maximumFractionDigits: 2 }`… Without it, no thousands
   *  separators, like the Slider's and ScrubField's values (1024, not 1,024). */
  format?: Intl.NumberFormatOptions;
  size?: "sm" | "md" | "lg";
  disabled?: boolean;
  required?: boolean;
  /** Marks it wrong; inside a Field, `error` does this already. */
  invalid?: boolean;
  name?: string;
  id?: string;
  className?: string;
  /** The accessible name when it isn't inside a Field. */
  "aria-label"?: string;
  /** Accessible names of the steppers. */
  decrementLabel?: string;
  incrementLabel?: string;
  /** After the number: "px", "%". */
  unit?: string;
  /** For rates: the number written out in full with its e-notation beside it ("1e-4"). The steppers and arrow keys
   *  move its leading digit (2e-4 → 3e-4; Shift ×10), and typed e-notation works. Needs `min` and `max`. */
  exp?: boolean;
}

// ── Private helpers ───────────────────────
/** A stepper's two drawings; the style shows one: a sign at the field's ends, or an arrow in the stack. */
function StepIcons({ up }: { up: boolean }) {
  return (
    <>
      <span className="iro-number-field-sign">{up ? <PlusGlyph /> : <MinusGlyph />}</span>
      <span className="iro-number-field-arrow">{up ? <ChevronUpGlyph /> : <ChevronDownGlyph />}</span>
    </>
  );
}

// ── Public API ────────────────────────────
/** A number input with steppers. */
export function NumberField({
  value,
  defaultValue,
  onValueChange,
  min,
  max,
  step,
  largeStep,
  format,
  size = "md",
  disabled,
  required,
  invalid,
  name,
  id,
  className,
  "aria-label": ariaLabel,
  decrementLabel = "Decrease",
  incrementLabel = "Increase",
  unit,
  exp = false,
}: NumberFieldProps) {
  const [inner, setInner] = useState<number | null>(defaultValue ?? null);
  const current = value !== undefined ? value : inner;
  const change = (next: number | null) => {
    if (value === undefined) setInner(next);
    onValueChange?.(next);
  };

  if (exp)
    return (
      <ExpField
        value={current}
        onChange={change}
        min={min ?? 0}
        max={max ?? Number.POSITIVE_INFINITY}
        size={size}
        disabled={disabled}
        invalid={invalid}
        unit={unit}
        id={id}
        name={name}
        className={className}
        aria-label={ariaLabel}
        decrementLabel={decrementLabel}
        incrementLabel={incrementLabel}
        stepIcons={(up) => <StepIcons up={up} />}
      />
    );

  return (
    <BaseNumberField.Root
      value={current}
      onValueChange={(next) => change(next)}
      min={min}
      max={max}
      step={step}
      largeStep={largeStep}
      format={format ?? PLAIN}
      disabled={disabled}
      required={required}
      name={name}
      id={id}
      allowWheelScrub
      data-size={size}
      data-invalid={invalid || undefined}
      className={cx("iro-number-field", className)}
    >
      <BaseNumberField.Group className="iro-number-field-group">
        <BaseNumberField.Decrement className="iro-number-field-step" data-step="dec" aria-label={decrementLabel}>
          <StepIcons up={false} />
        </BaseNumberField.Decrement>
        <BaseNumberField.Input
          className="iro-number-field-input"
          aria-label={ariaLabel}
          aria-invalid={invalid || undefined}
        />
        {unit ? <span className="iro-number-field-unit">{unit}</span> : null}
        <BaseNumberField.Increment className="iro-number-field-step" data-step="inc" aria-label={incrementLabel}>
          <StepIcons up={true} />
        </BaseNumberField.Increment>
      </BaseNumberField.Group>
    </BaseNumberField.Root>
  );
}
