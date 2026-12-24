// Pricing's arithmetic: what a team's usage costs on each plan, line by line, and which plan carries it for the least.

// ── Dependencies ──────────────────────────
import { PLANS, type PlanInfo } from "./data";

// ── Types ─────────────────────────────────
export type Period = "month" | "year";

export interface Usage {
  people: number;
  /** Builds a month. */
  builds: number;
  /** Minutes one build takes. */
  length: number;
  /** GB a month. */
  traffic: number;
  signOn: boolean;
}

export interface BillLine {
  name: string;
  /** How the amount comes about. */
  how: string;
  amount: number;
}

export interface Bill {
  lines: BillLine[];
  total: number;
}

// ── Private helpers ───────────────────────
/** Months paid for in each period: a year gives two away. */
const PAID = { month: 1, year: 10 };

// ── Public API ────────────────────────────
export const minutesOf = ({ builds, length }: Usage) => builds * length;
export const dollars = (amount: number) => `$${Math.round(amount).toLocaleString("en-US")}`;
export const count = (value: number) => Math.round(value).toLocaleString("en-US");
/** The unit never leaves its number: some styles keep a slider's value in a box as narrow as it can be. */
export const traffic = (gb: number) => (gb < 1000 ? `${gb}\u00a0GB` : `${gb / 1000}\u00a0TB`);

/** Why a plan can't carry the usage, or nothing when it can. */
export function tooSmall(plan: PlanInfo, usage: Usage): string | undefined {
  if (usage.signOn && !plan.signOn) return "No single sign-on";
  if (usage.people > plan.people) return `Stops at ${plan.people} ${plan.people === 1 ? "person" : "people"}`;
  if (!plan.extra && minutesOf(usage) > plan.minutes) return `Stops at ${count(plan.minutes)} build minutes`;
  if (plan.traffic && usage.traffic > plan.traffic) return `Stops at ${traffic(plan.traffic)} of traffic`;
}

/** The bill for a month or a year. Extra minutes are paid as they're used, so a year has twelve months of them. */
export function billOf(plan: PlanInfo, usage: Usage, period: Period): Bill {
  const minutes = minutesOf(usage);
  const seat = plan.price * PAID[period];
  const blocks = Math.ceil(Math.max(0, minutes - plan.minutes) / 1000);
  const months = period === "year" ? 12 : 1;
  const lines: BillLine[] = [
    { name: "People", how: `${count(usage.people)} × ${dollars(seat)}`, amount: usage.people * seat },
    {
      name: "Build minutes",
      how: `${count(Math.min(minutes, plan.minutes))} of ${count(plan.minutes)} included`,
      amount: 0,
    },
  ];
  if (blocks > 0 && plan.extra)
    lines.push({
      name: "Extra minutes",
      how: `${blocks} × 1,000 at ${dollars(plan.extra)}${period === "year" ? ", 12 months" : ""}`,
      amount: blocks * plan.extra * months,
    });
  lines.push({ name: "Traffic", how: `${traffic(usage.traffic)}, never billed`, amount: 0 });
  return { lines, total: lines.reduce((sum, { amount }) => sum + amount, 0) };
}

/** The plan that carries the usage for the least; Fleet carries anything. */
export function bestPlan(usage: Usage, period: Period): PlanInfo {
  return PLANS.filter((plan) => !tooSmall(plan, usage)).reduce((best, plan) =>
    billOf(plan, usage, period).total < billOf(best, usage, period).total ? plan : best,
  );
}
