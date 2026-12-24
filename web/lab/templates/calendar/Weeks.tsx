// Calendar's weeks of the production, to jump by: when each starts, the town it ends up in, and a line a day in the color
// of what the day is mostly for.

// ── Dependencies ──────────────────────────
import { Tooltip } from "../../../src";
import {
  addDays,
  busyMinutes,
  type Entry,
  FIRST_DAY,
  KINDS,
  type Kind,
  mondayOf,
  shortDay,
  venueOf,
  WEEKS,
} from "./company";

// ── Constants ─────────────────────────────
const DAYS = [0, 1, 2, 3, 4, 5, 6];
const MONDAYS = Array.from({ length: WEEKS }, (_, index) => addDays(FIRST_DAY, index * 7));

// ── Types ─────────────────────────────────
interface WeeksProps {
  entries: Entry[];
  /** The Monday of the week on screen. */
  week: string;
  onPick: (monday: string) => void;
}

// ── Private helpers ───────────────────────
/** What a day is for: a show if there is one, else what takes the most time. */
function mainKind(entries: Entry[]): Kind | undefined {
  if (entries.some(({ kind }) => kind === "show")) return "show";
  const time = (kind: Kind) => busyMinutes(entries.filter((entry) => entry.kind === kind));
  return KINDS.map(({ value }) => value)
    .filter((kind) => time(kind) > 0)
    .sort((a, b) => time(b) - time(a))[0];
}

/** Where a week ends up: the last venue it's called to, or the rehearsal room. */
const townOf = (entries: Entry[]) => {
  const last = entries.at(-1);
  if (!last) return "Nothing called";
  return last.venue === "chapel" ? "Rehearsals" : venueOf(last.venue).town;
};

// ── Public API ────────────────────────────
/** The production's weeks, side by side. */
export function Weeks({ entries, week, onPick }: WeeksProps) {
  return (
    <nav className="tpl-calendar-weeks" aria-label="Weeks of the production">
      {MONDAYS.map((monday) => {
        const inWeek = entries.filter(({ day }) => mondayOf(day) === monday);
        const days = DAYS.map((index) => inWeek.filter(({ day }) => day === addDays(monday, index)));
        const hours = Math.round(days.reduce((sum, day) => sum + busyMinutes(day), 0) / 60);
        const town = townOf(inWeek);
        return (
          <Tooltip key={monday} content={`${hours} hours called`} side="bottom">
            <button
              type="button"
              aria-current={monday === week || undefined}
              aria-label={`Week of ${shortDay(monday)}, ${town}, ${hours} hours called`}
              onClick={() => onPick(monday)}
            >
              <span>
                <strong>{shortDay(monday)}</strong> {town}
              </span>
              <span className="tpl-calendar-weekline">
                {days.map((day, index) => (
                  <i key={addDays(monday, index)} data-kind={mainKind(day)} />
                ))}
              </span>
            </button>
          </Tooltip>
        );
      })}
    </nav>
  );
}
