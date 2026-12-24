// Ripple: a drop falls on the window (its center, or `from`: a button, a click) and rings of water spread across it. The
// water is worked out, not drawn: each wavelength runs at its own speed, so fine ripples hurry ahead of the long ones.
// It bends the picture, focuses the light into bright lines and glints from the top left, while the window washes away
// under it from the drop outward and leaves a thin film. Opening, the window wells up from the drop. Smooth motion makes
// shallower ripples and plays quicker.

// ── Dependencies ──────────────────────────
import { type RippleOptions, spotOf } from "../options";
import { transition } from "./state";
import { shaded } from "./surface";

// ── Constants ─────────────────────────────
/** How many places out from the drop the water is worked out at, and from how many wavelengths. */
const PLACES = 256;
const WAVES = 40;
/** How far past the farthest corner the front runs, so the last ripples leave too. */
const PAST = 1.35;
/** A smaller drop follows the first: how much later, and how strong. */
const SECOND = { after: 0.17, strength: 0.7 };

const WATER = `
/** The water's height and slope from the drop outward, two places in each, \`apart\` pixels from the next. */
uniform vec4 water[${PLACES / 2}];
uniform vec2 drop;
uniform float apart, depth, shine, front, clear, edge, wet, closing;

/** Toward the light: the top left, and halfway from there to you. */
const vec3 LIGHT = vec3(-0.55, -0.6, 0.58);
const vec3 HALFWAY = vec3(-0.31, -0.338, 0.889);

vec2 place(int i) { vec4 two = water[i / 2]; return i % 2 == 0 ? two.xy : two.zw; }
vec2 waterAt(float r) {
  float at = clamp(r / apart, 0.0, ${PLACES - 2}.0);
  int i = int(at);
  return mix(place(i), place(i + 1), at - float(i));
}

vec4 effect(vec2 px) {
  vec2 d = px - drop;
  float r = length(d);
  vec2 way = d / max(r, 0.001);
  // No ring is quite round.
  float far = r + 5.0 * sat(r / 60.0) * noise(px / 70.0 + seed);
  vec2 here = waterAt(far);
  float curve = (waterAt(far + 2.0).y - waterAt(max(far - 2.0, 0.0)).y) * 0.25 + here.y / max(far, 8.0);

  // Behind the front, the window washes away along an uneven edge that the waves carry to and fro.
  float ragged = far + 22.0 * fbm(px / 46.0 + seed, 3) + 9.0 * here.x;
  float outside = smoothstep(clear, edge, ragged);
  float shown = closing > 0.5 ? outside : 1.0 - outside;
  vec4 color = picture(px - way * here.y * depth) * shown;

  float inside = 1.0 - smoothstep(-1.0, 0.5, edgeOf(px));
  if (inside <= 0.0) return color;
  // Where the window is gone, a film of water is left.
  float film = mix(0.05, 0.075, dark) * wet * (1.0 - shown) * inside * smoothstep(front * 1.02, front * 0.7, far) * (1.0 + 0.6 * here.x);
  color = over(color, vec4(accent * film, film));
  float body = max(color.a, 0.45 * wet * (1.0 - shown) * inside * sat(abs(here.y) * 3.0));

  // Lit by how it's sloped, and by the light its curves gather below them.
  vec3 normal = normalize(vec3(-way * here.y * 0.85, 1.0));
  float facing = dot(normal, LIGHT) / LIGHT.z;
  color.rgb *= mix(1.0, clamp(facing, 0.35, 1.5), mix(0.4, 0.55, dark) * shine);
  float gathered = clamp(1.0 / max(1.0 + curve * 13.0, 0.3), 0.0, 2.6) - 1.0;
  color.rgb *= 1.0 + 0.42 * shine * gathered;
  float toward = max(dot(normal, HALFWAY), 0.0);
  // Still water shines back evenly: only what the waves add is seen.
  float glint = pow(toward, 60.0) * 1.1 + 0.3 * max(pow(toward, 9.0) - pow(HALFWAY.z, 9.0), 0.0);
  color.rgb += vec3(0.95, 0.98, 1.0) * glint * shine * body;
  color.a = max(color.a, min(glint * shine * body, 1.0));
  return color;
}`;

// ── Private helpers ───────────────────────
const clamp = (n: number) => Math.min(1, Math.max(0, n));
const smooth = (a: number, b: number, t: number) => {
  const x = clamp((t - a) / (b - a));
  return x * x * (3 - 2 * x);
};

/** How high a round wave stands `x` radians from its center: the Bessel function J₀ (Abramowitz & Stegun 9.4). */
function round(x: number): number {
  if (x < 3) {
    const y = (x / 3) ** 2;
    return 1 + y * (-2.2499997 + y * (1.2656208 + y * (-0.3163866 + y * (0.0444479 - y * 0.0039444))));
  }
  const y = 3 / x;
  const high = 0.79788456 + y * (-0.00000077 + y * (-0.0055274 + y * (-0.00009512 + y * 0.00137237)));
  const turn = x - 0.78539816 + y * (-0.04166397 + y * (-0.00003954 + y * (0.00262573 - y * 0.00054125)));
  return (high * Math.cos(turn)) / Math.sqrt(x);
}

/** The water a drop leaves, out to `reach`: `at(time)` gives its height and slope at every place, the front being
 *  `PAST` times as far as the reach at 1. */
function pool(reach: number) {
  const length = Math.min(62, Math.max(24, reach * 0.12));
  const wave = (Math.PI * 2) / length;
  const apart = (reach + 60) / (PLACES - 2);
  // Around the main wavelength, longer and shorter ones: gravity carries the long, tension the short.
  const waves = Array.from({ length: WAVES }, (_, i) => {
    const q = 0.3 + (2.4 * i) / (WAVES - 1);
    return {
      strength: Math.exp(-(((q - 1) / 0.45) ** 2)) * q,
      speed: PAST * reach * wave * Math.sqrt((q + q ** 3) / 2),
      dies: 0.55 * q * q,
      high: Float32Array.from({ length: PLACES }, (_, place) => round(q * wave * apart * place)),
    };
  });
  const whole = waves.reduce((sum, { strength }) => sum + strength, 0);
  const high = new Float32Array(PLACES);
  const list = new Array<number>(PLACES * 2).fill(0);
  return {
    apart,
    at: (time: number, strength: number) => {
      high.fill(0);
      for (const one of waves) {
        const left = (time: number) => (time > 0 ? Math.cos(one.speed * time) * Math.exp(-one.dies * time) : 0);
        const landed = SECOND.strength * smooth(0, 0.06, time - SECOND.after);
        const now = (one.strength / whole) * (left(time) + landed * left(time - SECOND.after));
        for (let i = 0; i < PLACES; i++) high[i] += now * one.high[i];
      }
      for (let i = 0; i < PLACES; i++) {
        // Rings thin out as they widen; here they keep more of their height than water's do, to reach the corners.
        const kept = 2.6 * strength * (1 + (apart * i) / length) ** 0.42;
        const slope = (high[Math.min(i + 1, PLACES - 1)] - high[Math.max(i - 1, 0)]) / (2 * apart * wave);
        list[i * 2] = high[i] * kept;
        list[i * 2 + 1] = slope * kept;
      }
      return list;
    },
  };
}

/** Plays the ripple on `node`; closing washes it away from the drop, opening wells it up from there. */
function play(node: HTMLElement, full: boolean, speed: number, opening: boolean, options: RippleOptions) {
  const { offsetWidth: width, offsetHeight: height } = node;
  const box = node.getBoundingClientRect();
  const spot = spotOf(options.from, box);
  const x = clamp((spot.x - box.left) / box.width) * width;
  const y = clamp((spot.y - box.top) / box.height) * height;
  const reach = Math.hypot(Math.max(x, width - x), Math.max(y, height - y));
  const { apart, at } = pool(reach);
  return shaded(node, {
    glsl: WATER,
    room: { top: 40, right: 40, bottom: 40, left: 40 },
    duration: (full ? 1350 : 850) / speed,
    opening,
    full,
    draw: (t) => {
      const time = t * (1.2 - 0.2 * t);
      const front = PAST * reach * time;
      const calm = smooth(0, 0.05, t) * (1 - t) ** 0.5;
      return {
        water: at(time, calm * (full ? 1 : 0.5)),
        drop: [x, y],
        apart,
        depth: full ? 12 : 10,
        shine: (full ? 1 : 0.7) * (1 - smooth(0.8, 1, t)),
        front,
        // The edge it washes away along is gone past the corners by the end, however ragged.
        clear: front * (0.2 + 0.7 * t * t) - 14 * (1 - t),
        edge: front * (0.75 + 0.25 * t) + 12,
        wet: smooth(0, 0.15, t) * (1 - smooth(0.6, 1, t)),
        closing: opening ? 0 : 1,
      };
    },
  });
}

// ── Public API ────────────────────────────
/** Drops water on `node` at `options.from` (its center by default): ripples spread and wash it away; it stays
 *  hidden (`opacity: 0`) until an open effect. */
export function closeRipple(node: HTMLElement, options: RippleOptions = {}): Promise<void> {
  return transition(node, "close", options, (full, speed) => play(node, full, speed, false, options));
}

/** Brings a hidden `node` back from a drop at `options.from`: it wells up as the ripples spread. Shown elements are
 *  left as they are. */
export function openRipple(node: HTMLElement, options: RippleOptions = {}): Promise<void> {
  return transition(node, "open", options, (full, speed) => play(node, full, speed, true, options));
}
