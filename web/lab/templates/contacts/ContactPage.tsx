// Contacts' page for one person or venue: how to reach them, when they're needed over the coming weeks, what they're in,
// a note and what they've done before.

// ── Dependencies ──────────────────────────
import type { ReactNode } from "react";
import { Avatar, Button, Icon, IconButton, PropertyList } from "../../../src";
import { ArrowLeftIcon, PencilIcon } from "../../../src/icons";
import {
  addDays,
  callsAhead,
  clockOf,
  dayName,
  ENTRIES,
  type Entry,
  inOrder,
  isAway,
  longDay,
  mondayOf,
  type Person,
  partsIn,
  SCENES,
  sceneName,
  shortDay,
  spanOf,
  TODAY,
  type Venue,
} from "../calendar/company";
import { type Contact, isPerson } from "./ContactDialog";

// ── Constants ─────────────────────────────
const WEEKS = [0, 1, 2, 3, 4].map((week) => addDays(mondayOf(TODAY), week * 7));
const DAYS = [0, 1, 2, 3, 4, 5, 6];
const NAMES = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const STATES = [
  { state: "free", label: "Free" },
  { state: "called", label: "Called" },
  { state: "show", label: "Show" },
  { state: "away", label: "Away" },
];

// ── Types ─────────────────────────────────
interface ContactPageProps {
  contact: Contact;
  onBack: () => void;
  onEdit: () => void;
  /** Out of reach: hidden behind the list on a narrow column. */
  away?: boolean;
}

// ── Private helpers ───────────────────────
function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h3>{title}</h3>
      {children}
    </section>
  );
}

/** The number and the address, each a press away from a call or an email. */
const reach = ({ phone, email }: Contact) => [
  {
    label: "Phone",
    value: (
      <a className="tpl-link" href={`tel:${phone.replaceAll(" ", "")}`}>
        {phone}
      </a>
    ),
    copy: phone,
  },
  {
    label: "Email",
    value: (
      <a className="tpl-link" href={`mailto:${email}`}>
        {email}
      </a>
    ),
    copy: email,
  },
];

/** The coming weeks day by day: free, called and from when, a show, or away. */
function Weeks({ person }: { person: Person }) {
  const stateOf = (day: string) => {
    if (isAway(person, day)) return { state: "away", text: "Away" };
    const calls = inOrder(ENTRIES).filter((entry) => entry.day === day && entry.people.includes(person.id));
    if (!calls.length) return { state: "free", text: "" };
    return {
      state: calls.some(({ kind }) => kind === "show") ? "show" : "called",
      text: clockOf(calls[0].from),
    };
  };
  return (
    <>
      <table className="tpl-contacts-weeks">
        <thead>
          <tr>
            {NAMES.map((name) => (
              <th key={name} scope="col">
                {name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {WEEKS.map((monday) => (
            <tr key={monday}>
              {DAYS.map((index) => {
                const day = addDays(monday, index);
                const { state, text } = stateOf(day);
                return (
                  <td
                    key={day}
                    data-state={state}
                    data-today={day === TODAY || undefined}
                    data-past={day < TODAY || undefined}
                  >
                    <span aria-hidden="true">{day.endsWith("-01") ? shortDay(day) : Number(day.slice(8))}</span>
                    <span className="tpl-contacts-hidden">
                      {longDay(day)}, {state === "called" || state === "show" ? `${state}, from` : state}
                    </span>
                    <small>{text}</small>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
      <ul className="tpl-contacts-legend" aria-hidden="true">
        {STATES.map(({ state, label }) => (
          <li key={state}>
            <i data-state={state} />
            {label}
          </li>
        ))}
      </ul>
      {person.away ? (
        <p>
          Away {shortDay(person.away.from)} to {shortDay(person.away.to)}: {person.away.why.toLowerCase()}
        </p>
      ) : null}
    </>
  );
}

function Calls({ entries }: { entries: Entry[] }) {
  return (
    <ul className="tpl-contacts-calls">
      {entries.map((entry) => (
        <li key={entry.id}>
          <strong>{entry.title}</strong>
          <span>
            {dayName(entry.day)}, {spanOf(entry)}
          </span>
        </li>
      ))}
    </ul>
  );
}

function PersonParts({ person }: { person: Person }) {
  const scenes = SCENES.filter((scene) => partsIn(person, scene.id).length);
  const calls = callsAhead(ENTRIES, person.id).slice(0, 3);
  return (
    <>
      <div>
        <Section title="Contact">
          <PropertyList labelWidth="4.5rem" properties={[...reach(person), { label: "Town", value: person.town }]} />
        </Section>
        <Section title="Coming weeks">
          <Weeks person={person} />
        </Section>
        <Section title="Next calls">
          {calls.length ? <Calls entries={calls} /> : <p>Nothing in the calendar yet</p>}
        </Section>
      </div>
      <div>
        {scenes.length ? (
          <Section title="In the play">
            <dl className="tpl-contacts-scenes">
              {scenes.map(({ id }) => (
                <div key={id}>
                  <dt>{sceneName(id)}</dt>
                  <dd>{partsIn(person, id).join(", ")}</dd>
                </div>
              ))}
            </dl>
          </Section>
        ) : null}
        {person.note ? (
          <Section title="Note">
            <p>{person.note}</p>
          </Section>
        ) : null}
        <Section title="Earlier shows">
          {person.past.length ? (
            <dl className="tpl-contacts-scenes">
              {person.past.map(({ title, year, as }) => (
                <div key={title}>
                  <dt>
                    {title}, {year}
                  </dt>
                  <dd>{as}</dd>
                </div>
              ))}
            </dl>
          ) : (
            <p>First production with the company</p>
          )}
        </Section>
      </div>
    </>
  );
}

function VenueParts({ venue }: { venue: Venue }) {
  const entries = inOrder(ENTRIES).filter((entry) => entry.venue === venue.id && entry.day >= TODAY);
  // The rehearsal room's days would run on, so only the next few.
  const ahead = (entries.some(({ kind }) => kind === "show") ? entries : entries.slice(0, 6)).filter(
    ({ title }) => title !== "Notes on stage",
  );
  return (
    <>
      <div>
        <Section title="Contact">
          <PropertyList
            labelWidth="4.5rem"
            properties={[
              { label: "Ask for", value: venue.contact },
              ...reach(venue),
              { label: "Address", value: venue.address, copy: venue.address || undefined },
            ]}
          />
        </Section>
        <Section title="The house">
          <PropertyList
            labelWidth="4.5rem"
            properties={[
              { label: "Seats", value: String(venue.seats) },
              { label: "Stage", value: venue.stage },
            ]}
          />
        </Section>
        {venue.note ? (
          <Section title="Note">
            <p>{venue.note}</p>
          </Section>
        ) : null}
      </div>
      <div>
        <Section title="Our days there">
          {ahead.length ? <Calls entries={ahead} /> : <p>Nothing in the calendar yet</p>}
        </Section>
      </div>
    </>
  );
}

// ── Public API ────────────────────────────
/** One contact's page. */
export function ContactPage({ contact, onBack, onEdit, away = false }: ContactPageProps) {
  return (
    <article className="tpl-contacts-page tpl-turn" aria-label={contact.name} inert={away}>
      <header>
        <IconButton
          className="tpl-contacts-back"
          icon={<Icon icon={ArrowLeftIcon} />}
          label="Everyone"
          onClick={onBack}
        />
        {isPerson(contact) ? <Avatar name={contact.name} color={contact.color} size={52} /> : null}
        <div>
          <h2>{contact.name}</h2>
          <span>{isPerson(contact) ? contact.role : contact.town}</span>
        </div>
        <Button icon={<Icon icon={PencilIcon} />} onClick={onEdit}>
          Edit
        </Button>
      </header>
      <div className="tpl-contacts-parts">
        {isPerson(contact) ? <PersonParts person={contact} /> : <VenueParts venue={contact} />}
      </div>
    </article>
  );
}
