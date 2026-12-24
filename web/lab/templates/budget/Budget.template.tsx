// Template: Kitty, the money a household shares for the month. What's left to spend as the one big figure beside the
// month's staircase that lands on it, the categories with their limits, the bills still to come, and the spending. A
// category or a day picked anywhere narrows the rest; paying a bill, moving money or changing a category moves every sum.

// ── Dependencies ──────────────────────────
import { type CSSProperties, useRef, useState } from "react";
import { AvatarGroup, Button, Counter, Icon, Toaster, toast } from "../../../src";
import { PlusIcon, SwapHorizontalIcon } from "../../../src/icons";
import { glideTo } from "../glide";
import { AddDialog, type Move, MoveDialog } from "./Dialogs";
import {
  BILLS,
  type Bill,
  CATEGORIES,
  type Category,
  categoryOf,
  counted,
  DAYS,
  dollars,
  PEOPLE,
  PLAN,
  plannedLeft,
  SPENDING,
  type Spending,
  TODAY,
  totalOf,
} from "./data";
import { MonthChart } from "./MonthChart";
import { SpendingList } from "./SpendingList";

// ── Private helpers ───────────────────────
/** Kitty's mark: a lidded jar, a little over half full. */
function KittyMark() {
  return (
    <svg viewBox="0 0 20 20" width={22} height={22} aria-hidden="true">
      <rect x="4" y="1.5" width="12" height="3" rx="1.25" fill="currentColor" />
      <rect x="3" y="6" width="14" height="12.5" rx="3.5" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M5.5 11.5h9v3a1.5 1.5 0 0 1-1.5 1.5H7a1.5 1.5 0 0 1-1.5-1.5z" fill="currentColor" />
    </svg>
  );
}

const byCategory = (list: { category: Spending["category"]; amount: number }[]) =>
  Object.fromEntries(
    CATEGORIES.map(({ id }) => [id, totalOf(list.filter(({ category }) => category === id))]),
  ) as Record<Category, number>;

// ── Public API ────────────────────────────
/** The budget screen. */
export default function Budget() {
  const [spending, setSpending] = useState(SPENDING);
  const [bills, setBills] = useState(BILLS);
  const [limits, setLimits] = useState(
    () => Object.fromEntries(CATEGORIES.map(({ id, limit }) => [id, limit])) as Record<Category, number>,
  );
  const [category, setCategory] = useState<Category | null>(null);
  const [day, setDay] = useState<number | null>(null);
  const [moving, setMoving] = useState<Move | null>(null);
  const [adding, setAdding] = useState(false);
  const list = useRef<HTMLElement>(null);
  const showList = () => glideTo(list.current);

  const spent = byCategory(spending);
  const due = byCategory(bills);
  const left = Object.fromEntries(CATEGORIES.map(({ id }) => [id, limits[id] - spent[id] - due[id]])) as Record<
    Category,
    number
  >;
  const inHand = PLAN - totalOf(counted(spending));
  const free = inHand - totalOf(bills);
  const aDay = Math.floor(free / (DAYS - TODAY + 1));
  // Against the plan with every bill out, so paying one early changes nothing.
  const ahead = free - (plannedLeft(TODAY) - totalOf(BILLS));

  const undoable = (title: string, description?: string) => {
    const before = { spending, bills, limits };
    toast({
      title,
      description,
      action: {
        label: "Undo",
        onClick: () => {
          setSpending(before.spending);
          setBills(before.bills);
          setLimits(before.limits);
        },
      },
    });
  };
  const pay = (bill: Bill) => {
    const { id, name, amount, category: of, by } = bill;
    setBills(bills.filter((each) => each !== bill));
    setSpending([{ id: `paid-${id}`, day: TODAY, place: name, amount, category: of, by }, ...spending]);
    undoable(`${name} paid`, `${dollars(amount)} from ${categoryOf(of).label}`);
  };
  const recategorize = (id: string, to: Spending["category"]) => {
    const each = spending.find((one) => one.id === id);
    if (!each || each.category === to) return;
    setSpending(spending.map((one) => (one.id === id ? { ...one, category: to } : one)));
    undoable(
      to === "none" ? `${each.place} no longer counts` : `${each.place} moved to ${categoryOf(to).label}`,
      to === "none" ? `${PEOPLE[each.by].name} paid it with their own money` : undefined,
    );
  };
  /** Opens the dialog with the fullest category giving to the one that's over, or to the one picked. */
  const openMove = (to?: Category) => {
    const givers = CATEGORIES.filter(({ id }) => id !== to).sort((a, b) => left[b.id] - left[a.id]);
    const taker = to ?? CATEGORIES.find(({ id }) => left[id] < 0)?.id ?? givers[givers.length - 1].id;
    setMoving({ from: givers[0].id, to: taker, amount: Math.max(1, -left[taker]) });
  };

  return (
    <div className="tpl-budget">
      <header className="tpl-budget-top">
        <span className="tpl-budget-brand">
          <KittyMark />
          Kitty
        </span>
        <AvatarGroup size={28} people={Object.values(PEOPLE).map(({ full, color }) => ({ name: full, color }))} />
        <Button
          variant="primary"
          icon={<Icon icon={PlusIcon} />}
          data-lab-state="click"
          onClick={() => setAdding(true)}
        >
          Add spending
        </Button>
      </header>

      <div className="tpl-budget-main">
        <section className="tpl-budget-month" aria-label="The month so far">
          <div className="tpl-budget-figure">
            <h1>November 2026</h1>
            <p className="tpl-budget-free" data-over={free < 0 || undefined}>
              <Counter value={free} format={(value) => dollars(Math.round(value))} />
            </p>
            <p className="tpl-budget-until">
              {free < 0 ? "too much spent" : "left to spend"} until Monday, November {DAYS}
            </p>
            <p>
              {free > 0 ? `About ${dollars(aDay)} a day. ` : ""}
              {bills.length > 0 ? "The bills still to come are already taken out." : "Every bill is paid."}
            </p>
            <p>
              <strong data-behind={ahead < 0 || undefined}>
                {dollars(Math.abs(ahead))} {ahead < 0 ? "more" : "less"} spent
              </strong>{" "}
              than planned by today
            </p>
          </div>
          <MonthChart
            spending={spending}
            bills={bills}
            category={category}
            day={day}
            onDayChange={setDay}
            onShowList={showList}
          />
        </section>

        <div className="tpl-budget-pair">
          <section aria-label="Categories">
            <div className="tpl-budget-head">
              <h2>Categories</h2>
              <Button
                size="sm"
                icon={<Icon icon={SwapHorizontalIcon} />}
                data-lab-state="click"
                onClick={() => openMove()}
              >
                Move money
              </Button>
            </div>
            {CATEGORIES.filter(({ id }) => left[id] < 0).map(({ id, label }) => (
              <p key={id} className="tpl-budget-cover">
                <span>
                  {label} is {dollars(-left[id])} over
                </span>
                <Button size="sm" aria-label={`Cover it: ${label}`} onClick={() => openMove(id)}>
                  Cover it
                </Button>
              </p>
            ))}
            <ul className="tpl-budget-categories">
              {CATEGORIES.map(({ id, label, color }) => (
                <li key={id} style={{ "--tint": color } as CSSProperties}>
                  <button
                    type="button"
                    aria-pressed={category === id}
                    onClick={() => setCategory(category === id ? null : id)}
                  >
                    <span className="tpl-budget-name">
                      <i className="tpl-budget-dot" />
                      {label}
                    </span>
                    <span className="tpl-budget-of">
                      {dollars(spent[id])} of {dollars(limits[id])}
                    </span>
                    <span className="tpl-budget-rest" data-over={left[id] < 0 || undefined}>
                      {left[id] < 0 ? `${dollars(-left[id])} over` : `${dollars(left[id])} left`}
                    </span>
                    <span className="tpl-budget-bar" aria-hidden="true">
                      <i style={{ scale: `${Math.min((spent[id] + due[id]) / limits[id], 1)} 1` }} />
                      <i style={{ scale: `${Math.min(spent[id] / limits[id], 1)} 1` }} />
                    </span>
                  </button>
                  <div className="tpl-budget-found" data-open={category === id || undefined} inert={category !== id}>
                    <div>
                      <Button size="sm" variant="ghost" onClick={showList}>
                        Show payments
                      </Button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          <section aria-label="Bills to come">
            <div className="tpl-budget-head">
              <h2>Bills to come</h2>
              <p>{bills.length > 0 ? dollars(totalOf(bills)) : null}</p>
            </div>
            {bills.length > 0 ? (
              <ul className="tpl-budget-bills">
                {bills.map((bill) => (
                  <li key={bill.id}>
                    <span>
                      {bill.name}
                      <span>
                        Nov {bill.day}, {PEOPLE[bill.by].name}
                      </span>
                    </span>
                    <span className="tpl-budget-amount">{dollars(bill.amount)}</span>
                    <Button size="sm" aria-label={`Mark paid: ${bill.name}`} onClick={() => pay(bill)}>
                      Mark paid
                    </Button>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="tpl-budget-done">Nothing more is due in November.</p>
            )}
          </section>
        </div>

        <SpendingList
          ref={list}
          spending={spending}
          category={category}
          day={day}
          onCategoryClear={() => setCategory(null)}
          onDayClear={() => setDay(null)}
          onRecategorize={recategorize}
        />
      </div>

      <MoveDialog
        start={moving}
        left={left}
        onClose={() => setMoving(null)}
        onMove={({ from, to, amount }) => {
          setLimits({ ...limits, [from]: limits[from] - amount, [to]: limits[to] + amount });
          undoable(`${dollars(amount)} moved to ${categoryOf(to).label}`, `From ${categoryOf(from).label}`);
        }}
      />
      <AddDialog
        open={adding}
        onClose={() => setAdding(false)}
        onAdd={(each) => {
          setSpending([{ ...each, id: `added-${spending.length}` }, ...spending]);
          undoable(`${dollars(each.amount)} added`, each.place);
        }}
      />
      <Toaster />
    </div>
  );
}
