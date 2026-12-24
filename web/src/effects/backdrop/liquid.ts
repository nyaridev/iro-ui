// The flowing "liquid" background: one WebGL2 fragment shader that folds noise into itself twice, blending
// four colors from the root's tokens, with light on the folds as on satin. At half resolution. `shader.ts` runs it and
// follows the motion mode; its speed, strength and colors change while it runs.

// ── Dependencies ──────────────────────────
import { NOISE } from "../noise";
import { held, type LiquidOptions } from "../options";
import { startShader } from "./shader";

// ── Constants ─────────────────────────────
const FRAGMENT = `#version 300 es
precision highp float;
uniform vec2 resolution;
uniform float time;
uniform float dark;
uniform float liquid_intensity;
uniform vec3 colorA;
uniform vec3 colorB;
uniform vec3 colorC;
uniform vec3 colorD;
out vec4 fragColor;
${NOISE}

void main() {
  vec2 uv = gl_FragCoord.xy / resolution.y * 1.15;
  float t = time * 0.05;
  // Noise moved by noise moved by noise: it pours and folds instead of drifting.
  vec2 q = vec2(fbm(uv + vec2(0.0, t), 3), fbm(uv + vec2(5.2, 1.3) - t, 3));
  vec2 r = vec2(fbm(uv + 1.9 * q + vec2(1.7, 9.2) + 0.7 * t, 3), fbm(uv + 1.9 * q + vec2(8.3, 2.8) - 0.6 * t, 3));
  vec2 p = uv * 0.8 + 2.1 * r;
  float f = fbm(p, 2);
  // How the surface tilts toward the light, up and to the left.
  float tilt = (fbm(p + vec2(0.045, -0.06), 2) - f) * -9.0;

  vec3 color = mix(colorA, colorB, smoothstep(-0.45, 0.2, f));
  color = mix(color, colorC, smoothstep(0.06, 0.42, length(q)) * 0.8);
  color = mix(color, colorD, smoothstep(0.02, 0.32, r.x) * 0.7);
  // Satin: a wide soft shine on what faces the light, shade on what turns from it.
  float shine = smoothstep(0.0, 0.8, tilt);
  float shade = smoothstep(0.0, -0.8, tilt);
  color += (color - colorA * 0.5) * 1.2 * dark * shine * shine;
  color = mix(color, vec3(1.0), (1.0 - dark) * 0.5 * shine * shine);
  color = mix(color, colorA * mix(0.97, 0.75, dark), 0.4 * shade);

  color = mix(colorA, color, liquid_intensity);
  vec2 grain = random(ivec2(gl_FragCoord.xy));
  fragColor = vec4(clamp(color + (grain.x - grain.y) / 255.0, 0.0, 1.0), 1.0);
}`;

/** The background, then each color mixed into it. */
const MIXES = [76, 87, 91];

// ── Types ─────────────────────────────────
export interface LiquidHandle {
  stop: () => void;
  /** Applies new settings and colors. */
  update: (options: LiquidOptions) => void;
}

// ── Public API ────────────────────────────
/** Starts the liquid on `canvas` (already in the document). Returns its handle, or null without WebGL2. */
export function startLiquid(canvas: HTMLCanvasElement, options: LiquidOptions = {}): LiquidHandle | null {
  // Half resolution: the result is soft anyway.
  const shader = { fragment: FRAGMENT, colors: {}, values: {}, density: 0.5, speed: 1 };
  const apply = (next: LiquidOptions) => {
    shader.speed = held(next.speed, 1, 0, 4);
    shader.values = { liquid_intensity: held(next.intensity, 1, 0, 2) };
    shader.colors = {
      colorA: "var(--iro-bg)",
      ...Object.fromEntries(
        MIXES.map((bg, i) => [
          `color${"BCD"[i]}`,
          `color-mix(in oklab, var(--iro-bg) ${bg}%, ${next.colors?.[i] ?? `var(--iro-glow-${i + 1})`})`,
        ]),
      ),
    };
  };
  apply(options);
  const handle = startShader(canvas, shader);
  return (
    handle && {
      stop: handle.stop,
      update: (next) => {
        apply(next);
        handle.refresh();
      },
    }
  );
}
