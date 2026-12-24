// Contacts' call sheet: one day for the people picked. Each one's call comes from the calendar and can be moved here;
// anyone not needed that day is said so and left out when it's sent.

// ── Dependencies ──────────────────────────
import { useEffect, useState } from "react";
import {
  Button,
  CopyButton,
  DatePicker,
  Field,
  Icon,
  IconButton,
  Notice,
  Sheet,
  TextArea,
  TimeField,
} from "../../../src";
import { CloseIcon, SendIcon } from "../../../src/icons";
import {
  addDays,
  clockOf,
  dayName,
  ENTRIES,
  type Entry,
  inOrder,
  longDay,
  type Person,
  PRODUCTION,
  partsIn,
  TODAY,
  venueOf,
} from "../calendar/company";

// ── Constants ─────────────────────────────
/** How long sending takes, in ms. */
const SENDING = 900;

// ── Types ─────────────────────────────────
interface CallSheetProps {
  people: Person[];
  open: boolean;
  onClose: () => void;
  onRemove: (person: Person) => void;
  /** Once it's sent: the day, and how many got it. */
  onSent: (day: string, count: number) => void;
}

// ── Private helpers ───────────────────────
/** What someone is needed for, and as whom: "4.4 The sheep shearing (Clown)". */
const reasonOf = (person: Person, entry: Entry) => {
  const parts = partsIn(person, entry.scene);
  return parts.length ? `${entry.title} (${parts.join(", ")})` : entry.title;
};

// ── Public API ────────────────────────────
/** The call sheet, in a sheet from the side. */
export function CallSheet({ people, open, onClose, onRemove, onSent }: CallSheetProps) {
  const [day, setDay] = useState(addDays(TODAY, 1));
  const [note, setNote] = useState("");
  /** Calls moved by hand, by day and person. */
  const [changed, setChanged] = useState<Record<string, string>>({});
  const [sending, setSending] = useState(false);

  const rows = people
    .map((person) => {
      const calls = inOrder(ENTRIES).filter((entry) => entry.day === day && entry.people.includes(person.id));
      const key = `${day} ${person.id}`;
      return { person, calls, key, time: changed[key] ?? (calls.length ? clockOf(calls[0].from) : "") };
    })
    .sort((a, b) => (a.time || "99").localeCompare(b.time || "99"));
  const called = rows.filter(({ calls }) => calls.length);
  const venues = [...new Set(called.flatMap(({ calls }) => calls.map(({ venue }) => venue)))].map(venueOf);

  useEffect(() => {
    if (!sending) return;
    const timer = setTimeout(() => {
      setSending(false);
      onSent(day, called.length);
    }, SENDING);
    return () => clearTimeout(timer);
  });

  const text = [
    `${PRODUCTION}, ${longDay(day)}`,
    ...venues.map(({ name, address }) => `${name}, ${address}`),
    "",
    ...called.map(
      ({ person, calls, time }) =>
        `${time}  ${person.name}: ${calls.map((entry) => reasonOf(person, entry)).join("; ")}`,
    ),
    ...(note.trim() ? ["", note.trim()] : []),
  ].join("\n");

  return (
    <Sheet title="Call sheet" open={open} onOpenChange={(next) => next || onClose()}>
      <div className="tpl-contacts-sheet">
        <Field label="Day">
          <DatePicker
            value={day}
            onValueChange={(next) => next && setDay(next)}
            earliest={TODAY}
            today={TODAY}
            format={dayName}
          />
        </Field>

        <article className="tpl-contacts-call" aria-label={`Calls for ${longDay(day)}`}>
          <header>
            <h2>{longDay(day)}</h2>
            <span>{PRODUCTION}</span>
          </header>
          {venues.map(({ id, name, address, note: about }) => (
            <p key={id}>
              <strong>{name}</strong>, {address}
              <br />
              {about}
            </p>
          ))}
          <ul>
            {rows.map(({ person, calls, key, time }) => (
              <li key={person.id}>
                <div>
                  <strong>{person.name}</strong>
                  {calls.length ? (
                    calls.map((entry) => (
                      <span key={entry.id}>
                        {clockOf(entry.from)} {reasonOf(person, entry)}
                      </span>
                    ))
                  ) : (
                    <span>Not called</span>
                  )}
                </div>
                {calls.length ? (
                  <TimeField
                    size="sm"
                    aria-label={`Call for ${person.name}`}
                    openLabel={`Pick a call for ${person.name}`}
                    value={time}
                    onValueChange={(next) => setChanged({ ...changed, [key]: next })}
                  />
                ) : null}
                <IconButton
                  size="sm"
                  icon={<Icon icon={CloseIcon} />}
                  label={`Take ${person.name} off`}
                  onClick={() => onRemove(person)}
                />
              </li>
            ))}
          </ul>
        </article>

        {called.length === 0 ? (
          <Notice tone="warning">Nobody on this sheet is called on {dayName(day)}. Pick another day.</Notice>
        ) : null}

        <Field label="Note at the bottom">
          <TextArea
            placeholder="Warm clothes, the hall is cold"
            value={note}
            onChange={(event) => setNote(event.target.value)}
          />
        </Field>
        <footer>
          <Button
            variant="primary"
            icon={<Icon icon={SendIcon} />}
            loading={sending}
            disabled={called.length === 0 || called.some(({ time }) => !time)}
            onClick={() => setSending(true)}
          >
            Send to {called.length} {called.length === 1 ? "person" : "people"}
          </Button>
          <CopyButton text={text} label="Copy as text" size="md" />
        </footer>
      </div>
    </Sheet>
  );
}
