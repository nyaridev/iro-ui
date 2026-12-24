// Toasts: `toast()` shows a short message from anywhere; `<Toaster />`, mounted once inside the app's IroRoot, draws
// them in a bottom corner (the style picks which). They close on their own unless the user hovers or focuses them;
// errors stay longer.

// ── Dependencies ──────────────────────────
import { Toast } from "@base-ui/react/toast";
import type { CSSProperties, ReactNode } from "react";
import { useIroLayer } from "../../root/IroRoot";
import { Button } from "../button/Button";
import { CloseCircleGlyph, CloseGlyph, DangerGlyph, InfoGlyph, SuccessGlyph, WarningGlyph } from "../shared/glyphs";
import { closeToast, toastsNow, toastsOf } from "./scope";

// ── Constants ─────────────────────────────
/** How long a toast stays, in ms: errors longer, so there's time to read what went wrong. */
const TIMEOUT = 3800;
const ERROR_TIMEOUT = 7000;
/** Toasts shown at once; older ones wait. */
const LIMIT = 4;

const ICONS = {
  info: <InfoGlyph />,
  success: <SuccessGlyph />,
  warning: <WarningGlyph />,
  // The style shows one: an alert or a cross.
  error: (
    <>
      <span className="iro-toast-alert">
        <DangerGlyph />
      </span>
      <span className="iro-toast-cross">
        <CloseCircleGlyph />
      </span>
    </>
  ),
};

// ── Types ─────────────────────────────────
export interface ToastOptions {
  title: ReactNode;
  description?: ReactNode;
  tone?: keyof typeof ICONS;
  /** One button in the toast: Undo, Open, Retry. Pressing it closes the toast. */
  action?: { label: ReactNode; onClick: () => void };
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

// ── Private helpers ───────────────────────
/** The open toasts, newest last. */
function ToastList({ closeLabel }: { closeLabel: string }) {
  const { toasts } = Toast.useToastManager();
  return toasts.map((item) => {
    const tone = (item.type ?? "info") as keyof typeof ICONS;
    return (
      <Toast.Root key={item.id} toast={item} className="iro-toast" data-tone={tone}>
        <Toast.Content className="iro-toast-content">
          <span className="iro-toast-icon">{ICONS[tone] ?? ICONS.info}</span>
          {/* The style shows the action once: under the message as a link, or beside it as a button. */}
          <div className="iro-toast-text">
            <Toast.Title className="iro-toast-title" />
            <Toast.Description className="iro-toast-description" />
            {item.actionProps ? <Toast.Action className="iro-toast-link" /> : null}
          </div>
          {item.actionProps ? <Toast.Action render={<Button size="sm" className="iro-toast-button" />} /> : null}
          <Toast.Close className="iro-toast-close" aria-label={closeLabel}>
            <CloseGlyph />
          </Toast.Close>
        </Toast.Content>
      </Toast.Root>
    );
  });
}

// ── Public API ────────────────────────────
/** Shows a toast; returns its id for `dismissToast`. */
export function toast({ title, description, tone = "info", action, timeout }: ToastOptions): string {
  // Its action works once: the toast goes with it, so Undo can't run twice.
  const act = () => {
    dismissToast(id);
    action?.onClick();
  };
  const id = toastsNow().add({
    title,
    description,
    type: tone,
    timeout: timeout ?? (tone === "error" ? ERROR_TIMEOUT : TIMEOUT),
    actionProps: action ? { children: action.label, onClick: act } : undefined,
  });
  return id;
}

/** Closes a toast early. */
export function dismissToast(id: string): void {
  closeToast(id);
}

/** Draws the toasts. Mount it once, inside the app's IroRoot. */
export function Toaster({ closeLabel = "Dismiss", offset = 0 }: ToasterProps) {
  const layer = useIroLayer();
  return (
    <Toast.Provider toastManager={toastsOf(layer?.parentElement ?? null)} limit={LIMIT}>
      <Toast.Portal container={layer}>
        <Toast.Viewport className="iro-toaster" style={{ "--toaster-offset": `${offset}px` } as CSSProperties}>
          <ToastList closeLabel={closeLabel} />
        </Toast.Viewport>
      </Toast.Portal>
    </Toast.Provider>
  );
}
