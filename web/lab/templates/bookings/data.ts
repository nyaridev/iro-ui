// Template data: Bookings. The studio's weekly classes, how full each is in a given week, and day arithmetic on
// "YYYY-MM-DD" strings.

// ── Types ─────────────────────────────────
export type Kind = "wheel" | "hand" | "glaze" | "open";

export interface StudioClass {
  id: string;
  /** Days from Monday. */
  day: number;
  /** Hours of the day; 12.5 is 12:30. */
  from: number;
  to: number;
  kind: Kind;
  title: string;
  teacher: string;
  level: string;
  seats: number;
  price: number;
}

// ── Constants ─────────────────────────────
/** Fixed, so the screen looks the same whenever it's opened: a Wednesday. */
export const TODAY = "2026-11-11";
/** The hour it is on that day. */
export const NOW = 12;
/** The hours the week shows. */
export const OPEN = 10;
export const CLOSE = 20;

export const KINDS: { value: Kind | "all"; label: string }[] = [
  { value: "all", label: "All" },
  { value: "wheel", label: "Wheel" },
  { value: "hand", label: "Hand building" },
  { value: "glaze", label: "Glazing" },
  { value: "open", label: "Open studio" },
];

const wheel = { kind: "wheel", level: "Beginners", teacher: "Sara Novak", seats: 8, price: 48 } as const;
const evening = { kind: "wheel", level: "Some experience", teacher: "Tom Reyes", seats: 8, price: 42 } as const;
const hand = { kind: "hand", level: "Everyone", teacher: "Ines Ferreira", seats: 10, price: 36 } as const;
const glaze = { kind: "glaze", level: "Bring fired pieces", teacher: "Leo Park", seats: 6, price: 32 } as const;
const open = { kind: "open", level: "Members", teacher: "Self-guided", seats: 12, price: 14 } as const;

export const CLASSES: StudioClass[] = [
  { id: "tue-first", day: 1, from: 10, to: 12.5, title: "First turns", ...wheel },
  { id: "tue-evening", day: 1, from: 18, to: 20, title: "Evening wheel", ...evening },
  { id: "wed-pinch", day: 2, from: 14, to: 16, title: "Pinch pots", ...hand },
  { id: "wed-glaze", day: 2, from: 18, to: 20, title: "Glaze night", ...glaze },
  { id: "thu-open", day: 3, from: 10, to: 13, title: "Open studio", ...open },
  { id: "thu-evening", day: 3, from: 18, to: 20, title: "Evening wheel", ...evening },
  { id: "fri-handles", day: 4, from: 14, to: 17, title: "Mugs and handles", ...evening },
  { id: "sat-first", day: 5, from: 10, to: 12.5, title: "First turns", ...wheel },
  { id: "sat-family", day: 5, from: 13.5, to: 15.5, title: "Family clay", ...hand },
  { id: "sat-open", day: 5, from: 16, to: 19, title: "Open studio", ...open },
  { id: "sun-slab", day: 6, from: 11, to: 13, title: "Slab plates", ...hand },
  { id: "sun-glaze", day: 6, from: 14, to: 16, title: "Glaze afternoon", ...glaze },
];

const dayMonth = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", timeZone: "UTC" });
const weekday = new Intl.DateTimeFormat("en-US", { weekday: "short", timeZone: "UTC" });
const DAY = 86_400_000;

// ── Public API ────────────────────────────
/** The day `count` days after a day. */
export const addDays = (day: string, count: number) =>
  new Date(Date.parse(day) + count * DAY).toISOString().slice(0, 10);

/** The Monday of a day's week. */
export const mondayOf = (day: string) => addDays(day, -((new Date(day).getUTCDay() + 6) % 7));

/** "Nov 9". */
export const shortDay = (day: string) => dayMonth.format(Date.parse(day));

/** A week from its Monday: "Nov 9 to 15", "Nov 30 to Dec 6". */
export function weekOf(monday: string): string {
  const sunday = addDays(monday, 6);
  return `${shortDay(monday)} to ${sunday.slice(5, 7) === monday.slice(5, 7) ? Number(sunday.slice(8)) : shortDay(sunday)}`;
}

/** "Mon". */
export const weekdayOf = (day: string) => weekday.format(Date.parse(day));

/** "12:30". */
export const hourOf = (hour: number) => `${Math.floor(hour)}:${hour % 1 ? "30" : "00"}`;

/** How many seats others have taken: steady for a class and week, fuller the sooner it is. */
export function takenBy({ id, seats }: StudioClass, monday: string): number {
  const weeks = Math.round((Date.parse(monday) - Date.parse(mondayOf(TODAY))) / (7 * DAY));
  const seed = [...id].reduce((sum, char) => sum * 31 + char.charCodeAt(0), weeks * 7 + 11);
  const luck = (Math.abs(seed) % 97) / 97;
  return Math.min(seats, Math.round(seats * Math.max(0, 1.1 - weeks * 0.3) * (0.4 + 0.75 * luck)));
}

/** Whether a class on a day has begun. */
export const isOver = (day: string, from: number) => day < TODAY || (day === TODAY && from <= NOW);
