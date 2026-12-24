// Peel: the window comes off like a sticker. Its bottom right corner lifts, and the sheet winds itself into a roll that
// runs across to the far corner, its back showing with the print faint through it, lit as it bends and dropping a shadow
// ahead. The finished roll slips away. Opening rolls it back out flat. Smooth motion peels it straight up, on a wider
// roll.

// ── Dependencies ──────────────────────────
import type { EffectOptions } from "../options";
import { transition } from "./state";
import { shaded } from "./surface";

// ── Constants ─────────────────────────────
/** How far past the sheet's edges its shadow goes, in CSS pixels. */
const PAST = 40;

const SHEET = `
/** Which way the sheet lifts from, as a direction; how far along it the roll lies, and its radius. */
uniform vec2 way;
uniform float roll, radius;
/** How far along the roll has slipped away, 0 to 1. */
uniform float gone;

/** How much of the sheet is at a point, 0 or 1, soft at its edge. */
float sheet(vec2 px) { return sat(0.5 - edgeOf(px) * ratio); }

/** The back of the sheet at a point of it: paper, with the print faint through it. */
vec3 back(vec2 px) {
  vec3 paper = mix(bg, fg, mix(0.03, 0.13, dark));
  vec4 print = picture(px, 1.5);
  float fiber = 1.0 + 0.03 * noise(px / 2.1) + 0.03 * noise(px / vec2(31.0, 7.0));
  return mix(paper, print.rgb + paper * (1.0 - print.a), 0.16) * fiber;
}

vec4 effect(vec2 px) {
  // Along the way it peels, from the window's middle; the roll's shadow and light go by how far from it.
  float along = dot(px - size * 0.5, way);
  float off = along - roll;
  float r = radius;
  vec4 color = vec4(0.0);

  // The sheet that's still flat, in the roll's shadow.
  if (off < r) {
    vec4 flat_ = picture(px);
    // Under the roll the sheet has already bent up.
    float under = off > 0.0 ? 0.0 : 1.0;
    float shade = 0.5 * exp(-max(-off - r * 0.55, 0.0) / (r * 0.9));
    flat_.rgb *= 1.0 - shade * mix(0.75, 1.0, dark);
    color = flat_ * under;
  }

  // Its shadow on the page it has left, as wide as the sheet is there.
  vec2 foot = px - way * off;
  float wide = smoothstep(r * 0.6, -r * 0.6, edgeOf(foot));
  float fall = 0.34 * exp(-max(off - r * 0.4, 0.0) / (r * 1.1)) * step(0.0, off) * wide;
  color = over(color, vec4(0.0, 0.0, 0.0, fall));

  // The roll: each turn lies under the last, and where the last has no sheet the one inside it shows.
  float s = off / r;
  if (abs(s) < 1.0) {
    float turn = asin(s);
    float soft = sat((1.0 - abs(s)) * r * ratio);
    // Up the near side first: the front of the sheet, bending away.
    vec2 rise = px + way * (r * turn - off);
    if (s > 0.0) {
      vec4 front = picture(rise) * sheet(rise) * soft;
      front.rgb *= 0.35 + 0.65 * cos(turn);
      color = over(front, color);
    }
    // Then over the top and around, its back to you.
    for (int i = 2; i >= 0; i--) {
      vec2 at = px + way * (r * (PI - turn + 2.0 * PI * float(i)) - off);
      float here = sheet(at) * soft;
      if (here <= 0.0) continue;
      vec3 paper = back(at);
      // The light is up and to the left: it runs along the roll as a sheen, and the far side turns from it.
      float facing = cos(turn + 0.55);
      float light = 0.46 + 0.6 * max(facing, 0.0);
      float sheen = pow(max(cos(turn + 0.42), 0.0), 22.0);
      paper = paper * light + mix(vec3(0.16), mix(accent, vec3(1.0), 0.45) * 0.34, dark) * sheen;
      // Turns further in lie in the shade.
      paper *= 1.0 - 0.18 * float(i);
      color = over(vec4(min(paper, 1.0) * here, here), color);
    }
  }
  return color * (1.0 - gone);
}`;

// ── Private helpers ───────────────────────
const clamp = (n: number) => Math.min(1, Math.max(0, n));
/** Slow at both ends, with no jolt where it starts or stops. */
const glide = (t: number) => t * t * t * (t * (t * 6 - 15) + 10);

/** Peels `node` off, or lays it back down. */
function play(node: HTMLElement, full: boolean, speed: number, opening: boolean) {
  const { offsetWidth: width, offsetHeight: height } = node;
  // From the bottom right corner, more across than up whatever the window's shape; straight up in smooth motion.
  const lean = full ? 0.62 : Math.PI / 2;
  const way = [Math.cos(lean), Math.sin(lean)];
  const reach = (width * way[0] + height * way[1]) / 2;
  const widest = Math.min(46, Math.max(15, Math.min(width, height) * (full ? 0.085 : 0.12)));
  return shaded(node, {
    glsl: SHEET,
    room: { top: 70, right: 90, bottom: 90, left: 90 },
    duration: (full ? 1200 : 750) / speed,
    opening,
    full,
    draw: (progress) => {
      const t = opening ? 1 - progress : progress;
      // It winds up from a tight curl to a full roll.
      const gone = clamp((t - 0.82) / 0.18);
      const wound = 0.4 * glide(clamp(t / 0.92)) + 0.6 * clamp(t / 0.92);
      const radius = widest * (0.34 + 0.66 * Math.min(1, wound * 1.8));
      const roll = reach + radius - (2 * reach + radius * 2 + PAST * 0.3) * wound;
      return { way, roll, radius, gone: gone * gone };
    },
  });
}

// ── Public API ────────────────────────────
/** Peels `node` off into a roll that slips away; it stays hidden (`opacity: 0`) until an open effect. */
export function closePeel(node: HTMLElement, options: EffectOptions = {}): Promise<void> {
  return transition(node, "close", options, (full, speed) => play(node, full, speed, false));
}

/** Rolls a hidden `node` back out flat. Shown elements are left as they are. */
export function openPeel(node: HTMLElement, options: EffectOptions = {}): Promise<void> {
  return transition(node, "open", options, (full, speed) => play(node, full, speed, true));
}
