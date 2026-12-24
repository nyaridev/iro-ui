// Budget template data: Kitty, the money Nora and Theo share, for November 2026. The limits, what they spent up to the
// 17th and the bills still to come, in whole dollars, and the sums every part of the screen reads.

// ── Dependencies ──────────────────────────
import type { AvatarColor } from "../../../src";

// ── Constants ─────────────────────────────
/** November 2026 starts on a Sunday; today is Tuesday the 17th. */
export const DAYS = 30;
export const TODAY = 17;
const WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

export const PEOPLE: Record<Person, { name: string; full: string; color: AvatarColor }> = {
  nora: { name: "Nora", full: "Nora Lindqvist", color: "purple" },
  theo: { name: "Theo", full: "Theo Adeyemi", color: "green" },
};

/** Each category keeps one color, in the chart's blocks and beside its name. */
export const CATEGORIES: { id: Category; label: string; limit: number; color: string }[] = [
  { id: "home", label: "Home", limit: 1950, color: "var(--iro-chart-1)" },
  { id: "groceries", label: "Groceries", limit: 650, color: "var(--iro-chart-3)" },
  { id: "eating", label: "Eating out", limit: 220, color: "var(--iro-chart-2)" },
  { id: "ida", label: "Ida's things", limit: 380, color: "var(--iro-chart-5)" },
  { id: "around", label: "Getting around", limit: 240, color: "var(--iro-chart-7)" },
  { id: "fun", label: "Fun", limit: 190, color: "var(--iro-chart-4)" },
  { id: "clothes", label: "Clothes and gifts", limit: 250, color: "var(--iro-chart-8)" },
  { id: "health", label: "Health", limit: 120, color: "var(--iro-chart-6)" },
];

/** What the month was planned at; moving money between categories never changes it. */
export const PLAN = CATEGORIES.reduce((sum, { limit }) => sum + limit, 0);

export const BILLS: Bill[] = [
  { id: "internet", day: 20, name: "Internet", category: "home", by: "theo", amount: 45 },
  { id: "pass", day: 23, name: "Theo's train pass", category: "around", by: "theo", amount: 62 },
  { id: "water", day: 24, name: "Water", category: "home", by: "nora", amount: 52 },
  { id: "phones", day: 26, name: "Phones", category: "home", by: "nora", amount: 58 },
  { id: "club", day: 27, name: "After-school club", category: "ida", by: "nora", amount: 160 },
  { id: "insurance", day: 30, name: "Home insurance", category: "home", by: "theo", amount: 74 },
];

const row = (
  day: number,
  place: string,
  amount: number,
  category: Category,
  by: Person,
  note?: string,
): Omit<Spending, "id"> => ({ day, place, amount, category, by, note });

/** Newest first. */
export const SPENDING: Spending[] = [
  row(17, "Green Door Grocers", 14, "groceries", "nora", "Milk, bread, eggs"),
  row(16, "Green Door Grocers", 37, "groceries", "theo"),
  row(16, "Noodle Bar Sato", 13, "eating", "theo", "Lunch"),
  row(15, "Riverside climbing hall", 22, "fun", "nora"),
  row(15, "City parking", 9, "around", "nora"),
  row(14, "Saturday market", 108, "groceries", "nora", "For the birthday dinner"),
  row(14, "Trattoria Lena", 57, "eating", "theo"),
  row(14, "Small Feet", 38, "ida", "nora", "Rain boots"),
  row(14, "Paper & Ribbon", 28, "clothes", "theo", "Present for Grandma"),
  row(13, "Town hall box office", 44, "fun", "theo", "Two concert tickets"),
  row(13, "Corner bakery", 12, "groceries", "nora"),
  row(12, "Electricity", 96, "home", "nora"),
  row(12, "Trattoria Lena", 26, "eating", "nora", "Lunch with Priya"),
  row(11, "Dr. Osei, dentist", 30, "health", "theo"),
  row(11, "Corner bakery", 16, "groceries", "theo"),
  row(10, "Harbor Road fuel", 51, "around", "theo"),
  row(10, "Green Door Grocers", 41, "groceries", "nora"),
  row(9, "Second Season", 62, "clothes", "nora", "Winter coat"),
  row(9, "School lunches", 40, "ida", "theo"),
  row(9, "Kiosk at the station", 11, "eating", "theo"),
  row(8, "Marlow Books", 18, "fun", "nora"),
  row(8, "Corner bakery", 23, "groceries", "theo", "Cake for Sunday"),
  row(7, "Saturday market", 94, "groceries", "nora"),
  row(7, "Rialto cinema", 36, "fun", "theo", "Three tickets"),
  row(6, "Izakaya Hachi", 68, "eating", "nora", "Date night"),
  row(6, "City parking", 12, "around", "nora"),
  row(5, "Mill Street pharmacy", 24, "health", "nora"),
  row(5, "Noodle Bar Sato", 22, "eating", "theo"),
  row(4, "Corner bakery", 18, "groceries", "nora"),
  row(3, "Swimming lessons", 84, "ida", "theo", "Until February"),
  row(3, "Second Season", 45, "clothes", "theo"),
  row(2, "Green Door Grocers", 72, "groceries", "theo"),
  row(2, "Harbor Road fuel", 48, "around", "theo"),
  row(1, "Café Linden", 34, "eating", "nora", "Sunday breakfast"),
  row(1, "Rent", 1480, "home", "nora"),
].map((each, index) => ({ ...each, id: `s${index}` }));

/** Bills with a fixed day; the plan spreads everything else evenly over the month. */
const FIXED = [{ day: 1, amount: 1480 }, { day: 3, amount: 84 }, { day: 12, amount: 96 }, ...BILLS];
const PER_DAY = (PLAN - FIXED.reduce((sum, { amount }) => sum + amount, 0)) / DAYS;

// ── Types ─────────────────────────────────
export type Person = "nora" | "theo";
export type Category = "home" | "groceries" | "eating" | "ida" | "around" | "fun" | "clothes" | "health";

export interface Spending {
  id: string;
  day: number;
  place: string;
  note?: string;
  amount: number;
  /** `none` when it was paid from someone's own money: it doesn't count. */
  category: Category | "none";
  by: Person;
}

export interface Bill {
  id: string;
  day: number;
  name: string;
  category: Category;
  by: Person;
  amount: number;
}

// ── Public API ────────────────────────────
export const dollars = (value: number) => `${value < 0 ? "−" : ""}$${Math.abs(value).toLocaleString("en-US")}`;

const weekday = (day: number) => WEEKDAYS[(day - 1) % 7];
export const shortDay = (day: number) => `${weekday(day).slice(0, 3)}, Nov ${day}`;
/** A day of the month as a heading or a field says it. */
export const dayTitle = (day: number) =>
  day === TODAY ? "Today" : day === TODAY - 1 ? "Yesterday" : `${weekday(day)}, November ${day}`;

export const categoryOf = (id: Category) => CATEGORIES.find((each) => each.id === id) ?? CATEGORIES[0];

export const totalOf = (list: { amount: number }[]) => list.reduce((sum, { amount }) => sum + amount, 0);

/** The spending that counts. */
export const counted = (list: Spending[]) => list.filter(({ category }) => category !== "none");

/** What the plan leaves at the end of a day. */
export function plannedLeft(day: number): number {
  return Math.round(PLAN - totalOf(FIXED.filter((each) => each.day <= day)) - PER_DAY * day);
}
