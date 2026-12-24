// What every window effect's shader starts with: the window's picture, the look's colors, easing and noise.

// ── Dependencies ──────────────────────────
import { NOISE } from "../noise";

// ── Public API ────────────────────────────
export const VERTEX = `#version 300 es
in vec2 position;
void main() { gl_Position = vec4(position, 0.0, 1.0); }`;

/** An effect gives `vec4 effect(vec2 px)`: the premultiplied color at `px`, in CSS pixels from the window's corner. */
export const HEAD = `#version 300 es
precision highp float;
precision highp int;
uniform sampler2D shot;
/** The window's size, and where the window and the canvas start: all in CSS pixels. */
uniform vec2 size;
uniform vec2 shotInset;
uniform vec2 shotSize;
uniform vec2 canvasFrom;
uniform vec2 canvasSize;
/** Canvas pixels per CSS pixel. */
uniform float ratio;
/** The window's corner radius. */
uniform float corner;
/** 1 on a dark look. */
uniform float dark;
/** 1 in full motion, 0 in smooth. */
uniform float full;
/** A new number every time it plays. */
uniform float seed;
uniform vec3 bg, fg, accent, spark, glow1, glow2, glow3;
out vec4 fragColor;

const float PI = 3.14159265;

float sat(float x) { return clamp(x, 0.0, 1.0); }
float between(float a, float b, float x) { return sat((x - a) / (b - a)); }

/** The window's picture at px, its shadow included; clear beyond. */
vec4 picture(vec2 px) {
  vec2 at = (px + shotInset) / shotSize;
  return texture(shot, at) * step(0.0, min(min(at.x, at.y), min(1.0 - at.x, 1.0 - at.y)));
}

/** The same from a smaller copy (0 the picture itself, 1 half its size…), for where neighbors land far apart. */
vec4 picture(vec2 px, float level) {
  vec2 at = (px + shotInset) / shotSize;
  return textureLod(shot, at, level) * step(0.0, min(min(at.x, at.y), min(1.0 - at.x, 1.0 - at.y)));
}

/** Pixels from the window's rounded edge: under zero inside. */
float edgeOf(vec2 px) {
  vec2 q = abs(px - size * 0.5) - size * 0.5 + corner;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - corner;
}

vec4 over(vec4 top, vec4 under) { return top + under * (1.0 - top.a); }

/** Light added on top: it brightens what's there, and shows on nothing as itself. */
vec4 lit(vec4 under, vec3 light) {
  return vec4(under.rgb + light, max(under.a, min(max(light.r, max(light.g, light.b)), 1.0)));
}

${NOISE}`;

export const MAIN = `
void main() {
  vec2 px = canvasFrom + vec2(gl_FragCoord.x / ratio, canvasSize.y - gl_FragCoord.y / ratio);
  vec4 color = max(effect(px), 0.0);
  color.a = min(color.a, 1.0);
  // A premultiplied color never outshines its alpha: what's brighter than white stays white.
  fragColor = vec4(min(color.rgb, color.a), color.a);
}`;
