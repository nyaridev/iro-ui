// The aurora layer: up to three curtains of light across the top. Each is a long band that folds to and fro: where it
// turns, it's seen edge on, so it's brighter and its rays crowd together, as in a real one. The rays rise from a soft
// lower edge, each as tall as it is bright, leaning together with the distance; the back curtains are fainter and
// slower. Their color climbs from the second color at the edge through the first to a touch of the third.

// ── Dependencies ──────────────────────────
import { GLOWS, type Layer } from "./layer";

// ── Public API ────────────────────────────
/** Settings: `height` (how far down the curtains hang), `rays` (how streaked they are), `curtains` (1 to 3). */
export const AURORA: Layer = {
  colors: GLOWS,
  settings: { height: [1, 0.3, 2.5], rays: [1, 0, 1], curtains: [3, 1, 3] },
  glsl: `
vec4 aurora(vec2 px, vec2 size) {
  vec2 uv = px / size;
  // Wider windows show more of the sky instead of stretching it.
  float wide = 1.0 + size.x / 900.0;
  float now = aurora_time;
  vec3 light = vec3(0.0);
  float amount = 0.0;
  for (int i = 0; i < 3; i++) {
    float layer = float(i);
    if (layer >= aurora_curtains) break;
    float t = now * (0.045 - layer * 0.01);
    // Rays stand up along the field's lines, which meet far overhead.
    float x = (uv.x - 0.5) * (1.0 + (0.45 - uv.y) * 0.22) * wide * (1.0 + layer * 0.35) + layer * 3.7;
    float edge = (0.4 + layer * 0.05) * aurora_height + 0.2 * fbm(vec2(x * 0.8 + t, layer * 7.3), 3)
      + 0.045 * sin(x * 1.7 + now * 0.1 + layer * 2.0);
    // The band's folds: along it, x runs back on itself where this passes a turn.
    float turn = x * 3.4 + 3.4 * fbm(vec2(x * 0.7 - t * 1.6, layer * 3.1 + 9.0), 2) + t * 2.4;
    float fold = 0.5 / (0.24 + abs(1.0 + 1.3 * cos(turn)));
    edge += 0.03 * sin(turn);
    float along = x + 0.2 * sin(turn);
    float up = edge - uv.y;

    float ray = 0.6 * noise(vec2(along * 17.0, now * 0.11 + layer * 5.0)) + 0.4 * noise(vec2(along * 47.0, now * 0.17 + 3.0));
    ray = mix(0.62, smoothstep(-0.55, 0.6, ray), aurora_rays);
    // A soft start below, then it thins out upward, the bright rays last.
    float below = smoothstep(-mix(0.09, 0.05, ray), 0.03, up);
    float tall = aurora_height * mix(0.07, 0.3, ray) * (1.0 - layer * 0.14);
    float curtain = below * (exp(-max(up, 0.0) / tall) + 0.16 * exp(-max(up, 0.0) / (tall * 2.4)));
    float glow = curtain * (0.2 + 0.8 * ray) * fold * (1.0 - layer * 0.28);

    // The colors climb with the curtain, so taller curtains keep the same bands.
    float rise = up / aurora_height;
    vec3 tint = mix(aurora_c2, aurora_c1, smoothstep(0.0, 0.2, rise));
    tint = mix(tint, aurora_c3, smoothstep(0.15, 0.42, rise) * 0.4);
    // It burns paler at its foot where it's brightest, on dark backgrounds.
    tint = mix(tint, vec3(1.0), dark * 0.5 * sat(glow - 0.45) * exp(-max(rise, 0.0) * 16.0));
    light += tint * glow;
    amount += glow;
  }
  // The sky it lights up behind it.
  float haze = exp(-uv.y * 3.2 / aurora_height) * 0.13;
  light += mix(aurora_c1, aurora_c2, uv.x) * haze;
  amount += haze;
  // Fades out toward the bottom; hung lower, the fade starts lower, but always before the bottom edge.
  float fade = 1.0 - smoothstep(min(0.55 * aurora_height, 0.9), 1.02, uv.y);
  float a = (1.0 - exp(-amount * mix(0.55, 1.25, dark))) * fade;
  return vec4(light / max(amount, 1e-4) * a, a);
}`,
};
