// CRT: a window switching off like an old tube screen, and back on. Its glass bulges, its phosphor dots and scan beams
// show and its colors lose their aim; then the picture collapses into a line that gets brighter as it gets thinner, the
// line pulls into a dot, and what was on the screen glows on for a moment. On: a dot sparks, stretches into a line, the
// picture rolls open from it and settles with a wobble. Smooth motion plays it calmer and shorter.

// ── Dependencies ──────────────────────────
import type { CrtOptions } from "../options";
import { transition } from "./state";
import { shaded, type Uniforms } from "./surface";

// ── Constants ─────────────────────────────
const TUBE = `
uniform vec3 beam;
/** How much of its width and height the picture has left. */
uniform vec2 left;
/** All 0 to 1: how much it looks like a tube, how overexposed it is, how much of the picture shows, how brightly what
 *  was there glows on, and how unsteady it is. */
uniform float tube, burn, shown, ghost, shaky;
/** The bright line: half its length, half its height, and how bright. */
uniform vec3 line;
uniform float clock;

float bright(vec3 rgb) { return dot(rgb, vec3(0.2126, 0.7152, 0.0722)); }

vec4 effect(vec2 px) {
  vec2 half_ = size * 0.5;
  vec2 c = px - half_;
  // The glass bulges toward you.
  vec2 n = c / half_;
  vec2 bulged = c * (1.0 + tube * 0.05 * n.yx * n.yx);
  vec2 at = bulged / left;

  // Rows slip sideways as the tube loses its hold on them.
  float slip = shaky * (3.5 * noise(vec2(at.y / 7.0, clock * 38.0)) + 9.0 * noise(vec2(at.y / 60.0, clock * 11.0 + 7.0)));
  at.x += slip * full;
  at += half_;

  // Red and blue land beside green, more so toward the edges.
  vec2 off = (at - half_) / half_ * tube * (1.1 + 5.0 * shaky);
  vec4 color = picture(at);
  if (tube > 0.0) {
    // Past the picture's edge there's no other place to land.
    vec4 red = picture(at + off);
    vec4 blue = picture(at - off);
    color.r = red.r + color.r * (1.0 - red.a);
    color.b = blue.b + color.b * (1.0 - blue.a);
  }
  float inside = 1.0 - smoothstep(-0.5, 0.5, edgeOf(at));
  // Its shadow goes: there's only the tube now.
  color *= mix(1.0 - sat(tube * 3.0), 1.0, inside);
  color.rgb = min(color.rgb, color.a);

  // Phosphor: triads of red, green and blue, with the scan beam's rows across them.
  vec3 triad = 0.74 + 0.26 * cos(2.0 * PI * (bulged.x / 3.0 - vec3(0.0, 1.0, 2.0) / 3.0));
  float rows = 0.76 + 0.24 * cos(2.0 * PI * bulged.y / 3.0);
  // Bright phosphor blooms over the gaps between them.
  float mesh = tube * mix(0.55, 1.0, full) * mix(1.0, 0.3, bright(color.rgb));
  color.rgb *= mix(vec3(1.0), triad * rows * 1.62, mesh);
  // Darker into the corners of the glass.
  color.rgb *= 1.0 - tube * 0.3 * sat(dot(n * n, n * n) * 0.5);

  // The same light on fewer rows: it burns out toward the beam's color.
  float light = bright(color.rgb);
  color.rgb = mix(color.rgb, light * mix(vec3(1.0), beam, 0.35), 0.55 * burn) * (1.0 + 2.2 * burn);
  color.rgb += burn * burn * mix(vec3(1.0), beam, 0.45) * mix(0.3, 0.55, dark) * color.a;
  color = vec4(min(color.rgb, color.a), color.a) * shown;

  // What was on the screen glows on in the phosphor, softer every moment.
  if (ghost > 0.0) {
    vec4 was = picture(bulged + half_, 1.0);
    float glass = 1.0 - smoothstep(-0.5, 0.5, edgeOf(bulged + half_));
    float still = ghost * glass * mix(0.2, 0.05 + 0.75 * bright(was.rgb), dark) * rows;
    color = over(color, vec4(beam * still, still));
  }

  if (line.z <= 0.0) return color;
  // The line, its bloom, and the flare a lens draws along it.
  vec2 q = vec2(max(abs(c.x) - line.x, 0.0), max(abs(c.y) - line.y, 0.0));
  float far = length(q);
  float core = exp(-far * far / 1.6);
  float bloom = 0.62 * exp(-far / 5.0) + 0.3 * exp(-far / 20.0);
  float flare = 0.5 * exp(-abs(c.y) / 1.5) * exp(-q.x / 46.0);
  vec3 glow = beam * (bloom + flare) + mix(vec3(1.0), beam, 0.12) * core;
  // It's all gone before the canvas ends.
  glow *= line.z * smoothstep(0.0, 24.0, 70.0 - max(edgeOf(px), 0.0));
  return lit(color, glow);
}`;

// ── Private helpers ───────────────────────
const clamp = (n: number) => Math.min(1, Math.max(0, n));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const part = (a: number, b: number, t: number) => clamp((t - a) / (b - a));
const smooth = (a: number, b: number, t: number) => {
  const x = part(a, b, t);
  return x * x * (3 - 2 * x);
};
const easeOut = (t: number) => 1 - (1 - t) ** 3;
/** Past 1 a little, then back: the picture's roll open. */
const overshoot = (t: number) => 1 + 2.2 * (t - 1) ** 3 + 1.2 * (t - 1) ** 2;

/** Switching off, `t` of the way, on a window `width` wide. */
function off(t: number, width: number, full: boolean): Uniforms {
  const flat = part(0.12, 0.44, t) ** 2.4;
  const pinch = smooth(0.45, 0.68, t);
  const wide = (1 + (full ? 0.05 : 0) * flat) * mix(1, 0.004, pinch);
  const lit = smooth(0.26, 0.44, t) * (1 - smooth(0.7, 1, t));
  return {
    left: [wide, mix(1, 0.006, flat)],
    tube: smooth(0, 0.12, t),
    burn: flat * (full ? 1 : 0.6),
    shown: 1 - part(0.46, 0.54, t),
    ghost: smooth(0.2, 0.44, t) * (1 - part(0.44, 0.98, t)) ** 2.2,
    shaky: full ? smooth(0.02, 0.2, t) * 0.5 : 0,
    line: [(width / 2) * wide * (1 - pinch) + 1.5 * pinch, mix(0.6, 1.8, pinch) * (1 - 0.6 * part(0.7, 1, t)), lit],
  };
}

/** Switching on. */
function on(t: number, width: number, full: boolean): Uniforms {
  const spark = easeOut(part(0, 0.14, t));
  const stretch = smooth(0.12, 0.34, t);
  const roll = part(0.32, 0.72, t);
  const open = full ? overshoot(roll) : easeOut(roll);
  return {
    left: [1 + (full ? 0.05 : 0) * (1 - roll), mix(0.006, 1, open)],
    tube: 1 - smooth(0.7, 1, t),
    burn: (1 - easeOut(roll)) * (full ? 1 : 0.6),
    shown: part(0.3, 0.36, t),
    ghost: 0,
    shaky: full ? 0.9 * (1 - part(0.4, 0.92, t)) ** 2 : 0,
    line: [mix(1.5, width / 2, stretch), mix(1.8, 0.6, stretch) * spark, spark * (1 - smooth(0.34, 0.5, t))],
  };
}

function play(node: HTMLElement, full: boolean, speed: number, opening: boolean, options: CrtOptions) {
  const { offsetWidth: width } = node;
  const duration = full ? (opening ? 760 : 720) : 460;
  return shaded(node, {
    glsl: TUBE,
    room: { top: 70, right: 70, bottom: 70, left: 70 },
    duration: duration / speed,
    opening,
    full,
    colors: { beam: options.color ?? "var(--iro-spark)" },
    draw: (t) => ({ ...(opening ? on : off)(t, width, full), clock: (t * duration) / 1000 }),
  });
}

// ── Public API ────────────────────────────
/** Switches `node` off into a line and a dot; it stays hidden (`opacity: 0`) until an open effect. */
export function closeCrt(node: HTMLElement, options: CrtOptions = {}): Promise<void> {
  return transition(node, "close", options, (full, speed) => play(node, full, speed, false, options));
}

/** Switches a hidden `node` back on: a dot, a line, then the picture rolling open. Shown elements are left as they
 *  are. */
export function openCrt(node: HTMLElement, options: CrtOptions = {}): Promise<void> {
  return transition(node, "open", options, (full, speed) => play(node, full, speed, true, options));
}
