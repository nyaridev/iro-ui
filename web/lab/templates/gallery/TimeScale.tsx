// The gallery's time scale: the year's months in a line, a tick on each day with photos (longer with more of them) and
// a mark on the day in view. A month with photos jumps to them.

// ── Dependencies ──────────────────────────
import { count, monthName } from "./photos";

// ── Types ─────────────────────────────────
interface TimeScaleProps {
  /** Days with photos, newest first: "2026-11-22". */
  days: { date: string; count: number }[];
  /** The day at the top of the view. */
  current: string | null;
  onJump: (date: string) => void;
}

// ── Constants ─────────────────────────────
/** The months on the scale, newest first: from now back to the library's first photos. */
const MONTHS = ["11", "10", "09", "08", "07", "06", "05", "04", "03", "02"].map((month) => `2026-${month}`);

// ── Private helpers ───────────────────────
/** How far through its month a day is, from the newest end. */
const placeOf = (date: string) => `${100 - (Number(date.slice(8)) / 31) * 100}%`;

// ── Public API ────────────────────────────
/** The months down the side, or across the top of a narrow column. */
export function TimeScale({ days, current, onJump }: TimeScaleProps) {
  return (
    <nav className="tpl-gallery-scale" aria-label="Time scale">
      <ol>
        {MONTHS.map((month) => {
          const own = days.filter(({ date }) => date.startsWith(month));
          const name = monthName(month);
          const photos = own.reduce((sum, day) => sum + day.count, 0);
          const inside = (
            <>
              <span className="tpl-gallery-month">{name.slice(0, 3)}</span>
              <span className="tpl-gallery-ticks" aria-hidden="true">
                {own.map((day) => (
                  <i
                    key={day.date}
                    data-current={day.date === current || undefined}
                    style={{ "--at": placeOf(day.date), "--count": day.count } as React.CSSProperties}
                  />
                ))}
              </span>
            </>
          );
          return (
            <li key={month} data-current={current?.startsWith(month) || undefined}>
              {photos ? (
                <button
                  type="button"
                  // Named by what it shows, so voice control finds it by the same word.
                  aria-label={`${name.slice(0, 3)}, ${count(photos)}`}
                  aria-current={current?.startsWith(month) ? "true" : undefined}
                  onClick={() => onJump(own[0].date)}
                >
                  {inside}
                </button>
              ) : (
                <span className="tpl-gallery-bare">{inside}</span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
