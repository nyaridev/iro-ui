// The paper layer: a sheet of handmade washi. Fine tooth, the cloudy unevenness of pressed pulp, long fibers that lie
// across it, each with a lit side and a shaded one, and now and then a fleck of bark; light backgrounds get a warm tint,
// the first color. It overlays what's under it, so paper over the mesh is tinted paper. Still by default, lit from the
// top left; animated, the light sways slowly back and forth, as a window's does through the day.

// ── Dependencies ──────────────────────────
import type { Layer } from "./layer";

// ── Public API ────────────────────────────
/** Settings: `animated` (0 or 1), `fibers` (how many show), `warmth` (how warm the sheet is on light backgrounds). */
export const PAPER: Layer = {
  colors: ["rgb(255 240 209)", "var(--iro-glow-2)", "var(--iro-glow-3)"],
  settings: { animated: [0, 0, 1], fibers: [1, 0, 3], warmth: [1, 0, 3] },
  glsl: `
float paperTooth(vec2 px) {
  return 0.5 * noise(px / 1.9) + 0.6 * noise(px / 4.6 + 11.0) + 0.9 * noise(px / vec2(15.0, 11.0) + 3.0);
}

/** The light and shade of the fibers lying over px, in a net of cells this large: at most one in each. */
float paperFibers(vec2 px, float cell, float thick, float salt, vec2 toward) {
  vec2 own = floor(px / cell);
  float light = 0.0;
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    ivec2 id = ivec2(own) + ivec2(x, y) + int(salt);
    vec2 a = random(id);
    vec2 b = random(id + 4096);
    if (a.x > 0.34 * paper_fibers + 0.1 * step(0.01, paper_fibers)) continue;
    vec2 d = px - (own + vec2(x, y) + 0.2 + 0.6 * b) * cell;
    float angle = a.y * 2.0 * PI;
    vec2 way = vec2(cos(angle), sin(angle));
    vec2 across = vec2(-way.y, way.x);
    // It lies in a loose curve, thinner toward its ends.
    float u = dot(d, way) / (cell * 0.5);
    float bend = (b.x - 0.5) * 0.7 * u * u + 0.09 * sin(u * 5.0 + a.y * 40.0);
    float v = dot(d, across) - bend * cell * 0.5;
    float there = 1.0 - smoothstep(0.55, 1.0, abs(u) + 0.35 * b.y);
    float half_ = thick * (0.6 + 0.8 * b.y);
    float rise = exp(-v * v / (half_ * half_));
    // Round, so one side faces the light and the other turns from it.
    light += there * rise * (0.3 - 1.5 * v / half_ * dot(across, toward));
  }
  return light;
}

vec4 paper(vec2 px, vec2 size) {
  // The light comes from the top left; animated, it sways around that.
  float angle = 0.785 + paper_animated * 0.7 * sin(paper_time * 0.12);
  vec2 toward = -vec2(cos(angle), sin(angle));
  float h = paperTooth(px);
  vec2 slope = vec2(paperTooth(px + vec2(0.8, 0.0)), paperTooth(px + vec2(0.0, 0.8))) - h;
  float shade = -dot(slope, toward) * 0.75;
  shade += mix(1.7, 1.1, dark)
    * (paperFibers(px, 92.0, 0.85, 0.0, toward) + 1.35 * paperFibers(px + 37.0, 170.0, 1.25, 900.0, toward));
  // Pressed pulp: thicker here, thinner there.
  shade += 0.75 * fbm(px / 95.0 + 4.0, 4) + 0.25 * noise(px / 17.0);
  shade = clamp(shade, -1.6, 1.6);
  float strength = mix(0.085, 0.1, dark);
  vec4 color = shade > 0.0 ? vec4(shade * strength) : vec4(0.0, 0.0, 0.0, -shade * strength * mix(1.0, 3.0, dark));

  // Flecks of bark left in the pulp.
  ivec2 id = ivec2(floor(px / 64.0));
  vec2 chance = random(id + 77);
  vec2 d = px - (vec2(id) + 0.15 + 0.7 * random(id + 311)) * 64.0;
  float turn = chance.y * 6.0;
  d = mat2(cos(turn), sin(turn), -sin(turn), cos(turn)) * d / vec2(1.7 + 2.0 * chance.y, 0.75);
  float fleck = (1.0 - smoothstep(0.7, 1.2, length(d) + 0.5 * noise(px / 1.6))) * step(chance.x, 0.09 * min(paper_fibers, 2.0));
  float mark = fleck * mix(0.3, 0.2, dark);
  color = over(vec4(mix(vec3(0.36, 0.27, 0.18), vec3(0.85, 0.8, 0.72), dark) * mark, mark), color);

  // A warm sheet on light backgrounds.
  float warm = min((1.0 - dark) * 0.07 * paper_warmth, 1.0);
  return over(color, vec4(paper_c1 * warm, warm));
}`,
};
