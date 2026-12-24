// Menu: a list of actions that opens from a trigger (a ⋯ button, a split button's arrow). Arrow keys move, typing
// jumps to an item, Enter runs it.

// ── Dependencies ──────────────────────────
import { Menu as BaseMenu } from "@base-ui/react/menu";
import type { ReactElement, ReactNode } from "react";
import { useIroLayer } from "../../root/IroRoot";
import { cx } from "../shared/cx";
import { MenuEntries, type MenuEntry } from "./MenuEntries";

// ── Constants ─────────────────────────────
const OFFSET = 4;

// ── Types ─────────────────────────────────
export interface MenuProps {
  /** The element that opens it. */
  trigger: ReactElement;
  items: MenuEntry[];
  /** Above the items: who's signed in, a search box. */
  header?: ReactNode;
  /** The popup's width (px or any CSS length); the style's menu width when left out. */
  width?: number | string;
  side?: "top" | "bottom" | "left" | "right";
  align?: "start" | "center" | "end";
  /** Goes on the popup. */
  className?: string;
}

// ── Public API ────────────────────────────
/** A dropdown menu of actions. */
export function Menu({ trigger, items, header, width, side = "bottom", align = "start", className }: MenuProps) {
  const layer = useIroLayer();
  return (
    <BaseMenu.Root>
      <BaseMenu.Trigger render={trigger} />
      <BaseMenu.Portal container={layer}>
        <BaseMenu.Positioner
          side={side}
          align={align}
          sideOffset={OFFSET}
          className="iro-positioner iro-positioner-gap"
        >
          <BaseMenu.Popup
            className={cx("iro-popup", "iro-popup-list", "iro-menu", className)}
            style={{ width, maxWidth: width }}
          >
            {header}
            <MenuEntries items={items} />
          </BaseMenu.Popup>
        </BaseMenu.Positioner>
      </BaseMenu.Portal>
    </BaseMenu.Root>
  );
}
