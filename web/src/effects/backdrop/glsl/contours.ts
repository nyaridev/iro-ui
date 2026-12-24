// The contour lines layer: a living elevation map, cut from stacked paper. A slowly shifting terrain is drawn as
// hairline contours, every fifth one bolder, in the first color (the accent), turning toward the second in the valleys
// and the third on the peaks; each step up is a shade fuller and drops a soft shadow on the one below. Lines thin out
// where they'd crowd together.

// ── Dependencies ──────────────────────────
import type { Layer } from "./layer";

// ── Public API ────────────────────────────
/** Settings: `density` (how many lines), `scale` (how large the hills are), `width` (how thick the lines are). */
export const CONTOURS: Layer = {
  colors: ["var(--iro-accent)", "var(--iro-glow-2)", "var(--iro-glow-3)"],
  settings: { density: [1, 0.3, 3], scale: [1, 0.3, 4], width: [1, 0.3, 4] },
  glsl: `
vec4 contours(vec2 px, vec2 size) {
  vec2 p = px / (250.0 * contours_scale);
  float t = contours_time * 0.012;
  vec2 warp = vec2(noise(p * 0.7 + vec2(t, 0.0)), noise(p * 0.7 + vec2(3.1, -t)));
  float h = fbm(p + warp * 0.45 + vec2(-t * 0.5, t * 0.3), 4);
  float levels = (h + 1.0) * 17.0 * contours_density;
  // Distance to the nearest contour, in canvas pixels.
  float spacing = max(length(vec2(dFdx(levels), dFdy(levels))), 1e-4);
  float step_ = fract(levels);
  float dist = min(step_, 1.0 - step_) / spacing;
  float major = 1.0 - step(0.5, mod(floor(levels + 0.5), 5.0));
  float width = mix(0.45, 0.85, major) * contours_width * scale;
  float line = 1.0 - smoothstep(width - 0.6, width + 0.6, dist);
  // On a hilltop too flat to have one, a line would be a blot.
  line *= smoothstep(0.0015, 0.006, spacing * scale);
  // Where lines crowd under about three pixels apart, each would shimmer; they blend into the tone they'd average to
  // instead, so none drops out.
  float crowd = smoothstep(0.3, 0.6, spacing);
  line = mix(line, min(2.0 * width * spacing, 1.0), crowd);
  float glow = exp(-dist * dist / (24.0 * scale * scale)) * major * dark * 0.12 * (1.0 - crowd);

  vec3 tint = mix(contours_c1, contours_c2, (1.0 - smoothstep(-0.35, 0.0, h)) * 0.6);
  tint = mix(tint, contours_c3, smoothstep(0.12, 0.45, h) * 0.55);
  float a = min(line * mix(0.24, 0.55, mix(major, 0.2, crowd)) + glow, 1.0);
  vec4 color = vec4(mix(tint, vec3(1.0), dark * 0.15) * a, a);

  // Each sheet of the stack: a little fuller the higher it is, in the shadow of the next at its uphill side.
  float sheet = floor(levels) / (17.0 * contours_density) - 1.0;
  float wash = smoothstep(-0.4, 0.55, sheet) * mix(0.09, 0.13, dark);
  float shadow = exp(-(1.0 - step_) / spacing / (5.0 * scale)) * mix(0.07, 0.3, dark) * (1.0 - crowd)
    * smoothstep(0.004, 0.012, spacing * scale);
  vec4 stack = over(vec4(0.0, 0.0, 0.0, shadow), vec4(tint * wash, wash));
  return over(color, stack);
}`,
};
