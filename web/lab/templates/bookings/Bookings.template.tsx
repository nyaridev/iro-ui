// Template: a pottery studio's class bookings. The week as a timetable beside the picked class (a pip per seat, how many
// places to book, or the ones already held) and a month to jump by. The kinds narrow the week. As the column narrows the
// picked class opens in a drawer, and then the timetable becomes a list by day.

// ── Dependencies ──────────────────────────
import { type CSSProperties, useRef, useState } from "react";
import {
  Button,
  Calendar,
  Drawer,
  Field,
  Icon,
  IconButton,
  NumberField,
  Panel,
  PropertyList,
  Segmented,
  Toaster,
  toast,
} from "../../../src";
import { ChevronLeftIcon, ChevronRightIcon } from "../../../src/icons";
import { KilnMark } from "../KilnLane";
import {
  addDays,
  CLASSES,
  CLOSE,
  hourOf,
  isOver,
  KINDS,
  mondayOf,
  OPEN,
  type StudioClass,
  shortDay,
  TODAY,
  takenBy,
  weekdayOf,
  weekOf,
} from "./data";

// ── Constants ─────────────────────────────
const HOURS = Array.from({ length: CLOSE - OPEN }, (_, index) => OPEN + index);
const DAYS = [0, 1, 2, 3, 4, 5, 6];

// ── Private helpers ───────────────────────
/** The timetable's row for an hour: two rows an hour, under the days' names. */
const rowOf = (hour: number) => Math.round((hour - OPEN) * 2) + 2;

/** One pip per seat: taken, yours, then free. */
function Seats({ seats, taken, mine }: { seats: number; taken: number; mine: number }) {
  return (
    <span className="tpl-bookings-seats" aria-hidden="true">
      {Array.from({ length: seats }, (_, index) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: a seat is its place in the row.
        <i key={index} data-seat={index < mine ? "mine" : index < mine + taken ? "taken" : "free"} />
      ))}
    </span>
  );
}

const freeText = (free: number) => (free === 0 ? "Full" : `${free} free`);

// ── Public API ────────────────────────────
/** The bookings screen. */
export default function Bookings() {
  const [monday, setMonday] = useState(mondayOf(TODAY));
  const [kind, setKind] = useState<(typeof KINDS)[number]["value"]>("all");
  const [pickedId, setPickedId] = useState("sat-first");
  const [wanted, setWanted] = useState<number | null>(1);
  const side = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  /** Places held, by class and Monday. */
  const [held, setHeld] = useState<Record<string, number>>({});
  const picked = CLASSES.find(({ id }) => id === pickedId) ?? CLASSES[0];
  const shown = CLASSES.filter((each) => kind === "all" || each.kind === kind);

  const keyOf = ({ id }: StudioClass) => `${id} ${monday}`;
  const mineIn = (each: StudioClass) => held[keyOf(each)] ?? 0;
  const freeIn = (each: StudioClass) => each.seats - Math.min(each.seats, takenBy(each, monday)) - mineIn(each);
  const day = addDays(monday, picked.day);
  const free = freeIn(picked);
  const mine = mineIn(picked);
  const over = isOver(day, picked.from);

  const pick = (id: string) => {
    setPickedId(id);
    setWanted(1);
  };
  const book = () => {
    if (!wanted) return;
    setHeld({ ...held, [keyOf(picked)]: wanted });
    toast({
      title: `${wanted} ${wanted === 1 ? "place" : "places"} booked`,
      description: `${picked.title}, ${weekdayOf(day)} ${shortDay(day)} at ${hourOf(picked.from)}`,
      tone: "success",
    });
  };
  const cancel = () => {
    const key = keyOf(picked);
    setHeld({ ...held, [key]: 0 });
    toast({
      title: "Booking canceled",
      action: { label: "Undo", onClick: () => setHeld((now) => ({ ...now, [key]: mine })) },
    });
  };

  const when = `${weekdayOf(day)} ${shortDay(day)}, ${hourOf(picked.from)} to ${hourOf(picked.to)}`;
  const nextWeek = (
    <Button className="tpl-bookings-later" onClick={() => setMonday(addDays(monday, 7))}>
      See next week
    </Button>
  );
  const facts = (
    <div className="tpl-bookings-facts">
      <div className="tpl-bookings-room">
        <Seats seats={picked.seats} taken={picked.seats - free - mine} mine={mine} />
        <span>{freeText(free)}</span>
      </div>
      <PropertyList
        properties={[
          { label: "With", value: picked.teacher },
          { label: "For", value: picked.level },
          { label: "Price", value: `$${picked.price} each` },
        ]}
      />
      {over ? (
        <>
          <p>This class has already started</p>
          {nextWeek}
        </>
      ) : mine ? (
        <div className="tpl-bookings-held">
          <strong>
            You have {mine} {mine === 1 ? "place" : "places"}
          </strong>
          <Button size="sm" variant="ghost" onClick={cancel}>
            Cancel booking
          </Button>
        </div>
      ) : free ? (
        <div className="tpl-bookings-book">
          <Field label="Places">
            <NumberField value={wanted} onValueChange={setWanted} min={1} max={free} />
          </Field>
          <Button variant="primary" disabled={!wanted} onClick={book}>
            Book for ${picked.price * (wanted ?? 0)}
          </Button>
        </div>
      ) : (
        <>
          <p>Every place is taken</p>
          {nextWeek}
        </>
      )}
    </div>
  );

  return (
    <div className="tpl-bookings">
      <header className="tpl-bookings-top">
        <span className="tpl-bookings-brand">
          <KilnMark />
          Kiln Lane
        </span>
        <Segmented
          className="tpl-bookings-kinds"
          aria-label="Kind of class"
          size="sm"
          options={KINDS}
          value={kind}
          onValueChange={setKind}
        />
      </header>

      <div className="tpl-bookings-body">
        <section className="tpl-bookings-main" aria-label="Classes this week">
          <div className="tpl-bookings-week">
            <h1>{weekOf(monday)}</h1>
            <Button size="sm" disabled={monday === mondayOf(TODAY)} onClick={() => setMonday(mondayOf(TODAY))}>
              This week
            </Button>
            <IconButton
              size="sm"
              icon={<Icon icon={ChevronLeftIcon} />}
              label="Week before"
              disabled={monday <= mondayOf(TODAY)}
              onClick={() => setMonday(addDays(monday, -7))}
            />
            <IconButton
              size="sm"
              icon={<Icon icon={ChevronRightIcon} />}
              label="Week after"
              onClick={() => setMonday(addDays(monday, 7))}
            />
          </div>

          <div key={monday} className="tpl-bookings-table tpl-turn">
            {HOURS.map((hour) => (
              <span key={hour} className="tpl-bookings-hour" style={{ gridRow: `${rowOf(hour)} / span 2` }}>
                {hourOf(hour)}
              </span>
            ))}
            {DAYS.map((index) => {
              const date = addDays(monday, index);
              const classes = shown.filter((each) => each.day === index);
              return (
                <section
                  key={index}
                  className="tpl-bookings-day"
                  data-today={date === TODAY || undefined}
                  data-past={date < TODAY || undefined}
                  data-empty={classes.length === 0 || undefined}
                  style={{ "--day": index + 2 } as CSSProperties}
                >
                  <h2>
                    {weekdayOf(date)} <span>{shortDay(date)}</span>
                  </h2>
                  {classes.map((each) => (
                    <button
                      key={each.id}
                      type="button"
                      className="tpl-bookings-class"
                      aria-pressed={each.id === picked.id}
                      data-over={isOver(date, each.from) || undefined}
                      style={{ "--rows": `${rowOf(each.from)} / ${rowOf(each.to)}` } as CSSProperties}
                      onClick={() => {
                        pick(each.id);
                        // The panel shows beside the week only where there's room.
                        if (!side.current?.offsetWidth) setOpen(true);
                      }}
                    >
                      <strong>{each.title}</strong>
                      <span>
                        {hourOf(each.from)}
                        <span className="tpl-bookings-until"> to {hourOf(each.to)}</span>
                      </span>
                      <span data-free={(freeIn(each) > 0 && !isOver(date, each.from)) || undefined}>
                        {mineIn(each)
                          ? `${mineIn(each)} booked`
                          : isOver(date, each.from)
                            ? "Over"
                            : freeText(freeIn(each))}
                      </span>
                    </button>
                  ))}
                </section>
              );
            })}
          </div>
        </section>

        <aside className="tpl-bookings-side">
          <div ref={side} className="tpl-bookings-beside">
            <Panel
              key={picked.id}
              as="section"
              padded
              className="tpl-bookings-picked tpl-turn"
              aria-label="Picked class"
            >
              <div>
                <h2>{picked.title}</h2>
                <p>{when}</p>
              </div>
              {facts}
            </Panel>
          </div>
          <Calendar
            value={day}
            onValueChange={(next) => {
              setMonday(mondayOf(next));
              const that = CLASSES.find((each) => addDays(mondayOf(next), each.day) === next);
              if (that) pick(that.id);
            }}
            earliest={mondayOf(TODAY)}
            // The studio is closed on Mondays.
            isDayDisabled={(date) => date === mondayOf(date)}
            today={TODAY}
          />
        </aside>
      </div>
      <Drawer title={picked.title} description={when} open={open} onOpenChange={setOpen}>
        {facts}
      </Drawer>
      <Toaster />
    </div>
  );
}
