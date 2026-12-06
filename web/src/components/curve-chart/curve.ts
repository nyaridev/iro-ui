// Curve maths for CurveChart: the moving average that smooths a noisy curve, round and log axis ticks, how values and
// steps read, and the point nearest an x.

// ── Constants ─────────────────────────────
const full = new Intl.NumberFormat("en");
const compact = new Intl.NumberFormat("en", { notation: "compact" });

// ── Private helpers ───────────────────────
/** Drops float noise like 0.30000000000000004. */
const clean = (value: number) => Number(value.toPrecision(12));

// ── Public API ────────────────────────────
/** An exponential moving average, debiased so the curve doesn't start at 0. `weight` 0 is the raw curve, 0.99 very
 * smooth (the smoothing training dashboards use). */
export function smooth(values: number[], weight: number): number[] {
  if (weight <= 0) return values;
  let last = 0;
  return values.map((value, index) => {
    last = last * weight + (1 - weight) * value;
    return last / (1 - weight ** (index + 1));
  });
}

/** About `count` round ticks from `min` to `max`: 1, 2 or 5 × 10ⁿ apart, whichever count comes closest. */
export function roundTicks(min: number, max: number, count = 5): number[] {
  if (!(max > min)) return [clean(min)];
  const want = Math.max(1, count);
  const power = 10 ** Math.floor(Math.log10((max - min) / want));
  const off = (step: number) => Math.abs((max - min) / step - want);
  const step = [1, 2, 5, 10].map((each) => each * power).reduce((best, each) => (off(each) < off(best) ? each : best));
  const ticks: number[] = [];
  for (let tick = Math.ceil(min / step) * step; tick <= max + step * 1e-9; tick += step) ticks.push(clean(tick));
  return ticks;
}

/** Ticks for a log axis (`min` > 0): powers of ten, or 1, 2 and 5 × 10ⁿ when the range spans less than two. */
export function logTicks(min: number, max: number): number[] {
  const decades: number[] = [];
  for (let power = Math.ceil(Math.log10(min)); power <= Math.floor(Math.log10(max)); power++)
    decades.push(clean(10 ** power));
  if (decades.length >= 2) return decades;
  const ticks: number[] = [];
  for (let power = Math.floor(Math.log10(min)); power <= Math.ceil(Math.log10(max)); power++)
    for (const each of [1, 2, 5]) {
      const tick = clean(each * 10 ** power);
      if (tick >= min && tick <= max) ticks.push(tick);
    }
  return ticks.length >= 2 ? ticks : [clean(min), clean(max)];
}

/** A value in 3 significant digits; tiny or huge ones as 1.2e-4. */
export function formatSignificant(value: number): string {
  if (value === 0) return "0";
  const size = Math.abs(value);
  if (size < 0.001 || size >= 1e6) return value.toExponential(1).replace("e+", "e");
  return String(Number(value.toPrecision(3)));
}

/** A step in full under 10,000 (1,250), compact above (12K). */
export const formatStep = (step: number) => (step < 10_000 ? full : compact).format(step);

/** The index in `xs` (ascending) closest to `x`; -1 for an empty list. */
export function nearestIndex(xs: number[], x: number): number {
  if (!xs.length) return -1;
  let low = 0;
  let high = xs.length - 1;
  while (high - low > 1) {
    const middle = (low + high) >> 1;
    if (xs[middle] <= x) low = middle;
    else high = middle;
  }
  return Math.abs(xs[high] - x) < Math.abs(xs[low] - x) ? high : low;
}
