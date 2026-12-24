// Kitty's month as a staircase: what's left at the end of each day, and hanging from the day before, a block for all that
// took it down, in its category's color. After today only the bills take steps, so where the stairs land is what's left to
// spend. The dashed line is the plan. A day is picked by press or with the arrow keys.

// ── Dependencies ──────────────────────────
import { type CSSProperties, type KeyboardEvent, type PointerEvent, useState } from "react";
import { Button } from "../../../src";
import {
  type Bill,
  type Category,
  categoryOf,
  counted,
  DAYS,
  dollars,
  PLAN,
  plannedLeft,
  type Spending,
  shortDay,
  TODAY,
  totalOf,
} from "./data";

// ── Constants ─────────────────────────────
/** The chart starts after the rent, which alone is a third of the month. */
const TOP = 2600;
const LINES = [0, 1000, 2000];
const LABELS = [1, 8, 15, 22, 30];
const PLAN_LINE = Array.from({ length: DAYS }, (_, index) => `${index + 0.5},${TOP - plannedLeft(index + 1)}`).join(
  " ",
);

// ── Types ─────────────────────────────────
interface MonthChartProps {
  spending: Spending[];
  bills: Bill[];
  /** The category to bring out; the others go gray. */
  category: Category | null;
  day: number | null;
  onDayChange: (day: number | null) => void;
  /** Brings the picked day's payments into view. */
  onShowList: () => void;
}

interface Step {
  day: number;
  /** What's left when the day is over. */
  left: number;
  blocks: { id: string; category: Category; y: number; height: number }[];
  items: { name: string; amount: number }[];
}

// ── Private helpers ───────────────────────
function stepsOf(spending: Spending[], bills: Bill[]): Step[] {
  let left = PLAN;
  return Array.from({ length: DAYS }, (_, index) => {
    const day = index + 1;
    const paid = counted(spending)
      .filter((each) => each.day === day)
      .map(({ id, category, amount, place }) => ({ id, category: category as Category, amount, name: place }));
    const due = bills.filter((each) => each.day === day);
    // The largest first, so the rent hangs above the chart's edge and leaves the rest in sight.
    const items = [...paid, ...due].sort((a, b) => b.amount - a.amount);
    const blocks = items.map(({ id, category, amount }) => {
      const block = { id, category, y: TOP - left, height: amount };
      left -= amount;
      return block;
    });
    return { day, left, blocks, items };
  });
}

// ── Public API ────────────────────────────
/** The month's money, day by day. */
export function MonthChart({ spending, bills, category, day, onDayChange, onShowList }: MonthChartProps) {
  const [over, setOver] = useState<number | null>(null);
  const steps = stepsOf(spending, bills);
  const end = steps[DAYS - 1].left;
  const at = over ?? day;
  const shown = at === null ? null : steps[at - 1];

  const dayAt = (event: PointerEvent) => {
    const box = event.currentTarget.getBoundingClientRect();
    return Math.min(Math.max(Math.floor(((event.clientX - box.left) / box.width) * DAYS) + 1, 1), DAYS);
  };
  const walk = (event: KeyboardEvent) => {
    const from = day ?? TODAY;
    const keys: Record<string, number> = {
      ArrowLeft: from - 1,
      ArrowDown: from - 1,
      ArrowRight: from + 1,
      ArrowUp: from + 1,
      PageDown: from - 7,
      PageUp: from + 7,
      Home: 1,
      End: DAYS,
    };
    if (event.key === "Escape" && day !== null) {
      event.preventDefault();
      return onDayChange(null);
    }
    if (!(event.key in keys)) return;
    event.preventDefault();
    onDayChange(Math.min(Math.max(keys[event.key], 1), DAYS));
  };

  const told = ({ day: which, left, items }: Step) => {
    const spent = totalOf(items);
    const what = items.length === 0 ? "Nothing" : items.map(({ name }) => name).join(", ");
    return `${shortDay(which)}: ${which > TODAY ? "to come" : "spent"} ${dollars(spent)} (${what}), ${dollars(left)} left`;
  };
  const y = (value: number) => `${(1 - value / TOP) * 100}%`;

  return (
    <figure className="tpl-budget-chart">
      <figcaption>
        {shown ? (
          <>
            <strong>{shortDay(shown.day)}</strong>
            <span>{dollars(shown.left)} left</span>
            <span className="tpl-budget-told">
              {shown.items.length === 0
                ? shown.day > TODAY
                  ? "No bills"
                  : "Nothing spent"
                : shown.items.map(({ name, amount }) => `${name} ${dollars(amount)}`).join(", ")}
            </span>
            {shown.day === day && day <= TODAY && shown.items.length > 0 ? (
              <Button size="sm" variant="ghost" onClick={onShowList}>
                Show payments
              </Button>
            ) : null}
          </>
        ) : (
          <>
            <strong>What's left, day by day</strong>
            <span className="tpl-budget-key">The plan</span>
          </>
        )}
      </figcaption>
      <div className="tpl-budget-plot" style={{ "--end": y(Math.max(end, 0)) } as CSSProperties}>
        {LINES.map((value) => (
          <span key={value} className="tpl-budget-line" style={{ top: y(value) }}>
            {value === 0 ? "$0" : `$${value / 1000}K`}
          </span>
        ))}
        <div
          className="tpl-budget-days"
          role="slider"
          tabIndex={0}
          aria-label="Day of the month"
          aria-valuemin={1}
          aria-valuemax={DAYS}
          aria-valuenow={day ?? TODAY}
          aria-valuetext={told(steps[(day ?? TODAY) - 1])}
          onKeyDown={walk}
          onPointerMove={(event) => setOver(dayAt(event))}
          onPointerLeave={() => setOver(null)}
          onClick={(event) => {
            const picked = dayAt(event as unknown as PointerEvent);
            onDayChange(picked === day ? null : picked);
          }}
        >
          <svg viewBox={`0 0 ${DAYS} ${TOP}`} preserveAspectRatio="none" aria-hidden="true">
            {at === null ? null : <rect className="tpl-budget-at" x={at - 1} y={0} width={1} height={TOP} />}
            {steps.map(({ day: which, left, blocks }) => (
              <g key={which} data-later={which > TODAY || undefined} style={{ "--day": which } as CSSProperties}>
                <rect
                  className="tpl-budget-left"
                  x={which - 1}
                  y={TOP - Math.max(left, 0)}
                  width={1.01}
                  height={Math.max(left, 0)}
                />
                {blocks.map((block) => (
                  <rect
                    key={block.id}
                    className="tpl-budget-block"
                    data-out={(category !== null && category !== block.category) || undefined}
                    style={{ "--tint": categoryOf(block.category).color } as CSSProperties}
                    x={which - 0.9}
                    y={block.y}
                    width={0.8}
                    height={block.height}
                  />
                ))}
              </g>
            ))}
            <polyline className="tpl-budget-plan" points={PLAN_LINE} />
          </svg>
        </div>
        <span className="tpl-budget-today" style={{ left: `${(TODAY / DAYS) * 100}%` }}>
          <span>Today</span>
        </span>
        <span className="tpl-budget-end">
          {dollars(end)}
          <span>on the 30th</span>
        </span>
      </div>
      <div className="tpl-budget-axis" aria-hidden="true">
        {LABELS.map((which) => (
          <span key={which} style={{ left: `${((which - 0.5) / DAYS) * 100}%` }}>
            {which}
          </span>
        ))}
      </div>
    </figure>
  );
}
