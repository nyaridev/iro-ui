import type { ReactNode } from "react";
import { type FieldProps } from "../field/Field";
export interface InheritFieldProps extends Omit<FieldProps, "action"> {
    /** The base value, shown while the field follows it. */
    inherited: ReactNode;
    /** True when the field has its own value: the control shows. */
    overridden: boolean;
    onOverriddenChange: (overridden: boolean) => void;
    /** The link's text while following (default "Base") and with its own value (default "Custom"). */
    baseLabel?: string;
    customLabel?: string;
}
/** A field that follows a base value, with a link to give it its own. */
export declare function InheritField({ inherited, overridden, onOverriddenChange, baseLabel, customLabel, className, children, ...rest }: InheritFieldProps): import("react").JSX.Element;
