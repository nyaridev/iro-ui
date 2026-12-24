// Calendar's list of entries by day, for narrow columns, where the timelines have no room.

// ── Dependencies ──────────────────────────
import { Icon } from "../../../src";
import { AlertTriangleIcon } from "../../../src/icons";
import { clockOf, type Entry, inOrder, longDay, PEOPLE, personOf, TODAY, venueOf } from "./company";
import type { EntryMoves } from "./useEntryMoves";

// ── Types ─────────────────────────────────
interface AgendaProps {
  days: string[];
  entries: Entry[];
  clashing: Set<string>;
  moves: EntryMoves;
}

// ── Private helpers ───────────────────────
/** Who is called, short: "Whole company", "Joe and Priya", "Idris, Ruth and 5 more". */
function whoOf({ people }: Entry): string {
  if (people.length === PEOPLE.length) return "Whole company";
  const names = people.map((id) => personOf(id).name.split(" ")[0]);
  if (names.length <= 1) return names.join("");
  if (names.length <= 3) return `${names.slice(0, -1).join(", ")} and ${names.at(-1)}`;
  return `${names[0]}, ${names[1]} and ${names.length - 2} more`;
}

// ── Public API ────────────────────────────
/** Some days' entries, one under the other. */
export function Agenda({ days, entries, clashing, moves }: AgendaProps) {
  return (
    <div className="tpl-calendar-agenda">
      {days.map((day) => {
        const own = inOrder(entries.filter((entry) => entry.day === day));
        return (
          <section key={day}>
            <h2>
              {longDay(day)}
              {day === TODAY ? <span> Today</span> : null}
            </h2>
            {own.map((entry) => (
              <button
                key={entry.id}
                type="button"
                className="tpl-calendar-agenda-entry"
                data-kind={entry.kind}
                {...moves.propsFor(entry, true)}
              >
                <span className="tpl-calendar-agenda-time">
                  <time>{clockOf(entry.from)}</time>
                  <time>{clockOf(entry.to)}</time>
                </span>
                <i data-kind={entry.kind} />
                <span className="tpl-calendar-agenda-text">
                  <strong>{entry.title}</strong>
                  <span>{venueOf(entry.venue).name}</span>
                  <span>{whoOf(entry)}</span>
                </span>
                {clashing.has(entry.id) ? <Icon icon={AlertTriangleIcon} label="Clash" /> : null}
              </button>
            ))}
            {own.length === 0 ? <p>Nothing on</p> : null}
          </section>
        );
      })}
    </div>
  );
}
