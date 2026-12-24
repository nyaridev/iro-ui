// Burn: the window catches fire at its bottom edge and burns away upward along a ragged line. Ahead of the fire it
// browns, then chars, and the char glows in its cracks; flames climb off the burning edge, past the window too, and what
// burns breaks into embers that rise, cool from white to red, and go out as ash. Opening plays it backwards: embers fall
// back into place and the window forms out of the flame. Smooth motion burns quicker, with low flames and few embers.

// ── Dependencies ──────────────────────────
import { shade } from "../color";
import type { EffectOptions } from "../options";
import { noise } from "./noise";
import { SPARK } from "./sparks";
import { transition } from "./state";
import { shaded } from "./surface";

// ── Constants ─────────────────────────────
/** The front's shape is worked out in `front` below too: the embers start on it. */
const BURN = `
uniform float level, sway, flames, clock, heat;

/** The color of something this hot, from 0 (cold) to 1 (white-hot). */
vec3 blackbody(float t) {
  return vec3(min(t * 2.3, 1.0), pow(t, 1.9) * 1.02, pow(t, 4.5) * 0.92) * smoothstep(0.0, 0.25, t);
}

/** Pixels the fire still has to go to reach px; under zero where it has burned. */
float ahead(vec2 px) {
  return size.y - px.y + sway * (noise(px / 150.0 + seed) + 0.4 * noise(px / 58.0 - seed)) - level;
}

vec4 effect(vec2 px) {
  float rough = ahead(px);
  if (rough > 150.0) return picture(px);
  if (rough < -40.0) return vec4(0.0);
  // The edge itself is ragged, as torn paper is.
  float s = rough + 11.0 * fbm(px / 17.0 + seed, 3) + 2.5 * noise(px / 3.6);

  // The air shimmers over the heat, and bends what's behind it.
  float hot = exp(-max(s, 0.0) / 42.0) * heat;
  vec2 shimmer = vec2(noise(vec2(px.x / 19.0, (px.y + clock * 190.0) / 27.0)), noise(vec2(px.x / 23.0 + 9.0, (px.y + clock * 170.0) / 21.0)));
  vec4 color = picture(px + shimmer * 3.2 * hot * full);

  // Browning, then black, with cracks still glowing in it.
  float grain = 7.0 * noise(px / 9.0 + 31.0) + 3.0 * noise(px / 3.1);
  float brown = 1.0 - smoothstep(8.0, 64.0, s + grain * 1.6);
  float black = 1.0 - smoothstep(1.0, 19.0, s + grain);
  color.rgb *= mix(vec3(1.0), vec3(0.62, 0.4, 0.22), brown);
  color.rgb *= 1.0 - 0.93 * black;
  float crack = pow(1.0 - min(abs(noise(px / 6.5 + 70.0)) * 2.4, 1.0), 5.0);
  float pulse = 0.55 + 0.45 * noise(vec2(px.x / 30.0, px.y / 30.0 - clock * 2.6));
  color.rgb += blackbody(0.52 * pulse) * crack * black * smoothstep(17.0, 3.0, s) * color.a * heat;
  float there = smoothstep(-0.8, 0.8, s);
  color *= there;

  // The burning edge, brightest in the gusts.
  float gust = 0.72 + 0.4 * noise(vec2(px.x / 26.0 + clock * 1.7, px.y / 26.0 + clock * 2.3));
  float rim = exp(-abs(s - 0.6) / 1.9) + 0.35 * exp(-abs(s) / 6.0);

  // What's burning is straight below: flames only climb off the window, not off the empty air beside it.
  float below = px.y + s;
  float fuel = smoothstep(-4.0, 14.0, below) * smoothstep(size.y + 14.0, size.y - 2.0, below);
  float lean = 7.0 * noise(vec2(px.x / 50.0, px.y / 60.0 + clock * 2.0)) * sat(s / 30.0);
  float beside = abs(px.x + lean - size.x * 0.5) - size.x * 0.5;
  float around = fuel * smoothstep(46.0, -40.0, beside);
  fuel *= smoothstep(6.0, -10.0, beside) * smoothstep(size.y + 1.0, size.y - 4.0, px.y);
  rim *= smoothstep(1.0, -1.0, beside) * smoothstep(-1.0, 1.0, below) * step(px.y, size.y) * heat;

  // Tongues: noise that streams upward and is pulled thin the higher it gets.
  float tall = flames * (0.72 + 0.55 * noise(vec2(px.x / 74.0 + seed, clock * 1.5))) * fuel * heat;
  float rise = s / max(tall, 1.0);
  float fire = 0.0;
  if (rise < 1.6 && tall > 1.0) {
    vec2 q = vec2(px.x / 25.0, (px.y + clock * 235.0) / 58.0);
    q.x += 0.75 * noise(vec2(px.x / 44.0, (px.y + clock * 150.0) / 62.0)) * sat(rise + 0.2);
    float turmoil = fbm(q + seed, 4);
    fire = sat(1.12 - rise + turmoil * (0.9 + 0.9 * sat(rise))) * exp(min(s, 0.0) / 5.0);
    // Thin at its root, where the paper shows through, and stronger in the gusts.
    fire *= fire * smoothstep(1.6, 0.9, rise) * mix(0.5, 1.0, smoothstep(0.0, 16.0, s)) * (0.62 + 0.5 * gust);
  }
  float warmth = max(sat(fire * 0.95), rim * gust * 0.95);
  vec3 light = blackbody(sat(warmth));
  // Thick flame hides what's behind it; thin flame only lights it.
  float solid = sat(warmth * 1.25);
  color = vec4(light * solid, solid) + color * (1.0 - solid * 0.82);

  // Its glow on the window and in the air around.
  float glow = exp(-max(s, 0.0) / (flames * 0.75)) * exp(min(s, 0.0) / 9.0) * around * heat * (0.8 + 0.3 * gust);
  return lit(color, vec3(1.0, 0.36, 0.08) * glow * mix(0.1, 0.17, dark));
}`;
/** The most embers a window breaks into. */
const MOST = 1500;

// ── Types ─────────────────────────────────
interface Ember {
  x: number;
  y: number;
  /** When it breaks off, 0–1 along the effect. */
  when: number;
  /** Seconds it lives. */
  life: number;
  vx: number;
  rise: number;
  sway: number;
  size: number;
  /** A flake of ash: bigger, slower, soon dark. */
  ash: boolean;
}

// ── Private helpers ───────────────────────
const clamp = (n: number) => Math.min(1, Math.max(0, n));
const between = (a: number, b: number) => a + Math.random() * (b - a);

/** An ember's color as it cools, 0–1 a channel: white-hot, orange, then deep red. */
function cooling(age: number): [number, number, number] {
  const heat = 0.95 - 0.62 * age;
  return [Math.min(1, heat * 2.3), heat ** 1.9 * 1.02, heat ** 4.5 * 0.92];
}

/** Plays the burn on `node`; `opening` forms it out of the flame. */
function play(node: HTMLElement, full: boolean, speed: number, opening: boolean) {
  const { offsetWidth: width, offsetHeight: height } = node;
  const [r, g, b] = shade(node, "var(--iro-bg)");
  const dark = 0.2126 * r + 0.7152 * g + 0.0722 * b < 128;
  const duration = full ? 1700 : 950;
  const flames = Math.min(full ? 74 : 34, 24 + height * 0.2);
  const sway = Math.min(height * 0.22, 95);
  const seed = Math.floor(Math.random() * 1000);
  const from = -sway * 0.72;
  const to = height + sway * 0.8 + 14;
  const front = (x: number, y: number) =>
    height - y + sway * (noise(x / 150 + seed, y / 150 + seed) + 0.4 * noise(x / 58 - seed, y / 58 - seed));

  const count = Math.min(MOST, Math.round((width * height) / (full ? 95 : 320)));
  const embers: Ember[] = Array.from({ length: count }, () => {
    const [x, y] = [Math.random() * width, Math.random() * height];
    const ash = Math.random() < 0.2;
    return {
      x,
      y,
      when: clamp((front(x, y) - from) / (to - from)) ** (1 / 1.15),
      life: ash ? between(0.5, 1) : between(0.25, 0.95),
      vx: between(-22, 22),
      rise: (ash ? between(20, 60) : between(50, 190)) * (full ? 1 : 0.5),
      sway: between(0, Math.PI * 2),
      size: ash ? between(1.4, 2.8) : between(0.7, 1.9),
      ash,
    };
  });
  const place = (ember: Ember, age: number) => {
    const wander = Math.sin(ember.sway + age * 6) * 9 + Math.sin(ember.sway * 3 + age * 13) * 3;
    return [ember.x + ember.vx * age + wander * age * 1.6, ember.y - ember.rise * age - 70 * age * age];
  };

  return shaded(node, {
    glsl: BURN,
    room: { top: 170, right: 60, bottom: 30, left: 60 },
    duration: duration / speed,
    opening,
    full,
    draw: (progress) => {
      const t = opening ? 1 - progress : progress;
      return {
        seed,
        sway,
        flames,
        level: from + (to - from) * t ** 1.15,
        // The flames always climb, whichever way the window goes.
        clock: (progress * duration) / 1000 + 5,
        heat: clamp(t / 0.05) * clamp((1 - t) / 0.08),
      };
    },
    sparks: {
      most: count,
      draw: (progress, list) => {
        const t = opening ? 1 - progress : progress;
        let drawn = 0;
        for (const ember of embers) {
          const age = ((t - ember.when) * duration) / 1000;
          if (age < 0 || age > ember.life) continue;
          const part = age / ember.life;
          const [x, y] = place(ember, age);
          const [bx, by] = place(ember, Math.max(0, age - 0.022));
          const flicker = 0.7 + 0.3 * Math.sin(ember.sway * 7 + age * 40);
          const cold = ember.ash && part > 0.25;
          const color = cold ? (dark ? [0.42, 0.38, 0.36] : [0.2, 0.17, 0.15]) : cooling(part);
          const solid = cold ? 0.55 * (1 - part) : (1 - part) ** 0.8 * flicker;
          const glow = cold ? 0 : ember.size * 3.2 * (1 - part);
          list.set([bx, by, x, y, ember.size * (1 - 0.45 * part), glow, ...color, solid], drawn++ * SPARK);
        }
        return drawn;
      },
    },
  });
}

// ── Public API ────────────────────────────
/** Burns `node` away from its bottom edge, into embers and ash; it stays hidden (`opacity: 0`) until an open
 *  effect. */
export function closeBurn(node: HTMLElement, options: EffectOptions = {}): Promise<void> {
  return transition(node, "close", options, (full, speed) => play(node, full, speed, false));
}

/** Brings a hidden `node` back out of the flame, embers settling into place. Shown elements are left as they are. */
export function openBurn(node: HTMLElement, options: EffectOptions = {}): Promise<void> {
  return transition(node, "open", options, (full, speed) => play(node, full, speed, true));
}
