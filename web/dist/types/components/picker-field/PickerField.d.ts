import type { ComponentProps, ReactNode } from "react";
export interface PickerFieldProps extends Omit<ComponentProps<"button">, "title" | "children"> {
    /** The picked item's name; null shows the placeholder. */
    title: string | null;
    /** A second line under the name, in monospace: a path, an id. */
    detail?: string | null;
    /** The picked item's picture (an image URL); without one, `icon` shows. */
    thumb?: string | null;
    /** Shown while nothing is picked. */
    placeholder: string;
    /** Shown in place of a picture; a stack by default. */
    icon?: ReactNode;
}
/** A button that shows the picked item and opens a picker. */
export declare function PickerField({ title, detail, thumb, placeholder, icon, type, className, ...rest }: PickerFieldProps): import("react").JSX.Element;
