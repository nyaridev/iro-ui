import type { ReactNode } from "react";
export interface CollapsibleProps {
    title: ReactNode;
    /** A short line with the title: what's set inside ("4 steps · 0.35"). */
    summary?: ReactNode;
    /** An icon in a small tile before the title; it takes the accent while the switch is on. */
    icon?: ReactNode;
    /** Buttons in the header, before the switch. */
    actions?: ReactNode;
    children: ReactNode;
    open?: boolean;
    defaultOpen?: boolean;
    onOpenChange?: (open: boolean) => void;
    /** Adds an on/off switch to the header; while off, the section dims. */
    enabled?: boolean;
    onEnabledChange?: (enabled: boolean) => void;
    /** Accessible name of the switch. */
    enabledLabel?: string;
    /** `surface` (default): a raised card. `inset`: a sunken well, for sections inside cards. `base`: the page's
     * surface, so fields inside stand out. `info`: tinted blue, for what came from somewhere else. */
    tone?: "surface" | "inset" | "base" | "info";
    className?: string;
}
/** An openable section with a header, an optional icon, summary, buttons and on/off switch. */
export declare function Collapsible({ title, summary, icon, actions, children, open, defaultOpen, onOpenChange, enabled, onEnabledChange, enabledLabel, tone, className, }: CollapsibleProps): import("react").JSX.Element;
