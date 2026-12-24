// Wiggle: "try me" or "over here", a hint. It lifts a touch and tilts back and forth like a sprung sign, smaller each
// time, and a glint in the accent color crosses it behind its content. Smooth motion tilts less, without the lift; reduced motion flashes an accent outline instead of
// moving; off does nothing. It moves with `rotate` and `scale`, so it adds to the element's own transform.

// ── Dependencies ──────────────────────────
import { motionOf } from "../motion";
import { type EffectOptions, held } from "../options";
import { animate, outlineFlash, sampled, smooth, within } from "./animate";
import { sheen } from "./light";

// ── Public API ────────────────────────────
/** Wiggles `node` as a hint; resolves when it has settled. */
export async function wiggle(node: HTMLElement, options: EffectOptions = {}): Promise<void> {
  const mode = motionOf(node);
  if (mode === "off") return;
  const speed = held(options.speed, 1, 0.25, 4);
  if (mode === "reduced") return outlineFlash(node, "wiggle", "var(--iro-accent)", 1, 520 / speed);
  const full = mode === "full";
  // Turns in radians, cut so a window's corners swing about as far as an icon's (a few px), not 20.
  const tilt = within(node, full ? 0.1 : 0.044, full ? 10 : 4.5) * (180 / Math.PI);
  const lift = full ? within(node, 0.04, 8) : 0;
  const duration = (full ? 760 : 480) / speed;
  void sheen(node, "var(--iro-accent)", 0.26, duration, 0.08, 0.72);
  const keyframes = sampled(40, (t) => ({
    // A spring let go: the same time to and fro, a little less far each time.
    rotate: `${(-tilt * Math.sin(t * 3.25 * 2 * Math.PI) * (1 - t) ** 1.5).toFixed(3)}deg`,
    scale: (1 + lift * smooth(0, 0.12, t) * (1 - smooth(0.6, 1, t))).toFixed(4),
  }));
  return animate(node, "wiggle", keyframes, { duration });
}
