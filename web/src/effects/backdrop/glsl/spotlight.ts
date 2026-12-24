// The spotlight layer: a soft light at the pointer, a bright core in a wide halo, that stretches a little along the
// way it moves. It falls as through moving water: the colors flow slowly, a faint net of brighter threads runs in it,
// and a few specks of dust glint as they drift through; on dark backgrounds the center burns paler.

// ── Dependencies ──────────────────────────
import { GLOWS, type Layer } from "./layer";

// ── Public API ────────────────────────────
/** Settings: `size` (how wide the light is), `specks` (how much dust glints in it). */
export const SPOTLIGHT: Layer = {
  colors: GLOWS,
  settings: { size: [1, 0.3, 3], specks: [1, 0, 3] },
  glsl: `
vec4 spotlight(vec2 px, vec2 size) {
  float on = pointer.z;
  if (on < 0.002) return vec4(0.0);
  float now = spotlight_time;
  vec2 d = (px - pointer.xy) / spotlight_size;
  float speed = length(drift);
  if (speed > 1.0) {
    vec2 way = drift / speed;
    float along = dot(d, way);
    d = d - way * along + way * along / (1.0 + min(speed / 1400.0, 0.7));
  }
  float r2 = dot(d, d);
  float core = exp(-r2 / 3200.0);
  // Falls off quickly at first and slowly after, as light does.
  float halo = 0.6 * exp(-r2 / 17000.0) + 0.4 * exp(-r2 / 52000.0);

  vec2 q = px / 210.0;
  vec2 flow = vec2(noise(q + vec2(now * 0.06, -now * 0.04)), noise(q * 1.3 - vec2(now * 0.05, 0.0) + 3.0));
  vec3 tint = mix(spotlight_c1, spotlight_c2, smoothstep(-0.4, 0.4, flow.x));
  tint = mix(tint, spotlight_c3, smoothstep(0.05, 0.55, flow.y) * 0.35);
  tint = mix(tint, vec3(1.0), core * 0.3 * dark);
  // Where two slow waves cross, their threads of light.
  float net = 1.0 - abs(noise(px / 62.0 + 1.6 * flow + now * 0.07));
  net *= 1.0 - abs(noise(px / 47.0 - 1.3 * flow.yx - now * 0.06 + 8.0));
  // They're light, so on a light background they're where the tint thins out.
  net = pow(net, 7.0) * mix(-0.55, 0.6, dark);

  // Dust: one speck in some 16 px cells, drifting up and twinkling, seen only where the light falls.
  vec2 drifting = px + vec2(sin(now * 0.3) * 6.0, now * 9.0);
  ivec2 cell = ivec2(floor(drifting / 16.0));
  vec2 seed = random(cell);
  vec2 spot = (vec2(cell) + 0.25 + 0.5 * random(cell + 500)) * 16.0;
  float speck = step(0.86, seed.x) * exp(-dot(drifting - spot, drifting - spot) / 1.2)
    * (0.5 + 0.5 * sin(now * 2.5 + seed.y * 60.0)) * halo * spotlight_specks;

  float a = (halo * mix(0.24, 0.34, dark) * (0.9 + 0.35 * flow.x + net) + core * 0.2) * on;
  vec3 color = tint * a + mix(spotlight_c3, vec3(1.0), 0.6) * speck * mix(0.5, 0.9, dark) * on;
  a = min(a + speck * 0.5 * on, 1.0);
  return vec4(min(color, vec3(a)), a);
}`,
};
