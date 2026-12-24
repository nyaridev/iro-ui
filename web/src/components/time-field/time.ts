// Time math for TimeField's list. Times are "HH:MM" or "HH:MM:SS" on a 24-hour clock, so comparing two is comparing text.

// ── Types ─────────────────────────────────
export type TimeUnit = "hour" | "minute" | "second" | "half";

// ── Private helpers ───────────────────────
const pad = (n: number) => String(n).padStart(2, "0");
const full = (time: string) => (time.length === 5 ? `${time}:00` : time);

// ── Public API ────────────────────────────
/** One part of a time; `half` is 0 before noon and 1 after. */
export function partOf(time: string, unit: TimeUnit): number {
  if (unit === "half") return Number(time.slice(0, 2)) < 12 ? 0 : 1;
  const at = { hour: 0, minute: 3, second: 6 }[unit];
  return Number(full(time).slice(at, at + 2));
}

/** Whether `time` is in the limits. A `min` after `max` runs past midnight, as in the browser's own field. */
export function allows(time: string, min: string, max: string): boolean {
  const [at, from, to] = [full(time), full(min), full(max)];
  return from <= to ? at >= from && at <= to : at >= from || at <= to;
}

/**
 * `value` with one part changed. When the limits rule that out, the limit that has the part ("18:30" with a `max` of
 * "18:00" gives "18:00"); null when no allowed time has it.
 */
export function withPart(value: string, unit: TimeUnit, part: number, min = "00:00", max = "23:59:59"): string | null {
  const from = full(value || min);
  const at = { hour: partOf(from, "hour"), minute: partOf(from, "minute"), second: partOf(from, "second") };
  if (unit === "half") at.hour = (at.hour % 12) + part * 12;
  else at[unit] = part;
  const wanted = [at.hour, at.minute, at.second].map(pad).join(":");
  // What stands before the changed part has to stay; for AM and PM only the half of the day does.
  const kept = { hour: 2, minute: 5, second: 8, half: 0 }[unit];
  const has = (time: string) =>
    unit === "half" ? partOf(time, "half") === part : time.slice(0, kept) === wanted.slice(0, kept);
  return [wanted, full(min), full(max)].find((time) => has(time) && allows(time, min, max)) ?? null;
}
