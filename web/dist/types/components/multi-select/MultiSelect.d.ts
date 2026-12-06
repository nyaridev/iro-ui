import { type SelectOption } from "../select/options";
export interface MultiSelectProps<T extends string> {
    options: SelectOption<T>[];
    value: T[];
    onValueChange: (value: T[]) => void;
    /** Shown while nothing is picked. */
    placeholder?: string;
    /** A first row that clears every pick ("All base models"), checked while nothing is picked. */
    clearLabel?: string;
    /** Shown when typing matches nothing. */
    emptyText?: string;
    size?: "sm" | "md" | "lg";
    disabled?: boolean;
    /** Marks it wrong; inside a Field, `error` does this already. */
    invalid?: boolean;
    id?: string;
    className?: string;
    /** The accessible name when it isn't inside a Field. */
    "aria-label"?: string;
    /** Accessible name of the arrow button. */
    openLabel?: string;
}
/** A searchable dropdown that picks several options. */
export declare function MultiSelect<T extends string>({ options, value, onValueChange, placeholder, clearLabel, emptyText, size, disabled, invalid, id, className, "aria-label": ariaLabel, openLabel, }: MultiSelectProps<T>): import("react").JSX.Element;
