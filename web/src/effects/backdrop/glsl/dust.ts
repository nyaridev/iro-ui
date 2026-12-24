// The dust layer: specks floating in the light from a window at the top left. Shafts of light fall across the backdrop
// through still, uneven air; specks wander up through them at four depths, those in focus small and sharp, those nearer
// and farther opening into faint discs with a brighter rim, as in a lens, and each lights up as it crosses a shaft.

// ── Dependencies ──────────────────────────
import { GLOWS, type Layer } from "./layer";

// ── Public API ────────────────────────────
/** Settings: `count` (how many specks), `size` (how big they are), `shafts` (how bright the window light is). */
export const DUST: Layer = {
  colors: GLOWS,
  settings: { count: [1, 0, 3], size: [1, 0.3, 3], shafts: [1, 0, 3] },
  glsl: `
/** How much window light falls at px: soft diagonal shafts, fading away from the top left. */
float dustShafts(vec2 px, vec2 size) {
  vec2 along = normalize(vec2(1.0, 0.62));
  float across = dot(px, vec2(-along.y, along.x));
  float down = dot(px, along) / max(size.x, size.y);
  // The shafts open out a little on their way.
  float spread = across / (1.0 + 0.5 * down);
  float shaft = smoothstep(-0.15, 0.6, noise(vec2(spread / 88.0, dust_time * 0.022)));
  shaft *= 0.75 + 0.5 * noise(vec2(spread / 21.0 + 9.0, dust_time * 0.035));
  return max(shaft, 0.0) * exp(-max(down, 0.0) * 1.25) * dust_shafts;
}

vec4 dust(vec2 px, vec2 size) {
  float now = dust_time;
  float shafts = dustShafts(px, size);
  // Air is never even: the light catches it in wisps.
  float air = 0.85 + 0.6 * fbm(px / 190.0 + vec2(now * 0.02, -now * 0.03), 3);
  vec3 sun = mix(dust_c3, vec3(1.0), 0.6);
  float beam = min(shafts * air * mix(0.16, 0.13, dark), 1.0);
  vec4 color = vec4(sun * beam, beam);

  // Far to near, so the near specks lie on top; the second is in focus.
  for (int i = 0; i < 4; i++) {
    float layer = float(i);
    float blur = i == 0 ? 0.35 : i == 1 ? 0.0 : i == 2 ? 0.3 : 1.0;
    float radius = (mix(0.7, 1.3, layer / 3.0) + 13.0 * blur * blur) * dust_size;
    float cell = mix(30.0, 104.0, layer / 3.0) * max(1.0, dust_size);
    vec2 q = px + vec2(sin(now * 0.07 + layer) * 14.0, now * mix(2.0, 8.0, layer / 3.0));
    // Carried by the air, each a little its own way.
    q += 17.0 * vec2(noise(q / 170.0 + now * 0.05 + layer), noise(q / 170.0 + 7.3 - now * 0.05));
    ivec2 id = ivec2(floor(q / cell));
    vec2 a = random(id + i * 131);
    vec2 b = random(id + i * 131 + 7000);
    float r = radius * (0.65 + 0.7 * b.x);
    vec2 spot = (0.5 + (random(id + i * 131 + 14000) - 0.5) * max(1.0 - 2.4 * r / cell, 0.0)) * cell;
    vec2 d = q - vec2(id) * cell - spot;
    // Out of focus, a lens's blades show a little.
    float turn = atan(d.y, d.x);
    float far = length(d) * (1.0 + 0.022 * blur * cos(turn * 6.0 + b.x * 6.0));
    float soft = mix(0.7, 1.6, blur);
    float disc = 1.0 - smoothstep(r - soft, r + soft, far);
    float rim = blur * exp(-pow((far - r * 0.9) / max(r * 0.09, 0.7), 2.0)) * disc;
    float twinkle = 0.6 + 0.4 * sin(now * (0.5 + a.x * 1.5) + a.x * 40.0);
    // The same light over a wider disc is fainter.
    float solid = disc * mix(1.0, 0.2, smoothstep(0.0, 1.0, blur)) + 0.2 * rim;
    // A share of the cells hold a speck, which the count setting scales.
    float shown = step(a.y, 0.42 * dust_count);
    float amount = min(solid * shown * twinkle * (0.22 + 1.9 * shafts) * mix(0.42, 0.95, dark), 1.0);
    // Pale motes on dark backgrounds; on light ones, soft grey-tinted specks rather than colored confetti.
    vec3 tint = mix(dust_c3, dust_c1, b.y);
    tint = mix(mix(tint, muted, 0.5), mix(tint, vec3(1.0), 0.6), dark);
    color = over(vec4(tint * amount, amount), color);
  }
  return color;
}`,
};
