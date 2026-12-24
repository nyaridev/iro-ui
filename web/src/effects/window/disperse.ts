// Disperse: a gust takes the window apart. It lights up along a ragged front that crosses it against the wind, and what
// the front reaches comes loose as grains, tens of thousands of them, each still in the window's own colors: they lift
// off, swirl, shrink and fade downwind. Opening blows them back into place. Smooth motion lets them drift only a little.

// ── Dependencies ──────────────────────────
import { NOISE } from "../noise";
import type { EffectOptions } from "../options";
import { HEAD, MAIN, VERTEX } from "./glsl";
import { transition } from "./state";
import { played } from "./surface";

// ── Constants ─────────────────────────────
/** A grain's size in CSS pixels, and the most there are: on a larger window they're larger. */
const GRAIN = 2.5;
const MOST = 60000;

/** What both programs know of a grain: `t` runs 0–1, `cell` is a grain's size. */
const GRAINS = `
uniform float t, cell;
/** How long a grain flies, of the whole. */
const float LIFE = 0.44;
/** When the front reaches a grain: the side the wind blows to goes first. */
float taken(ivec2 grain) {
  vec2 p = (vec2(grain) + 0.5) * cell;
  vec2 at = p / size;
  float way = 0.82 * (1.0 - at.x) + 0.18 * at.y;
  float ragged = 0.5 + 0.8 * fbm(p / 90.0 + seed, 3);
  return (1.0 - LIFE) * clamp(0.02 + 0.76 * way + 0.2 * ragged + 0.05 * random(grain).x, 0.0, 1.0);
}`;

/** The part of the window that's still whole. */
const REST = `${GRAINS}
vec4 effect(vec2 px) {
  vec4 own = picture(px);
  // The window's shadow goes with it.
  if (edgeOf(px) > 0.5) return own * (1.0 - smoothstep(0.0, 0.35, t));
  float left = taken(ivec2(floor(px / cell))) - t;
  if (left <= 0.0) return vec4(0.0);
  // It glows just before it goes.
  float heat = exp(-left / 0.016) * step(0.0001, t) * mix(0.4, 0.62, dark);
  vec3 light = mix(accent, spark, 0.5 + 0.5 * noise(px / 38.0));
  return vec4(mix(own.rgb, light * own.a, heat), own.a);
}`;

const FLYING = `#version 300 es
precision highp float;
precision highp int;
uniform vec2 size, canvasFrom, canvasSize;
uniform float seed, full;
uniform float columns;
flat out vec2 from;
flat out vec4 look;
out vec2 at;
${NOISE}
${GRAINS}
void main() {
  ivec2 grain = ivec2(gl_InstanceID % int(columns), gl_InstanceID / int(columns));
  vec2 h = random(grain + 4096);
  float age = (t - taken(grain)) / (LIFE * mix(0.7, 1.0, h.x));
  gl_Position = vec4(2.0, 2.0, 0.0, 1.0);
  if (age <= 0.0 || age >= 1.0) return;
  from = (vec2(grain) + 0.5) * cell;
  float far = mix(0.4, 1.0, full);
  // The gust carries it up and away, faster and faster; eddies toss it, wide slow ones and small quick ones.
  vec2 way = vec2(1.0, -0.42) * 300.0 * pow(age, 1.8) * mix(0.55, 1.3, h.y);
  vec2 wide = from / 110.0 + vec2(-1.6 * t, 0.9 * t) + seed;
  vec2 small = from / 26.0 + vec2(-3.0 * t, 1.4 * t) + seed;
  way += vec2(noise(wide), noise(wide + 37.0)) * 130.0 * pow(age, 1.3);
  way += vec2(noise(small), noise(small + 37.0)) * 34.0 * age;
  // One in forty comes toward you.
  float near = step(0.975, h.x);
  float half_ = cell * 0.5 * mix(1.0, mix(0.62, 1.6, near), smoothstep(0.0, 0.5, age));
  look = vec4(smoothstep(0.0, 0.2, age), 1.0 - smoothstep(0.45, 1.0, age), h.y, smoothstep(0.0, 0.35, age));
  at = vec2(float(gl_VertexID % 2), float(gl_VertexID / 2)) * 2.0 - 1.0;
  vec2 place = (from + way * far + at * half_ - canvasFrom) / canvasSize * 2.0 - 1.0;
  gl_Position = vec4(place.x, -place.y, 0.0, 1.0);
}`;

/** `look`: how round it is, how solid, which of the two lights it has, and how much of it. */
const GRAIN_COLOR = `
uniform float cell;
flat in vec2 from;
flat in vec4 look;
in vec2 at;
void main() {
  // A grain starts as its own piece of the window and ends as a dot of its color.
  vec4 own = picture(from + at * cell * 0.5 * (1.0 - look.x));
  float dot_ = 1.0 - smoothstep(0.55, 1.0, length(at));
  own *= mix(1.0, dot_, look.x) * look.y;
  vec3 light = mix(accent, spark, look.z);
  own.rgb = mix(own.rgb, light * own.a, look.w * mix(0.5, 0.72, dark));
  fragColor = own;
}`;

// ── Private helpers ───────────────────────
/** Blows `node` away, or back together. */
function play(node: HTMLElement, full: boolean, speed: number, opening: boolean) {
  const { offsetWidth: width, offsetHeight: height } = node;
  const cell = Math.max(GRAIN, Math.sqrt((width * height) / MOST));
  const columns = Math.ceil(width / cell);
  const count = columns * Math.ceil(height / cell);
  return played(node, {
    shaders: [
      [VERTEX, HEAD + REST + MAIN],
      [FLYING, HEAD + GRAIN_COLOR],
    ],
    room: { top: 220, right: 380, bottom: 80, left: 60 },
    duration: (opening ? (full ? 1250 : 720) : full ? 1400 : 800) / speed,
    opening,
    full,
    start: ({ gl, shaders: [rest, flying], cover }) => {
      // The grains are worked out from their number alone.
      const none = gl.createVertexArray();
      return (progress) => {
        // The last grains are too faint to open with: it starts a little before them.
        const t = opening ? 0.88 * (1 - progress) : progress;
        rest.use({ t, cell });
        cover();
        flying.use({ t, cell, columns });
        gl.bindVertexArray(none);
        gl.enable(gl.BLEND);
        gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
        gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, count);
        gl.disable(gl.BLEND);
        gl.bindVertexArray(null);
      };
    },
  });
}

// ── Public API ────────────────────────────
/** Blows `node` away as grains of its own colors; it stays hidden (`opacity: 0`) until an open effect. */
export function closeDisperse(node: HTMLElement, options: EffectOptions = {}): Promise<void> {
  return transition(node, "close", options, (full, speed) => play(node, full, speed, false));
}

/** Blows a hidden `node` back together. Shown elements are left as they are. */
export function openDisperse(node: HTMLElement, options: EffectOptions = {}): Promise<void> {
  return transition(node, "open", options, (full, speed) => play(node, full, speed, true));
}
