// Reveal: the window opens from its center like a drop of liquid glass spreading out. The drop's edge wobbles, bends the
// picture behind it as a lens does and splits its colors, light gathers along its rim, and just behind the rim the
// picture's lights and darks are turned around; inside, it sways and settles. Closing draws it back in, quicker. Smooth
// motion plays a calmer version.

// ── Dependencies ──────────────────────────
import type { EffectOptions } from "../options";
import { transition } from "./state";
import { shaded, type Uniforms } from "./surface";

// ── Constants ─────────────────────────────
const DROP = `
/** How far out the drop reaches, how large the picture is, how far it sways, and how much of it all shows. */
uniform float radius, scale, sway, shown;
/** All 0 to 1: how bright its rim is, how turned around the picture is behind it, how uneven its edge is. */
uniform float glow, flip, wobble;
uniform float clock;

vec4 effect(vec2 px) {
  vec2 c = (px - size * 0.5) / scale;
  float r = length(c);
  vec2 way = c / max(r, 0.001);
  // Its edge pulls to and fro, as a drop's does.
  float uneven = 0.1 * noise(way * 0.9 + vec2(clock * 1.4, seed)) + 0.028 * noise(way * 2.1 - vec2(clock * 2.2, seed));
  float edge = radius + min(radius, 260.0) * wobble * uneven;
  float deep = edge - r;
  float inside = sat(deep * scale + 0.5);

  // The window's own edges hold still: only what's in it bends.
  float own = edgeOf(size * 0.5 + c);
  float loose = 1.0 - smoothstep(-46.0, -2.0, own);

  // Round toward its rim like a lens, with a few ripples running in from it.
  float wide = clamp(edge * 0.55, 8.0, 74.0);
  float up = 1.0 - sat(deep / wide);
  float bend = glow * loose * (46.0 * (1.0 - sqrt(max(1.0 - up * up, 0.0))) + 5.0 * sin(deep / 7.5) * exp(-max(deep, 0.0) / 42.0));
  vec2 p = c / 92.0 + seed;
  vec2 moved = sway * loose * vec2(fbm(p + vec2(clock * 0.9, 0.0), 2), fbm(p + vec2(7.3, clock * 0.8), 2));
  vec2 at = size * 0.5 + c + moved;
  vec4 color = picture(at - way * bend);
  if (glow > 0.0) {
    color.r = picture(at - way * bend * 1.16).r;
    color.b = picture(at - way * bend * 0.84).b;
    color.rgb = min(color.rgb, color.a);
  }

  // Lights and darks turned around, each hue staying itself, in a band behind the rim.
  float band = 0.62 * flip * smoothstep(34.0, 6.0, deep) * loose;
  float light = dot(color.rgb, vec3(0.213, 0.715, 0.072));
  color.rgb = clamp(mix(color.rgb, color.rgb + color.a - 2.0 * light, band), 0.0, color.a);
  color *= inside;

  // Its rim: light gathers in a thin line, more where it faces the light and across from there.
  float window = 1.0 - smoothstep(-6.0, 6.0, own);
  float side = dot(way, vec2(-0.6, -0.8));
  float faces = 0.45 + 0.55 * pow(abs(side), 3.0);
  float thin = exp(-pow((deep - 2.0) / 1.5, 2.0));
  float halo = deep > 0.0 ? exp(-deep / 11.0) : exp(deep / 7.0);
  float bright = glow * window;
  // On a light window the halo is a tint; on a dark one, light.
  float tint = (1.0 - dark) * 0.42 * halo * bright;
  color = over(vec4(accent * tint, tint), color);
  vec3 shine = accent * 0.6 * halo * dark + mix(spark, vec3(1.0), 0.45) * thin * faces;
  // A soft spot of light on the glass itself.
  shine += vec3(0.9, 0.95, 1.0) * 0.22 * pow(max(side, 0.0), 6.0) * smoothstep(0.1, 0.55, up) * inside;
  return lit(color, shine * bright) * shown;
}`;

// ── Private helpers ───────────────────────
const clamp = (n: number) => Math.min(1, Math.max(0, n));
const smooth = (a: number, b: number, t: number) => {
  const x = clamp((t - a) / (b - a));
  return x * x * (3 - 2 * x);
};

/** A damped spring from 0 to 1: overshoots a little, then settles. */
function spring(t: number): number {
  if (t >= 1) return 1;
  const damping = 0.5;
  const w = Math.log(250) / damping;
  const wd = w * Math.sqrt(1 - damping * damping);
  const decay = Math.exp(-damping * w * t);
  return 1 - decay * (Math.cos(wd * t) + ((damping * w) / wd) * Math.sin(wd * t));
}

/** Opening, `t` of the way, to a drop that covers it at `most`. */
function out(t: number, most: number, full: boolean): Uniforms {
  const there = 1 - (1 - t) ** 3.4;
  return {
    radius: most * there,
    scale: full ? 0.92 + 0.08 * spring(t) : 0.97 + 0.03 * there,
    sway: (full ? 62 : 24) * (1 - t) ** 2.2,
    shown: clamp(t * 14),
    glow: 1 - smooth(0.45, 0.95, t),
    flip: full ? 1 - smooth(0.12, 0.5, t) : 0,
    wobble: (full ? 1 : 0.45) * (1 - smooth(0.3, 0.9, t)),
  };
}

/** Closing. */
function back(t: number, most: number, full: boolean): Uniforms {
  return {
    radius: most * (1 - t ** 2.2),
    scale: 1 - 0.06 * t,
    sway: (full ? 40 : 16) * t,
    shown: 1 - smooth(0.88, 1, t),
    glow: smooth(0, 0.3, t),
    flip: full ? smooth(0.2, 0.7, t) : 0,
    wobble: (full ? 1 : 0.45) * smooth(0, 0.4, t),
  };
}

function play(node: HTMLElement, full: boolean, speed: number, opening: boolean) {
  const most = Math.hypot(node.offsetWidth / 2, node.offsetHeight / 2) + 24;
  const duration = opening ? (full ? 780 : 460) : full ? 300 : 220;
  return shaded(node, {
    glsl: DROP,
    room: { top: 40, right: 40, bottom: 40, left: 40 },
    duration: duration / speed,
    opening,
    full,
    draw: (t) => ({ ...(opening ? out : back)(t, most, full), clock: (t * duration) / 1000 }),
  });
}

// ── Public API ────────────────────────────
/** Opens a hidden `node` from its center. Shown elements are left as they are. */
export function openReveal(node: HTMLElement, options: EffectOptions = {}): Promise<void> {
  return transition(node, "open", options, (full, speed) => play(node, full, speed, true));
}

/** Closes `node` into its center; it stays hidden (`opacity: 0`) until an open effect. */
export function closeReveal(node: HTMLElement, options: EffectOptions = {}): Promise<void> {
  return transition(node, "close", options, (full, speed) => play(node, full, speed, false));
}
