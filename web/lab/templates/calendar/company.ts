// Template data: Prompt Corner, the made-up planning tool of Tin Moon Theatre, a touring company of thirteen. Its people,
// scenes, venues and every call of The Winter's Tale, shared by Calendar, Notes and Contacts, with day arithmetic on
// "YYYY-MM-DD" strings and times in minutes after midnight.

// ── Dependencies ──────────────────────────
import type { AvatarColor } from "../../../src";

// ── Types ─────────────────────────────────
export type Kind = "rehearsal" | "fitting" | "travel" | "show";

export interface Person {
  id: string;
  name: string;
  team: "cast" | "crew";
  /** What the bill says: "Leontes and Autolycus", "Stage manager". */
  role: string;
  /** The characters they play. */
  parts: string[];
  color: AvatarColor;
  phone: string;
  email: string;
  town: string;
  /** Days they can't be called, first and last included. */
  away?: { from: string; to: string; why: string };
  note: string;
  past: { title: string; year: number; as: string }[];
}

export interface Venue {
  id: string;
  name: string;
  town: string;
  address: string;
  contact: string;
  phone: string;
  email: string;
  seats: number;
  /** The playing area. */
  stage: string;
  note: string;
}

export interface Scene {
  id: string;
  title: string;
  parts: string[];
}

export interface Entry {
  id: string;
  kind: Kind;
  title: string;
  day: string;
  /** Minutes after midnight. */
  from: number;
  to: number;
  venue: string;
  people: string[];
  scene?: string;
  note?: string;
}

/** Someone booked twice, or booked while away. */
export interface Clash {
  id: string;
  person: Person;
  entry: Entry;
  other?: Entry;
}

// ── Constants ─────────────────────────────
/** Fixed, so the screens look the same whenever they're opened: a Wednesday, late in the morning. */
export const TODAY = "2026-11-18";
export const NOW = 11 * 60 + 20;
export const FIRST_DAY = "2026-11-02";
/** Rehearsal weeks and tour weeks together. */
export const WEEKS = 7;

export const PRODUCTION = "The Winter’s Tale";
export const COMPANY = "Tin Moon Theatre";

export const KINDS: { value: Kind; label: string }[] = [
  { value: "rehearsal", label: "Rehearsals" },
  { value: "fitting", label: "Fittings" },
  { value: "travel", label: "Travel and get-ins" },
  { value: "show", label: "Shows" },
];

export const PEOPLE: Person[] = [
  {
    id: "idris",
    name: "Idris Vaughan",
    team: "cast",
    role: "Leontes and Autolycus",
    parts: ["Leontes", "Autolycus"],
    color: "red",
    phone: "07700 900114",
    email: "idris@tinmoon.example",
    town: "Marlow Bridge",
    away: { from: "2026-11-21", to: "2026-11-22", why: "Family wedding" },
    note: "Plays the accordion himself in the sheep shearing. Needs ten minutes between 5.2 and 5.3 for the beard.",
    past: [
      { title: "The Pilgrim’s Van", year: 2025, as: "The driver" },
      { title: "Hard Times", year: 2023, as: "Bounderby" },
      { title: "Peer Gynt", year: 2021, as: "Peer" },
    ],
  },
  {
    id: "nkechi",
    name: "Nkechi Obi",
    team: "cast",
    role: "Hermione, Time and Dorcas",
    parts: ["Hermione", "Time", "Dorcas"],
    color: "purple",
    phone: "07700 900127",
    email: "nkechi@tinmoon.example",
    town: "Aldwick",
    note: "Holds the statue for eleven minutes in 5.3. The plinth has to be warm: ask Fran about the pad.",
    past: [
      { title: "Hard Times", year: 2023, as: "Louisa" },
      { title: "The Snow Queen", year: 2022, as: "The Queen" },
    ],
  },
  {
    id: "paul",
    name: "Paul Lindqvist",
    team: "cast",
    role: "Polixenes",
    parts: ["Polixenes", "Officer"],
    color: "blue",
    phone: "07700 900139",
    email: "paul@tinmoon.example",
    town: "Hexley",
    note: "Second driver. Has the insurance papers for the van.",
    past: [
      { title: "The Pilgrim’s Van", year: 2025, as: "The priest" },
      { title: "Peer Gynt", year: 2021, as: "The button-molder" },
    ],
  },
  {
    id: "ruth",
    name: "Ruth Castellan",
    team: "cast",
    role: "Paulina and the Old Shepherd",
    parts: ["Paulina", "Old Shepherd"],
    color: "green",
    phone: "07700 900142",
    email: "ruth@tinmoon.example",
    town: "Marlow Bridge",
    note: "Changes from the Shepherd to Paulina between 5.2 and 5.3. Priya dresses her stage left.",
    past: [
      { title: "The Pilgrim’s Van", year: 2025, as: "The widow" },
      { title: "Hard Times", year: 2023, as: "Mrs. Sparsit" },
      { title: "The Snow Queen", year: 2022, as: "The robber" },
      { title: "Peer Gynt", year: 2021, as: "Åse" },
    ],
  },
  {
    id: "tomasz",
    name: "Tomasz Wilk",
    team: "cast",
    role: "Camillo",
    parts: ["Camillo", "Mariner"],
    color: "cyan",
    phone: "07700 900156",
    email: "tomasz@tinmoon.example",
    town: "Penrow",
    note: "Stays with his sister in Penrow that week, so no room to book there.",
    past: [{ title: "The Pilgrim’s Van", year: 2025, as: "The boy, grown up" }],
  },
  {
    id: "bea",
    name: "Bea Fontaine",
    team: "cast",
    role: "Perdita and Mamillius",
    parts: ["Perdita", "Mamillius"],
    color: "pink",
    phone: "07700 900163",
    email: "bea@tinmoon.example",
    town: "Thornby",
    note: "First tour with us. Vegetarian.",
    past: [],
  },
  {
    id: "sunil",
    name: "Sunil Rao",
    team: "cast",
    role: "Florizel and Antigonus",
    parts: ["Florizel", "Antigonus"],
    color: "orange",
    phone: "07700 900175",
    email: "sunil@tinmoon.example",
    town: "Marlow Bridge",
    note: "Left knee: no jumping from the rock in 3.3, he slides down the back of it.",
    past: [{ title: "Hard Times", year: 2023, as: "Harthouse" }],
  },
  {
    id: "joe",
    name: "Joe Adeyemi",
    team: "cast",
    role: "The Clown and the Bear",
    parts: ["Clown", "Bear", "Gaoler"],
    color: "yellow",
    phone: "07700 900188",
    email: "joe@tinmoon.example",
    town: "Aldwick",
    away: { from: "2026-12-13", to: "2026-12-14", why: "At his mother’s" },
    note: "Bear to Clown takes ninety seconds with two dressers. Water waiting in the wings.",
    past: [
      { title: "The Pilgrim’s Van", year: 2025, as: "The van" },
      { title: "The Snow Queen", year: 2022, as: "The reindeer" },
    ],
  },
  {
    id: "maeve",
    name: "Maeve Dolan",
    team: "crew",
    role: "Director",
    parts: [],
    color: "purple",
    phone: "07700 900191",
    email: "maeve@tinmoon.example",
    town: "Marlow Bridge",
    note: "Home once the play has opened, on the phone every morning until ten.",
    past: [
      { title: "The Pilgrim’s Van", year: 2025, as: "Director" },
      { title: "Hard Times", year: 2023, as: "Director" },
      { title: "Peer Gynt", year: 2021, as: "Director" },
    ],
  },
  {
    id: "hana",
    name: "Hana Ito",
    team: "crew",
    role: "Stage manager",
    parts: [],
    color: "cyan",
    phone: "07700 900203",
    email: "hana@tinmoon.example",
    town: "Marlow Bridge",
    note: "Keeps the prompt book. Text, don’t ring, once the half has been called.",
    past: [
      { title: "The Pilgrim’s Van", year: 2025, as: "Stage manager" },
      { title: "Hard Times", year: 2023, as: "Assistant stage manager" },
    ],
  },
  {
    id: "colm",
    name: "Colm Brady",
    team: "crew",
    role: "Lighting and sound",
    parts: [],
    color: "orange",
    phone: "07700 900218",
    email: "colm@tinmoon.example",
    town: "Hexley",
    note: "Wants the house plan of each venue two weeks ahead.",
    past: [
      { title: "The Pilgrim’s Van", year: 2025, as: "Lighting" },
      { title: "The Snow Queen", year: 2022, as: "Lighting" },
    ],
  },
  {
    id: "priya",
    name: "Priya Nair",
    team: "crew",
    role: "Costumes",
    parts: [],
    color: "pink",
    phone: "07700 900224",
    email: "priya@tinmoon.example",
    town: "Thornby",
    away: { from: "2026-12-06", to: "2026-12-19", why: "On another show" },
    note: "Fittings upstairs at the Chapel Hall. Send her measurements before anyone travels.",
    past: [
      { title: "The Snow Queen", year: 2022, as: "Costumes" },
      { title: "Peer Gynt", year: 2021, as: "Costumes" },
    ],
  },
  {
    id: "fran",
    name: "Fran Weiss",
    team: "crew",
    role: "Set, props and the van",
    parts: [],
    color: "green",
    phone: "07700 900237",
    email: "fran@tinmoon.example",
    town: "Marlow Bridge",
    note: "First driver. The van is 2.9 m high: check every bridge on the way to Thornby.",
    past: [
      { title: "The Pilgrim’s Van", year: 2025, as: "Set and props" },
      { title: "Hard Times", year: 2023, as: "Set and props" },
      { title: "The Snow Queen", year: 2022, as: "Carpenter" },
    ],
  },
];

export const VENUES: Venue[] = [
  {
    id: "chapel",
    name: "Chapel Hall",
    town: "Marlow Bridge",
    address: "4 Mill Lane, Marlow Bridge",
    contact: "Doreen Pike",
    phone: "07700 900302",
    email: "hall@chapelhall.example",
    seats: 60,
    stage: "Floor marked at 7 by 6 m",
    note: "Our rehearsal room. The key is with Doreen next door, heating on by nine.",
  },
  {
    id: "corn",
    name: "The Corn Exchange",
    town: "Aldwick",
    address: "Market Square, Aldwick",
    contact: "Leila Haddad",
    phone: "07700 900315",
    email: "stage@aldwickcorn.example",
    seats: 212,
    stage: "8 by 6.5 m, raked",
    note: "Get-in through the market side, before the stalls open at ten.",
  },
  {
    id: "quayside",
    name: "Quayside Theatre",
    town: "Penrow",
    address: "11 Harbour Street, Penrow",
    contact: "Ewan Tregear",
    phone: "07700 900328",
    email: "tech@quaysidepenrow.example",
    seats: 168,
    stage: "7.5 by 6 m",
    note: "No fly floor: the statue curtain runs on our own track here.",
  },
  {
    id: "maltings",
    name: "The Old Maltings",
    town: "Thornby",
    address: "Kiln Yard, Thornby",
    contact: "Sofia Marchetti",
    phone: "07700 900341",
    email: "sofia@oldmaltings.example",
    seats: 140,
    stage: "7 by 5.5 m, two pillars",
    note: "The upstage pillar stands where the plinth goes. Shift everything half a meter to stage left.",
  },
  {
    id: "assembly",
    name: "Assembly Rooms",
    town: "Hexley",
    address: "2 Bath Row, Hexley",
    contact: "Martin Oyelaran",
    phone: "07700 900356",
    email: "events@hexleyassembly.example",
    seats: 190,
    stage: "8 by 6 m",
    note: "Party after the last night in the foyer, out by one.",
  },
];

export const SCENES: Scene[] = [
  { id: "1.2", title: "The jealousy", parts: ["Leontes", "Hermione", "Polixenes", "Mamillius", "Camillo"] },
  { id: "2.1", title: "The arrest", parts: ["Leontes", "Hermione", "Mamillius", "Antigonus"] },
  { id: "2.2", title: "The prison", parts: ["Paulina", "Gaoler"] },
  { id: "2.3", title: "The baby", parts: ["Leontes", "Paulina", "Antigonus"] },
  { id: "3.2", title: "The trial", parts: ["Leontes", "Hermione", "Paulina", "Officer"] },
  { id: "3.3", title: "The bear", parts: ["Antigonus", "Mariner", "Bear", "Old Shepherd", "Clown"] },
  { id: "4.1", title: "Sixteen years", parts: ["Time"] },
  { id: "4.2", title: "Two old friends", parts: ["Polixenes", "Camillo"] },
  { id: "4.3", title: "The pickpocket", parts: ["Autolycus", "Clown"] },
  {
    id: "4.4",
    title: "The sheep shearing",
    parts: ["Perdita", "Florizel", "Old Shepherd", "Clown", "Polixenes", "Camillo", "Autolycus", "Dorcas"],
  },
  { id: "5.1", title: "The return", parts: ["Leontes", "Paulina", "Florizel", "Perdita"] },
  { id: "5.2", title: "The news", parts: ["Autolycus", "Old Shepherd", "Clown"] },
  {
    id: "5.3",
    title: "The statue",
    parts: ["Leontes", "Hermione", "Paulina", "Perdita", "Florizel", "Polixenes", "Camillo"],
  },
];

const DAY = 86_400_000;
const format = (options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat("en-US", { ...options, timeZone: "UTC" });
const FORMATS = {
  short: format({ month: "short", day: "numeric" }),
  weekday: format({ weekday: "short" }),
  long: format({ weekday: "long", month: "short", day: "numeric" }),
  month: format({ month: "long", year: "numeric" }),
};

// ── Private helpers ───────────────────────
const ALL = PEOPLE.map(({ id }) => id);
const CAST = PEOPLE.filter(({ team }) => team === "cast").map(({ id }) => id);
const VAN = ["fran", "hana", "colm", "joe"];
const SHOW_CREW = ["hana", "colm", "fran"];

/** "14:30" as minutes. */
const at = (clock: string) => {
  const [hours, minutes] = clock.split(":").map(Number);
  return hours * 60 + minutes;
};

const entry = (
  kind: Kind,
  day: string,
  from: string,
  to: string,
  title: string,
  venue: string,
  people: string[],
  rest: Partial<Entry> = {},
): Entry => ({
  id: `${day}-${from.replace(":", "")}-${people[0]}`,
  kind,
  title,
  day: `2026-${day}`,
  from: at(from),
  to: at(to),
  venue,
  people,
  ...rest,
});

/** A rehearsal of one scene, with everyone in it. */
const scene = (day: string, from: string, to: string, id: string, note?: string) =>
  entry("rehearsal", day, from, to, sceneName(id), "chapel", calledFor(id), { scene: id, note });

const company = (day: string, from: string, to: string, title: string, venue = "chapel", people = ALL) =>
  entry("rehearsal", day, from, to, title, venue, people);

const fitting = (day: string, from: string, to: string, title: string, who: string, note?: string) =>
  entry("fitting", day, from, to, title, "chapel", [who, "priya"], { note });

const show = (day: string, from: string, venue: string, title = "Evening show") => {
  const start = at(from);
  return entry("show", day, from, clockOf(start + 165), title, venue, [...CAST, ...SHOW_CREW]);
};

/** A week on the road: travel on Tuesday, get-in on Wednesday, then the shows. */
const tourWeek = (monday: string, venue: string, last = "Evening show"): Entry[] => {
  const on = (index: number) => addDays(`2026-${monday}`, index).slice(5);
  const { town } = venueOf(venue);
  return [
    entry("travel", on(1), "11:00", "14:00", `Travel to ${town}`, venue, [...CAST, ...SHOW_CREW]),
    entry("travel", on(2), "09:00", "14:00", "Get-in and focus", venue, VAN),
    company(on(2), "16:00", "18:00", "Walk the stage", venue, [...CAST, "hana"]),
    show(on(2), "19:30", venue, "First night"),
    show(on(3), "19:30", venue),
    show(on(4), "19:30", venue),
    show(on(5), "14:30", venue, "Matinee"),
    show(on(5), "19:30", venue, last),
    entry("travel", on(5), "22:30", "23:45", "Get-out", venue, VAN),
  ];
};

// ── Public API ────────────────────────────
/** The day `count` days after a day. */
export function addDays(day: string, count: number): string {
  return new Date(Date.parse(day) + count * DAY).toISOString().slice(0, 10);
}

/** The Monday of a day's week. */
export const mondayOf = (day: string) => addDays(day, -((new Date(day).getUTCDay() + 6) % 7));

/** "Nov 18". */
export const shortDay = (day: string) => FORMATS.short.format(Date.parse(day));

/** "Wed". */
export const weekdayOf = (day: string) => FORMATS.weekday.format(Date.parse(day));

/** "Wednesday, Nov 18". */
export const longDay = (day: string) => FORMATS.long.format(Date.parse(day));

/** "Wed, Nov 18". */
export const dayName = (day: string) => `${weekdayOf(day)}, ${shortDay(day)}`;

/** "November 2026". */
export const monthOf = (day: string) => FORMATS.month.format(Date.parse(day));

/** "14:30" from minutes after midnight. */
export function clockOf(minutes: number): string {
  return `${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`;
}

/** Minutes after midnight from "14:30"; null when it isn't a time. */
export const minutesOf = (clock: string) => (/^\d\d:\d\d$/.test(clock) ? at(clock) : null);

/** "14:00 to 18:00". */
export const spanOf = ({ from, to }: Pick<Entry, "from" | "to">) => `${clockOf(from)} to ${clockOf(to)}`;

/** Someone by id. */
export const personOf = (id: string) => PEOPLE.find((person) => person.id === id) as Person;

/** A venue by id. */
export function venueOf(id: string): Venue {
  return VENUES.find((venue) => venue.id === id) ?? VENUES[0];
}

/** "4.4 The sheep shearing". */
export function sceneName(id: string): string {
  return `${id} ${SCENES.find((each) => each.id === id)?.title ?? ""}`.trim();
}

/** The parts someone plays in a scene. */
export function partsIn(person: Person, id: string | undefined): string[] {
  const parts = SCENES.find((each) => each.id === id)?.parts ?? [];
  return person.parts.filter((part) => parts.includes(part));
}

/** Everyone a scene's rehearsal needs: its actors, the director and the stage manager. */
export function calledFor(id: string): string[] {
  return [...PEOPLE.filter((person) => partsIn(person, id).length).map((person) => person.id), "maeve", "hana"];
}

/** Whether someone is away on a day. */
export const isAway = ({ away }: Person, day: string) => Boolean(away && day >= away.from && day <= away.to);

/** Entries in the order they happen. */
export const inOrder = (entries: Entry[]) =>
  [...entries].sort((a, b) => a.day.localeCompare(b.day) || a.from - b.from || a.to - b.to);

/** Everyone booked twice at once, or booked on a day they're away, in the order it happens. */
export function clashesIn(entries: Entry[]): Clash[] {
  const sorted = inOrder(entries);
  return sorted.flatMap((entry, index) => {
    const others = sorted.slice(index + 1).filter(({ day, from }) => day === entry.day && from < entry.to);
    return entry.people.flatMap((id) => {
      const person = personOf(id);
      const twice = others
        .filter(({ people }) => people.includes(id))
        .map((other): Clash => ({ id: `${entry.id} ${other.id} ${id}`, person, entry, other }));
      return isAway(person, entry.day) ? [{ id: `${entry.id} away ${id}`, person, entry }, ...twice] : twice;
    });
  });
}

/** How long a day's entries keep the company busy, in minutes: overlaps count once. */
export function busyMinutes(entries: Entry[]): number {
  let end = 0;
  let sum = 0;
  for (const { from, to } of inOrder(entries)) {
    sum += Math.max(0, to - Math.max(from, end));
    end = Math.max(end, to);
  }
  return sum;
}

/** Someone's calls that haven't begun yet. */
export const callsAhead = (entries: Entry[], person: string) =>
  inOrder(entries).filter(
    ({ people, day, from }) => people.includes(person) && (day > TODAY || (day === TODAY && from > NOW)),
  );

export const ENTRIES: Entry[] = [
  company("11-02", "10:00", "13:00", "Read-through"),
  company("11-02", "14:00", "16:30", "Model of the set, costume drawings"),
  scene("11-03", "10:00", "13:00", "1.2"),
  scene("11-03", "14:00", "17:00", "2.1"),
  scene("11-04", "10:00", "13:00", "2.3"),
  fitting("11-04", "10:30", "11:30", "Measurements", "nkechi"),
  scene("11-04", "14:00", "16:00", "2.2"),
  scene("11-05", "10:00", "13:00", "3.2"),
  fitting("11-05", "11:00", "12:00", "Measurements", "bea"),
  scene("11-05", "14:00", "17:30", "3.3", "Bear head arrives from the workshop"),
  company("11-06", "10:00", "13:00", "Stagger through acts 1 to 3"),

  scene("11-09", "10:00", "11:00", "4.1"),
  scene("11-09", "11:00", "13:00", "4.2"),
  fitting("11-09", "10:30", "12:00", "Leontes, the winter coat", "idris"),
  scene("11-09", "14:00", "16:00", "4.3"),
  scene("11-10", "10:00", "13:00", "4.4"),
  scene("11-10", "14:00", "17:30", "4.4", "Songs and the dance"),
  scene("11-11", "10:00", "13:00", "5.1"),
  fitting("11-11", "11:00", "12:30", "Hermione, the trial dress", "nkechi"),
  scene("11-11", "14:00", "16:00", "5.2"),
  fitting("11-11", "14:30", "15:30", "Polixenes, both coats", "paul"),
  scene("11-12", "10:00", "13:00", "5.3"),
  scene("11-12", "14:00", "17:00", "1.2"),
  company("11-13", "10:00", "13:00", "Stagger through acts 4 and 5"),
  company("11-13", "14:00", "15:30", "Production meeting", "chapel", ["maeve", "hana", "colm", "priya", "fran"]),

  scene("11-16", "10:00", "13:00", "1.2"),
  fitting("11-16", "10:00", "11:00", "Florizel, shepherd’s smock", "sunil"),
  scene("11-16", "14:00", "17:00", "2.1"),
  entry("travel", "11-17", "09:30", "16:00", "Site visit, lighting positions", "corn", ["colm", "fran"]),
  scene("11-17", "10:00", "13:00", "3.2"),
  scene("11-17", "14:00", "17:30", "3.3", "Bear chase at full speed, knee pads on"),
  fitting("11-17", "15:00", "16:00", "Hermione, the statue drape", "nkechi"),
  scene("11-18", "10:00", "13:00", "4.4"),
  scene("11-18", "14:00", "16:30", "5.1"),
  fitting("11-18", "14:30", "15:30", "Camillo, traveling cloak", "tomasz"),
  scene("11-19", "10:00", "12:30", "5.3", "First time on the real plinth"),
  scene("11-19", "14:00", "17:30", "4.4", "Songs and the dance, with accordion"),
  // The one clash the calendar opens with: the Clown is in the sheep shearing.
  fitting("11-19", "15:00", "16:00", "Bear to Clown, timed change", "joe", "Two dressers, ninety seconds"),
  company("11-20", "10:00", "13:00", "Run-through"),
  company("11-20", "14:00", "16:00", "Notes and fixes", "chapel", [...CAST, "maeve", "hana"]),

  company("11-23", "10:00", "13:00", "Run-through, lights watching"),
  company("11-23", "14:00", "17:00", "Notes and fixes", "chapel", [...CAST, "maeve", "hana"]),
  entry("travel", "11-24", "09:00", "11:30", "Load the van", "chapel", VAN),
  entry("travel", "11-24", "13:00", "15:00", "Travel to Aldwick", "corn", ALL),
  entry("travel", "11-25", "08:00", "13:00", "Get-in and focus", "corn", VAN),
  company("11-25", "14:00", "21:30", "Technical rehearsal", "corn"),
  company("11-26", "10:30", "13:00", "Finish the technical", "corn"),
  company("11-26", "14:30", "17:30", "Dress rehearsal", "corn"),
  show("11-26", "19:30", "corn", "Preview"),
  company("11-27", "14:00", "16:00", "Notes on stage", "corn", [...CAST, "maeve", "hana"]),
  show("11-27", "19:30", "corn", "Opening night"),
  show("11-28", "14:30", "corn", "Matinee"),
  show("11-28", "19:30", "corn"),
  entry("travel", "11-28", "22:30", "23:45", "Get-out", "corn", VAN),

  ...tourWeek("11-30", "quayside"),
  ...tourWeek("12-07", "maltings"),
  ...tourWeek("12-14", "assembly", "Last night"),
];
