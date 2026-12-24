import type { ReactNode } from "react";
declare const ICONS: {
    info: import("react").JSX.Element;
    success: import("react").JSX.Element;
    warning: import("react").JSX.Element;
    error: import("react").JSX.Element;
};
export interface ToastOptions {
    title: ReactNode;
    description?: ReactNode;
    tone?: keyof typeof ICONS;
    /** One button in the toast: Undo, Open, Retry. Pressing it closes the toast. */
    action?: {
        label: ReactNode;
        onClick: () => void;
    };
    /** Milliseconds before it closes on its own (3800, errors 7000); 0 keeps it until dismissed. */
    timeout?: number;
}
export interface ToasterProps {
    /** Accessible name of each toast's × button. */
    closeLabel?: string;
    /** How much further in, in px, the toasts sit from the bottom and their corner's side: for a window that draws its
     * body inside a see-through margin. */
    offset?: number;
}
/** Shows a toast; returns its id for `dismissToast`. */
export declare function toast({ title, description, tone, action, timeout }: ToastOptions): string;
/** Closes a toast early. */
export declare function dismissToast(id: string): void;
/** Draws the toasts. Mount it once, inside the app's IroRoot. */
export declare function Toaster({ closeLabel, offset }: ToasterProps): import("react").JSX.Element;
export {};
