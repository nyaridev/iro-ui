// Template: a touring theatre company's calendar. The production's seven weeks to jump by, over the month, the week or
// one day with a row per person. The calendars switch on and off, an entry opens to change it and moves by dragging or
// with Shift and the arrows, and anyone booked twice is pointed out. On a narrow column the timelines become lists.

// ── Dependencies ──────────────────────────
import { useRef, useState } from "react";
import { Button, EmptyState, Icon, IconButton, Kbd, Notice, Segmented, Toaster, toast } from "../../../src";
import { CalendarIcon, ChevronLeftIcon, ChevronRightIcon, PlusIcon } from "../../../src/icons";
import { glideTo } from "../glide";
import { Agenda } from "./Agenda";
import {
  addDays,
  clashesIn,
  clockOf,
  dayName,
  ENTRIES,
  type Entry,
  inOrder,
  type Kind,
  longDay,
  mondayOf,
  monthOf,
  PEOPLE,
  shortDay,
  spanOf,
  TODAY,
} from "./company";
import { EntryDialog } from "./EntryDialog";
import { ALL_KINDS, EVERYONE, Filters } from "./Filters";
import { Month } from "./Month";
import { PromptCornerBar } from "./PromptCorner";
import { DayPlot, Week } from "./Timeline";
import { undoToast } from "./undoToast";
import { useEntryMoves } from "./useEntryMoves";
import { useNarrow } from "./useNarrow";
import { Weeks } from "./Weeks";

// ── Constants ─────────────────────────────
type View = "month" | "week" | "day";
const VIEWS: { value: View; label: string }[] = [
  { value: "month", label: "Month" },
  { value: "week", label: "Week" },
  { value: "day", label: "Day" },
];
/** Under this width, in rem, the timelines have no room. */
const NARROW = 48;

// ── Private helpers ───────────────────────
/** The first of the month `count` months after a day's. */
const addMonths = (day: string, count: number) => {
  const date = new Date(`${day.slice(0, 7)}-01`);
  date.setUTCMonth(date.getUTCMonth() + count);
  return date.toISOString().slice(0, 10);
};

// ── Public API ────────────────────────────
/** The calendar screen. */
export default function Calendar() {
  const root = useRef<HTMLDivElement>(null);
  const narrow = useNarrow(root, NARROW);
  const [entries, setEntries] = useState(ENTRIES);
  const [view, setView] = useState<View>("month");
  const [day, setDay] = useState(TODAY);
  const [on, setOn] = useState<Kind[]>(ALL_KINDS);
  const [who, setWho] = useState(EVERYONE);
  /** The entry in the window, which keeps showing it while it closes; `count` starts the window afresh. */
  const [editing, setEditing] = useState<{ entry: Entry; isNew: boolean; count: number } | null>(null);
  const [open, setOpen] = useState(false);
  const [clashAt, setClashAt] = useState(0);
  const [said, setSaid] = useState("");

  const shown = entries.filter(({ kind, people }) => on.includes(kind) && (who === EVERYONE || people.includes(who)));
  const clashes = clashesIn(entries);
  const clash = clashes[Math.min(clashAt, clashes.length - 1)];
  const clashing = new Set(clashes.flatMap(({ entry, other }) => (other ? [entry.id, other.id] : [entry.id])));

  const edit = (entry: Entry, isNew = false) => {
    setEditing((last) => ({ entry, isNew, count: (last?.count ?? 0) + 1 }));
    setOpen(true);
  };
  const add = () =>
    edit({ id: "", kind: "rehearsal", title: "", day, from: 10 * 60, to: 13 * 60, venue: "chapel", people: [] }, true);
  const save = (entry: Entry) => {
    const id = entry.id || `added-${editing?.count}`;
    setEntries([...entries.filter((each) => each.id !== entry.id), { ...entry, id }]);
    setDay(entry.day);
    setOpen(false);
    toast({
      title: editing?.isNew ? `${entry.title} added` : `${entry.title} saved`,
      description: `${dayName(entry.day)}, ${spanOf(entry)}`,
      tone: "success",
    });
  };
  const remove = (entry: Entry) => {
    setEntries(entries.filter(({ id }) => id !== entry.id));
    setOpen(false);
    undoToast(`${entry.title} deleted`, `${dayName(entry.day)}, ${spanOf(entry)}`, () =>
      setEntries((now) => [...now, entry]),
    );
  };

  const moves = useEntryMoves(root, {
    onOpen: edit,
    onMove: (entry, to, minutes, by) => {
      const moved = { ...entry, day: to, from: entry.from + minutes, to: entry.to + minutes };
      setEntries(entries.map((each) => (each.id === entry.id ? moved : each)));
      const where = `${dayName(to)}, ${spanOf(moved)}`;
      setSaid(`${entry.title} moved to ${where}`);
      if (by === "keys") {
        // The view follows an entry that leaves it.
        setDay(to);
        return;
      }
      undoToast(`${entry.title} moved`, where, () =>
        setEntries((now) => now.map((each) => (each.id === entry.id ? entry : each))),
      );
    },
  });

  const monday = mondayOf(day);
  const title =
    view === "month"
      ? monthOf(day)
      : view === "week"
        ? `${shortDay(monday)} to ${shortDay(addDays(monday, 6))}`
        : longDay(day);
  const step = (way: number) =>
    setDay(view === "month" ? addMonths(day, way) : addDays(day, view === "week" ? way * 7 : way));
  const goToWeek = (first: string) => {
    const called = inOrder(shown).find((entry) => mondayOf(entry.day) === first);
    setDay(first === mondayOf(TODAY) ? TODAY : (called?.day ?? first));
  };
  const toDay = (date: string) => {
    setDay(date);
    if (!narrow) setView("day");
  };
  /** The days on show; others are a page of their own. */
  const span = view === "month" ? day.slice(0, 7) : view === "week" ? monday : day;
  const agendaDays = view === "week" ? [0, 1, 2, 3, 4, 5, 6].map((index) => addDays(monday, index)) : [day];
  const viewProps = { day, entries: shown, clashing, moves };

  return (
    <div ref={root} className="tpl-calendar">
      <PromptCornerBar>
        <Button variant="primary" size="sm" icon={<Icon icon={PlusIcon} />} onClick={add} data-lab-state="click">
          Add entry
        </Button>
      </PromptCornerBar>

      <Weeks entries={shown} week={monday} onPick={goToWeek} />

      <div className="tpl-calendar-main">
        <div className="tpl-calendar-head">
          <h1>{title}</h1>
          <div className="tpl-calendar-steps">
            <Button
              size="sm"
              onClick={() => {
                setDay(TODAY);
                // Its row may be under the fold, whichever month was on.
                requestAnimationFrame(() => glideTo(root.current?.querySelector("[data-today]"), "nearest"));
              }}
            >
              Today
            </Button>
            <IconButton
              size="sm"
              icon={<Icon icon={ChevronLeftIcon} />}
              label={`Previous ${view}`}
              onClick={() => step(-1)}
            />
            <IconButton
              size="sm"
              icon={<Icon icon={ChevronRightIcon} />}
              label={`Next ${view}`}
              onClick={() => step(1)}
            />
          </div>
          <Segmented
            className="tpl-calendar-views"
            aria-label="View"
            size="sm"
            options={VIEWS}
            value={view}
            onValueChange={setView}
          />
          <Filters
            on={on}
            who={who}
            onChange={(kinds, person) => {
              setOn(kinds);
              setWho(person);
            }}
          />
        </div>

        {clash ? (
          <Notice tone="warning" className="tpl-calendar-clash">
            <p>
              <strong>
                {clash.person.name} {clash.other ? "is booked twice" : "is away"} on {dayName(clash.entry.day)}
              </strong>{" "}
              {clash.entry.title} is {spanOf(clash.entry)}
              {clash.other ? `, ${clash.other.title} starts at ${clockOf(clash.other.from)}` : ""}
            </p>
            {clashes.length > 1 ? (
              <Button size="sm" variant="ghost" onClick={() => setClashAt((clashAt + 1) % clashes.length)}>
                Next of {clashes.length} clashes
              </Button>
            ) : null}
            {view === "day" && day === clash.entry.day ? null : (
              <Button
                size="sm"
                onClick={() => {
                  setWho(EVERYONE);
                  setOn(ALL_KINDS);
                  setDay(clash.entry.day);
                  setView("day");
                }}
              >
                Show the day
              </Button>
            )}
          </Notice>
        ) : null}

        {on.length === 0 ? (
          <EmptyState
            icon={<Icon icon={CalendarIcon} />}
            title="All four calendars are off"
            action={<Button onClick={() => setOn(ALL_KINDS)}>Turn them on</Button>}
          />
        ) : (
          <>
            <div key={`${view} ${span}`} className="tpl-turn">
              {view === "month" ? <Month {...viewProps} narrow={narrow} onPickDay={toDay} /> : null}
              {view === "week" && !narrow ? <Week {...viewProps} onPickDay={toDay} /> : null}
              {view === "day" && !narrow ? (
                <DayPlot {...viewProps} people={who === EVERYONE ? PEOPLE : PEOPLE.filter(({ id }) => id === who)} />
              ) : null}
              {narrow ? <Agenda {...viewProps} days={agendaDays} /> : null}
            </div>
            <p className="tpl-calendar-hint">
              Drag an entry to move it, or press <Kbd>Shift</Kbd> and an arrow key on it
            </p>
          </>
        )}
        <span className="tpl-calendar-said" aria-live="polite">
          {said}
        </span>
      </div>

      {editing ? (
        <EntryDialog
          key={editing.count}
          {...editing}
          entries={entries}
          open={open}
          onClose={() => setOpen(false)}
          onSave={save}
          onDelete={remove}
        />
      ) : null}
      <Toaster />
    </div>
  );
}
