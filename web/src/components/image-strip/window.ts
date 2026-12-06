// The image strip's sums: which tiles to draw for a scroll position, and where to scroll to bring one into view. Each
// tile takes `step` pixels (its width and the gap after it), the way BlomboUI's virtualizer measured them.

// ── Constants ─────────────────────────────
/** Pixels between tiles. */
export const GAP = 6;
/** Tiles drawn past each end of the view. */
export const OVERSCAN = 8;

// ── Public API ────────────────────────────
/** The first and last tile to draw (both drawn), or null when there are none. */
export function tileRange(count: number, scroll: number, view: number, step: number): [number, number] | null {
  if (count <= 0) return null;
  const first = Math.min(Math.max(Math.floor(scroll / step), 0), count - 1);
  const last = Math.min(Math.max(Math.ceil((scroll + view) / step) - 1, first), count - 1);
  return [Math.max(first - OVERSCAN, 0), Math.min(last + OVERSCAN, count - 1)];
}

/**
 * Where to scroll so tile `index` shows, or null when it already does: past the right edge it lines up on the right
 * (the last tile scrolls all the way), before the left edge on the left. `max` is the furthest it can scroll.
 */
export function scrollFor(index: number, count: number, scroll: number, view: number, step: number, max: number) {
  const start = index * step;
  const end = start + step;
  const clamp = (to: number) => Math.min(Math.max(to, 0), Math.max(max, 0));
  if (end >= scroll + view) return index === count - 1 ? clamp(max) : clamp(end - view);
  if (start <= scroll) return clamp(start);
  return null;
}
