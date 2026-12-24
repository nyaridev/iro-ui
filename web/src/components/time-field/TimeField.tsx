// TimeField: a time of day, "14:30", typed into the browser's own time input inside the TextField look. It follows
// the reader's 12- or 24-hour clock, steps each part with the arrow keys and gives screen readers each part, which a
// hand-built field would have to redo. The clock at its end opens iro-ui's own list instead of the browser's.

// ── Dependencies ──────────────────────────
import { type KeyboardEvent, useState } from "react";
import { ClockIcon } from "../../icons/set/time";
import { Icon } from "../icon/Icon";
import { IconButton } from "../icon-button/IconButton";
import { Popover } from "../popover/Popover";
import { cx } from "../shared/cx";
import { TextField, type TextFieldProps } from "../text-field/TextField";
import { TimeList } from "./TimeList";

// ── Types ─────────────────────────────────
export interface TimeFieldProps
  extends Omit<TextFieldProps, "type" | "value" | "defaultValue" | "onChange" | "min" | "max" | "step"> {
  /** "HH:MM", or "HH:MM:SS" with `seconds`; "" for none. */
  value: string;
  onValueChange: (value: string) => void;
  /** Asks for seconds too. */
  seconds?: boolean;
  /** The earliest and latest times, "HH:MM". */
  min?: string;
  max?: string;
  /** Accessible name of the clock button. */
  openLabel?: string;
}

// ── Private helpers ───────────────────────
/** The keys that open the browser's own list. */
const opensList = (event: KeyboardEvent) =>
  event.key === " " || event.key === "F4" || (event.altKey && (event.key === "ArrowDown" || event.key === "ArrowUp"));

// ── Public API ────────────────────────────
/** A field for a time of day. */
export function TimeField({
  value,
  onValueChange,
  seconds = false,
  min,
  max,
  openLabel = "Pick a time",
  end,
  onKeyDown,
  className,
  ...rest
}: TimeFieldProps) {
  const [open, setOpen] = useState(false);
  const locked = rest.disabled || rest.readOnly;
  return (
    <TextField
      type="time"
      value={value}
      min={min}
      max={max}
      step={seconds ? 1 : 60}
      onChange={(event) => onValueChange(event.currentTarget.value)}
      onKeyDown={(event) => {
        onKeyDown?.(event);
        if (event.defaultPrevented || !opensList(event)) return;
        event.preventDefault();
        if (!locked) setOpen(true);
      }}
      className={cx("iro-time-field", className)}
      end={
        <>
          {end}
          <Popover
            open={open}
            onOpenChange={setOpen}
            align="end"
            className="iro-time-popover"
            trigger={
              <IconButton
                size="xs"
                label={openLabel}
                tooltip={false}
                disabled={locked}
                icon={<Icon icon={ClockIcon} />}
              />
            }
          >
            <TimeList
              value={value}
              onValueChange={(next) => onValueChange(seconds ? next : next.slice(0, 5))}
              seconds={seconds}
              min={min}
              max={max}
            />
          </Popover>
        </>
      }
      {...rest}
    />
  );
}
