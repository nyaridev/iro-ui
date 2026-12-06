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
/** A number input with steppers. */
export declare function NumberField({ value, defaultValue, onValueChange, min, max, step, largeStep, format, size, disabled, required, invalid, name, id, className, "aria-label": ariaLabel, decrementLabel, incrementLabel, unit, exp, }: NumberFieldProps): import("react").JSX.Element;
