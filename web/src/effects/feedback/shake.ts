// Shake: a window saying no, for a blocked action (a click outside a dialog that can't close, a wrong password). It
// shakes side to side, quick and damped, like a head shaken once, and each side it runs into lights up from inside in
// the danger color, as if it hit a wall there. Smooth motion shakes less and more briefly; reduced motion flashes a ring in that color instead of moving; off does nothing.
// It moves with `translate` and `rotate`, so it adds to any transform the element has, and it leaves no style behind.

// ── Dependencies ──────────────────────────
import { motionOf } from "../motion";
import { held, type ShakeOptions } from "../options";
import { animate, outlineFlash, sampled, smooth, within } from "./animate";
import { rimLight } from "./light";

// ── Public API ────────────────────────────
/** Shakes `node` side to side; resolves when it has settled. */
export async function shake(node: HTMLElement, options: ShakeOptions = {}): Promise<void> {
  const mode = motionOf(node);
  if (mode === "off") return;
  const speed = held(options.speed, 1, 0.25, 4);
  if (mode === "reduced") return outlineFlash(node, "shake", "var(--iro-danger)", 2, 640 / speed);
  const strength = held(options.strength, 1, 0.25, 3);
  const full = mode === "full";
  const swings = full ? 4.5 : 3;
  const reach = (full ? 11 : 5) * strength;
  // It leans into each turn a little, more the smaller it is.
  const lean = full ? within(node, 0.02, 2.5) * (180 / Math.PI) * strength : 0;
  const { struck } = rimLight(node, "var(--iro-danger)");
  const keyframes = sampled(36, (t) => {
    const left = (1 - t) ** 1.7;
    const phase = t * swings * 2 * Math.PI;
    const swing = Math.sin(phase);
    return {
      translate: `${(reach * swing * left).toFixed(2)}px 0`,
      rotate: `${(lean * Math.sin(phase - 0.7) * left * smooth(0, 0.08, t)).toFixed(3)}deg`,
      boxShadow: struck(
        0.8 * smooth(0, 0.08, t) * (1 - smooth(0.3, 1, t)),
        Math.max(-1, Math.min(1, swing * 3)),
        0.85 * Math.abs(swing) * left ** 0.6,
      ),
    };
  });
  return animate(node, "shake", keyframes, { duration: (full ? 560 : 380) / speed });
}
