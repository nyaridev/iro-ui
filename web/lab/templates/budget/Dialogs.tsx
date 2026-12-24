// Kitty's two dialogs: moving money from one category to another, and writing down something just paid.

// ── Dependencies ──────────────────────────
import { useId, useState } from "react";
import { Button, DatePicker, Dialog, Field, NumberField, Segmented, SingleSelect, TextField } from "../../../src";
import {
  CATEGORIES,
  type Category,
  categoryOf,
  dayTitle,
  dollars,
  PEOPLE,
  type Person,
  type Spending,
  TODAY,
} from "./data";

// ── Types ─────────────────────────────────
export interface Move {
  from: Category;
  to: Category;
  amount: number;
}

interface MoveDialogProps {
  /** What it opens with; null while closed. */
  start: Move | null;
  /** What each category has left, bills to come taken out. */
  left: Record<Category, number>;
  onMove: (move: Move) => void;
  onClose: () => void;
}

interface AddDialogProps {
  open: boolean;
  onAdd: (spending: Omit<Spending, "id">) => void;
  onClose: () => void;
}

// ── Private helpers ───────────────────────
const dateOf = (day: number) => `2026-11-${String(day).padStart(2, "0")}`;
const dayOf = (date: string) => Number(date.slice(-2));

function MoveForm({ start, left, onMove, onClose, formId }: MoveDialogProps & { start: Move; formId: string }) {
  const [from, setFrom] = useState(start.from);
  const [to, setTo] = useState(start.to);
  const [amount, setAmount] = useState<number | null>(start.amount);
  const has = Math.max(left[from], 0);
  const tooMuch = amount !== null && amount > has;
  const moved = tooMuch ? 0 : (amount ?? 0);
  const options = (other: Category) =>
    CATEGORIES.map(({ id, label }) => ({
      value: id,
      label,
      hint: left[id] < 0 ? `${dollars(-left[id])} over` : `${dollars(left[id])} left`,
      disabled: id === other,
    }));

  return (
    <form
      id={formId}
      className="tpl-budget-form"
      onSubmit={(event) => {
        event.preventDefault();
        if (!amount || tooMuch) return;
        onMove({ from, to, amount });
        onClose();
      }}
    >
      <Field label="From">
        <SingleSelect options={options(to)} value={from} onValueChange={(id) => id && setFrom(id)} />
      </Field>
      <Field label="To">
        <SingleSelect options={options(from)} value={to} onValueChange={(id) => id && setTo(id)} />
      </Field>
      <Field
        label="Dollars"
        error={tooMuch ? `${categoryOf(from).label} has ${dollars(has)} left` : undefined}
        hint="The month's total stays the same"
      >
        <NumberField value={amount} onValueChange={setAmount} min={1} step={5} />
      </Field>
      <dl className="tpl-budget-after">
        {[
          { id: from, now: left[from] - moved },
          { id: to, now: left[to] + moved },
        ].map(({ id, now }) => (
          <div key={id}>
            <dt>{categoryOf(id).label} after</dt>
            <dd data-over={now < 0 || undefined}>{now < 0 ? `${dollars(-now)} over` : `${dollars(now)} left`}</dd>
          </div>
        ))}
      </dl>
    </form>
  );
}

function AddForm({ onAdd, onClose, formId }: AddDialogProps & { formId: string }) {
  const [amount, setAmount] = useState<number | null>(null);
  const [place, setPlace] = useState("");
  const [category, setCategory] = useState<Category>("groceries");
  const [by, setBy] = useState<Person>("nora");
  const [day, setDay] = useState(TODAY);
  const [tried, setTried] = useState(false);

  return (
    <form
      id={formId}
      className="tpl-budget-form"
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        setTried(true);
        if (!amount || !place.trim()) return;
        onAdd({ day, place: place.trim(), amount, category, by });
        onClose();
      }}
    >
      <Field label="Dollars" error={tried && !amount ? "Enter what it cost" : undefined}>
        <NumberField value={amount} onValueChange={setAmount} min={1} />
      </Field>
      <Field label="Where" error={tried && !place.trim() ? "Enter a shop or a name" : undefined}>
        <TextField value={place} maxLength={60} onChange={(event) => setPlace(event.target.value)} />
      </Field>
      <Field label="When">
        <DatePicker
          value={dateOf(day)}
          onValueChange={(date) => setDay(dayOf(date))}
          earliest={dateOf(1)}
          latest={dateOf(TODAY)}
          today={dateOf(TODAY)}
          format={(date) => dayTitle(dayOf(date))}
        />
      </Field>
      <Field label="Category">
        <SingleSelect
          options={CATEGORIES.map(({ id, label }) => ({ value: id, label }))}
          value={category}
          onValueChange={(id) => id && setCategory(id)}
        />
      </Field>
      <Field label="Paid by">
        <Segmented
          full
          aria-label="Paid by"
          options={(Object.keys(PEOPLE) as Person[]).map((value) => ({ value, label: PEOPLE[value].name }))}
          value={by}
          onValueChange={setBy}
        />
      </Field>
    </form>
  );
}

// ── Public API ────────────────────────────
/** Moves money between two categories. */
export function MoveDialog(props: MoveDialogProps) {
  const formId = useId();
  return (
    <Dialog
      title="Move money"
      size="sm"
      open={props.start !== null}
      onOpenChange={(open) => (open ? undefined : props.onClose())}
      footer={
        <>
          <Button onClick={props.onClose}>Cancel</Button>
          <Button variant="primary" type="submit" form={formId}>
            Move
          </Button>
        </>
      }
    >
      {props.start ? <MoveForm {...props} start={props.start} formId={formId} /> : null}
    </Dialog>
  );
}

/** Writes down something paid today or earlier this month. */
export function AddDialog(props: AddDialogProps) {
  const formId = useId();
  return (
    <Dialog
      title="Add spending"
      size="sm"
      open={props.open}
      onOpenChange={(open) => (open ? undefined : props.onClose())}
      footer={
        <>
          <Button onClick={props.onClose}>Cancel</Button>
          <Button variant="primary" type="submit" form={formId}>
            Add
          </Button>
        </>
      }
    >
      <AddForm {...props} formId={formId} />
    </Dialog>
  );
}
