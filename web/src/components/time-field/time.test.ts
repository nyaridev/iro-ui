import { expect, test } from "vitest";
import { allows, partOf, withPart } from "./time";

test("partOf: each part, with and without seconds", () => {
  expect(["hour", "minute", "second", "half"].map((unit) => partOf("14:05:30", unit as "hour"))).toEqual([
    14, 5, 30, 1,
  ]);
  expect(partOf("09:30", "second")).toBe(0);
});

test("allows: limits count, and may run past midnight", () => {
  expect(allows("18:00", "08:00", "18:00")).toBe(true);
  expect(allows("18:01", "08:00", "18:00")).toBe(false);
  expect(allows("23:30", "22:00", "06:00")).toBe(true);
  expect(allows("12:00", "22:00", "06:00")).toBe(false);
});

test("withPart: changes one part and keeps the rest", () => {
  expect(withPart("09:30", "hour", 14)).toBe("14:30:00");
  expect(withPart("14:05:30", "minute", 59)).toBe("14:59:30");
  expect(withPart("12:15", "half", 0)).toBe("00:15:00");
  expect(withPart("00:15", "half", 1)).toBe("12:15:00");
  expect(withPart("", "hour", 7)).toBe("07:00:00");
});

test("withPart: stops at a limit, and is null when no allowed time has the part", () => {
  expect(withPart("09:30", "hour", 18, "08:00", "18:00")).toBe("18:00:00");
  expect(withPart("09:30", "hour", 19, "08:00", "18:00")).toBeNull();
  expect(withPart("18:00", "minute", 1, "08:00", "18:00")).toBeNull();
  expect(withPart("07:00", "half", 1, "06:00", "13:30")).toBe("13:30:00");
  expect(withPart("23:45", "hour", 6, "22:00", "06:00")).toBe("06:00:00");
});
