// TimeList: what TimeField's clock opens: a column each for hours, minutes, seconds and, on a 12-hour clock, AM and PM.
// A column is a radio group, so the arrow keys pick in it and Tab goes to the next.

// ── Dependencies ──────────────────────────
import { Field as BaseField } from "@base-ui/react/field";
import { Radio } from "@base-ui/react/radio";
import { RadioGroup } from "@base-ui/react/radio-group";
import { useLayoutEffect, useRef, useState } from "react";
import { twelveHourClock } from "./clock";
import { partOf, type TimeUnit, withPart } from "./time";

// ── Constants ─────────────────────────────
const SIXTY = Array.from({ length: 60 }, (_, part) => part);

// ── Types ─────────────────────────────────
export interface TimeListProps {
  value: string;
  onValueChange: (value: string) => void;
  seconds: boolean;
  min?: string;
  max?: string;
}

interface ColumnProps extends Omit<TimeListProps, "seconds"> {
  unit: TimeUnit;
  parts: number[];
  text: (part: number) => string;
}

// ── Private helpers ───────────────────────
const twoDigits = (part: number) => String(part).padStart(2, "0");

/** "AM" or "PM" in the reader's language. */
function halfText(half: number): string {
  const parts = new Intl.DateTimeFormat(undefined, { hour: "numeric", hour12: true, timeZone: "UTC" }).formatToParts(
    new Date(Date.UTC(2024, 0, 1, half * 12)),
  );
  return parts.find((part) => part.type === "dayPeriod")?.value ?? (half ? "PM" : "AM");
}

/** A column's name in the reader's language: "hour", "minute". */
const unitName = (unit: TimeUnit) =>
  new Intl.DisplayNames(undefined, { type: "dateTimeField" }).of(unit === "half" ? "dayPeriod" : unit);

function Column({ unit, parts, text, value, onValueChange, min, max }: ColumnProps) {
  const column = useRef<HTMLDivElement>(null);
  // It opens with the picked part in its middle.
  useLayoutEffect(() => {
    const box = column.current;
    const picked = box?.querySelector<HTMLElement>("[data-checked]");
    if (box && picked) box.scrollTop = picked.offsetTop - (box.clientHeight - picked.offsetHeight) / 2;
  }, []);
  return (
    // A Field of its own: in the time field's, the group would take that one's label and state.
    <BaseField.Root className="iro-time-column-field">
      <RadioGroup
        ref={column}
        aria-label={unitName(unit)}
        className="iro-time-column"
        value={value ? partOf(value, unit) : null}
        onValueChange={(part) => {
          const next = withPart(value, unit, part as number, min, max);
          if (next) onValueChange(next);
        }}
      >
        {parts.map((part) => (
          <Radio.Root
            key={part}
            value={part}
            disabled={withPart(value, unit, part, min, max) === null}
            aria-label={text(part)}
            className="iro-option iro-time-option"
          >
            {text(part)}
          </Radio.Root>
        ))}
      </RadioGroup>
    </BaseField.Root>
  );
}

// ── Public API ────────────────────────────
/** The columns a time is picked from. */
export function TimeList({ seconds, ...rest }: TimeListProps) {
  const [twelve] = useState(twelveHourClock);
  const half = rest.value ? partOf(rest.value, "half") : 0;
  const hours = Array.from({ length: twelve ? 12 : 24 }, (_, hour) => (twelve ? hour + half * 12 : hour));
  return (
    <div className="iro-time-columns">
      <Column {...rest} unit="hour" parts={hours} text={(hour) => twoDigits(twelve ? hour % 12 || 12 : hour)} />
      <Column {...rest} unit="minute" parts={SIXTY} text={twoDigits} />
      {seconds ? <Column {...rest} unit="second" parts={SIXTY} text={twoDigits} /> : null}
      {twelve ? <Column {...rest} unit="half" parts={[0, 1]} text={halfText} /> : null}
    </div>
  );
}
