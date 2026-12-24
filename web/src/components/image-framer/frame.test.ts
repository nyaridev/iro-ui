import { describe, expect, it } from "vitest";
import { framePlacement, frameRoom, type ImageFrame } from "./frame";

const frame = (f: Partial<ImageFrame> = {}): ImageFrame => ({ resize: "crop", zoom: 1, x: 0, y: 0, ...f });
const SQUARE = { width: 1000, height: 1000 };
const TALL = { width: 832, height: 1216 };

describe("framing a picture on a canvas", () => {
  it("crops to fill, centered, by default", () => {
    expect(framePlacement(SQUARE, TALL, frame())).toEqual({ left: -192, top: 0, width: 1216, height: 1216 });
    expect(frameRoom(SQUARE, TALL, frame())).toEqual({ width: 192, height: 0 });
  });

  it("moves within the room it has and zooms in", () => {
    // x -1 moves the picture left: its right side shows.
    expect(framePlacement(SQUARE, TALL, frame({ x: -1 })).left).toBe(-384);
    expect(framePlacement(SQUARE, TALL, frame({ x: 1 })).left).toBe(0);
    const zoomed = framePlacement(SQUARE, TALL, frame({ zoom: 2 }));
    expect(zoomed.width).toBe(2432);
    expect(frameRoom(SQUARE, TALL, frame({ zoom: 2 }))).toEqual({ width: 800, height: 608 });
  });

  it("fits inside, leaving the rest to the canvas", () => {
    expect(framePlacement(SQUARE, TALL, frame({ resize: "fit" }))).toEqual({
      left: 0,
      top: 192,
      width: 832,
      height: 832,
    });
    expect(framePlacement(SQUARE, TALL, frame({ resize: "fit", y: -1 })).top).toBe(0);
  });

  it("stretches to the canvas whatever the zoom and position", () => {
    expect(framePlacement(SQUARE, TALL, frame({ resize: "stretch", zoom: 3, x: 1 }))).toEqual({
      left: 0,
      top: 0,
      ...TALL,
    });
    expect(frameRoom(SQUARE, TALL, frame({ resize: "stretch" }))).toEqual({ width: 0, height: 0 });
  });
});
