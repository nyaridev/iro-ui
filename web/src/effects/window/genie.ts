// Genie: a window minimizing into a target (a dock or taskbar button) the way a genie pours back into its lamp, and
// back out. Its sides curve into a funnel that ends at the target, then the window slides down inside it, each line as
// wide as the funnel is there, turning away from the light as it narrows. Opening plays it backwards. Smooth motion
// plays a shorter version with straighter sides.

// ── Dependencies ──────────────────────────
import { type GenieOptions, held } from "../options";
import { transition } from "./state";
import { shaded } from "./surface";

// ── Constants ─────────────────────────────
/** Everything is worked out as if the target were below: `down` runs from the window's far side toward the target. */
const GENIE = `
uniform vec2 mouth;
uniform float depth, upright, flipped, bend, pinch, slide;

/** How far in the funnel's sides are at \`down\`: 0 as wide as the window, 1 as wide as the target. */
float funnel(float down) {
  float u = sat(down / depth);
  float curve = u * u * u * (u * (u * 6.0 - 15.0) + 10.0);
  return pinch * mix(u, pow(curve, max(bend, 1.0)), min(bend, 1.0));
}

vec4 effect(vec2 px) {
  vec2 q = upright > 0.5 ? px : px.yx;
  vec2 whole = upright > 0.5 ? size : size.yx;
  if (flipped > 0.5) q.y = whole.y - q.y;

  float in_ = funnel(q.y);
  float left = mix(0.0, mouth.x, in_);
  float right = mix(whole.x, mouth.y, in_);
  float across = (q.x - left) / (right - left);
  vec2 at = vec2(across * whole.x, q.y - slide * depth);

  // The sides turn away from the light where the funnel is steep, as cloth drawn through a ring does.
  float narrow = 1.0 - (right - left) / whole.x;
  float rim = pow(abs(across * 2.0 - 1.0), 3.0);
  float shade = 1.0 - narrow * (0.05 + 0.2 * rim) - 0.12 * narrow * narrow * between(0.6, 1.0, q.y / depth);
  float sheen = 0.025 * narrow * exp(-pow((across - 0.36) / 0.13, 2.0));

  if (flipped > 0.5) at.y = whole.y - at.y;
  vec4 color = picture(upright > 0.5 ? at : at.yx);
  color.rgb = color.rgb * shade + sheen * color.a;
  // It goes in at the target; until the funnel is there, nothing is cut off under the window.
  float end = depth + (1.0 - pinch) * 160.0;
  return color * (1.0 - smoothstep(end - 6.0, end, q.y));
}`;

// ── Types ─────────────────────────────────
type Side = "top" | "bottom" | "left" | "right";

// ── Private helpers ───────────────────────
const clamp = (n: number) => Math.min(1, Math.max(0, n));
/** Slow at both ends, with no jolt where it starts or stops. */
const glide = (t: number) => t * t * t * (t * (t * 6 - 15) + 10);

/** Which side of the window the target lies off. */
function sideOf(box: DOMRect, target: DOMRect): Side {
  const dx = (target.left + target.width / 2 - (box.left + box.width / 2)) / box.width;
  const dy = (target.top + target.height / 2 - (box.top + box.height / 2)) / box.height;
  if (Math.abs(dy) >= Math.abs(dx)) return dy >= 0 ? "bottom" : "top";
  return dx >= 0 ? "right" : "left";
}

/** The target's box: the given element or box, or a small dock at the bottom center of the viewport. */
function targetBox(target: GenieOptions["target"]): DOMRect {
  if (target instanceof Element) return target.getBoundingClientRect();
  return target ?? new DOMRect(innerWidth / 2 - 24, innerHeight - 12, 48, 8);
}

/** Pours `node` into its target, or back out. */
function play(node: HTMLElement, full: boolean, speed: number, opening: boolean, options: GenieOptions) {
  const box = node.getBoundingClientRect();
  const target = targetBox(options.target);
  const side = sideOf(box, target);
  const upright = side === "top" || side === "bottom";
  const from = upright ? target.left - box.left : target.top - box.top;
  // From the window's far side to the target's near edge, a little way in.
  const depth = {
    bottom: target.top + 4 - box.top,
    top: box.bottom - target.bottom + 4,
    right: target.left + 4 - box.left,
    left: box.right - target.right + 4,
  }[side];
  const still = {
    mouth: [from, from + Math.max(4, upright ? target.width : target.height)],
    depth: Math.max(depth, 1),
    upright: upright ? 1 : 0,
    flipped: side === "top" || side === "left" ? 1 : 0,
    bend: held(options.bend, 1, 0, 2) * (full ? 1 : 0.5),
  };
  const past = 40;
  return shaded(node, {
    glsl: GENIE,
    room: {
      top: Math.max(past, box.top - target.top + past),
      right: Math.max(past, target.right - box.right + past),
      bottom: Math.max(past, target.bottom - box.bottom + past),
      left: Math.max(past, box.left - target.left + past),
    },
    duration: (full ? (opening ? 620 : 680) : 440) / speed,
    opening,
    full,
    draw: (progress) => {
      const t = opening ? 1 - progress : progress;
      return { ...still, pinch: glide(clamp(t / 0.55)), slide: clamp((t - 0.18) / 0.82) ** 2.2 };
    },
  });
}

// ── Public API ────────────────────────────
/** Pours `node` into its target (`options.target`: a dock button, say); it stays hidden (`opacity: 0`) until an open
 *  effect. */
export function closeGenie(node: HTMLElement, options: GenieOptions = {}): Promise<void> {
  return transition(node, "close", options, (full, speed) => play(node, full, speed, false, options));
}

/** Pours a hidden `node` back out of its target. Shown elements are left as they are. */
export function openGenie(node: HTMLElement, options: GenieOptions = {}): Promise<void> {
  return transition(node, "open", options, (full, speed) => play(node, full, speed, true, options));
}
