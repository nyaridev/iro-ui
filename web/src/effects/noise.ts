// The noise every shader is made of: gradient noise from whole-number hashing, so it's the same on every graphics
// card.

/** `random(cell)` gives two numbers from 0 to 1; `noise(p)` and `fbm(p, octaves)` run about -1 to 1. */
export const NOISE = `
/** Two even random numbers for a whole-number place. */
vec2 random(ivec2 cell) {
  uvec2 v = uvec2(cell) * 1664525u + 1013904223u;
  v.x += v.y * 1664525u;
  v.y += v.x * 1664525u;
  v ^= v >> 16u;
  v.x += v.y * 1664525u;
  v.y += v.x * 1664525u;
  v ^= v >> 16u;
  return vec2(v >> 8u) / 16777216.0;
}

/** Smooth gradient noise, about -1 to 1. */
float noise(vec2 p) {
  ivec2 i = ivec2(floor(p));
  vec2 f = fract(p);
  vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  float a = dot(random(i) * 2.0 - 1.0, f);
  float b = dot(random(i + ivec2(1, 0)) * 2.0 - 1.0, f - vec2(1.0, 0.0));
  float c = dot(random(i + ivec2(0, 1)) * 2.0 - 1.0, f - vec2(0.0, 1.0));
  float d = dot(random(i + ivec2(1, 1)) * 2.0 - 1.0, f - vec2(1.0, 1.0));
  return 1.4 * mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

/** Noise with finer noise on it, each octave turned so no direction shows. About -1 to 1. */
float fbm(vec2 p, int octaves) {
  float sum = 0.0;
  float share = 0.5;
  for (int i = 0; i < octaves; i++) {
    sum += share * noise(p);
    p = mat2(1.6, 1.2, -1.2, 1.6) * p + 17.3;
    share *= 0.5;
  }
  return sum;
}`;
