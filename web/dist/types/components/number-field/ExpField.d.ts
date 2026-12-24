import { type ReactNode } from "react";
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
/** A number box for rates, in NumberField's look. */
export declare function ExpField({ value, onChange, min, max, size, disabled, invalid, unit, id, name, className, "aria-label": ariaLabel, decrementLabel, incrementLabel, stepIcons, }: ExpFieldProps): import("react").JSX.Element;
