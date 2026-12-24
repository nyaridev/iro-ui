// Where a toast shows. An app has one list, so `toast()` works from anywhere. The Lab shows a page in several roots at
// once, each with its own Toaster: it says which root is at work, and each gets its own list. Internal, never exported.

// ── Dependencies ──────────────────────────
import { Toast } from "@base-ui/react/toast";

// ── Types ─────────────────────────────────
type Manager = ReturnType<typeof Toast.createToastManager>;

// ── State ─────────────────────────────────
const shared = Toast.createToastManager();
const own = new Map<Element, Manager>();
let atWork: (() => Element | null) | null = null;

// ── Public API ────────────────────────────
/** Gives every root a list of its own; `root` tells whose a toast is when it's shown. */
export function scopeToasts(root: () => Element | null) {
  atWork = root;
}

/** The list a root's Toaster draws. */
export function toastsOf(root: Element | null): Manager {
  if (!atWork || !root) return shared;
  const manager = own.get(root) ?? Toast.createToastManager();
  own.set(root, manager);
  return manager;
}

/** The list a new toast goes in. */
export const toastsNow = () => toastsOf(atWork?.() ?? null);

/** Closes a toast, whichever list it's in. */
export function closeToast(id: string) {
  for (const manager of [shared, ...own.values()]) manager.close(id);
}
