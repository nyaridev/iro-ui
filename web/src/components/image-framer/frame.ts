// How a picture meets a canvas of another size: cropped to fill it, fitted inside it (the rest filled) or stretched to
// it, with a zoom and a position. The frame is kept as fractions, never pixels, so it holds when either size changes.

// ── Types ─────────────────────────────────
export type ImageFrameResize = "crop" | "fit" | "stretch";

export interface ImageFrame {
  resize: ImageFrameResize;
  /** On top of the scale that fills (crop) or fits (fit) the canvas, 1 to 4; stretch ignores it. */
  zoom: number;
  /** Where the picture sits in the room it has to move: -1 is one edge, 0 centered, 1 the other. */
  x: number;
  y: number;
}

export interface FrameSize {
  width: number;
  height: number;
}

/** The scaled picture on the canvas, in canvas pixels (it may reach past the edges). */
export interface FramePlacement extends FrameSize {
  left: number;
  top: number;
}

// ── Constants ─────────────────────────────
export const MAX_ZOOM = 4;

// ── Public API ────────────────────────────
/** Where the scaled picture sits on the canvas. */
export function framePlacement(image: FrameSize, canvas: FrameSize, frame: ImageFrame): FramePlacement {
  if (frame.resize === "stretch") return { left: 0, top: 0, ...canvas };
  const pick = frame.resize === "fit" ? Math.min : Math.max;
  const scale = pick(canvas.width / image.width, canvas.height / image.height) * frame.zoom;
  const width = image.width * scale;
  const height = image.height * scale;
  return {
    left: (canvas.width - width) / 2 + (frame.x * Math.abs(canvas.width - width)) / 2,
    top: (canvas.height - height) / 2 + (frame.y * Math.abs(canvas.height - height)) / 2,
    width,
    height,
  };
}

/** The room the picture has to move, in canvas pixels per axis (0: it can't move that way). */
export function frameRoom(image: FrameSize, canvas: FrameSize, frame: ImageFrame): FrameSize {
  const p = framePlacement(image, canvas, frame);
  return { width: Math.abs(canvas.width - p.width) / 2, height: Math.abs(canvas.height - p.height) / 2 };
}
