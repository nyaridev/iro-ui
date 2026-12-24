// Template data: Training. Three runs of one LoRA on photos of the harbor, their loss and learning rate worked out step by
// step, and what each checkpoint's samples look like. The numbers are made up but behave as a trainer's do.

// ── Dependencies ──────────────────────────
import type { HarborHour, PhotoEdit } from "../harborPhoto";

// ── Types ─────────────────────────────────
export type Points = [step: number, value: number][];

export interface Run {
  id: string;
  name: string;
  about: string;
  optimizer: string;
  rate: string;
  rank: string;
  /** Where it stopped; the newest is still going. */
  stopped: number;
  loss: Points;
  learning: Points;
  /** Average loss per epoch on the training photos and on the eight kept aside. */
  train: number[];
  held: number[];
}

// ── Constants ─────────────────────────────
export const STEPS = 2000;
/** 40 photos, 10 repeats each, 2 at a time. */
export const PER_EPOCH = 200;
export const EPOCHS = STEPS / PER_EPOCH;
/** Steps between two logged values. */
export const EVERY = 10;
/** Steps a second. */
export const SPEED = 1.42;
export const CHECKPOINTS = [400, 800, 1200, 1600, 2000];
const WARMUP = 100;
const CYCLES = 3;

export const PROMPTS: { text: string; hour: HarborHour }[] = [
  { text: "hrbr lighthouse, night, beam over the water", hour: "night" },
  { text: "hrbr sailboat at dusk, warm light", hour: "dusk" },
  { text: "hrbr storm coming in, gray sea", hour: "storm" },
];

// ── Private helpers ───────────────────────
/** The same scattered numbers every time, -1 to 1. */
const scatter = (n: number) => {
  const x = Math.sin(n * 78.233) * 43758.5453;
  return (x - Math.floor(x)) * 2 - 1;
};

const logged = (upTo: number, valueAt: (step: number) => number): Points =>
  Array.from({ length: upTo / EVERY }, (_, index) => {
    const step = (index + 1) * EVERY;
    return [step, valueAt(step)];
  });

/** Warm up, then a cosine that restarts: kohya_ss's `cosine_with_restarts`. */
const cosine = (peak: number) => (step: number) => {
  if (step < WARMUP) return (peak * step) / WARMUP;
  const at = ((step - WARMUP) / (STEPS - WARMUP)) * CYCLES;
  return Math.max(peak * 0.01, peak * 0.5 * (1 + Math.cos(Math.PI * (at % 1))));
};

const epochs = (valueAt: (epoch: number) => number) => Array.from({ length: EPOCHS }, (_, index) => valueAt(index + 1));
const round = (value: number) => Math.round(value * 10_000) / 10_000;

// ── Public API ────────────────────────────
export const RUNS: Run[] = [
  {
    id: "v3",
    name: "harbor-v3",
    about: "Lower rate, captions fixed",
    optimizer: "AdamW8bit",
    rate: "1e-4",
    rank: "32 / 16",
    stopped: 1480,
    loss: logged(STEPS, (step) => round(0.078 + 0.095 * Math.exp(-step / 420) + scatter(step) * 0.026)),
    learning: logged(STEPS, cosine(1e-4)),
    train: epochs((epoch) => round(0.079 + 0.075 * Math.exp(-epoch / 2.3))),
    held: epochs((epoch) => round(0.086 + 0.074 * Math.exp(-epoch / 2.4) + scatter(epoch) * 0.0012)),
  },
  {
    id: "v2",
    name: "harbor-v2",
    about: "Rank 64, same rate as v1",
    optimizer: "AdamW8bit",
    rate: "3e-4",
    rank: "64 / 32",
    stopped: STEPS,
    loss: logged(STEPS, (step) => round(0.084 + 0.09 * Math.exp(-step / 300) + scatter(step + 7) * 0.028)),
    learning: logged(STEPS, cosine(3e-4)),
    train: epochs((epoch) => round(0.074 + 0.07 * Math.exp(-epoch / 1.6) - epoch * 0.0011)),
    held: epochs((epoch) => round(0.092 + 0.066 * Math.exp(-epoch / 1.5) + Math.max(0, epoch - 5) * 0.0042)),
  },
  {
    id: "v1",
    name: "harbor-v1",
    about: "Rate too high, stopped",
    optimizer: "Lion",
    rate: "1e-3",
    rank: "32 / 32",
    stopped: 900,
    loss: logged(900, (step) =>
      round(0.1 + 0.08 * Math.exp(-step / 160) + Math.max(0, step - 480) ** 1.7 * 3.4e-6 + scatter(step + 13) * 0.034),
    ),
    learning: logged(900, cosine(1e-3)),
    train: epochs((epoch) => round(0.112 + 0.05 * Math.exp(-epoch) + Math.max(0, epoch - 2) * 0.02)),
    held: epochs((epoch) => round(0.124 + 0.05 * Math.exp(-epoch) + Math.max(0, epoch - 2) * 0.03)),
  },
];

/** A run's average as TensorBoard smooths it: each value pulls the line a little, `smoothing` holds it back. */
export function smoothed(points: Points, smoothing: number): number[] {
  let last = 0;
  return points.map(([, value], index) => {
    last = last * smoothing + (1 - smoothing) * value;
    return round(last / (1 - smoothing ** (index + 1)));
  });
}

/** How a checkpoint draws a prompt: mush at first, too strong when the rate was too high. */
export function sampleLook(step: number, run: Run): PhotoEdit {
  const learned = Math.min(1, step / 1400);
  const burnt = run.id === "v1" ? step / 500 : run.id === "v2" ? Math.max(0, step - 1200) / 1200 : 0;
  return {
    blur: Math.round(40 * (1 - learned) ** 1.6),
    exposure: Math.round((1 - learned) * 30),
    contrast: Math.round(burnt * 70 - (1 - learned) * 45),
    color: Math.round(burnt * 90 - (1 - learned) * 55),
    warmth: Math.round(burnt * 40),
    crop: { x: 96, y: 36, w: 344, h: 258 },
  };
}
