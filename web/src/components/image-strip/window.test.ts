import { describe, expect, it } from "vitest";
import { scrollFor, tileRange } from "./window";

const STEP = 70; // a 64 px tile and its 6 px gap

describe("tileRange", () => {
  it("draws the tiles in view and eight more each side", () => {
    expect(tileRange(30, 0, 350, STEP)).toEqual([0, 12]);
    expect(tileRange(30, 700, 350, STEP)).toEqual([2, 22]);
    expect(tileRange(30, 1700, 350, STEP)).toEqual([16, 29]);
  });

  it("stays small for any count, and far jumps draw only the new place", () => {
    const [first, last] = tileRange(5000, 4000 * STEP, 350, STEP) ?? [0, 0];
    expect([first, last]).toEqual([3992, 4012]);
    expect(last - first).toBeLessThan(25);
  });

  it("draws nothing without tiles, and every tile when they all fit", () => {
    expect(tileRange(0, 0, 350, STEP)).toBeNull();
    expect(tileRange(4, 0, 400, 50)).toEqual([0, 3]);
  });
});

describe("scrollFor", () => {
  const max = 30 * STEP - 6 - 350;

  it("leaves a tile in view where it is", () => {
    expect(scrollFor(2, 30, 0, 350, STEP, max)).toBeNull();
  });

  it("lines a tile past the right edge up on the right, the last all the way", () => {
    expect(scrollFor(7, 30, 0, 350, STEP, max)).toBe(8 * STEP - 350);
    expect(scrollFor(29, 30, 0, 350, STEP, max)).toBe(max);
  });

  it("lines a tile before the left edge up on the left, and wraps back to the start", () => {
    expect(scrollFor(3, 30, 400, 350, STEP, max)).toBe(3 * STEP);
    expect(scrollFor(0, 30, max, 350, STEP, max)).toBe(0);
  });
});
