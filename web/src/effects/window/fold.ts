// Paper fold: the window is a sheet that folds up like a letter, in an accordion. It's one sheet all along: creases
// round over, panels bow a little as they move, the light falls on each by its angle and the valleys darken. The fold
// runs up from the bottom until it's a thin stack that lifts away. Opening unfolds it. Smooth motion folds it in two,
// without the lift.

// ── Dependencies ──────────────────────────
import type { EffectOptions } from "../options";
import { transition } from "./state";
import { shaded } from "./surface";

// ── Constants ─────────────────────────────
/** How many lines the sheet's side view is drawn with, and how far past its edges its shadow goes, in CSS pixels. */
const LINES = 90;
const PAST = 40;

const SHEET = `
/** The sheet from the side, top to bottom: where each line is seen, how much farther than the window it is (as a scale),
 *  which line of the window it is, and how it's lit. */
uniform vec4 lines[${LINES}];
uniform float folded, gone;
/** What's seen of it: its top, its bottom. */
uniform vec2 ends;

vec4 effect(vec2 px) {
  float middle = size.x * 0.5;
  vec4 color = vec4(0.0);
  float nearest = 1e9;
  for (int i = 0; i < ${LINES - 1}; i++) {
    vec4 a = lines[i];
    vec4 b = lines[i + 1];
    if ((px.y - a.x) * (px.y - b.x) > 0.0 || a.x == b.x) continue;
    float k = (px.y - a.x) / (b.x - a.x);
    float far = mix(a.y, b.y, k);
    // Where the sheet is folded over itself, the nearer panel is what's seen.
    if (far >= nearest) continue;
    vec2 at = vec2(middle + (px.x - middle) * far, mix(a.z, b.z, k));
    float out_ = max(max(-at.x, at.x - size.x), max(-at.y, at.y - size.y));
    if (out_ > ${PAST}.0) continue;
    // Panels seen nearly from their edge show many lines of the window in each pixel.
    float level = max(log2(max(abs(b.z - a.z) / max(abs(b.x - a.x), 0.01), 1.0)) - 0.5, 0.0);
    vec4 here = picture(at, min(level, 5.0));
    // The window's own shadow stays behind.
    if (out_ > 0.0 && here.a < 0.98) here *= 1.0 - sat(folded * 4.0);
    if (here.a <= 0.0) continue;
    nearest = far;
    float grain = 1.0 + 0.035 * noise(at / 1.9) * folded;
    float light = mix(a.w, b.w, k);
    here.rgb *= light * grain;
    // Shade hardly shows on a dark sheet: there the light does, on what faces it.
    here.rgb += dark * folded * here.a * (0.02 + 0.17 * smoothstep(0.62, 1.08, light)) * grain;
    color = here;
  }
  // The shadow it drops on the page, wider as it gathers.
  vec2 half_ = vec2(size.x * 0.5, (ends.y - ends.x) * 0.5);
  vec2 q = abs(px - vec2(middle, (ends.x + ends.y) * 0.5 + 7.0)) - half_ + 8.0;
  float off = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - 8.0;
  float shadow = 0.26 * folded * (1.0 - gone) * smoothstep(20.0, -8.0, off);
  color.rgb = min(color.rgb, color.a);
  return over(color * (1.0 - gone), vec4(0.0, 0.0, 0.0, shadow));
}`;

// ── Private helpers ───────────────────────
const clamp = (n: number) => Math.min(1, Math.max(0, n));
/** Slow at both ends, with no jolt where it starts or stops. */
const glide = (t: number) => t * t * t * (t * (t * 6 - 15) + 10);

/** The sheet at `t`: its lines for the shader, and where its top and bottom are seen. */
function sheet(t: number, width: number, height: number, panels: number, full: boolean) {
  // Each panel's lean, the bottom ones first: up, then back, in turn.
  const lean = Array.from({ length: panels }, (_, i) => {
    const wait = full ? (0.16 * (panels - 1 - i)) / Math.max(1, panels - 1) : 0;
    const most = full ? 1.5 : 1.42;
    return (i % 2 ? -1 : 1) * most * glide(clamp((t - wait) / (full ? 0.56 : 0.74)));
  });
  const panel = height / panels;
  const crease = Math.min(9, panel * 0.16);
  /** Which way the sheet runs at `s` from its top: eased over from one panel to the next, with a slight bow. */
  const way = (s: number) => {
    const i = Math.min(panels - 1, Math.max(0, Math.floor(s / panel)));
    const u = s - i * panel;
    let angle = lean[i];
    const [above, below] = [lean[i - 1] ?? angle, lean[i + 1] ?? angle];
    if (u < crease) angle += (above - angle) * 0.5 * (1 - u / crease) ** 2;
    else if (u > panel - crease) angle += (below - angle) * 0.5 * (1 - (panel - u) / crease) ** 2;
    return angle + 0.2 * Math.sin(lean[i] * 2) * Math.cos((Math.PI * u) / panel);
  };

  const at: { y: number; z: number; s: number; angle: number }[] = [];
  let [y, z] = [0, 0];
  const steps = LINES - 3;
  for (let i = 0; i <= steps; i++) {
    const s = (height * i) / steps;
    const angle = way(s);
    at.push({ y, z, s, angle });
    const half = way(s + height / steps / 2);
    y += (Math.cos(half) * height) / steps;
    z += (Math.sin(half) * height) / steps;
  }
  // It gathers toward the window's middle, and its panels lean evenly to and fro.
  const [deep, near] = [Math.min(...at.map((line) => line.z)), Math.max(...at.map((line) => line.z))];
  const shift = height / 2 - at[steps].y / 2;
  const away = full ? clamp((t - 0.74) / 0.26) : clamp((t - 0.72) / 0.28);
  const lift = full ? 46 * away * away : 0;
  const eye = Math.max(width, height) * 2.2;
  const folded = Math.max(...lean.map(Math.abs)) / 1.5;

  // The window's own shadow runs on past both ends.
  const [first, last] = [at[0], at[steps]];
  const all = [
    { ...first, y: first.y - PAST * Math.cos(first.angle), z: first.z - PAST * Math.sin(first.angle), s: -PAST },
    ...at,
    { ...last, y: last.y + PAST * Math.cos(last.angle), z: last.z + PAST * Math.sin(last.angle), s: height + PAST },
  ];
  const seen = all.map((line) => {
    const far = 1 - (line.z - (near + deep) / 2) / eye + 0.1 * away;
    const screen = height / 2 + (line.y + shift - height / 2) / far - lift;
    // The light is up and in front: what faces up catches it, what faces down turns from it.
    const lit = Math.cos(line.angle) + 0.62 * Math.sin(line.angle);
    const valley = near > deep ? 1 - (line.z - deep) / (near - deep) : 0;
    const light = Math.min(1.08, Math.max(0.42, lit * 0.62 + 0.38)) * (1 - 0.3 * folded * valley ** 2);
    return [screen, far, line.s, light];
  });
  return { lines: seen.flat(), folded, gone: away, ends: [seen[1][0], seen[LINES - 2][0]] };
}

/** Folds `node` up, or unfolds it. */
function play(node: HTMLElement, full: boolean, speed: number, opening: boolean) {
  const { offsetWidth: width, offsetHeight: height } = node;
  const panels = full ? Math.max(3, Math.min(6, Math.round(height / 85))) : 2;
  return shaded(node, {
    glsl: SHEET,
    room: { top: 80, right: 80, bottom: 60, left: 80 },
    duration: (full ? 1100 : 650) / speed,
    opening,
    full,
    draw: (progress) => sheet(opening ? 1 - progress : progress, width, height, panels, full),
  });
}

// ── Public API ────────────────────────────
/** Folds `node` up like a letter that lifts away; it stays hidden (`opacity: 0`) until an open effect. */
export function closeFold(node: HTMLElement, options: EffectOptions = {}): Promise<void> {
  return transition(node, "close", options, (full, speed) => play(node, full, speed, false));
}

/** Unfolds a hidden `node` from a folded letter. Shown elements are left as they are. */
export function openFold(node: HTMLElement, options: EffectOptions = {}): Promise<void> {
  return transition(node, "open", options, (full, speed) => play(node, full, speed, true));
}
