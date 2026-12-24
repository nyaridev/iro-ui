// MenuEntries: draws a list of menu items and separators. Shared by Menu and ContextMenu; not exported.

// ── Dependencies ──────────────────────────
import { Menu as BaseMenu } from "@base-ui/react/menu";
import type { ReactNode } from "react";
import { Kbd } from "../kbd/Kbd";
import { CheckGlyph } from "../shared/glyphs";

// ── Types ─────────────────────────────────
/** One action in a menu. */
export interface MenuItem {
  /** The text; typing its first letters jumps to it. Unique within one menu. */
  label: string;
  onSelect: () => void;
  /** Give one to every action of a menu or to none: a menu with some of them shows no icons. */
  icon?: ReactNode;
  /** Shown on the right, as a reminder: `"Ctrl D"`. It doesn't bind the key. */
  shortcut?: string;
  /** Something after the label, before the shortcut: a count, a badge. */
  hint?: ReactNode;
  /** Destructive: shown in the danger color. */
  danger?: boolean;
  disabled?: boolean;
  /** One choice of several (a mode): a check at the end marks the current one. */
  checked?: boolean;
}

/** A small heading over the items after it. */
export interface MenuHeading {
  heading: string;
}

/** An item, a heading, or `"separator"` for a line between groups. */
export type MenuEntry = MenuItem | MenuHeading | "separator";

// ── Public API ────────────────────────────
/** The rows of a menu popup. Icons show only when every action has one, so labels line up and no row has a gap. */
export function MenuEntries({ items }: { items: MenuEntry[] }) {
  const withIcons = items.every((entry) => entry === "separator" || "heading" in entry || entry.icon);
  let previous = "";
  // Labels are unique within a menu; a separator is keyed by the item above it.
  return items.map((entry) => {
    if (entry === "separator") {
      return <BaseMenu.Separator key={`separator-after-${previous}`} className="iro-popup-separator" />;
    }
    if ("heading" in entry) {
      previous = entry.heading;
      return (
        <div key={`heading-${entry.heading}`} className="iro-popup-label" role="presentation">
          {entry.heading}
        </div>
      );
    }
    previous = entry.label;
    const choice = entry.checked !== undefined;
    return (
      <BaseMenu.Item
        key={entry.label}
        label={entry.label}
        onClick={entry.onSelect}
        disabled={entry.disabled}
        // A mode's items are radios; spread, since an undefined role would wipe Base UI's "menuitem".
        {...(choice ? { role: "menuitemradio", "aria-checked": entry.checked } : {})}
        data-danger={entry.danger || undefined}
        className="iro-option"
      >
        {withIcons ? <span className="iro-option-slot iro-option-lead">{entry.icon}</span> : null}
        <span className="iro-option-label">{entry.label}</span>
        {entry.hint}
        {/* The style shows one: plain text or a key cap. */}
        {entry.shortcut ? (
          <span className="iro-option-end">
            <span className="iro-shortcut-text">{entry.shortcut}</span>
            <Kbd>{entry.shortcut}</Kbd>
          </span>
        ) : null}
        {entry.checked ? (
          <span className="iro-option-check">
            <CheckGlyph />
          </span>
        ) : null}
      </BaseMenu.Item>
    );
  });
}
