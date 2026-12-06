// The viewer's sums: a wheel turn's zoom around the pointer, and a wheel turn beside the picture as a step through the
// pictures (ADR-0019).

// ── Constants ─────────────────────────────
export interface ZoomView {
  scale: number;
  /** Pixels the picture is moved from its place. */
  x: number;
  y: number;
}

/** Fitted: the picture at its place and size. */
export const FIT: ZoomView = { scale: 1, x: 0, y: 0 };
export const MAX_ZOOM = 8;
/** Trackpads send small pixel steps: they add up to one picture per this many pixels. */
export const TRACKPAD_STEP = 100;

// ── Public API ────────────────────────────
/** The view after a wheel turn of `deltaY` at a point `dx`, `dy` from the picture's center (1× to 8×). */
export function zoomAt(view: ZoomView, deltaY: number, dx: number, dy: number): ZoomView {
  const scale = Math.min(Math.max(view.scale * Math.exp(-deltaY * 0.002), 1), MAX_ZOOM);
  if (scale === 1) return FIT;
  // Keep the point under the pointer still.
  return {
    scale,
    x: dx - ((dx - view.x) * scale) / view.scale,
    y: dy - ((dy - view.y) * scale) / view.scale,
  };
}

/**
 * A wheel turn beside the picture: a mouse notch (lines, or 50 px and more) is one picture however fast it turns; a
 * trackpad's small steps add up in `carry`. `dir` is 0 while they haven't reached a step.
 */
export function wheelStep(delta: number, lines: boolean, carry: number): { dir: -1 | 0 | 1; carry: number } {
  if (delta === 0) return { dir: 0, carry };
  const notch = lines || Math.abs(delta) >= 50;
  if (!notch && Math.abs(carry + delta) < TRACKPAD_STEP) return { dir: 0, carry: carry + delta };
  return { dir: (notch ? delta : carry + delta) > 0 ? 1 : -1, carry: 0 };
}
