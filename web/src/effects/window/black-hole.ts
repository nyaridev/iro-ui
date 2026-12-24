// The black hole: the window falls into a hole at its center. Every point of it drops in free fall and winds into a
// spiral, drawn out thin near the hole, where light bends around the edge and what's falling lights up as a tilted disk,
// its far side lifted over the hole. Bits of the window trail behind it. Then the hole closes in a flash. Opening, the
// window flies back out of it. Smooth motion plays a shorter version that turns less, without the bits.

// ── Dependencies ──────────────────────────
import { shade } from "../color";
import type { BlackHoleOptions, EffectOptions } from "../options";
import { SPARK } from "./sparks";
import { transition } from "./state";
import { shaded } from "./surface";

// ── Constants ─────────────────────────────
const HOLE = `
uniform float fallen, wind, hole, feed, clock, flash, reach;

/** From a glow's faint edge to its hottest: the look's colors, then white. */
vec3 embers(float t) {
  vec3 color = mix(glow2, accent, smoothstep(0.0, 0.4, t));
  color = mix(color, spark, smoothstep(0.35, 0.75, t));
  return mix(color, vec3(1.0), smoothstep(0.7, 1.25, t));
}

vec2 turned(vec2 p, float angle) {
  float c = cos(angle);
  float s = sin(angle);
  return vec2(c * p.x - s * p.y, s * p.x + c * p.y);
}

vec4 effect(vec2 px) {
  vec2 p = px - size * 0.5;
  float r = max(length(p), 0.001);
  vec4 color = vec4(0.0);

  if (r > hole) {
    // Light bends around the hole, so what's by it is seen from the far side of where it is.
    float seen = max(r - hole * hole * 0.55 / r, 0.001);
    // Free fall: from rest, r^1.5 shrinks evenly. The winding grows with how many times nearer it came.
    float from = pow(pow(seen, 1.5) + fallen, 2.0 / 3.0);
    float turn = wind * log(from / seen);
    color = picture(size * 0.5 + turned(p, turn) * from / r);
    // Light climbing out from near the hole is dimmed; what's drawn out glows.
    float near = hole / r;
    color.rgb *= sqrt(max(1.0 - near * 0.92, 0.0));
    color.rgb += embers(0.55) * color.a * feed * 0.5 * pow(near, 1.6);
  }

  if (hole > 0.3) {
    float edge = r / hole;
    // The glow it all stands in.
    float haze = exp(-(edge - 1.0) * 0.85) * step(1.0, edge) * feed;
    color = lit(color, embers(0.2) * haze * mix(0.3, 0.5, dark));

    // The disk's far side, its light lifted over the hole and a fainter copy under it.
    vec2 q = turned(p, 0.32);
    float beam = 1.0 - 0.62 * q.x / r;
    float lifted = q.y < 0.0 ? 1.0 : 0.42;
    float halo = exp(-pow((edge - 1.36) / 0.17, 2.0)) * mix(lifted, 1.0, smoothstep(0.3, 0.0, abs(q.y) / r) * 0.5);
    // The thin ring of light that went right round.
    float ring = exp(-pow((edge - 1.06) * hole / 1.1, 2.0));
    float bright = (halo * 0.72 + ring * 0.95) * beam * feed;

    // The disk itself, seen nearly from its edge: streaks that go round faster the nearer they are.
    vec2 e = vec2(q.x, q.y / 0.2);
    float far = length(e) / hole;
    if (far > 1.4 && far < 7.0) {
      vec2 way = turned(e / hole, clock * 7.0 / pow(far, 1.5));
      float streaks = 0.7 + 0.55 * noise(way * 1.15 + seed) + 0.4 * noise(vec2(far * 2.6, seed));
      float band = smoothstep(1.4, 1.9, far) * exp(-(far - 1.7) * 0.72) * smoothstep(7.0, 4.5, far);
      // Its near side crosses in front of the hole; its far side is behind.
      float shown = q.y > 0.0 ? 1.0 : smoothstep(0.98, 1.04, edge);
      bright = max(bright, band * streaks * (1.0 - 0.6 * e.x / (far * hole)) * shown * feed * 1.15);
    }

    float solid = smoothstep(hole + 0.7, hole - 0.7, r);
    color = over(vec4(0.0, 0.0, 0.0, solid), color);
    float strong = sat(bright * 1.3);
    color = vec4(embers(bright) * strong, strong) + color * (1.0 - strong * 0.75);
  }

  // The flash as it closes: a point, a flare along the disk, and a ring running out.
  if (flash > 0.0 && flash < 1.0) {
    float fade = (1.0 - flash) * (1.0 - flash);
    vec2 q = turned(p, 0.32);
    float point = (exp(-r / (3.0 + 7.0 * fade)) + 0.25 * exp(-r / (reach * 0.12))) * fade;
    float flare = exp(-abs(q.y) / 1.2) * exp(-abs(q.x) / (reach * 0.26)) * fade * 1.2;
    float out_ = reach * 0.62 * (1.0 - pow(1.0 - flash, 3.0));
    float ring = exp(-pow((r - out_) / (1.0 + 2.0 * flash), 2.0)) * fade * 0.7;
    float light = point * 1.4 + flare + ring;
    float strong = sat(light);
    color = over(vec4(embers(0.35 + light) * strong, strong), color);
  }
  return color;
}`;
/** How many bits trail the window. */
const BITS = 700;

// ── Types ─────────────────────────────────
/** A bit of the window, by where it starts from the center. */
interface Bit {
  from: number;
  angle: number;
  /** How much later than the window around it it falls. */
  late: number;
  size: number;
  color: [number, number, number];
}

// ── Private helpers ───────────────────────
const clamp = (n: number) => Math.min(1, Math.max(0, n));
const between = (a: number, b: number) => a + Math.random() * (b - a);
const smooth = (a: number, b: number, t: number) => {
  const x = clamp((t - a) / (b - a));
  return x * x * (3 - 2 * x);
};

/** Bits from all over a window, each in the picture's color there. */
function bitsOf(
  shot: CanvasRenderingContext2D,
  at: { left: number; top: number; ratio: number },
  size: number[],
): Bit[] {
  const [width, height] = size;
  const { data, width: across } = shot.getImageData(0, 0, shot.canvas.width, shot.canvas.height);
  return Array.from({ length: BITS }, () => {
    const [x, y] = [Math.random() * width, Math.random() * height];
    const i = (Math.floor((y + at.top) * at.ratio) * across + Math.floor((x + at.left) * at.ratio)) * 4;
    return {
      from: Math.hypot(x - width / 2, y - height / 2),
      angle: Math.atan2(y - height / 2, x - width / 2),
      late: between(0.62, 0.97),
      size: between(0.8, 2.4),
      color: [data[i] / 255, data[i + 1] / 255, data[i + 2] / 255],
    };
  });
}

/** Drops `node` into the hole, or brings it back out. */
function play(node: HTMLElement, full: boolean, speed: number, opening: boolean, almostGone?: () => void) {
  const { offsetWidth: width, offsetHeight: height } = node;
  const reach = Math.hypot(width, height) / 2;
  // How far everything has fallen once the window's corners are in.
  const all = reach ** 1.5 * 1.04;
  const most = Math.min(48, Math.max(12, Math.min(width, height) * 0.13));
  const turns = full ? 1.15 : 0.5;
  // The fall, then the hole closing.
  const [falls, closes] = opening ? [full ? 720 : 460, full ? 120 : 60] : [full ? 1120 : 700, full ? 380 : 240];
  const total = falls + closes;
  const lead = full ? 170 : 110;
  const [r, g, b] = shade(node, "var(--iro-bg)");
  const dark = 0.2126 * r + 0.7152 * g + 0.0722 * b < 128;
  // A light window's bits would be white on white: the accent shows them.
  const accent = shade(node, "var(--iro-accent)");
  let bits: Bit[] = [];
  let told = false;

  const at = (progress: number) => {
    const elapsed = (opening ? 1 - progress : progress) * total;
    const t = clamp(elapsed / falls);
    const u = clamp((elapsed - falls) / closes);
    const fallen = all * (opening ? t ** 1.7 : t ** 2.1);
    const hole = most * smooth(0, opening ? 0.7 : 0.45, t) * (1 - clamp(u / 0.4) ** 2);
    return { t, u, fallen, hole };
  };
  const tell = () => {
    if (!told) almostGone?.();
    told = true;
  };

  return shaded(node, {
    glsl: HOLE,
    room: { top: 60, right: 60, bottom: 60, left: 60 },
    duration: total / speed,
    opening,
    full,
    ready: ({ picture, ratio }) => {
      const shot = picture.canvas.getContext("2d");
      if (full && shot) bits = bitsOf(shot, { left: picture.left, top: picture.top, ratio }, [width, height]);
    },
    draw: (progress) => {
      const { t, u, fallen, hole } = at(progress);
      if (!opening && progress * total >= falls - lead) tell();
      return {
        fallen,
        hole,
        reach,
        wind: turns,
        feed: smooth(0.04, 0.4, t) * (1 - u ** 2),
        clock: (progress * total) / 1000,
        flash: opening ? 0 : clamp((u - 0.22) / 0.78),
      };
    },
    sparks: {
      most: BITS,
      draw: (progress, list) => {
        const { t, u, fallen, hole } = at(progress);
        if (t < 0.02) return 0;
        let drawn = 0;
        for (const bit of bits) {
          const place = (gone: number): [r: number, angle: number] => {
            const left = bit.from ** 1.5 - gone;
            const r = left > 0 ? left ** (2 / 3) : 0;
            // As the shader winds it, the other way: from where it was to where it is.
            const angle = bit.angle - turns * Math.log(Math.max(bit.from, 1) / Math.max(r, 1));
            return [r, angle];
          };
          // The bits are last in: they catch up as the hole closes.
          const gone = fallen * (bit.late + (1 - bit.late) * u);
          const [r, angle] = place(gone);
          if (r < hole * 1.02 + 1) continue;
          // Shown once the window has gone on without it: how far past the window's torn edge it is.
          const under = (r ** 1.5 + fallen) ** (2 / 3);
          const turned = angle + turns * Math.log(under / r);
          const past = Math.max(
            Math.abs(Math.cos(turned) * under) - width / 2,
            Math.abs(Math.sin(turned) * under) - height / 2,
          );
          const loose = clamp(past / 14) * clamp(1 - u * 2.4);
          if (loose <= 0) continue;
          const spot = (r: number, angle: number) => [
            width / 2 + Math.cos(angle) * r,
            height / 2 + Math.sin(angle) * r,
          ];
          const [x, y] = spot(r, angle);
          const [bx, by] = spot(...place(gone * 0.955));
          const heat = clamp((hole * 2.2) / r - 0.45);
          const color = bit.color.map((channel, i) => {
            const own = dark ? channel : channel + (accent[i] / 255 - channel) * 0.6;
            return own + (1 - own) * heat * 0.7;
          });
          list.set([bx, by, x, y, bit.size, 2.5 * heat, ...color, loose * 0.95], drawn++ * SPARK);
        }
        return drawn;
      },
    },
  }).then((done) => {
    // A window that couldn't be drawn, only faded, still tells its app.
    if (done && !opening) tell();
    return done;
  });
}

// ── Public API ────────────────────────────
/** Drops `node` into a black hole at its center; it stays hidden (`opacity: 0`) until an open effect. */
export function closeBlackHole(node: HTMLElement, options: BlackHoleOptions = {}): Promise<void> {
  const { almostGone } = options;
  return transition(
    node,
    "close",
    options,
    (full, speed) => play(node, full, speed, false, almostGone),
    () => almostGone?.(),
  );
}

/** Brings a hidden `node` back out of a black hole, unwinding as it comes. Shown elements are left as they are. */
export function openBlackHole(node: HTMLElement, options: EffectOptions = {}): Promise<void> {
  return transition(node, "open", options, (full, speed) => play(node, full, speed, true));
}
