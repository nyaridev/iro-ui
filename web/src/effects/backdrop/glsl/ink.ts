// The ink wash layer: ink on wet paper, in three washes laid one over another. Where the paper is wet an edge
// bleeds away softly; where it has dried the pigment gathers in a dark line. In each wash the ink pools and thins, and
// settles in the paper's grain; a fainter wash of the second color runs beside them. The ink is the text color touched
// with the first color: dark ink on light backgrounds, pale mist on dark.

// ── Dependencies ──────────────────────────
import { GLOWS, type Layer } from "./layer";

// ── Public API ────────────────────────────
/** Settings: `scale` (how large the pools are), `coverage` (how much of the backdrop the ink covers, 0 to 1). */
export const INK: Layer = {
  colors: GLOWS,
  settings: { scale: [1, 0.3, 3], coverage: [0.5, 0, 1] },
  glsl: `
vec4 ink(vec2 px, vec2 size) {
  vec2 p = px / max(size.x, size.y) * 2.0 / ink_scale;
  float t = ink_time * 0.018;
  float fibers = 0.6 * noise(px / vec2(9.0, 4.0)) + 0.4 * noise(px / 2.7 + 5.0);
  float grain = 0.6 * noise(px / 2.1 + 9.0) + 0.4 * noise(px / 6.5 + 2.0);
  // The waterline breathes, so pools spread and draw back.
  float waterline = mix(0.34, -0.3, ink_coverage) + 0.03 * sin(ink_time * 0.06);
  float clear = 1.0;
  float side = 0.0;
  for (int i = 0; i < 3; i++) {
    float layer = float(i);
    vec2 at = p * (1.0 + 0.35 * layer) + layer * 7.7;
    vec2 q = vec2(fbm(at + vec2(0.0, t), 2), fbm(at + vec2(5.2, 1.3) - t, 2));
    float f = fbm(at + 1.5 * q + vec2(1.7, 9.2) + 0.4 * t, 4);
    float wet = smoothstep(-0.25, 0.35, noise(at * 1.4 + 4.0 + 0.6 * q));
    // The ink creeps along fibers, further where it's wet.
    float deep = f + mix(0.018, 0.05, wet) * fibers - waterline - 0.13 * layer;
    float body = smoothstep(0.0, mix(0.02, 0.24, wet), deep);
    // Deeper in a pool the pigment thins out again, as a wash does.
    float wash = body * (0.5 - 0.24 * smoothstep(0.08, 0.4, deep));
    float dry = (1.0 - wet) * exp(-pow((deep - 0.018) / 0.02, 2.0)) * 0.5;
    float bloom = 0.16 * wet * body * smoothstep(0.05, 0.4, q.x + 0.4 * f);
    float density = (wash + dry + bloom) * (1.0 + 0.4 * grain) * mix(0.62, 0.46, dark);
    clear *= 1.0 - sat(density);
    if (i == 0) side = smoothstep(0.02, 0.35, q.y) * (1.0 - body) * mix(0.2, 0.16, dark) * (1.0 + 0.4 * grain);
  }
  float a = 1.0 - clear;
  vec3 pigment = mix(fg, ink_c1, 0.28);
  return over(vec4(pigment * a, a), vec4(ink_c2 * side, side));
}`,
};
