// The rain layer: a misted window pane in the rain. Fine droplets and beads of water gather on it, and heavier drops run
// down, now slower, now faster, never back. A running drop takes up the water it touches, so it leaves a wiped strip that
// mists over again, with a few loose beads in it. A drop is a lens: dark at its top and lit at its foot.

// ── Dependencies ──────────────────────────
import { GLOWS, type Layer } from "./layer";

// ── Public API ────────────────────────────
/** Settings: `amount` (how much it rains), `size` (how big the drops are), `mist` (how misted the pane is). */
export const RAIN: Layer = {
  colors: GLOWS,
  settings: { amount: [1, 0, 2], size: [1, 0.4, 3], mist: [1, 0, 3] },
  glsl: `
/** A drop that runs down a lane, seen from a point: \`at\` is the point from the drop's middle, \`r\` the drop's size (0
 *  for none), \`pace\` how fast it runs, about 0 to 2, and \`id\` its own number. */
struct Runner { vec2 at; float r; float pace; ivec2 id; };

/** How far a trail reaches above its drop. */
float rainReach() { return 330.0 * rain_size; }

/** The big (k 0) or the small (k 1) drop that runs in the lane at \`px\`. Each kind keeps to a side of the lane, far
 *  enough from the other and from the lane's edge that no two drops ever touch. */
Runner rainRunner(vec2 px, int k) {
  float wide = 118.0 * rain_size;
  float tall = (k == 0 ? 640.0 : 520.0) * rain_size;
  float across = px.x / wide;
  int lane = int(floor(across));
  vec2 h = random(ivec2(lane, 77 + k * 31));
  // The lane's drops come down together at one speed; each is a little ahead or behind by its own rhythm.
  // shortcut: after a day of running, a float's steps make the fall uneven; wrap the clock if that ever shows.
  float speed = mix(26.0, 46.0, h.x) * (k == 0 ? 1.25 : 0.8) * rain_size;
  float fall = rain_time * speed;
  float stretch = floor((px.y - fall) / tall + h.y * 9.0);
  ivec2 id = ivec2(lane + 300, int(stretch) + k * 7100);
  vec2 g = random(id);
  if (g.x > (k == 0 ? 0.36 : 0.55) * rain_amount) return Runner(vec2(0.0), 0.0, 0.0, id);
  // The two waves' shares sum to under 1, so it slows and lets go but never climbs.
  vec2 part = vec2(0.6, 0.34);
  vec2 rate = vec2(1.1, 2.3);
  vec2 beat = rain_time * rate + g.y * vec2(40.0, 70.0);
  float pace = 1.0 + dot(part, cos(beat));
  float head = (stretch - h.y * 9.0 + 0.86) * tall + fall + dot(part / rate, sin(beat)) * speed;
  // Glass is nearly even: it wanders a little, over a long way, and no two drops the same.
  float bend = sin(px.y / (131.0 * rain_size) + g.y * 30.0) + 0.45 * sin(px.y / (57.0 * rain_size) + g.y * 50.0);
  float side = random(ivec2(lane, 13)).x < 0.5 ? -1.0 : 1.0;
  float middle = 0.5 + side * (k == 0 ? -0.2 : 0.25) + (random(id + 60).x - 0.5) * 0.1 + 0.034 * bend;
  float r = (k == 0 ? mix(9.5, 14.0, g.y) : mix(6.0, 9.0, g.y)) * rain_size;
  return Runner(vec2((fract(across) - middle) * wide, px.y - head), r, pace, id);
}

/** How much the running drops have taken up what's at \`px\`, a bead \`room\` big: 1 once a drop touched it, back to 0 at
 *  the trail's end. */
float rainWiped(vec2 px, float room) {
  float wiped = 0.0;
  for (int k = 0; k < 2; k++) {
    Runner run = rainRunner(px, k);
    float near = run.r + room;
    if (run.r == 0.0 || run.at.y > near || -run.at.y > rainReach()) continue;
    float edge = run.r * (0.94 + 0.1 * sin(px.y / (9.0 * rain_size) + float(run.id.x))) + room * 1.2;
    // The mist itself has no edge to cut: it thins out toward the middle of the strip.
    float soft = room > 0.0 ? 0.0 : 0.6 * run.r;
    float strip = 1.0 - smoothstep(edge - soft, edge + 3.0 * rain_size, abs(run.at.x));
    float behind = 1.0 - smoothstep(0.1, 1.0, -run.at.y / rainReach());
    wiped = max(wiped, strip * behind * (1.0 - smoothstep(near * 0.35, near, run.at.y)));
  }
  return wiped;
}

/** Keeps the first bead that covers a point: where in it the point is, -1 to 1, how covered, and how big it is. The
 *  big ones come first, so a small one never bites into their rims. */
void rainBead(vec2 off, float r, inout vec4 bead) {
  if (r < 0.35 || bead.z > 0.0) return;
  float cover = 1.0 - smoothstep(1.0 - 1.3 / max(r, 1.3), 1.0, length(off) / r);
  if (cover > 0.0) bead = vec4(off / r, cover, r);
}

vec4 rain(vec2 px, vec2 size) {
  vec4 bead = vec4(0.0);

  // Water that stays where it is, from fine droplets to beads: it gathers, sits and dries, or is taken up.
  for (int k = 0; k < 3; k++) {
    float cell = (k == 0 ? 32.0 : k == 1 ? 14.0 : 5.5) * rain_size;
    // Each size's rows are turned their own way and start at places of their own, so no grid shows.
    float turn = k == 0 ? 0.46 : k == 1 ? 1.07 : 0.79;
    mat2 turned = mat2(cos(turn), -sin(turn), sin(turn), cos(turn));
    vec2 to = turned * px;
    float row = floor(to.y / cell);
    float shift = random(ivec2(int(row), 40 + k)).x * cell;
    vec2 at = vec2(floor((to.x + shift) / cell), row);
    ivec2 id = ivec2(at) + k * 500;
    // Each time around, another bead gathers at another place.
    vec2 h = random(id);
    float around = h.x + rain_time * 0.02 * (0.6 + h.y);
    ivec2 now = id + ivec2(900, int(floor(around)) * 131);
    vec2 g = random(now);
    if (g.x > (k == 0 ? 0.26 : k == 1 ? 0.45 : 0.78) * rain_amount) continue;
    float life = fract(around);
    float grown = smoothstep(0.0, 0.3, life) * (1.0 - smoothstep(0.85, 1.0, life));
    // Most are small and a few are big, and it's anywhere it fits in its cell.
    float share = mix(0.1, 0.26, g.y * g.y);
    vec2 middle = (at + 0.5 + (random(now + 700) - 0.5) * (1.0 - 2.6 * share)) * cell - vec2(shift, 0.0);
    middle = middle * turned;
    float r = cell * share * grown;
    vec2 off = px - middle;
    if (dot(off, off) > 1.9 * r * r) continue;
    r *= 1.0 - rainWiped(middle, r);
    // Few are round: a bead sags and spreads as it likes.
    off += off.yx * vec2(0.4, 0.25) * (h.x - 0.5);
    rainBead(off * vec2(0.86 + 0.26 * h.x, 0.92), r, bead);
  }

  for (int k = 0; k < 2; k++) {
    Runner run = rainRunner(px, k);
    if (run.r == 0.0 || run.at.y > run.r * 1.3) continue;
    // What it leaves behind: loose beads that stay where they are and dry, no two alike.
    float past = -run.at.y / rainReach();
    if (past > 0.0 && past < 1.0) {
      float every = run.r * 2.1;
      int row = int(floor(px.y / every));
      ivec2 own = ivec2(run.id.x * 7 + k, row + run.id.y * 13);
      vec2 b = random(own);
      vec2 c = random(own + ivec2(0, 5000));
      if (b.x < 0.62) {
        vec2 off = vec2(run.at.x - (b.y - 0.5) * run.r * 0.9, px.y - (float(row) + 0.5 + (c.y - 0.5) * 0.5) * every);
        float left = run.r * mix(0.12, 0.42, c.x * c.x) * smoothstep(0.02, 0.07, past);
        rainBead(off * vec2(1.0, 0.9), left * (1.0 - smoothstep(0.25, 1.0, past)), bead);
      }
    }
    // The drop: heavy at its foot and narrower above, longer the faster it runs.
    float up = sat(-run.at.y / (run.r * 2.0));
    float long_ = run.at.y < 0.0 ? 1.0 / (1.2 + 0.18 * run.pace) : 1.0;
    vec4 drop = vec4(0.0);
    rainBead(vec2(run.at.x * (1.0 + 0.2 * up), run.at.y * long_), run.r, drop);
    if (drop.z > 0.0) bead = drop;
  }

  // The mist on the pane. Small drops hardly wipe it: a strip behind each would look like a tail.
  float strip = 0.38 * sat(1.6 * rain_size - 0.6) * rainWiped(px, 0.0);
  float fog = (0.62 + 0.5 * fbm(px / 150.0 + 3.0, 3)) * (1.0 - strip) * rain_mist;
  vec3 breath = mix(mix(rain_c1, vec3(0.45), 0.55), mix(rain_c1, vec3(0.75), 0.45), dark);
  float a = sat(fog * mix(0.13, 0.12, dark));
  vec4 color = vec4(breath * a, a);
  if (bead.z <= 0.0) return color;

  // A drop, lit through: flat in its middle, bent at its rim, and it gathers the light from the far side.
  vec2 q = bead.xy;
  float bent = dot(q, q);
  float rim = bent * bent;
  vec2 seen = (px - q * 60.0) / 190.0;
  vec3 glow = mix(rain_c1, rain_c2, smoothstep(-0.3, 0.3, noise(seen + rain_time * 0.01)));
  glow = mix(glow, rain_c3, 0.5 * smoothstep(0.1, 0.5, noise(seen + 9.0)));
  float foot = smoothstep(-0.35, 1.0, q.y);
  // Fine droplets are only a glimmer.
  float body = smoothstep(0.8, 4.0, bead.w);
  // Its outline shows all around: a thin dark line on a light pane, a faint lit one on a dark one.
  float line = body * smoothstep(0.62, 1.0, bent);
  float light = foot * mix(0.34, 0.3 + 0.7 * rim, body);
  light = mix(light * (1.0 - 0.8 * line), max(max(light, 0.1 * body), 0.34 * line), dark);
  float shade = (1.0 - foot) * mix(0.1, 0.12 + mix(0.42, 0.2, dark) * rim, body);
  shade = max(shade, 0.5 * line * (1.0 - dark));
  vec3 bright = mix(mix(glow, vec3(1.0), 0.9), mix(glow, vec3(1.0), 0.25), dark);
  vec3 deep = mix(glow * 0.42, vec3(0.0), dark);
  light *= mix(0.95, 0.85, dark);
  a = light + shade * (1.0 - light);
  vec3 lit = bright * light + deep * shade * (1.0 - light);
  // The window it hangs in, seen in it: too small to see in a small bead.
  float glint = 1.0 - smoothstep(0.08, 0.24, length((q - vec2(-0.3, -0.42)) * vec2(1.0, 1.3)));
  glint *= 0.15 * body + 0.65 * smoothstep(3.0, 7.0, bead.w);
  lit = mix(lit, vec3(1.0), glint);
  a = mix(a, 1.0, glint);
  return over(vec4(lit, a) * bead.z, color);
}`,
};
