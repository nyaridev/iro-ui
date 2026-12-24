// The status page's times: a UTC moment on the reader's own clock, durations in words, and the 90 days by number.

// ── Dependencies ──────────────────────────
import { DAYS, FIRST_DAY, type Incident } from "./data";

// ── Constants ─────────────────────────────
const DAY = 24 * 60 * 60 * 1000;

// ── Public API ────────────────────────────
/** "14:36". */
export const timeOf = (at: string) =>
  new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit" }).format(new Date(at));

/** "24 November". */
export const dateOf = (at: string) =>
  new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long" }).format(new Date(at));

/** "Thursday 26 November". */
export const longDate = (at: string) =>
  new Intl.DateTimeFormat("en-GB", { weekday: "long", day: "numeric", month: "long" })
    .format(new Date(at))
    .replace(",", "");

/** "17 min", "1 h 48 min". */
export const lasting = (minutes: number) =>
  minutes < 60 ? `${minutes} min` : `${Math.floor(minutes / 60)} h${minutes % 60 ? ` ${minutes % 60} min` : ""}`;

/** A day's number among the 90, from 0. */
export const dayOf = (at: string) => Math.floor((Date.parse(at) - Date.parse(FIRST_DAY)) / DAY);

/** The day with a number, as a UTC moment. */
export const dayAt = (day: number) => new Date(Date.parse(FIRST_DAY) + day * DAY).toISOString();

/** Uptime over the 90 days, cut (never rounded up) to two decimals. A delay counts against it too. */
export function uptimeOf(incidents: Incident[]) {
  const down = incidents.reduce((sum, { minutes }) => sum + minutes, 0);
  const share = 1 - down / (DAYS * 24 * 60);
  return down === 0 ? "100%" : `${(Math.floor(share * 10000) / 100).toFixed(2)}%`;
}
