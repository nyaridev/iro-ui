// Dashboard's notifications: a bell with an unread count that opens a list; each leads to the page it's about.

// ── Dependencies ──────────────────────────
import { useState } from "react";
import { Button, CountBubble, Icon, IconButton, Popover } from "../../../src";
import { BellIcon } from "../../../src/icons";
import { NOTIFICATIONS, type PageId } from "./data";

// ── Public API ────────────────────────────
/** The bell and its popover. */
export function Notifications({ onOpen }: { onOpen: (page: PageId) => void }) {
  const [open, setOpen] = useState(false);
  const [unread, setUnread] = useState(() => new Set(NOTIFICATIONS.map(({ id }) => id)));

  return (
    <span className="tpl-dash-bell">
      <Popover
        title="Notifications"
        align="end"
        className="tpl-dash-notes"
        open={open}
        onOpenChange={setOpen}
        trigger={
          <IconButton
            icon={<Icon icon={BellIcon} />}
            label={unread.size ? `Notifications, ${unread.size} unread` : "Notifications"}
            data-lab-state="click"
          />
        }
      >
        <ul>
          {NOTIFICATIONS.map(({ id, text, time, page }) => (
            <li key={id}>
              <button
                type="button"
                data-unread={unread.has(id) || undefined}
                onClick={() => {
                  setUnread(new Set([...unread].filter((each) => each !== id)));
                  setOpen(false);
                  onOpen(page);
                }}
              >
                {text}
                <time>{time}</time>
              </button>
            </li>
          ))}
        </ul>
        <Button size="sm" variant="ghost" disabled={unread.size === 0} onClick={() => setUnread(new Set())}>
          Mark all read
        </Button>
      </Popover>
      <CountBubble count={unread.size} corner aria-hidden="true" />
    </span>
  );
}
