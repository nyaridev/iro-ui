// Kitty's spending: every payment under its day, searched, narrowed to a person, and given another category from the
// menu on its row.

// ── Dependencies ──────────────────────────
import { type Ref, useState } from "react";
import { Avatar, Button, Chip, EmptyState, Icon, Menu, type MenuEntry, Segmented, TextField } from "../../../src";
import { ChevronDownIcon, SearchIcon } from "../../../src/icons";
import {
  CATEGORIES,
  type Category,
  categoryOf,
  counted,
  dayTitle,
  dollars,
  PEOPLE,
  type Person,
  type Spending,
  shortDay,
  TODAY,
  totalOf,
} from "./data";

// ── Constants ─────────────────────────────
/** Days shown before "Show earlier" is pressed. */
const FIRST_DAYS = 4;
const OWN = "Own money";

// ── Types ─────────────────────────────────
interface SpendingListProps {
  ref?: Ref<HTMLElement>;
  spending: Spending[];
  category: Category | null;
  day: number | null;
  onCategoryClear: () => void;
  onDayClear: () => void;
  onRecategorize: (id: string, category: Spending["category"]) => void;
}

// ── Private helpers ───────────────────────
function CategoryMenu({
  each,
  first,
  onPick,
}: {
  each: Spending;
  first: boolean;
  onPick: (category: Spending["category"]) => void;
}) {
  const now = each.category === "none" ? null : categoryOf(each.category);
  const items: MenuEntry[] = [
    ...CATEGORIES.map(({ id, label, color }) => ({
      label,
      icon: <i className="tpl-budget-dot" style={{ background: color }} />,
      checked: id === each.category,
      onSelect: () => onPick(id),
    })),
    "separator",
    {
      label: OWN,
      icon: <i className="tpl-budget-dot" data-none="" />,
      checked: now === null,
      onSelect: () => onPick("none"),
    },
  ];
  return (
    <Menu
      items={items}
      trigger={
        <Button
          size="sm"
          variant="ghost"
          className="tpl-budget-change"
          aria-label={`${each.place}: ${now?.label ?? OWN}, change category`}
          icon={<i className="tpl-budget-dot" style={{ background: now?.color ?? "var(--iro-track)" }} />}
          iconEnd={<Icon icon={ChevronDownIcon} />}
          data-lab-state={first ? "click" : undefined}
        >
          {now?.label ?? OWN}
        </Button>
      }
    />
  );
}

// ── Public API ────────────────────────────
/** The payments, newest first. */
export function SpendingList({
  ref,
  spending,
  category,
  day,
  onCategoryClear,
  onDayClear,
  onRecategorize,
}: SpendingListProps) {
  const [query, setQuery] = useState("");
  const [who, setWho] = useState<Person | "both">("both");
  const [all, setAll] = useState(false);

  const needle = query.trim().toLowerCase();
  const found = spending.filter(
    (each) =>
      (who === "both" || each.by === who) &&
      (category === null || each.category === category) &&
      (day === null || each.day === day) &&
      `${each.place} ${each.note ?? ""}`.toLowerCase().includes(needle),
  );
  const narrowed = needle !== "" || who !== "both" || category !== null || day !== null;
  const days = [...new Set(found.map((each) => each.day))].sort((a, b) => b - a);
  const shown = all || narrowed ? days : days.slice(0, FIRST_DAYS);
  const paidBy = (person: Person) => dollars(totalOf(counted(spending).filter(({ by }) => by === person)));

  return (
    <section ref={ref} className="tpl-budget-spending" aria-label="Spending">
      <div className="tpl-budget-head">
        <h2>Spending</h2>
        <p>
          Nora paid {paidBy("nora")}, Theo {paidBy("theo")}
        </p>
      </div>
      <div className="tpl-budget-tools">
        <TextField
          start={<Icon icon={SearchIcon} />}
          aria-label="Search spending"
          placeholder="Shop or note"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          onClear={() => setQuery("")}
        />
        <Segmented
          aria-label="Paid by"
          options={[
            { value: "both", label: "Both" },
            { value: "nora", label: "Nora" },
            { value: "theo", label: "Theo" },
          ]}
          value={who}
          onValueChange={setWho}
        />
        {category ? (
          <Chip onRemove={onCategoryClear} removeLabel="Show every category">
            {categoryOf(category).label}
          </Chip>
        ) : null}
        {day ? (
          <Chip onRemove={onDayClear} removeLabel="Show every day">
            {shortDay(day)}
          </Chip>
        ) : null}
      </div>

      {shown.map((which) => {
        const list = found.filter((each) => each.day === which);
        return (
          <section key={which} className="tpl-budget-day" aria-label={dayTitle(which)}>
            <h3>
              {dayTitle(which)}
              <span>{dollars(totalOf(counted(list)))}</span>
            </h3>
            <ul>
              {list.map((each) => (
                <li key={each.id} data-own={each.category === "none" || undefined}>
                  <Avatar name={PEOPLE[each.by].full} color={PEOPLE[each.by].color} size={28} />
                  <span className="tpl-budget-place">
                    {each.place}
                    {each.note ? <span>{each.note}</span> : null}
                  </span>
                  <CategoryMenu
                    each={each}
                    first={each.id === found[0].id}
                    onPick={(next) => onRecategorize(each.id, next)}
                  />
                  <span className="tpl-budget-amount">{dollars(each.amount)}</span>
                </li>
              ))}
            </ul>
          </section>
        );
      })}

      {found.length === 0 ? (
        <EmptyState
          title={day !== null && day > TODAY ? "This day is still to come" : "Nothing matches"}
          icon={<Icon icon={SearchIcon} />}
          action={
            <Button
              onClick={() => {
                setQuery("");
                setWho("both");
                onCategoryClear();
                onDayClear();
              }}
            >
              Show all spending
            </Button>
          }
        />
      ) : shown.length < days.length ? (
        <Button className="tpl-budget-earlier" onClick={() => setAll(true)}>
          Show the {days.length - shown.length} earlier days
        </Button>
      ) : null}
    </section>
  );
}
