import { describe, expect, it } from "vitest";
import { needsLarge } from "./useSharp";

describe("needsLarge", () => {
  const small = { width: 450, height: 600 };

  it("asks for the large picture when the box is wider or taller in device pixels", () => {
    expect(needsLarge({ width: 500, height: 300 }, 1, small)).toBe(true);
    expect(needsLarge({ width: 200, height: 700 }, 1, small)).toBe(true);
    expect(needsLarge({ width: 300, height: 400 }, 2, small)).toBe(true);
  });

  it("keeps the small one when it already has enough pixels", () => {
    expect(needsLarge({ width: 450, height: 600 }, 1, small)).toBe(false);
    expect(needsLarge({ width: 128, height: 160 }, 2, small)).toBe(false);
  });
});
