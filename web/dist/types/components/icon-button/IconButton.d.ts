import type { ComponentProps, ReactNode } from "react";
export interface IconButtonProps extends Omit<ComponentProps<"button">, "children"> {
    icon: ReactNode;
    /** What the button does. Required: it's the accessible name and the tooltip. */
    label: string;
    /** A keyboard shortcut shown in the tooltip: `"Ctrl K"`. */
    shortcut?: string;
    /** Show `label` as a tooltip on hover and focus (default true). */
    tooltip?: boolean;
    /** `overlay` sits over a picture (a dark backing, light icon), `scrim` on a dark full-screen backdrop (no fill until
     * pointed at); both look the same in every theme. */
    variant?: "ghost" | "secondary" | "primary" | "danger" | "overlay" | "scrim";
    /** `xs` is 24 px for dense rows; `tall` is as tall as its row (a strip's side arrows). */
    size?: "xs" | "sm" | "md" | "lg" | "tall";
    /** On, for toggles: accent icon on a field fill (`aria-pressed`). */
    active?: boolean;
    /** Working: a spinner in place of the icon, and no clicks until it's done. */
    loading?: boolean;
    /** Something on the button's corner, usually `<CountBubble corner />`. Say its count in `label` too ("3 errors"),
     * so the name holds what the badge shows. */
    badge?: ReactNode;
}
/** A button that shows only an icon, with its label as a tooltip. */
export declare function IconButton({ icon, label, shortcut, tooltip, variant, size, active, loading, badge, disabled, type, className, ...rest }: IconButtonProps): import("react").JSX.Element;
