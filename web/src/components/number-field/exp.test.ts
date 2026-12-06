import { describe, expect, it } from "vitest";
import { bumpExp, cleanExpText, formatExp, formatPlain, parseExp } from "./exp";

describe("formatPlain", () => {
  it("writes a rate out in full", () => {
    expect(formatPlain(1e-4)).toBe("0.0001");
    expect(formatPlain(1.5e-5)).toBe("0.000015");
  });
});

describe("cleanExpText", () => {
  it("keeps a number with its e-notation", () => {
    expect(cleanExpText("1.5e-5", 0)).toBe("1.5e-5");
    expect(cleanExpText("2E+3", 0)).toBe("2e+3");
  });
  it("drops what can't be part of one", () => {
    expect(cleanExpText("1a.2.3", 0)).toBe("1.23");
    expect(cleanExpText("e5", 0)).toBe("5");
    expect(cleanExpText("-1", 0)).toBe("1");
    expect(cleanExpText("-1", -5)).toBe("-1");
  });
});

describe("parseExp", () => {
  it("reads plain numbers and e-notation", () => {
    expect(parseExp("0.0001")).toBe(0.0001);
    expect(parseExp("1.5e-5")).toBe(1.5e-5);
    expect(parseExp("2E-4")).toBe(2e-4);
    expect(parseExp("0,5")).toBe(0.5);
  });
  it("gives null for anything else", () => {
    expect(parseExp("")).toBeNull();
    expect(parseExp("1e")).toBeNull();
    expect(parseExp("abc")).toBeNull();
  });
});

describe("formatExp", () => {
  it("writes rates in e-notation", () => {
    expect(formatExp(0.0001)).toBe("1e-4");
    expect(formatExp(0.00015)).toBe("1.5e-4");
  });
  it("says nothing for 0 and from 1 up", () => {
    expect(formatExp(0)).toBeNull();
    expect(formatExp(1)).toBeNull();
  });
});

describe("bumpExp", () => {
  it("steps the leading digit at its own power", () => {
    expect(bumpExp(2e-4, 1, 0, 1)).toBe(3e-4);
    expect(bumpExp(1e-4, -1, 0, 1)).toBe(9e-5);
    expect(bumpExp(9e-5, 1, 0, 1)).toBe(1e-4);
  });
  it("goes to the next whole digit from between two", () => {
    expect(bumpExp(1.5e-4, 1, 0, 1)).toBe(2e-4);
    expect(bumpExp(1.5e-4, -1, 0, 1)).toBe(1e-4);
  });
  it("multiplies or divides by ten with big, inside the range", () => {
    expect(bumpExp(1e-4, 1, 0, 1, true)).toBe(1e-3);
    expect(bumpExp(1e-4, -1, 0, 1, true)).toBe(1e-5);
    expect(bumpExp(0.5, 1, 0, 1, true)).toBe(1);
  });
  it("starts from the smallest rate at zero", () => {
    expect(bumpExp(0, 1, 0, 1)).toBe(1e-6);
    expect(bumpExp(0, -1, 0, 1)).toBe(0);
  });
});
