// Ink bleed: water lands on the window as on a print. A wet front creeps out along the paper's fibers with pigment
// gathering at its edge; behind it the print runs, its colors each at their own speed, and settles into the paper's
// grain, then it washes out in pools that keep a darker rim to the last. Opening plays it backwards: pools spread and
// join, and the picture draws back up sharp. Smooth motion bleeds less and plays quicker.

// ── Dependencies ──────────────────────────
import type { InkBleedOptions } from "../options";
import { transition } from "./state";
import { shaded } from "./surface";

// ── Constants ─────────────────────────────
const INK = `
uniform vec3 ink;
/** How far through it is, how far the print runs in pixels, how much ink it takes on, and how strong its rims are. */
uniform float t, runs, dyed, rims;

/** When the wet front gets to a place: from where each drop lands, along the fibers. */
float arrives(vec2 px) {
  float near = 9.0;
  for (int i = 0; i < 4; i++) {
    vec2 drop = (0.12 + 0.76 * random(ivec2(int(seed), i * 7 + 3))) * size;
    // They don't all land at once.
    near = min(near, length(px - drop) / (0.55 * length(size)) + 0.09 * float(i));
  }
  float fibers = 0.5 * noise(vec2(px.x / 5.0, px.y / 17.0)) + 0.5 * noise(px / 3.0 + 31.0);
  return max(near + 0.26 * fbm(px / 60.0 + seed, 4) + 0.035 * fibers, 0.0);
}

vec4 effect(vec2 px) {
  vec2 p = px / 78.0 + seed;
  // Noise bent by noise: it swirls and fingers as pigment does in water.
  vec2 bend = vec2(fbm(p, 3), fbm(p + 5.2, 3));
  float streak = noise(vec2(px.x / 13.0 + 3.0 * bend.x, px.y / 120.0 + seed));
  float pools = fbm(p * 0.9 + 1.7 * bend, 4);

  float since = t * 1.75 - 0.72 * arrives(px);
  float wet = sat(since);
  float far = wet * wet * runs;
  // It runs down, further in streaks, and spreads to the sides.
  vec2 run = vec2(42.0 * bend.x + 5.0 * streak, -(20.0 + 46.0 * max(streak + 0.35, 0.0)) + 26.0 * bend.y) * far;
  float soft = log2(1.0 + 3.0 * wet * runs);
  // The pigments part: some hold to the paper, some go with the water.
  vec4 color = picture(px + run, soft);
  vec4 slow = picture(px + run * 0.72, soft);
  vec4 quick = picture(px + run * 1.3, soft);
  // Past the window's edge there's no paper for them to be on.
  float solid = color.a;
  color.r = slow.r * solid + color.r * (1.0 - slow.a);
  color.b = quick.b * solid + color.b * (1.0 - quick.a);

  // They settle in the paper's grain, and the whole takes on the ink.
  float grain = 0.5 * noise(px / 1.7) + 0.5 * noise(px / 4.3 + 11.0);
  color.rgb = mix(color.rgb, ink * color.a, wet * dyed * (1.0 + 0.9 * grain));

  // The front's edge, feathered on its wet side.
  float line = smoothstep(0.0, 0.012, since) * exp(-max(since, 0.0) * 26.0);
  color.rgb = mix(color.rgb, ink * color.a, 0.75 * line * rims * color.a);

  // It washes out where it's been wet longest and the paper holds least.
  float level = mix(-0.55, 0.42, 1.0 - pow(1.0 - between(0.3, 1.0, t), 1.6));
  float held = pools + 0.3 * (1.0 - wet) + 0.05 * grain - level;
  float keep = smoothstep(-0.02, 0.035, held);
  float rim = exp(-max(held, 0.0) * 15.0) * wet;
  color.rgb = mix(color.rgb, ink * color.a, sat(rim * rims));
  // Past the rim a pale stain stays a moment longer.
  float stain = 0.22 * smoothstep(-0.17, 0.0, held) * wet * rims;
  color = color * keep + vec4(ink, 1.0) * color.a * stain * (1.0 - keep);
  return color * (1.0 - smoothstep(0.88, 1.0, t));
}`;

// ── Private helpers ───────────────────────
const clamp = (n: number) => Math.min(1, Math.max(0, n));
const smooth = (a: number, b: number, t: number) => {
  const x = clamp((t - a) / (b - a));
  return x * x * (3 - 2 * x);
};

/** Plays the bleed on `node`; `opening` brings it back. */
function play(node: HTMLElement, full: boolean, speed: number, opening: boolean, options: InkBleedOptions) {
  return shaded(node, {
    glsl: INK,
    room: { top: 40, right: 40, bottom: 40, left: 40 },
    duration: (full ? 1350 : 850) / speed,
    opening,
    full,
    // Dark ink on light looks; on dark ones a dye of the accent, so the window doesn't go milky.
    colors: {
      ink:
        options.color ??
        "light-dark(color-mix(in oklab, var(--iro-fg) 80%, var(--iro-accent)), color-mix(in oklab, var(--iro-accent) 72%, var(--iro-bg)))",
    },
    draw: (progress) => {
      const t = opening ? 1 - progress : progress;
      return {
        t,
        runs: full ? 1 : 0.45,
        dyed: full ? 0.34 : 0.24,
        rims: smooth(0, 0.06, t) * (1 - smooth(0.88, 1, t)) * (full ? 0.85 : 0.6),
      };
    },
  });
}

// ── Public API ────────────────────────────
/** Lets `node` run like wet ink and wash away in pools; it stays hidden (`opacity: 0`) until an open effect. */
export function closeInkBleed(node: HTMLElement, options: InkBleedOptions = {}): Promise<void> {
  return transition(node, "close", options, (full, speed) => play(node, full, speed, false, options));
}

/** Brings a hidden `node` back: wet pools spread and join, and the picture draws back up sharp. Shown elements are
 *  left as they are. */
export function openInkBleed(node: HTMLElement, options: InkBleedOptions = {}): Promise<void> {
  return transition(node, "open", options, (full, speed) => play(node, full, speed, true, options));
}
