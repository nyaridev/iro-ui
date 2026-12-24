// Calendar's timelines, hours running left to right: a week has a row per day, a day has a row per person, so someone
// needed in two places shows as two bars at once in their own row.

// ── Dependencies ──────────────────────────
import type { CSSProperties, ReactNode } from "react";
import { Icon } from "../../../src";
import { AlertTriangleIcon } from "../../../src/icons";
import {
  addDays,
  clockOf,
  type Entry,
  inOrder,
  isAway,
  longDay,
  mondayOf,
  NOW,
  type Person,
  partsIn,
  shortDay,
  spanOf,
  TODAY,
  venueOf,
  weekdayOf,
} from "./company";
import { CLOSE, type EntryMoves, OPEN } from "./useEntryMoves";

// ── Constants ─────────────────────────────
/** An entry this short, in minutes, gives both its lines to its name. */
const BRIEF = 75;
/** About how many minutes of track a letter takes where the timelines are narrowest. */
const LETTER = 10;
const HOURS = Array.from({ length: (CLOSE - OPEN) / 120 }, (_, index) => OPEN + index * 120);

// ── Types ─────────────────────────────────
interface TimelineProps {
  day: string;
  entries: Entry[];
  clashing: Set<string>;
  moves: EntryMoves;
}

interface RowProps {
  label: ReactNode;
  /** The day the row stands for, when a drag can land on it. */
  day?: string;
  /** Whether the row is about today, so it shows the time it is now. */
  today: boolean;
  entries: Entry[];
  /** What a bar says, after its name for screen readers. */
  text: (entry: Entry) => { title: string; sub?: string };
  /** Said in an empty row. */
  empty?: string;
  over?: boolean;
  slim?: boolean;
  clashing: Set<string>;
  moves: EntryMoves;
}

// ── Private helpers ───────────────────────
const share = (minutes: number) => `${(minutes / (CLOSE - OPEN)) * 100}%`;

/** Each entry's lane: the first one free when it starts. With `spill`, a name its bar has no room for is written after the
 *  bar, over track kept free for it. */
function lanesOf(entries: Entry[], spill: boolean): { entry: Entry; lane: number; spilled: boolean }[] {
  const ends: number[] = [];
  // Of two that start together, the longer goes first.
  const sorted = inOrder(entries).sort((a, b) => a.from - b.from || b.to - a.to);
  return sorted.map((entry) => {
    const free = ends.findIndex((end) => end <= entry.from);
    const lane = free === -1 ? ends.length : free;
    const text = entry.title.length * LETTER;
    const spilled = spill && entry.to - entry.from < text && entry.to + text <= CLOSE;
    ends[lane] = entry.to + (spilled ? text : 0);
    return { entry, lane, spilled };
  });
}

function Row({ label, day, today, entries, text, empty, over, slim, clashing, moves }: RowProps) {
  const placed = lanesOf(entries, !slim);
  const lanes = Math.max(1, ...placed.map(({ lane }) => lane + 1));
  return (
    <div className="tpl-calendar-line" data-day={day} data-over={over || undefined} data-slim={slim || undefined}>
      <div className="tpl-calendar-line-label">{label}</div>
      <div className="tpl-calendar-track" data-track style={{ "--lanes": lanes } as CSSProperties}>
        {today ? <i className="tpl-calendar-now" style={{ left: share(NOW - OPEN) }} /> : null}
        {placed.map(({ entry, lane, spilled }) => {
          const { title, sub } = text(entry);
          return (
            <button
              key={entry.id}
              type="button"
              className="tpl-calendar-bar-entry"
              data-kind={entry.kind}
              data-clash={clashing.has(entry.id) || undefined}
              data-spilled={spilled || undefined}
              aria-label={[title, title === entry.title ? "" : entry.title, spanOf(entry), sub]
                .filter(Boolean)
                .join(", ")}
              title={`${entry.title}, ${spanOf(entry)}`}
              {...moves.propsFor(entry, true, {
                left: share(entry.from - OPEN),
                width: share(entry.to - entry.from),
                "--lane": lane,
              } as CSSProperties)}
            >
              <strong>{title}</strong>
              {sub && !spilled && entry.to - entry.from > BRIEF ? <span>{sub}</span> : null}
            </button>
          );
        })}
        {placed.length === 0 && empty ? <span className="tpl-calendar-none">{empty}</span> : null}
      </div>
    </div>
  );
}

function Hours() {
  return (
    <div className="tpl-calendar-hours" aria-hidden="true">
      {HOURS.map((hour) => (
        <span key={hour}>{clockOf(hour)}</span>
      ))}
    </div>
  );
}

// ── Public API ────────────────────────────
/** The week around a day, a row per day. */
export function Week({
  day,
  entries,
  clashing,
  moves,
  onPickDay,
}: TimelineProps & { onPickDay: (day: string) => void }) {
  const monday = mondayOf(day);
  return (
    <div className="tpl-calendar-lines" data-days>
      <Hours />
      {[0, 1, 2, 3, 4, 5, 6].map((index) => {
        const date = addDays(monday, index);
        return (
          <Row
            key={date}
            day={date}
            today={date === TODAY}
            over={moves.drag?.day === date}
            clashing={clashing}
            moves={moves}
            empty="Free"
            entries={entries.filter((entry) => entry.day === date)}
            text={(entry) => ({ title: entry.title, sub: `${clockOf(entry.from)}, ${venueOf(entry.venue).name}` })}
            label={
              <button
                type="button"
                className="tpl-calendar-weekday"
                aria-label={longDay(date)}
                aria-current={date === TODAY ? "date" : undefined}
                onClick={() => onPickDay(date)}
              >
                <strong>{weekdayOf(date)}</strong>
                <span>{shortDay(date)}</span>
              </button>
            }
          />
        );
      })}
    </div>
  );
}

/** One day: every call, then who is in it and as what. */
export function DayPlot({ day, entries, people, clashing, moves }: TimelineProps & { people: Person[] }) {
  const today = entries.filter((entry) => entry.day === day);
  return (
    <div className="tpl-calendar-lines" data-days data-plot>
      <Hours />
      <Row
        label={<strong>Calls</strong>}
        today={day === TODAY}
        clashing={clashing}
        moves={moves}
        empty="Nobody is called"
        entries={today}
        text={(entry) => ({ title: entry.title, sub: `${clockOf(entry.from)}, ${venueOf(entry.venue).name}` })}
      />
      {today.length
        ? people.map((person) => {
            const own = today.filter((entry) => entry.people.includes(person.id));
            const twice = own.some((entry, index) =>
              own.some((other, at) => at > index && other.from < entry.to && entry.from < other.to),
            );
            return (
              <Row
                key={person.id}
                slim
                today={day === TODAY}
                clashing={twice ? clashing : new Set()}
                moves={moves}
                empty={isAway(person, day) ? `Away: ${person.away?.why.toLowerCase()}` : "Not called"}
                entries={own}
                text={(entry) => ({
                  title:
                    partsIn(person, entry.scene).join(", ") || (person.team === "crew" ? person.role : entry.title),
                })}
                label={
                  <span className="tpl-calendar-who" data-twice={twice || undefined}>
                    {person.name}
                    {twice ? <Icon icon={AlertTriangleIcon} label="Booked twice" /> : null}
                  </span>
                }
              />
            );
          })
        : null}
    </div>
  );
}
