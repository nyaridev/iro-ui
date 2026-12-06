import { type ReactNode } from "react";
export interface SegmentedOption<T extends string> {
    value: T;
    /** Leave it out for an icon-only option, and give it a `title`. */
    label?: ReactNode;
    icon?: ReactNode;
    /** A tooltip; the option's name when it has no `label`. */
    title?: string;
    disabled?: boolean;
}
export interface SegmentedProps<T extends string> {
    options: SegmentedOption<T>[];
    value: T;
    onValueChange: (value: T) => void;
    size?: "sm" | "md";
    /** Fill the row, splitting it evenly. */
    full?: boolean;
    disabled?: boolean;
    className?: string;
    /** What the choice is about, for screen readers. */
    "aria-label"?: string;
}
/** A row of options where exactly one is picked. */
export declare function Segmented<T extends string>({ options, value, onValueChange, size, full, disabled, className, "aria-label": ariaLabel, }: SegmentedProps<T>): import("react").JSX.Element;
