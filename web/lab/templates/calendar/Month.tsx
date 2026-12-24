// Calendar's month: a grid of days with their entries. On a narrow column a day only shows a dot per entry, and the
// picked day's entries are listed under the grid.

// ── Dependencies ──────────────────────────
import { Icon } from "../../../src";
import { AlertTriangleIcon } from "../../../src/icons";
import { addDays, clockOf, type Entry, inOrder, longDay, mondayOf, TODAY } from "./company";
import type { EntryMoves } from "./useEntryMoves";

// ── Constants ─────────────────────────────
const DAYS = [0, 1, 2, 3, 4, 5, 6];
const NAMES = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
/** The most entries a day shows before it counts the rest. */
const MOST = 3;

// ── Types ─────────────────────────────────
interface MonthProps {
  day: string;
  entries: Entry[];
  /** Ids of the entries in a clash. */
  clashing: Set<string>;
  narrow: boolean;
  moves: EntryMoves;
  onPickDay: (day: string) => void;
}

// ── Public API ────────────────────────────
/** The month around a day. */
export function Month({ day, entries, clashing, narrow, moves, onPickDay }: MonthProps) {
  const month = day.slice(0, 7);
  const first = mondayOf(`${month}-01`);
  const weeks = [0, 1, 2, 3, 4, 5]
    .map((index) => addDays(first, index * 7))
    .filter((monday) => monday.slice(0, 7) <= month);

  return (
    <div className="tpl-calendar-month" data-days data-narrow={narrow || undefined}>
      <div className="tpl-calendar-names" aria-hidden="true">
        {NAMES.map((name) => (
          <span key={name}>{name}</span>
        ))}
      </div>
      {weeks.map((monday) => (
        <div key={monday} className="tpl-calendar-row" data-picked={monday === mondayOf(day) || undefined}>
          {DAYS.map((index) => {
            const date = addDays(monday, index);
            const all = inOrder(entries.filter((entry) => entry.day === date));
            const shown = all.length > MOST ? all.slice(0, MOST - 1) : all;
            return (
              <section
                key={date}
                className="tpl-calendar-cell"
                aria-label={longDay(date)}
                data-day={date}
                data-out={date.slice(0, 7) !== month || undefined}
                data-today={date === TODAY || undefined}
                data-picked={date === day || undefined}
                data-over={moves.drag?.day === date || undefined}
              >
                <button
                  type="button"
                  className="tpl-calendar-number"
                  aria-label={`${longDay(date)}, ${all.length} ${all.length === 1 ? "entry" : "entries"}`}
                  aria-current={date === TODAY ? "date" : undefined}
                  aria-pressed={narrow ? date === day : undefined}
                  onClick={() => onPickDay(date)}
                >
                  <span>{Number(date.slice(8))}</span>
                  {narrow ? (
                    <span className="tpl-calendar-dots">
                      {all.slice(0, 4).map((entry) => (
                        <i key={entry.id} data-kind={entry.kind} />
                      ))}
                    </span>
                  ) : null}
                </button>
                {narrow
                  ? null
                  : shown.map((entry) => (
                      <button
                        key={entry.id}
                        type="button"
                        className="tpl-calendar-entry"
                        data-kind={entry.kind}
                        data-clash={clashing.has(entry.id) || undefined}
                        {...moves.propsFor(entry, false)}
                      >
                        <time>{clockOf(entry.from)}</time>
                        <span>{entry.title}</span>
                        {clashing.has(entry.id) ? <Icon icon={AlertTriangleIcon} label="Clash" /> : null}
                      </button>
                    ))}
                {!narrow && all.length > shown.length ? (
                  <button type="button" className="tpl-calendar-more" onClick={() => onPickDay(date)}>
                    {all.length - shown.length} more
                  </button>
                ) : null}
              </section>
            );
          })}
        </div>
      ))}
    </div>
  );
}
