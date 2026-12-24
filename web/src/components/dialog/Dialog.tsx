// Dialog: a modal window with a title, a body and an optional footer of actions. Focus stays inside while it's open;
// Esc, the × or a click on the backdrop closes it. `bare` leaves the body to its children (panes, a rail).

// ── Dependencies ──────────────────────────
import { Dialog as BaseDialog } from "@base-ui/react/dialog";
import { type CSSProperties, type ReactElement, type ReactNode, useRef } from "react";
import { useIroLayer } from "../../root/IroRoot";
import { IconButton } from "../icon-button/IconButton";
import { cx } from "../shared/cx";
import { firstFocus } from "../shared/firstFocus";
import { CloseGlyph } from "../shared/glyphs";

// ── Types ─────────────────────────────────
export interface DialogProps {
  /** The heading, with the × beside it. Leave it out for a bare window and name it with `aria-label`. */
  title?: ReactNode;
  /** A line under the title; screen readers read it with the title. */
  description?: ReactNode;
  children?: ReactNode;
  /** The actions, right-aligned: Cancel, then the main action. */
  footer?: ReactNode;
  /** The element that opens it; leave it out and control `open` instead. */
  trigger?: ReactElement;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  size?: "sm" | "md" | "lg";
  /** The window's width (px or any CSS length) in place of `size`; it still never leaves the screen. */
  width?: number | string;
  /** No padding or scrolling of its own: the children fill the window (several panes). */
  bare?: boolean;
  /** The window's name when it has no `title`. */
  "aria-label"?: string;
  /** Accessible name of the × button. */
  closeLabel?: string;
  /** Goes on the window. */
  className?: string;
}

// ── Public API ────────────────────────────
/** A centered modal window. */
export function Dialog({
  title,
  description,
  children,
  footer,
  trigger,
  open,
  onOpenChange,
  size = "md",
  width,
  bare,
  "aria-label": ariaLabel,
  closeLabel = "Close",
  className,
}: DialogProps) {
  const layer = useIroLayer();
  const popup = useRef<HTMLDivElement>(null);
  const body = useRef<HTMLDivElement>(null);
  const style =
    width === undefined
      ? undefined
      : ({ "--dialog-width": typeof width === "number" ? `${width}px` : width } as CSSProperties);
  return (
    <BaseDialog.Root open={open} onOpenChange={onOpenChange ? (next) => onOpenChange(next) : undefined}>
      {trigger ? <BaseDialog.Trigger render={trigger} /> : null}
      <BaseDialog.Portal container={layer}>
        <BaseDialog.Backdrop className="iro-dialog-backdrop" />
        <BaseDialog.Popup
          ref={popup}
          initialFocus={firstFocus(popup, body)}
          className={cx("iro-dialog", className)}
          data-size={size}
          style={style}
          aria-label={title ? undefined : ariaLabel}
        >
          {title ? (
            <header className="iro-dialog-header">
              <BaseDialog.Title className="iro-dialog-title">{title}</BaseDialog.Title>
              <BaseDialog.Close
                render={<IconButton icon={<CloseGlyph />} label={closeLabel} size="sm" tooltip={false} />}
              />
              {description ? (
                <BaseDialog.Description className="iro-dialog-description">{description}</BaseDialog.Description>
              ) : null}
            </header>
          ) : null}
          {children ? (
            <div ref={body} className="iro-dialog-body" data-bare={bare || undefined}>
              {children}
            </div>
          ) : null}
          {footer ? <footer className="iro-dialog-footer">{footer}</footer> : null}
        </BaseDialog.Popup>
      </BaseDialog.Portal>
    </BaseDialog.Root>
  );
}
