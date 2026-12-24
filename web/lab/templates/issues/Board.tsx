// The issue tracker's board: a column per status, each issue a card with its labels, priority and assignee. A card is
// dragged where it belongs; its ⋯ menu (or a right-click) moves it to another column too, or deletes it.

// ── Dependencies ──────────────────────────
import { Fragment, useRef } from "react";
import { Avatar, Badge, ContextMenu, Icon, IconButton, Menu, type MenuEntry } from "../../../src";
import {
  AlertTriangleIcon,
  ArrowDownIcon,
  ArrowUpIcon,
  ExpandIcon,
  type IconData,
  MinusIcon,
  MoreHorizontalIcon,
  TrashIcon,
} from "../../../src/icons";
import { type Issue, LABELS, PEOPLE, PRIORITIES, type Priority, STATUSES, type Status } from "./data";
import { useCardDrag } from "./useCardDrag";

// ── Constants ─────────────────────────────
const PRIORITY_ICONS: Record<Priority, IconData> = {
  urgent: AlertTriangleIcon,
  high: ArrowUpIcon,
  medium: MinusIcon,
  low: ArrowDownIcon,
};

// ── Types ─────────────────────────────────
interface BoardProps {
  issues: Issue[];
  onOpen: (id: string) => void;
  /** `before` is the card it lands over, null the column's end; left out, it keeps its order. */
  onMove: (id: string, status: Status, before?: string | null) => void;
  onDelete: (id: string) => void;
}

// ── Public API ────────────────────────────
/** An issue's priority: its icon and name. */
export function PriorityTag({ priority }: { priority: Priority }) {
  return (
    <span className="tpl-issues-priority" data-priority={priority}>
      <Icon icon={PRIORITY_ICONS[priority]} size={14} />
      {PRIORITIES.find(({ value }) => value === priority)?.label}
    </span>
  );
}

/** An issue's labels as badges; past `max` they're counted. */
export function LabelBadges({ labels, max = labels.length }: { labels: string[]; max?: number }) {
  return (
    <>
      {LABELS.filter(({ value }) => labels.slice(0, max).includes(value)).map(({ value, label, tone }) => (
        <Badge key={value} tone={tone}>
          {label}
        </Badge>
      ))}
      {labels.length > max ? <span className="tpl-issues-count">+{labels.length - max}</span> : null}
    </>
  );
}

/** Who has an issue: their avatar, or a dash when nobody does. */
export function Assignee({ id, withName = false }: { id: string; withName?: boolean }) {
  const person = PEOPLE.find((item) => item.id === id);
  if (!person) return <span className="tpl-issues-nobody">{withName ? "Unassigned" : "—"}</span>;
  return (
    <span className="tpl-issues-assignee" title={person.name}>
      <Avatar name={person.name} color={person.color} size={22} />
      {withName ? <span>{person.name}</span> : null}
    </span>
  );
}

/** The board: one column per status. */
export function Board({ issues, onOpen, onMove, onDelete }: BoardProps) {
  const board = useRef<HTMLDivElement>(null);
  const { drag, move, propsFor } = useCardDrag(board, onMove);
  const line = <span className="tpl-issues-land" aria-hidden="true" />;
  return (
    <div ref={board} className="tpl-issues-board">
      {STATUSES.map((status) => {
        const cards = issues.filter((issue) => issue.status === status.value);
        return (
          <section
            key={status.value}
            className="tpl-issues-column"
            aria-label={status.label}
            data-column={status.value}
            data-target={drag?.status === status.value || undefined}
          >
            <h2>
              <span className="tpl-issues-dot" data-status={status.value} aria-hidden="true" />
              {status.label}
              <span className="tpl-issues-count">{cards.length}</span>
            </h2>
            {cards.length === 0 ? <p className="tpl-issues-none">No issues</p> : null}
            {cards.map((issue) => {
              const items: MenuEntry[] = [
                { label: "Open", icon: <Icon icon={ExpandIcon} />, onSelect: () => onOpen(issue.id) },
                "separator",
                ...STATUSES.filter(({ value }) => value !== issue.status).map(({ value, label }) => ({
                  label: `Move to ${label}`,
                  icon: <span className="tpl-issues-dot" data-status={value} />,
                  onSelect: () => move(issue.id, value),
                })),
                "separator",
                { label: "Delete", icon: <Icon icon={TrashIcon} />, danger: true, onSelect: () => onDelete(issue.id) },
              ];
              return (
                <Fragment key={issue.id}>
                  {drag?.before === issue.id && drag.id !== issue.id ? line : null}
                  <article className="tpl-issues-card" {...propsFor(issue.id, issue.status)}>
                    <div className="tpl-issues-card-top">
                      <span className="tpl-issues-key">{issue.id}</span>
                      <Menu
                        align="end"
                        items={items}
                        trigger={
                          <IconButton
                            className="tpl-issues-card-menu"
                            size="sm"
                            icon={<Icon icon={MoreHorizontalIcon} />}
                            label={`Actions for ${issue.id}`}
                            data-lab-state={issue.id === issues[0]?.id ? "click" : undefined}
                          />
                        }
                      />
                    </div>
                    {/* The title covers the card, so right-clicking anywhere on it opens the same items as ⋯. */}
                    <ContextMenu items={items}>
                      <button
                        type="button"
                        className="tpl-issues-card-title"
                        data-lab-state={issue.id === issues[0]?.id ? "contextmenu" : undefined}
                        onClick={() => onOpen(issue.id)}
                      >
                        {issue.title}
                      </button>
                    </ContextMenu>
                    {issue.labels.length > 0 ? (
                      <div className="tpl-issues-labels">
                        <LabelBadges labels={issue.labels} />
                      </div>
                    ) : null}
                    <div className="tpl-issues-card-foot">
                      <PriorityTag priority={issue.priority} />
                      <Assignee id={issue.assignee} />
                    </div>
                  </article>
                </Fragment>
              );
            })}
            {drag?.status === status.value && drag.before === null ? line : null}
          </section>
        );
      })}
    </div>
  );
}
