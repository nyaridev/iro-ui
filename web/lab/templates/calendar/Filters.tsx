// Calendar's filters, behind one button: which of the four calendars show, and whose calls. The button counts what's
// narrowed.

// ── Dependencies ──────────────────────────
import { Button, Checkbox, Field, Icon, Popover, Select } from "../../../src";
import { FilterIcon } from "../../../src/icons";
import { KINDS, type Kind, PEOPLE } from "./company";

// ── Constants ─────────────────────────────
export const EVERYONE = "everyone";
export const ALL_KINDS: Kind[] = KINDS.map(({ value }) => value);

// ── Types ─────────────────────────────────
interface FiltersProps {
  on: Kind[];
  /** A person's id, or `EVERYONE`. */
  who: string;
  onChange: (on: Kind[], who: string) => void;
}

// ── Public API ────────────────────────────
/** The Filters button and its panel. */
export function Filters({ on, who, onChange }: FiltersProps) {
  const narrowed = ALL_KINDS.length - on.length + (who === EVERYONE ? 0 : 1);
  return (
    <Popover
      title="Show"
      align="end"
      className="tpl-calendar-filters"
      trigger={
        <Button size="sm" icon={<Icon icon={FilterIcon} />} pressed={narrowed > 0} data-lab-state="click">
          {narrowed > 0 ? `Filters, ${narrowed}` : "Filters"}
        </Button>
      }
    >
      <fieldset aria-label="Calendars">
        {KINDS.map(({ value, label }) => (
          <Checkbox
            key={value}
            checked={on.includes(value)}
            onCheckedChange={(shown) => onChange(shown ? [...on, value] : on.filter((kind) => kind !== value), who)}
            label={
              <span className="tpl-calendar-choice">
                <i data-kind={value} />
                {label}
              </span>
            }
          />
        ))}
      </fieldset>
      <Field label="Whose calls">
        <Select
          options={[
            { value: EVERYONE, label: "Everyone" },
            ...PEOPLE.map(({ id, name }) => ({ value: id, label: name })),
          ]}
          value={who}
          onValueChange={(next) => onChange(on, next ?? EVERYONE)}
        />
      </Field>
      <Button size="sm" disabled={narrowed === 0} onClick={() => onChange(ALL_KINDS, EVERYONE)}>
        Show everything
      </Button>
    </Popover>
  );
}
