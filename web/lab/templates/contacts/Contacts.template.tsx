// Template: a theatre company's people and venues, by name with what they play or do. The list searches and filters; the
// picked one's page is beside it. Ticked people go on a call sheet for one day, and contacts are added, changed and
// deleted in a window. A narrow column shows the list or the page.

// ── Dependencies ──────────────────────────
import { useRef, useState } from "react";
import { Button, Checkbox, EmptyState, Icon, Segmented, TextField, Toaster, toast } from "../../../src";
import { PlusIcon, SearchIcon, UserPlusIcon } from "../../../src/icons";
import { dayName, ENTRIES, inOrder, PEOPLE, type Person, shortDay, VENUES, type Venue } from "../calendar/company";
import { PromptCornerBar } from "../calendar/PromptCorner";
import { undoToast } from "../calendar/undoToast";
import { useNarrow } from "../calendar/useNarrow";
import { CallSheet } from "./CallSheet";
import { type Contact, ContactDialog, emptyPerson, isPerson } from "./ContactDialog";
import { ContactPage } from "./ContactPage";

// ── Constants ─────────────────────────────
type Filter = "all" | "cast" | "crew" | "venue";
const FILTERS: { value: Filter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "cast", label: "Cast" },
  { value: "crew", label: "Crew" },
  { value: "venue", label: "Venues" },
];

const SHOWS = inOrder(ENTRIES).filter(({ kind }) => kind === "show");

// ── Private helpers ───────────────────────
const kindOf = (contact: Contact): Filter => (isPerson(contact) ? contact.team : "venue");

/** "Nov 26 to 28", or "Nov 30 to Dec 5" across a month's end. */
function rangeOf(first: string, last: string): string {
  return `${shortDay(first)} to ${first.slice(0, 7) === last.slice(0, 7) ? Number(last.slice(8)) : shortDay(last)}`;
}

/** What the bill says beside a name: the part, the job, or when the play is there. */
function lineOf(contact: Contact): string {
  if (isPerson(contact)) return contact.role;
  const shows = SHOWS.filter(({ venue }) => venue === contact.id);
  if (shows.length) return rangeOf(shows[0].day, shows[shows.length - 1].day);
  return contact.id === "chapel" ? "Rehearsals" : contact.town;
}

const matches = (contact: Contact, query: string) =>
  `${contact.name}\n${lineOf(contact)}\n${contact.town}`.toLowerCase().includes(query);

/** A list with one contact changed in its place, or added at the end. */
function replaced<Each extends Contact>(list: Each[], contact: Each): Each[] {
  return list.some(({ id }) => id === contact.id)
    ? list.map((each) => (each.id === contact.id ? contact : each))
    : [...list, contact];
}

// ── Public API ────────────────────────────
/** The contacts screen. */
export default function Contacts() {
  const [people, setPeople] = useState<Person[]>(PEOPLE);
  const [venues, setVenues] = useState<Venue[]>(VENUES);
  const [openId, setOpenId] = useState("joe");
  /** On a narrow column: whether the open page covers the bill. */
  const [reading, setReading] = useState(false);
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");
  const [picked, setPicked] = useState<string[]>([]);
  const [sheet, setSheet] = useState(false);
  /** The contact in the window, which keeps showing it while it closes; `count` starts the window afresh. */
  const [editing, setEditing] = useState<{ contact: Contact; isNew: boolean; count: number } | null>(null);
  const [editOpen, setEditOpen] = useState(false);
  const count = useRef(0);
  const root = useRef<HTMLDivElement>(null);
  // On a narrow column the side that's hidden stays laid out, so it's taken out of reach too.
  const narrow = useNarrow(root);

  const everyone: Contact[] = [...people, ...venues];
  const open = everyone.find(({ id }) => id === openId) ?? everyone[0];
  const needle = query.trim().toLowerCase();
  const found = everyone.filter((each) => (filter === "all" || kindOf(each) === filter) && matches(each, needle));
  const groups = [
    { name: "Cast", list: found.filter((each) => kindOf(each) === "cast") },
    { name: "Creative and crew", list: found.filter((each) => kindOf(each) === "crew") },
    { name: "Venues", list: found.filter((each) => kindOf(each) === "venue") },
  ].filter(({ list }) => list.length);

  const edit = (contact: Contact, isNew: boolean) => {
    count.current += 1;
    setEditing({ contact, isNew, count: count.current });
    setEditOpen(true);
  };
  const save = (contact: Contact) => {
    if (isPerson(contact)) setPeople(replaced(people, contact));
    else setVenues(replaced(venues, contact));
    setEditOpen(false);
    setOpenId(contact.id);
    setReading(true);
    toast({ title: editing?.isNew ? `${contact.name} added` : `${contact.name} saved`, tone: "success" });
  };
  const remove = (contact: Contact) => {
    setPeople(people.filter(({ id }) => id !== contact.id));
    setVenues(venues.filter(({ id }) => id !== contact.id));
    setPicked(picked.filter((id) => id !== contact.id));
    setEditOpen(false);
    setReading(false);
    undoToast(`${contact.name} deleted`, undefined, () => {
      setPeople(people);
      setVenues(venues);
      setPicked(picked);
      setOpenId(contact.id);
    });
  };
  const pick = (id: string, on: boolean) => setPicked(on ? [...picked, id] : picked.filter((each) => each !== id));

  return (
    <div ref={root} className="tpl-contacts" data-reading={reading || undefined}>
      <PromptCornerBar>
        <Button
          variant="primary"
          size="sm"
          icon={<Icon icon={PlusIcon} />}
          onClick={() => edit(emptyPerson(`added-${count.current + 1}`), true)}
          data-lab-state="click"
        >
          Add contact
        </Button>
      </PromptCornerBar>

      <div className="tpl-contacts-body">
        <section className="tpl-contacts-bill tpl-slides" aria-label="Company and venues" inert={narrow && reading}>
          <div className="tpl-contacts-top">
            <h1>Company and venues</h1>
            <TextField
              type="search"
              aria-label="Search people and venues"
              placeholder="Search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              onClear={() => setQuery("")}
              start={<Icon icon={SearchIcon} />}
            />
            <Segmented aria-label="Show" size="sm" full options={FILTERS} value={filter} onValueChange={setFilter} />
          </div>
          {groups.map(({ name, list }) => (
            <section key={`${filter} ${name}`} className="tpl-contacts-group tpl-turn">
              <h2>{name}</h2>
              <ul>
                {list.map((each) => (
                  <li key={each.id} data-open={each.id === open.id || undefined}>
                    {isPerson(each) ? (
                      <Checkbox
                        aria-label={`Put ${each.name} on the call sheet`}
                        checked={picked.includes(each.id)}
                        onCheckedChange={(on) => pick(each.id, on)}
                      />
                    ) : null}
                    <button
                      type="button"
                      aria-pressed={each.id === open.id}
                      onClick={() => {
                        setOpenId(each.id);
                        setReading(true);
                      }}
                    >
                      <strong>{each.name}</strong>
                      <span>{lineOf(each)}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          ))}
          {found.length === 0 ? (
            <EmptyState
              icon={<Icon icon={UserPlusIcon} />}
              title={`Nobody called “${query.trim()}”`}
              action={
                <Button
                  onClick={() => {
                    setQuery("");
                    setFilter("all");
                  }}
                >
                  Show everyone
                </Button>
              }
            />
          ) : null}
          {picked.length ? (
            <div className="tpl-contacts-picked">
              <span>{picked.length} picked</span>
              <Button size="sm" variant="ghost" onClick={() => setPicked([])}>
                Clear
              </Button>
              <Button size="sm" variant="primary" onClick={() => setSheet(true)}>
                Make a call sheet
              </Button>
            </div>
          ) : (
            <p className="tpl-contacts-hint">Tick people to put them on a call sheet</p>
          )}
        </section>

        {/* A page of its own each time, so it starts at its top. */}
        <ContactPage
          key={open.id}
          contact={open}
          onBack={() => setReading(false)}
          onEdit={() => edit(open, false)}
          away={narrow && !reading}
        />
      </div>

      <CallSheet
        people={people.filter(({ id }) => picked.includes(id))}
        open={sheet && picked.length > 0}
        onClose={() => setSheet(false)}
        onRemove={({ id }) => pick(id, false)}
        onSent={(day, sent) => {
          setSheet(false);
          setPicked([]);
          toast({
            title: `Call sheet sent to ${sent} ${sent === 1 ? "person" : "people"}`,
            description: dayName(day),
            tone: "success",
          });
        }}
      />
      {editing ? (
        <ContactDialog
          key={editing.count}
          {...editing}
          open={editOpen}
          onClose={() => setEditOpen(false)}
          onSave={save}
          onDelete={remove}
        />
      ) : null}
      <Toaster />
    </div>
  );
}
