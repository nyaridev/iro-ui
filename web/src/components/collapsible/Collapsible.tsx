// Collapsible: a section with a header that opens and closes its body. The header shows an icon, a summary of what's
// set inside, buttons of its own and an on/off switch for sections that can be turned off (a stage, an optional pass).

// ── Dependencies ──────────────────────────
import { Collapsible as BaseCollapsible } from "@base-ui/react/collapsible";
import type { ReactNode } from "react";
import { cx } from "../shared/cx";
import { ChevronDownGlyph } from "../shared/glyphs";
import { Switch } from "../switch/Switch";

// ── Types ─────────────────────────────────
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

// ── Public API ────────────────────────────
/** An openable section with a header, an optional icon, summary, buttons and on/off switch. */
export function Collapsible({
  title,
  summary,
  icon,
  actions,
  children,
  open,
  defaultOpen,
  onOpenChange,
  enabled,
  onEnabledChange,
  enabledLabel = "Enabled",
  tone = "surface",
  className,
}: CollapsibleProps) {
  return (
    <BaseCollapsible.Root
      open={open}
      defaultOpen={defaultOpen}
      onOpenChange={onOpenChange ? (next) => onOpenChange(next) : undefined}
      data-tone={tone}
      data-on={enabled || undefined}
      data-off={enabled === false || undefined}
      className={cx("iro-collapsible", className)}
    >
      <div className="iro-collapsible-header">
        <BaseCollapsible.Trigger className="iro-collapsible-trigger">
          {icon ? <span className="iro-collapsible-icon">{icon}</span> : null}
          <span className="iro-collapsible-text">
            <span className="iro-collapsible-title">{title}</span>
            {summary ? <span className="iro-collapsible-summary">{summary}</span> : null}
          </span>
          <ChevronDownGlyph />
        </BaseCollapsible.Trigger>
        {actions}
        {enabled === undefined ? null : (
          <Switch size="sm" checked={enabled} onCheckedChange={onEnabledChange} aria-label={enabledLabel} />
        )}
      </div>
      <BaseCollapsible.Panel className="iro-collapsible-panel">
        <div className="iro-collapsible-body">{children}</div>
      </BaseCollapsible.Panel>
    </BaseCollapsible.Root>
  );
}
