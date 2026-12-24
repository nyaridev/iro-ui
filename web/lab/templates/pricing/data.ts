// Template data: Pricing. The plans (the landing page's names, prices and limits, plus what goes past them), the table
// that compares them and the billing questions.

// ── Types ─────────────────────────────────
export type PlanName = "Skiff" | "Team" | "Fleet";

export interface PlanInfo {
  name: PlanName;
  /** Dollars per person a month; a year costs ten of them. */
  price: number;
  about: string;
  has: string[];
  /** The most people it takes. */
  people: number;
  /** Build minutes a month in the price. */
  minutes: number;
  /** Dollars per 1,000 minutes past them; left out, there are none to buy. */
  extra?: number;
  /** Traffic a month in GB, where there's a limit. */
  traffic?: number;
  signOn: boolean;
}

/** A row of the comparison: a cell per plan, in PLANS' order. */
export interface CompareRow {
  name: string;
  cells: [string | boolean, string | boolean, string | boolean];
}

// ── Public API ────────────────────────────
export const PLANS: PlanInfo[] = [
  {
    name: "Skiff",
    price: 0,
    about: "For a side project",
    has: ["1 person", "3 projects", "300 build minutes a month", "An address for every branch"],
    people: 1,
    minutes: 300,
    traffic: 100,
    signOn: false,
  },
  {
    name: "Team",
    price: 12,
    about: "For a small team that ships daily",
    has: ["Up to 25 people", "Unlimited projects", "3,000 build minutes a month", "Database backups"],
    people: 25,
    minutes: 3000,
    extra: 4,
    signOn: false,
  },
  {
    name: "Fleet",
    price: 29,
    about: "For several teams under one roof",
    has: ["Any number of people", "Single sign-on", "10,000 build minutes a month", "A person to call"],
    people: Number.POSITIVE_INFINITY,
    minutes: 10000,
    extra: 3,
    signOn: true,
  },
];

export const COMPARE: { group: string; rows: CompareRow[] }[] = [
  {
    group: "Limits",
    rows: [
      { name: "People", cells: ["1", "Up to 25", "Any number"] },
      { name: "Projects", cells: ["3", "Unlimited", "Unlimited"] },
      { name: "Traffic a month", cells: ["100 GB", "No limit", "No limit"] },
    ],
  },
  {
    group: "Builds",
    rows: [
      { name: "Build minutes a month", cells: ["300", "3,000", "10,000"] },
      { name: "1,000 minutes more", cells: [false, "$4", "$3"] },
      { name: "Builds at once", cells: ["1", "4", "12"] },
      { name: "An address for every branch", cells: [true, true, true] },
    ],
  },
  {
    group: "Live sites",
    rows: [
      { name: "Regions", cells: ["1", "3", "3"] },
      { name: "Your own domains", cells: [true, true, true] },
      { name: "Build logs kept", cells: ["7 days", "90 days", "One year"] },
    ],
  },
  {
    group: "Databases",
    rows: [
      { name: "Storage", cells: ["500 MB", "20 GB", "200 GB"] },
      { name: "Backups", cells: [false, "Daily, kept 7 days", "Hourly, kept 30 days"] },
    ],
  },
  {
    group: "Control and help",
    rows: [
      { name: "Roles", cells: [false, true, true] },
      { name: "Single sign-on", cells: [false, false, true] },
      { name: "Log of who did what", cells: [false, "30 days", "One year"] },
      { name: "Paying by invoice", cells: [false, false, true] },
      { name: "Help", cells: ["By email", "By email, same day", "A person to call"] },
    ],
  },
];

export const QUESTIONS = [
  {
    value: "joins",
    title: "What if someone joins or leaves mid-month?",
    content:
      "You pay for the days they were in. A new person adds the rest of the month to your next bill, and one who leaves takes it off.",
  },
  {
    value: "minute",
    title: "What counts as a build minute?",
    content:
      "The time from install to deploy. Seconds add up over the month and are rounded once, at its end. Waiting for a free builder costs nothing, and neither does a build that fails because of us.",
  },
  {
    value: "extra",
    title: "Can extra minutes surprise us?",
    content:
      "No. Owners get an email at 80 % and again at the limit, and can turn extra minutes off. With them off, builds wait for the next month and live sites carry on.",
  },
  {
    value: "busy",
    title: "What does a busy day cost?",
    content:
      "Nothing. Visitors and traffic are never on the bill. A Skiff site that passes 100 GB in a month stays up, and we write to you about moving to Team.",
  },
  {
    value: "switch",
    title: "Can we change plans later?",
    content:
      "Any day, under Settings, Billing. Moving up starts at once and counts what you've already paid. Moving down starts with your next bill.",
  },
  {
    value: "cancel",
    title: "What happens when we cancel a yearly plan?",
    content:
      "You get back every full month that's left, at the yearly price. Your sites stay up until the month ends, and databases export as plain SQL.",
  },
];
