import { expect, test } from "vitest";
import { addDays, daysBetween, monthGrid, monthOf, pickableAfterKey, pickDay, shiftDay, tabDay } from "./calendar";

test("day math crosses months and years", () => {
  expect(addDays("2026-12-30", 3)).toBe("2027-01-02");
  expect(daysBetween("2026-11-08", "2026-11-01")).toBe(-7);
});

test("monthGrid: six Monday-first weeks around the month", () => {
  const grid = monthGrid({ year: 2026, month: 10 });
  expect(grid).toHaveLength(42);
  // 1 November 2026 is a Sunday, so the grid starts on Monday 26 October.
  expect(grid[0]).toBe("2026-10-26");
  expect(grid[6]).toBe("2026-11-01");
});

test("shiftDay keeps the day, or the month's last day", () => {
  expect(shiftDay("2026-01-31", 1)).toBe("2026-02-28");
  expect(shiftDay("2026-03-15", -1)).toBe("2026-02-15");
});

test("keys go past days that can't be picked, as far as there's one that can", () => {
  const weekend = (day: string) => [0, 6].includes(new Date(`${day}T00:00:00Z`).getUTCDay());
  const from = (key: string, day: string) =>
    pickableAfterKey(key, `2026-11-${day}`, { earliest: "2026-11-03", latest: "2026-11-27", disabled: weekend });
  expect(from("ArrowRight", "13")).toBe("2026-11-16");
  expect(from("ArrowLeft", "16")).toBe("2026-11-13");
  expect(from("End", "12")).toBe("2026-11-13");
  expect(from("ArrowRight", "27")).toBe("2026-11-27");
  expect(from("PageUp", "12")).toBe("2026-11-03");
  expect(from("a", "12")).toBeNull();
});

test("tabDay: a month without the focused day still has a stop", () => {
  const view = monthOf("2026-12-01");
  expect(tabDay(view, "2026-12-09", () => false)).toBe("2026-12-09");
  expect(tabDay(view, "2026-10-05", (day) => day < "2026-12-03")).toBe("2026-12-03");
});

test("pickDay: start, end in either order, then start again", () => {
  const started = pickDay({ from: "", to: "" }, "2026-11-10");
  expect(started).toEqual({ from: "2026-11-10", to: "" });
  expect(pickDay(started, "2026-11-03")).toEqual({ from: "2026-11-03", to: "2026-11-10" });
  expect(pickDay({ from: "2026-11-03", to: "2026-11-10" }, "2026-11-20")).toEqual({ from: "2026-11-20", to: "" });
});
