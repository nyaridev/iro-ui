// What the drawn pictures are made of: scattered numbers that never change, gradients, jagged ridges, pines and soft
// blurs, all as SVG text. The gallery's photos, the music player's sleeves and the review's film share them.

// ── Types ─────────────────────────────────
export type Point = readonly [x: number, y: number];
/** A gradient's colors: evenly spread, or each with its place from 0 to 1. */
export type Stops = readonly (string | readonly [color: string, at: number, opacity?: number])[];

// ── Public API ────────────────────────────
/** The same scattered number for the same seed, 0 to 1. */
export const scatter = (seed: number) => {
  const x = Math.sin(seed * 91.7 + 4.1) * 47453.5;
  return x - Math.floor(x);
};

/** Short numbers keep the drawings' addresses short. */
export const round = (value: number) => Math.round(value * 10) / 10;

/** Draws `count` things in a row and joins them. */
export const repeat = (count: number, draw: (index: number) => string) =>
  Array.from({ length: count }, (_, n) => draw(n)).join("");

const stopsOf = (stops: Stops) =>
  stops
    .map((stop, n) => {
      const [color, at, opacity] = typeof stop === "string" ? [stop, n / (stops.length - 1)] : stop;
      return `<stop offset="${at}" stop-color="${color}"${opacity === undefined ? "" : ` stop-opacity="${opacity}"`}/>`;
    })
    .join("");

/** A gradient from top to bottom, or along `line` (x1 y1 x2 y2, 0 to 1). */
export const linear = (id: string, stops: Stops, [x1, y1, x2, y2] = [0, 0, 0, 1]) =>
  `<linearGradient id="${id}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">${stopsOf(stops)}</linearGradient>`;

/** A gradient from the middle out. */
export const radial = (id: string, stops: Stops) => `<radialGradient id="${id}">${stopsOf(stops)}</radialGradient>`;

/** A blur filter: what's out of focus. */
export const blur = (id: string, size: number) =>
  `<filter id="${id}" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="${size}"/></filter>`;

/** The skyline through some peaks and valleys, broken up like rock, as path steps. */
export function skyline(points: readonly Point[], rough: number, seed: number): string {
  const steps: string[] = [];
  points.forEach(([x, y], n) => {
    const next = points[n + 1];
    steps.push(`L${x} ${y}`);
    if (!next) return;
    const count = Math.max(1, Math.round(Math.abs(next[0] - x) / 9));
    for (let step = 1; step < count; step++) {
      const at = step / count;
      const jag = (scatter(seed + n * 31 + step) - 0.5) * rough;
      steps.push(`L${round(x + (next[0] - x) * at)} ${round(y + (next[1] - y) * at + jag)}`);
    }
  });
  return steps.join("");
}

/** A mountain range: its lit face, and the shaded side of each peak. Peaks and valleys take turns, a peak second. */
export function range(
  points: readonly Point[],
  floor: number,
  lit: string,
  shade: string,
  rough: number,
  seed: number,
) {
  const start = points[0][0];
  const shades = points
    .map(([x, y], n) => {
      const valley = points[n + 1];
      if (n % 2 === 0 || !valley) return "";
      const back = repeat(4, (step) => {
        const at = (4 - step) / 5;
        return `L${round(x + (scatter(seed + n * 7 + step) - 0.35) * 46 * at)} ${round(y + (floor - y) * at)}`;
      });
      // From the valley the shade runs back under its peak: the next peak's lit face comes down in front of it.
      const foot: Point = [round(x + (valley[0] - x) * 0.35), floor];
      return `<path fill="${shade}" d="M${x} ${y}${skyline([[x, y], valley, foot], rough, seed + n * 31)}H${x}${back}z"/>`;
    })
    .join("");
  return `<path fill="${lit}" d="M${start} ${floor}${skyline(points, rough, seed)}V${floor}z"/>${shades}`;
}

/** A pine standing on (x, y), as a path's steps. */
export function pine(x: number, y: number, height: number, seed = 1): string {
  const tiers = 5;
  const side = (way: 1 | -1) =>
    Array.from({ length: tiers }, (_, n) => {
      const tier = way === 1 ? n : tiers - 1 - n;
      const out = height * (0.07 + tier * 0.043) * (0.85 + scatter(seed + tier + way) * 0.3);
      const at = y - height * (1 - (tier + 1) / (tiers + 0.35));
      const inner = `${round(x + way * out * 0.45)} ${round(at - height * 0.035)}`;
      const outer = `${round(x + way * out)} ${round(at)}`;
      return way === 1 ? `L${outer}L${inner}` : `L${inner}L${outer}`;
    }).join("");
  return `M${round(x)} ${round(y - height)}${side(1)}V${round(y)}h${round(-height * 0.03)}${side(-1)}z`;
}

/** A row of pines from one x to another along a slope. */
export function pines(from: Point, to: Point, count: number, height: number, seed: number): string {
  return repeat(count, (n) => {
    const at = n / Math.max(1, count - 1);
    const x = from[0] + (to[0] - from[0]) * at + (scatter(seed + n) - 0.5) * 10;
    const y = from[1] + (to[1] - from[1]) * at + scatter(seed + n + 50) * 5;
    return pine(x, y, height * (0.65 + scatter(seed + n + 90) * 0.6), seed + n);
  });
}

/** An SVG text as an image address. */
export const imageOf = (view: readonly number[], body: string, scale = 1) =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${view.join(" ")}" width="${view[2] * scale}" height="${view[3] * scale}">${body}</svg>`,
  )}`;
