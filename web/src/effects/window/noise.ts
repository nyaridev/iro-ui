// The shaders' noise (`glsl.ts`) worked out in script, number for number: for what flies off a window to start where the
// shader breaks it.

// ── Private helpers ───────────────────────
/** Two even random numbers for a whole-number place. */
function random(x: number, y: number): [number, number] {
  let a = (Math.imul(x, 1664525) + 1013904223) >>> 0;
  let b = (Math.imul(y, 1664525) + 1013904223) >>> 0;
  for (let i = 0; i < 2; i++) {
    a = (a + Math.imul(b, 1664525)) >>> 0;
    b = (b + Math.imul(a, 1664525)) >>> 0;
    a = (a ^ (a >>> 16)) >>> 0;
    b = (b ^ (b >>> 16)) >>> 0;
  }
  return [(a >>> 8) / 16777216, (b >>> 8) / 16777216];
}

// ── Public API ────────────────────────────
/** Smooth gradient noise, about -1 to 1. */
export function noise(x: number, y: number): number {
  const [i, j] = [Math.floor(x), Math.floor(y)];
  const [fx, fy] = [x - i, y - j];
  const ease = (t: number) => t * t * t * (t * (t * 6 - 15) + 10);
  const slope = (dx: number, dy: number) => {
    const [gx, gy] = random(i + dx, j + dy);
    return (gx * 2 - 1) * (fx - dx) + (gy * 2 - 1) * (fy - dy);
  };
  const [u, v] = [ease(fx), ease(fy)];
  const top = slope(0, 0) + (slope(1, 0) - slope(0, 0)) * u;
  const bottom = slope(0, 1) + (slope(1, 1) - slope(0, 1)) * u;
  return 1.4 * (top + (bottom - top) * v);
}
