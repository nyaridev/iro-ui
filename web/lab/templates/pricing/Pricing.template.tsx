// Template: Harbor's pricing page. The plans as a board of rates by month or year; an estimator that loads your usage on a
// ship, picks the plan that carries it for the least and works out the bill line by line; every plan side by side; and
// billing questions. On a narrow column the table's names move over their cells, so all three plans stay in view.

// ── Dependencies ──────────────────────────
import { useRef, useState } from "react";
import {
  Accordion,
  Button,
  CopyButton,
  Counter,
  Icon,
  IconButton,
  Menu,
  Panel,
  Segmented,
  Slider,
  Switch,
} from "../../../src";
import { CheckIcon, ChevronDownIcon, MenuIcon, MinusIcon } from "../../../src/icons";
import { glideTo } from "../glide";
import { HarborMark } from "../Harbor";
import { bestPlan, billOf, count, dollars, minutesOf, type Period, tooSmall, traffic, type Usage } from "./bill";
import { COMPARE, PLANS, type PlanInfo, QUESTIONS } from "./data";
import { LoadLine } from "./LoadLine";
import { StartDialog } from "./StartDialog";

// ── Constants ─────────────────────────────
type Part = "plans" | "estimate" | "compare" | "questions";
const LINKS: { part: Part; label: string }[] = [
  { part: "plans", label: "Plans" },
  { part: "estimate", label: "Estimate" },
  { part: "compare", label: "Compare" },
  { part: "questions", label: "Questions" },
];
/** A team just past Team's minutes, so the picture opens with the line under water. */
const FIRST: Usage = { people: 12, builds: 900, length: 4, traffic: 420, signOn: false };

// ── Private helpers ───────────────────────
/** What a plan costs, in words after its figure. */
function termsOf({ price }: PlanInfo, period: Period) {
  if (price === 0) return "for good";
  return period === "year" ? `per person a year, ${dollars(price * 2)} less than by month` : "per person a month";
}

/** One cell of the comparison: words, or a mark that says yes or no. */
function Cell({ value }: { value: string | boolean }) {
  if (typeof value === "string") return value;
  return value ? <Icon icon={CheckIcon} label="Included" /> : <Icon icon={MinusIcon} label="Not included" />;
}

/** The usage, the ship it loads and the bill it comes to. */
function Estimator({ period, onStart }: { period: Period; onStart: (plan: PlanInfo) => void }) {
  const [usage, setUsage] = useState(FIRST);
  const set = (change: Partial<Usage>) => setUsage((all) => ({ ...all, ...change }));

  const plan = bestPlan(usage, period);
  const bill = billOf(plan, usage, period);
  const minutes = minutesOf(usage);
  const past = minutes - plan.minutes;
  const load =
    past > 0
      ? `${count(past)} build minutes more than it includes`
      : `${count(minutes)} of its ${count(plan.minutes)} build minutes used`;
  const text = [
    `Harbor ${plan.name}, a ${period}`,
    ...bill.lines.map(({ name, how, amount }) => `${name}: ${how}, ${dollars(amount)}`),
    `Total: ${dollars(bill.total)}`,
  ].join("\n");

  return (
    <Panel padded={false} className="tpl-pricing-estimate">
      <LoadLine
        plan={plan.name}
        load={minutes / plan.minutes}
        label={`A ship loaded with your build minutes on the ${plan.name} plan: ${load}`}
      />
      <div className="tpl-pricing-work">
        <div className="tpl-pricing-usage">
          <Slider
            label="People"
            min={1}
            max={80}
            value={usage.people}
            onValueChange={(people) => set({ people })}
            resetValue={FIRST.people}
          />
          <Slider
            label="Builds a month"
            min={20}
            max={3000}
            step={20}
            value={usage.builds}
            onValueChange={(builds) => set({ builds })}
            format={count}
            resetValue={FIRST.builds}
          />
          <Slider
            label="Minutes a build"
            min={1}
            max={15}
            value={usage.length}
            onValueChange={(length) => set({ length })}
            resetValue={FIRST.length}
          />
          <Slider
            label="Traffic a month"
            min={10}
            max={2000}
            step={10}
            value={usage.traffic}
            onValueChange={(gb) => set({ traffic: gb })}
            format={traffic}
            resetValue={FIRST.traffic}
          />
          <Switch label="We need single sign-on" checked={usage.signOn} onCheckedChange={(signOn) => set({ signOn })} />
          <div className="tpl-pricing-sum">
            <span>{plan.name}</span>
            <span>
              <strong>
                <Counter value={bill.total} format={dollars} />
              </strong>{" "}
              a {period}
            </span>
          </div>
        </div>

        <div className="tpl-pricing-bill">
          <header>
            <h3>{plan.name} fits this for the least</h3>
            <p data-past={past > 0 || undefined}>{load}</p>
          </header>
          <ul className="tpl-pricing-lines">
            {bill.lines.map(({ name, how, amount }) => (
              <li key={name}>
                <span>{name}</span>
                <span>{how}</span>
                <span>{dollars(amount)}</span>
              </li>
            ))}
          </ul>
          <p className="tpl-pricing-total">
            <span>Total a {period}</span>
            <strong>
              <Counter value={bill.total} format={dollars} />
            </strong>
          </p>
          <ul className="tpl-pricing-others" aria-label="On the other plans">
            {PLANS.filter(({ name }) => name !== plan.name).map((other) => (
              <li key={other.name}>
                <span>{other.name}</span>
                <span>{tooSmall(other, usage) ?? `${dollars(billOf(other, usage, period).total)} a ${period}`}</span>
              </li>
            ))}
          </ul>
          <div className="tpl-pricing-actions">
            <Button variant="primary" onClick={() => onStart(plan)} data-lab-state="click">
              Start with {plan.name}
            </Button>
            <CopyButton text={text} label="Copy this bill" size="md" />
          </div>
        </div>
      </div>
    </Panel>
  );
}

// ── Public API ────────────────────────────
/** The pricing page. */
export default function Pricing() {
  const [period, setPeriod] = useState<Period>("month");
  const [starting, setStarting] = useState(PLANS[1]);
  const [open, setOpen] = useState(false);
  const [onlyDifferences, setOnlyDifferences] = useState(false);
  /** The comparison's groups that show their rows on a phone; wider, all do. */
  const [unfolded, setUnfolded] = useState([COMPARE[0].group]);
  const page = useRef<HTMLDivElement>(null);

  const goTo = (part: Part) => glideTo(page.current?.querySelector(`[data-part="${part}"]`));
  const start = (plan: PlanInfo) => {
    setStarting(plan);
    setOpen(true);
  };
  const groups = COMPARE.map(({ group, rows }) => ({
    group,
    rows: rows.filter(({ cells }) => !onlyDifferences || cells.some((cell) => cell !== cells[0])),
  }));

  return (
    <div className="tpl-pricing" ref={page}>
      <header className="tpl-pricing-bar">
        <div className="tpl-pricing-top">
          <span className="tpl-pricing-brand">
            <HarborMark />
            Harbor
          </span>
          {LINKS.map(({ part, label }) => (
            <Button key={part} className="tpl-pricing-link" variant="ghost" onClick={() => goTo(part)}>
              {label}
            </Button>
          ))}
          <Button onClick={() => start(PLANS[0])}>Start free</Button>
          <Menu
            align="end"
            trigger={
              <IconButton
                className="tpl-pricing-menu"
                icon={<Icon icon={MenuIcon} />}
                label="Menu"
                data-lab-state="click"
              />
            }
            items={LINKS.map(({ part, label }) => ({ label, onSelect: () => goTo(part) }))}
          />
        </div>
      </header>

      <section className="tpl-pricing-band" aria-label="Plans" data-part="plans">
        <div className="tpl-pricing-head">
          <div>
            <h1>Pay per person, not per visitor</h1>
            <p>
              Every plan builds each push and takes any release back. The price follows the people who ship, never the
              traffic.
            </p>
          </div>
          <Segmented
            aria-label="Billing"
            options={[
              { value: "month", label: "Monthly" },
              { value: "year", label: "Yearly, 2 months free" },
            ]}
            value={period}
            onValueChange={setPeriod}
          />
        </div>
        <Panel padded={false} className="tpl-pricing-board">
          {PLANS.map((plan) => (
            <article key={plan.name}>
              <div>
                <h2>{plan.name}</h2>
                <p>{plan.about}</p>
              </div>
              <p className="tpl-pricing-rate">
                <strong>
                  <Counter value={plan.price * (period === "year" ? 10 : 1)} format={dollars} />
                </strong>
                <span>{termsOf(plan, period)}</span>
              </p>
              <ul>
                {plan.has.map((each) => (
                  <li key={each}>{each}</li>
                ))}
              </ul>
              <Button onClick={() => start(plan)}>Start with {plan.name}</Button>
            </article>
          ))}
        </Panel>
      </section>

      <section className="tpl-pricing-band" aria-label="Estimate" data-part="estimate">
        <div className="tpl-pricing-title">
          <h2>Estimate your bill</h2>
          <p>Set your usage to see the plan that costs least</p>
        </div>
        <Estimator period={period} onStart={start} />
      </section>

      <section className="tpl-pricing-band" aria-label="Compare" data-part="compare">
        <div className="tpl-pricing-title" data-row>
          <h2>Compare the plans</h2>
          <Switch label="Only show differences" checked={onlyDifferences} onCheckedChange={setOnlyDifferences} />
        </div>
        <table className="tpl-pricing-table">
          <thead>
            <tr>
              <td />
              {PLANS.map(({ name, price }) => (
                <th key={name} scope="col">
                  {name}
                  <span>{price === 0 ? "Free" : `${dollars(price * (period === "year" ? 10 : 1))} a person`}</span>
                </th>
              ))}
            </tr>
          </thead>
          {groups.map(({ group, rows }) => (
            <tbody key={group} data-unfolded={unfolded.includes(group) || undefined}>
              <tr className="tpl-pricing-group">
                <th colSpan={4} scope="rowgroup">
                  <span>{group}</span>
                  <button
                    type="button"
                    aria-expanded={unfolded.includes(group)}
                    onClick={() =>
                      setUnfolded((all) =>
                        all.includes(group) ? all.filter((each) => each !== group) : [...all, group],
                      )
                    }
                  >
                    {group}
                    <Icon icon={ChevronDownIcon} size={16} />
                  </button>
                </th>
              </tr>
              {rows.map(({ name, cells }) => (
                <tr key={name}>
                  <th scope="row">{name}</th>
                  {PLANS.map((plan, index) => (
                    <td key={plan.name}>
                      <Cell value={cells[index]} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          ))}
        </table>
      </section>

      <section className="tpl-pricing-band tpl-pricing-questions" aria-label="Questions" data-part="questions">
        <h2>About the bill</h2>
        <Accordion items={QUESTIONS} defaultValue={["joins"]} />
      </section>

      <StartDialog plan={starting} period={period} open={open} onClose={() => setOpen(false)} />
    </div>
  );
}
