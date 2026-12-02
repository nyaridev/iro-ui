// ExpField: NumberField's rate mode. The number is written out in full with its e-notation beside it ("1e-4"); typing
// takes e-notation too, which Base UI's number input doesn't, so this one keeps its own text. Arrows, the wheel and
// the steppers move the leading digit (Shift ×10). Enter or leaving the box commits; Escape puts the value back.

// ── Dependencies ──────────────────────────
import { Field as BaseField } from "@base-ui/react/field";
import { type KeyboardEvent, type ReactNode, useEffect, useRef, useState } from "react";
import { cx } from "../shared/cx";
import { bumpExp, cleanExpText, formatExp, formatPlain, parseExp } from "./exp";

// ── Types ─────────────────────────────────
export interface ExpFieldProps {
  value: number | null;
  onChange: (value: number) => void;
  min: number;
  max: number;
  size: "sm" | "md" | "lg";
  disabled?: boolean;
  invalid?: boolean;
  unit?: string;
  id?: string;
  name?: string;
  className?: string;
  "aria-label"?: string;
  decrementLabel: string;
  incrementLabel: string;
  /** A stepper's drawing, up or down, as NumberField draws them. */
  stepIcons: (up: boolean) => ReactNode;
}

// ── Public API ────────────────────────────
/** A number box for rates, in NumberField's look. */
export function ExpField({
  value,
  onChange,
  min,
  max,
  size,
  disabled,
  invalid,
  unit,
  id,
  name,
  className,
  "aria-label": ariaLabel,
  decrementLabel,
  incrementLabel,
  stepIcons,
}: ExpFieldProps) {
  const current = value ?? min;
  const [text, setText] = useState(formatPlain(current));
  const [focused, setFocused] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  // A click places the caret; only keyboard focus selects the whole number.
  const pointer = useRef(false);
  const cancelled = useRef(false);
  // The box shows each step at once, even while it's being typed in.
  const bump = (dir: 1 | -1, big: boolean) => {
    const next = bumpExp(current, dir, min, max, big);
    setText(formatPlain(next));
    onChange(next);
  };
  const bumpRef = useRef(bump);
  bumpRef.current = bump;

  useEffect(() => {
    if (!focused) setText(formatPlain(current));
  }, [current, focused]);

  // The wheel needs a listener that can stop the page scrolling.
  useEffect(() => {
    const box = input.current;
    if (!box) return;
    const onWheel = (event: WheelEvent) => {
      if (document.activeElement !== box) return;
      event.preventDefault();
      bumpRef.current(event.deltaY < 0 ? 1 : -1, event.shiftKey);
    };
    box.addEventListener("wheel", onWheel, { passive: false });
    return () => box.removeEventListener("wheel", onWheel);
  }, []);

  const commit = () => {
    const typed = parseExp(text);
    if (typed === null) setText(formatPlain(current));
    else onChange(Math.min(Math.max(Number(typed.toPrecision(6)), min), max));
  };
  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") event.currentTarget.blur();
    if (event.key === "Escape") {
      // The blur that follows still sees the typed text; it mustn't commit it.
      cancelled.current = true;
      event.currentTarget.blur();
    }
    if (event.key === "ArrowUp" || event.key === "ArrowDown") {
      event.preventDefault();
      bump(event.key === "ArrowUp" ? 1 : -1, event.shiftKey);
    }
  };
  const stepper = (up: boolean) => (
    <button
      type="button"
      tabIndex={-1}
      className="iro-number-field-step"
      data-step={up ? "inc" : "dec"}
      aria-label={up ? incrementLabel : decrementLabel}
      disabled={disabled || (up ? current >= max : current <= min)}
      onClick={(event) => bump(up ? 1 : -1, event.shiftKey)}
    >
      {stepIcons(up)}
    </button>
  );

  return (
    <span
      className={cx("iro-number-field", className)}
      data-size={size}
      data-invalid={invalid || undefined}
      data-disabled={disabled || undefined}
    >
      <span className="iro-number-field-exp" aria-hidden="true">
        {formatExp(current)}
      </span>
      <span className="iro-number-field-group">
        {stepper(false)}
        <BaseField.Control
          render={
            <input
              ref={input}
              id={id}
              name={name}
              role="spinbutton"
              inputMode="decimal"
              autoComplete="off"
              aria-label={ariaLabel}
              aria-invalid={invalid || undefined}
              aria-valuemin={min}
              aria-valuemax={max}
              aria-valuenow={current}
              aria-valuetext={formatExp(current) ?? formatPlain(current)}
              className="iro-number-field-input"
              value={focused ? text : formatPlain(current)}
              disabled={disabled}
              onChange={(event) => setText(cleanExpText(event.target.value, min))}
              onPointerDown={() => {
                pointer.current = true;
              }}
              onFocus={(event) => {
                setFocused(true);
                setText(formatPlain(current));
                if (!pointer.current) event.currentTarget.select();
                pointer.current = false;
              }}
              onBlur={() => {
                setFocused(false);
                if (cancelled.current) setText(formatPlain(current));
                else commit();
                cancelled.current = false;
              }}
              onKeyDown={onKeyDown}
            />
          }
        />
        {unit ? <span className="iro-number-field-unit">{unit}</span> : null}
        {stepper(true)}
      </span>
    </span>
  );
}
