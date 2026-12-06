// The curve maths: the debiased moving average, round and log ticks, value and step text, the nearest point.

import { describe, expect, test } from "vitest";
import { formatSignificant, formatStep, logTicks, nearestIndex, roundTicks, smooth } from "./curve";

describe("smooth", () => {
  test("0 keeps the values, and the average starts at the first value", () => {
    expect(smooth([1, 2, 3], 0)).toEqual([1, 2, 3]);
    const smoothed = smooth([4, 4, 4, 8], 0.5);
    expect(smoothed[0]).toBeCloseTo(4);
    expect(smoothed[2]).toBeCloseTo(4);
    expect(smoothed[3]).toBeGreaterThan(4);
    expect(smoothed[3]).toBeLessThan(8);
  });
});

describe("ticks", () => {
  test("round ticks land on 1, 2 or 5 × 10ⁿ inside the range", () => {
    expect(roundTicks(0, 3000, 3)).toEqual([0, 1000, 2000, 3000]);
    expect(roundTicks(0.012, 0.19, 3)).toEqual([0.05, 0.1, 0.15]);
    expect(roundTicks(2, 2)).toEqual([2]);
  });

  test("log ticks are powers of ten, or 1-2-5 on a narrow range", () => {
    expect(logTicks(0.001, 2)).toEqual([0.001, 0.01, 0.1, 1]);
    expect(logTicks(0.02, 0.3)).toEqual([0.02, 0.05, 0.1, 0.2]);
    expect(logTicks(0.31, 0.39)).toEqual([0.31, 0.39]);
  });
});

describe("text", () => {
  test("values read in 3 significant digits, tiny and huge ones in e-notation", () => {
    expect(formatSignificant(0)).toBe("0");
    expect(formatSignificant(0.052219)).toBe("0.0522");
    expect(formatSignificant(0.0001)).toBe("1.0e-4");
    expect(formatSignificant(2_500_000)).toBe("2.5e6");
  });

  test("steps in full, compact from 10,000", () => {
    expect(formatStep(3000)).toBe("3,000");
    expect(formatStep(12_000)).toBe("12K");
  });

  test("the nearest point", () => {
    expect(nearestIndex([], 4)).toBe(-1);
    expect(nearestIndex([0, 10, 20], 14)).toBe(1);
    expect(nearestIndex([0, 10, 20], 16)).toBe(2);
    expect(nearestIndex([0, 10, 20], -5)).toBe(0);
  });
});
