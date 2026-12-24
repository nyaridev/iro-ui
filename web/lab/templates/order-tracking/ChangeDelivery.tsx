// Changing a delivery: keep it as planned, pick another day the carrier drives, or name the neighbor who takes it in.

// ── Dependencies ──────────────────────────
import { type FormEvent, useId, useState } from "react";
import { Button, Calendar, Dialog, Field, RadioGroup, TextField } from "../../../src";
import { type Change, isSunday, longDay, TODAY } from "./data";
import { useLater } from "./useLater";

// ── Constants ─────────────────────────────
/** How long the carrier takes to answer. */
const SAVING_MS = 900;

// ── Types ─────────────────────────────────
interface ChangeDeliveryProps {
  open: boolean;
  onClose: () => void;
  /** The first and last day it can be moved to. */
  days: [string, string];
  /** When it comes if nothing changes. */
  planned: string;
  change: Change | undefined;
  onSave: (change: Change | undefined) => void;
}

// ── Private helpers ───────────────────────
function Form({ onClose, days, planned, change, onSave }: Omit<ChangeDeliveryProps, "open">) {
  const [kind, setKind] = useState<Change["kind"] | "planned">(change?.kind ?? "planned");
  const [day, setDay] = useState(change?.kind === "day" ? change.day : "");
  const [name, setName] = useState(change?.kind === "neighbor" ? change.name : "");
  const [door, setDoor] = useState(change?.kind === "neighbor" ? change.door : "");
  const [tried, setTried] = useState(false);
  const [saving, setSaving] = useState(false);
  const id = useId();
  const later = useLater();

  const ready = kind === "planned" || (kind === "day" ? day !== "" : name.trim() !== "" && door.trim() !== "");
  const save = (event: FormEvent) => {
    event.preventDefault();
    setTried(true);
    if (!ready || saving) return;
    setSaving(true);
    later(() => {
      onSave(
        kind === "planned"
          ? undefined
          : kind === "day"
            ? { kind, day }
            : { kind, name: name.trim(), door: door.trim() },
      );
    }, SAVING_MS);
  };

  return (
    <form className="tpl-tracking-form" onSubmit={save} noValidate>
      <RadioGroup
        aria-label="How to deliver it"
        value={kind}
        onValueChange={setKind}
        disabled={saving}
        options={[
          { value: "planned", label: "Keep it as planned", description: planned },
          { value: "day", label: "Another day", description: `From ${longDay(days[0])}, but not on Sundays` },
          { value: "neighbor", label: "Leave it with a neighbor", description: "If nobody opens at your door" },
        ]}
      />
      {kind === "day" ? (
        <fieldset className="tpl-tracking-days" aria-labelledby={id}>
          <span id={id} data-error={(tried && !day) || undefined}>
            {day ? longDay(day) : tried ? "Pick a day first" : "Pick a day"}
          </span>
          <Calendar
            value={day}
            onValueChange={setDay}
            earliest={days[0]}
            latest={days[1]}
            isDayDisabled={isSunday}
            today={TODAY}
          />
        </fieldset>
      ) : null}
      {kind === "neighbor" ? (
        <div className="tpl-tracking-neighbor">
          <Field label="Their name" error={tried && !name.trim() ? "Enter the name on their bell" : undefined}>
            <TextField autoComplete="off" value={name} onChange={(event) => setName(event.target.value)} />
          </Field>
          <Field label="Their address" error={tried && !door.trim() ? "Enter their house number" : undefined}>
            <TextField
              autoComplete="off"
              placeholder="78 Harbor Rd"
              value={door}
              onChange={(event) => setDoor(event.target.value)}
            />
          </Field>
        </div>
      ) : null}
      <div className="tpl-tracking-actions">
        <Button onClick={onClose} disabled={saving}>
          Cancel
        </Button>
        <Button type="submit" variant="primary" loading={saving}>
          {saving ? "Telling the carrier" : "Save"}
        </Button>
      </div>
    </form>
  );
}

// ── Public API ────────────────────────────
/** The dialog that changes a delivery; it starts from the last change each time it opens. */
export function ChangeDelivery({ open, onClose, ...rest }: ChangeDeliveryProps) {
  return (
    <Dialog title="Change the delivery" open={open} onOpenChange={(to) => to || onClose()} size="sm">
      <Form onClose={onClose} {...rest} />
    </Dialog>
  );
}
