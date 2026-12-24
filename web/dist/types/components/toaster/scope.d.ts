import { Toast } from "@base-ui/react/toast";
type Manager = ReturnType<typeof Toast.createToastManager>;
/** Gives every root a list of its own; `root` tells whose a toast is when it's shown. */
export declare function scopeToasts(root: () => Element | null): void;
/** The list a root's Toaster draws. */
export declare function toastsOf(root: Element | null): Manager;
/** The list a new toast goes in. */
export declare const toastsNow: () => import("@base-ui/react").ToastManager<object>;
/** Closes a toast, whichever list it's in. */
export declare function closeToast(id: string): void;
export {};
