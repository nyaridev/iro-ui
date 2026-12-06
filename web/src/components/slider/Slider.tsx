// Slider: pick a number by dragging along a track, or with the arrow keys (Shift for larger steps). The value in the
// label row can be clicked and typed, or shows as a number box with `field`; double-clicking the track resets to
// `resetValue`. `SliderDefaults` sets the size and the number box for every slider inside.

// ── Dependencies ──────────────────────────
import { Slider as BaseSlider } from "@base-ui/react/slider";
import { createContext, type KeyboardEvent, type ReactNode, useContext, useState } from "react";
import { NumberField } from "../number-field/NumberField";
import { cx } from "../shared/cx";
import { parseTyped } from "../shared/number";

// ── Types ─────────────────────────────────
/** What `SliderDefaults` sets for the sliders inside; a slider's own props still win. */
export interface SliderLook {
  /** `sm` and `lg` change the thumb and the area that takes the pointer; the track stays thin. */
  size?: "sm" | "md" | "lg";
  /** The value as a number box with steppers, in place of text. */
  field?: boolean;
}

export interface SliderProps extends SliderLook {
  value?: number;
  defaultValue?: number;
  /** Every change while dragging or typing. */
  onValueChange?: (value: number) => void;
  /** Once a drag or a typed value is done: for saving. */
  onValueCommit?: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  /** The step with Shift held or Page Up / Down. */
  largeStep?: number;
  /** A label above the track, with the value on the right. */
  label?: ReactNode;
  /** How the value shows in the label row: `(v) => \`${v}%\``. */
  format?: (value: number) => string;
  /** Double-clicking the track goes back to this value. */
  resetValue?: number;
  /** Small ticks on the track at these values. */
  marks?: number[];
  /** After the value: "px", "%". */
  unit?: string;
  /** `action` fills the track in the main action's color (a setting of the main action itself). */
  tone?: "accent" | "action";
  disabled?: boolean;
  className?: string;
  /** The accessible name when there's no `label`. */
  "aria-label"?: string;
}

// ── State ─────────────────────────────────
const SliderLookContext = createContext<SliderLook>({});

// ── Public API ────────────────────────────
/** Sets a size and the number box for every Slider inside (a panel of parameters). */
export function SliderDefaults({ children, ...look }: SliderLook & { children: ReactNode }) {
  return <SliderLookContext.Provider value={look}>{children}</SliderLookContext.Provider>;
}

/** A one-thumb slider with an optional label row whose value can be typed. */
export function Slider({
  value,
  defaultValue,
  onValueChange,
  onValueCommit,
  min = 0,
  max = 100,
  step = 1,
  largeStep,
  label,
  format = String,
  resetValue,
  marks,
  unit,
  tone = "accent",
  size: ownSize,
  field: ownField,
  disabled,
  className,
  "aria-label": ariaLabel,
}: SliderProps) {
  const look = useContext(SliderLookContext);
  const size = ownSize ?? look.size ?? "md";
  const field = ownField ?? look.field ?? false;
  const [inner, setInner] = useState(defaultValue ?? min);
  const [editing, setEditing] = useState(false);
  const current = value ?? inner;

  const change = (next: number) => {
    if (value === undefined) setInner(next);
    onValueChange?.(next);
  };
  const commit = (next: number) => {
    change(next);
    onValueCommit?.(next);
  };
  const finishTyping = (text: string) => {
    setEditing(false);
    const typed = parseTyped(text, { min, max, step });
    if (typed !== null) commit(typed);
  };
  const onTypedKey = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") finishTyping(event.currentTarget.value);
    if (event.key === "Escape") setEditing(false);
  };
  const percent = (mark: number) => ((mark - min) / (max - min)) * 100;

  return (
    <BaseSlider.Root
      value={current}
      onValueChange={(next) => change(next as number)}
      onValueCommitted={(next) => onValueCommit?.(next as number)}
      min={min}
      max={max}
      step={step}
      largeStep={largeStep}
      disabled={disabled}
      data-size={size}
      data-tone={tone === "accent" ? undefined : tone}
      className={cx("iro-slider", className)}
    >
      {label ? (
        <div className="iro-slider-header">
          <BaseSlider.Label className="iro-slider-label">{label}</BaseSlider.Label>
          {field ? (
            <NumberField
              value={current}
              onValueChange={(next) => next !== null && commit(next)}
              min={min}
              max={max}
              step={step}
              unit={unit}
              size="sm"
              disabled={disabled}
              aria-label={typeof label === "string" ? `${label} value` : "Value"}
              className="iro-slider-field"
            />
          ) : editing ? (
            <input
              ref={(input) => {
                input?.focus();
                input?.select();
              }}
              className="iro-slider-input"
              defaultValue={String(current)}
              inputMode="decimal"
              aria-label="Type a value"
              onBlur={(event) => finishTyping(event.currentTarget.value)}
              onKeyDown={onTypedKey}
            />
          ) : (
            <button
              type="button"
              className="iro-slider-value"
              disabled={disabled}
              onClick={() => setEditing(true)}
              aria-label={`${format(current)}${unit ?? ""}, click to type a value`}
            >
              {format(current)}
              {unit ? <span className="iro-slider-unit">{unit}</span> : null}
            </button>
          )}
        </div>
      ) : null}
      <BaseSlider.Control
        className="iro-slider-control"
        onDoubleClick={resetValue === undefined || disabled ? undefined : () => commit(resetValue)}
      >
        <BaseSlider.Track className="iro-slider-track">
          {marks?.map((mark) => (
            <span key={mark} className="iro-slider-mark" style={{ left: `${percent(mark)}%` }} aria-hidden="true" />
          ))}
          <BaseSlider.Indicator className="iro-slider-indicator" />
          <BaseSlider.Thumb className="iro-slider-thumb" aria-label={label ? undefined : ariaLabel} />
        </BaseSlider.Track>
      </BaseSlider.Control>
    </BaseSlider.Root>
  );
}
