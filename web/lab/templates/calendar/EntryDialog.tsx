// Calendar's window for a new entry or a change to one: what, when, where and who, checked before it's saved, and a
// warning as soon as someone picked is already booked then.

// ── Dependencies ──────────────────────────
import { useState } from "react";
import {
  Button,
  DatePicker,
  Dialog,
  Field,
  MultiSelect,
  Notice,
  Select,
  SingleSelect,
  TextArea,
  TextField,
  TimeField,
} from "../../../src";
import {
  calledFor,
  clashesIn,
  clockOf,
  type Entry,
  KINDS,
  type Kind,
  minutesOf,
  PEOPLE,
  SCENES,
  sceneName,
  shortDay,
  spanOf,
  TODAY,
  VENUES,
  weekdayOf,
} from "./company";

// ── Types ─────────────────────────────────
interface EntryDialogProps {
  /** The entry it opens with; a new one isn't in `entries` yet. */
  entry: Entry;
  /** Every entry of the production, for the clash warning. */
  entries: Entry[];
  isNew: boolean;
  open: boolean;
  onClose: () => void;
  onSave: (entry: Entry) => void;
  onDelete: (entry: Entry) => void;
}

// ── Public API ────────────────────────────
/** The entry window. Give it a new `key` for each entry, so it starts from that one. */
export function EntryDialog({ entry, entries, isNew, open, onClose, onSave, onDelete }: EntryDialogProps) {
  const [draft, setDraft] = useState(entry);
  const [from, setFrom] = useState(clockOf(entry.from));
  const [to, setTo] = useState(clockOf(entry.to));
  /** Errors show once saving was tried. */
  const [tried, setTried] = useState(false);
  const set = (change: Partial<Entry>) => setDraft((last) => ({ ...last, ...change }));

  const start = minutesOf(from);
  const end = minutesOf(to);
  const errors = {
    title: draft.title.trim() ? "" : "Give it a name",
    from: start === null ? "Give a start" : "",
    to: end === null ? "Give an end" : start !== null && end <= start ? "Ends before it starts" : "",
    people: draft.people.length ? "" : "Pick at least one person",
  };
  const shown = tried ? errors : { title: "", from: "", to: errors.to.startsWith("Ends") ? errors.to : "", people: "" };
  const filled: Entry = { ...draft, title: draft.title.trim(), from: start ?? 0, to: end ?? 0 };
  const clashes = clashesIn([...entries.filter(({ id }) => id !== entry.id), filled]).filter(
    (clash) => clash.entry.id === filled.id || clash.other?.id === filled.id,
  );

  const save = () => {
    setTried(true);
    if (Object.values(errors).some(Boolean)) return;
    onSave(filled);
  };

  return (
    <Dialog
      title={isNew ? "New entry" : "Change entry"}
      open={open}
      onOpenChange={(next) => next || onClose()}
      footer={
        <>
          {isNew ? null : (
            <Button variant="ghost" className="tpl-calendar-delete" onClick={() => onDelete(entry)}>
              Delete
            </Button>
          )}
          <Button onClick={onClose}>Cancel</Button>
          <Button variant="primary" onClick={save}>
            {isNew ? "Add entry" : "Save"}
          </Button>
        </>
      }
    >
      <div className="tpl-calendar-form">
        <Field label="Calendar" data-wide={draft.kind === "rehearsal" ? undefined : true}>
          <SingleSelect
            options={KINDS.map(({ value, label }) => ({ value, label }))}
            value={draft.kind}
            onValueChange={(kind) =>
              kind && set({ kind: kind as Kind, scene: kind === "rehearsal" ? draft.scene : undefined })
            }
          />
        </Field>
        {draft.kind === "rehearsal" ? (
          <Field label="Scene" hint="Fills in the name and who is in it">
            <Select
              placeholder="No scene"
              options={SCENES.map(({ id }) => ({ value: id, label: sceneName(id) }))}
              value={draft.scene ?? null}
              onValueChange={(scene) => scene && set({ scene, title: sceneName(scene), people: calledFor(scene) })}
            />
          </Field>
        ) : null}
        <Field label="Name" error={shown.title || undefined} data-wide>
          <TextField value={draft.title} onChange={(event) => set({ title: event.target.value })} />
        </Field>
        <Field label="Day">
          <DatePicker
            value={draft.day}
            onValueChange={(day) => day && set({ day })}
            today={TODAY}
            format={(day) => `${weekdayOf(day)}, ${shortDay(day)}`}
          />
        </Field>
        <div className="tpl-calendar-times">
          <Field label="From" error={shown.from || undefined}>
            <TimeField value={from} onValueChange={setFrom} openLabel="Pick a start" />
          </Field>
          <Field label="To" error={shown.to || undefined}>
            <TimeField value={to} onValueChange={setTo} openLabel="Pick an end" />
          </Field>
        </div>
        <Field label="Place" data-wide>
          <SingleSelect
            options={VENUES.map(({ id, name, town }) => ({ value: id, label: `${name}, ${town}` }))}
            value={draft.venue}
            onValueChange={(venue) => venue && set({ venue })}
          />
        </Field>
        <Field label="Who" error={shown.people || undefined} data-wide>
          <MultiSelect
            placeholder="Nobody yet"
            options={PEOPLE.map(({ id, name, team }) => ({
              value: id,
              label: name,
              group: team === "cast" ? "Cast" : "Creative and crew",
            }))}
            value={draft.people}
            onValueChange={(people) => set({ people })}
          />
        </Field>
        {clashes.length ? (
          <Notice tone="warning" title="Booked twice" data-wide>
            {clashes.slice(0, 3).map(({ id, person, entry: one, other }) => {
              const against = one.id === filled.id ? other : one;
              return (
                <div key={id}>
                  {against
                    ? `${person.name}: ${against.title}, ${spanOf(against)}`
                    : `${person.name} is away: ${person.away?.why.toLowerCase()}`}
                </div>
              );
            })}
            {clashes.length > 3 ? <div>And {clashes.length - 3} more</div> : null}
          </Notice>
        ) : null}
        <Field label="Note" data-wide>
          <TextArea value={draft.note ?? ""} onChange={(event) => set({ note: event.target.value })} />
        </Field>
      </div>
    </Dialog>
  );
}
