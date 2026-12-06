import { describe, expect, it } from "vitest";
import { FIT, MAX_ZOOM, wheelStep, zoomAt } from "./zoom";

describe("zoomAt", () => {
  it("zooms in around the pointer, keeping that point still", () => {
    const view = zoomAt(FIT, -347, 100, 50); // exp(0.694) ≈ 2×
    expect(view.scale).toBeCloseTo(2, 2);
    expect((100 - view.x) / view.scale).toBeCloseTo(100, 5);
    expect((50 - view.y) / view.scale).toBeCloseTo(50, 5);
  });

  it("stops at 8× and snaps back to fit at 1×", () => {
    expect(zoomAt({ scale: 7, x: 0, y: 0 }, -5000, 0, 0).scale).toBe(MAX_ZOOM);
    expect(zoomAt({ scale: 1.2, x: 30, y: -10 }, 5000, 0, 0)).toEqual(FIT);
  });
});

describe("wheelStep", () => {
  it("steps one picture per mouse notch, however big", () => {
    expect(wheelStep(120, false, 0)).toEqual({ dir: 1, carry: 0 });
    expect(wheelStep(-900, false, 40)).toEqual({ dir: -1, carry: 0 });
    expect(wheelStep(3, true, 0)).toEqual({ dir: 1, carry: 0 });
  });

  it("adds a trackpad's small steps up to one picture per 100 px", () => {
    let state = wheelStep(30, false, 0);
    expect(state).toEqual({ dir: 0, carry: 30 });
    state = wheelStep(40, false, state.carry);
    expect(state).toEqual({ dir: 0, carry: 70 });
    expect(wheelStep(40, false, state.carry)).toEqual({ dir: 1, carry: 0 });
  });

  it("ignores a turn with no movement", () => {
    expect(wheelStep(0, false, 20)).toEqual({ dir: 0, carry: 20 });
  });
});
