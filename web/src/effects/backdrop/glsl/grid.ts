// The dot grid layer: crisp dots that fade toward the edges and swell and tint as slow waves pass under them. Around the
// pointer the grid bulges like a lens (its dots spread and grow) and lights up in the colors, each dot with a small halo.

// ── Dependencies ──────────────────────────
import { GLOWS, type Layer } from "./layer";

// ── Public API ────────────────────────────
/** Settings: `gap` (px between dots), `size` (how big the dots are), `reach` (px the lens reaches), `lens` (how
 *  much it swells). */
export const GRID: Layer = {
  colors: GLOWS,
  settings: { gap: [22, 8, 80], size: [1, 0.3, 3], reach: [150, 40, 600], lens: [1, 0, 2] },
  glsl: `
vec4 grid(vec2 px, vec2 size) {
  float reach = grid_reach;
  vec2 d = px - pointer.xy;
  float lens = exp(-dot(d, d) / (reach * reach)) * pointer.z;
  // Sampling nearer the pointer magnifies the dots there.
  vec2 s = px - d * 0.3 * lens * grid_lens;
  vec2 cell = floor(s / grid_gap + 0.5);
  float dist = length(s - cell * grid_gap);

  // Waves of light cross the grid: each dot is as big and as bright as the wave is high there.
  vec2 at = cell * grid_gap / 240.0;
  float sway = noise(at * 0.8 + vec2(grid_time * 0.05, -grid_time * 0.035));
  float wave = 0.5 + 0.5 * sin(dot(at, vec2(2.1, 1.5)) + 4.2 * sway - grid_time * 0.32);
  wave = wave * wave * (0.6 + 0.4 * wave);

  float radius = mix(mix(0.75, 1.35, wave), 2.0, lens) * grid_size;
  float soft = 0.75 / scale;
  float dotShape = 1.0 - smoothstep(radius - soft, radius + soft, dist);
  float halo = exp(-dist * dist / (14.0 * grid_size * grid_size)) * max(lens * 0.45, wave * wave * 0.1 * dark);

  vec2 uv = px / size;
  float edges = smoothstep(0.0, 0.16, uv.x) * smoothstep(0.0, 0.16, 1.0 - uv.x)
    * smoothstep(0.0, 0.16, uv.y) * smoothstep(0.0, 0.16, 1.0 - uv.y);

  vec3 hot = mix(grid_c1, grid_c2, smoothstep(-reach, reach, d.x));
  hot = mix(hot, grid_c3, smoothstep(0.0, reach, -d.y) * 0.45);
  vec3 crest = mix(grid_c1, grid_c2, smoothstep(-0.4, 0.4, sway));
  vec3 tint = mix(mix(muted, crest, 0.75 * wave), hot, smoothstep(0.0, 0.6, lens));
  float a = min(dotShape * mix(mix(0.2, 0.75, wave) * edges, 1.0, lens) + halo * mix(edges, 1.0, lens), 1.0);
  return vec4(tint * a, a);
}`,
};
