import { type ReactNode } from "react";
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
/** Sets a size and the number box for every Slider inside (a panel of parameters). */
export declare function SliderDefaults({ children, ...look }: SliderLook & {
    children: ReactNode;
}): import("react").JSX.Element;
/** A one-thumb slider with an optional label row whose value can be typed. */
export declare function Slider({ value, defaultValue, onValueChange, onValueCommit, min, max, step, largeStep, label, format, resetValue, marks, unit, tone, size: ownSize, field: ownField, disabled, className, "aria-label": ariaLabel, }: SliderProps): import("react").JSX.Element;
