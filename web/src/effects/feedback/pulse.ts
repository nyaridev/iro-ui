// Attention pulse: "look here". The window's edge lights up in the spark color and two soft bands of light leave it, one
// after the other, thinning as they spread, once or a few times. The bands follow the element's corners and add to its
// own shadows. Smooth motion keeps them closer; reduced motion only fades a glow in and out, without spreading; off does
// nothing. It leaves no style behind.

// ── Dependencies ──────────────────────────
import { motionOf } from "../motion";
import { held, type PulseOptions } from "../options";
import { animate, sampled, smooth } from "./animate";
import { rimLight, spread } from "./light";

// ── Public API ────────────────────────────
/** Pulses soft bands of light out of `node`'s edge; resolves when the last has faded. */
export async function pulse(node: HTMLElement, options: PulseOptions = {}): Promise<void> {
  const mode = motionOf(node);
  if (mode === "off") return;
  const speed = held(options.speed, 1, 0.25, 4);
  const strength = held(options.strength, 1, 0.25, 3);
  const count = Math.round(held(options.count, 1, 1, 3));
  const { glow, waves } = rimLight(node, options.color ?? "var(--iro-spark)", strength);
  if (mode === "reduced") {
    const keyframes = [{ boxShadow: glow(18, 2, 0) }, { boxShadow: glow(18, 2, 1) }, { boxShadow: glow(18, 2, 0) }];
    return animate(node, "pulse", keyframes, { duration: 700 / speed, iterations: count });
  }
  const reach = (mode === "full" ? 22 : 10) * strength;
  const keyframes = sampled(44, (t) => ({
    boxShadow: waves(0.85 * smooth(0, 0.07, t) * (1 - smooth(0.3, 0.9, t)), [
      spread((t - 0.03) / 0.72, reach, 0.34),
      spread((t - 0.24) / 0.74, reach * 0.72, 0.3),
    ]),
  }));
  return animate(node, "pulse", keyframes, { duration: (mode === "full" ? 1150 : 800) / speed, iterations: count });
}
