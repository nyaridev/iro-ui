// Bounce: "something new here". It crouches, leaps and lands three times, each hop lower, like an app icon in a dock
// calling for you: it falls as things fall, stretches as it flies and gives as it lands. A pool of accent light on the
// ground under it spreads and dims as it rises, and flares as it lands. Smooth motion hops once, lower, without the
// squash; reduced motion flashes an accent outline instead of moving; off does nothing. It moves with
// `translate` and `scale` from its bottom edge, so it adds to the element's own transform, and it leaves no style behind.

// ── Dependencies ──────────────────────────
import { motionOf } from "../motion";
import { type BounceOptions, held } from "../options";
import { addPart, animate, outlineFlash, sampled, smooth, within } from "./animate";

// ── Constants ─────────────────────────────
/** Each hop: when it leaves the ground and lands, and how high it goes, of the first. */
const HOPS = {
  full: [
    [0.1, 0.5, 1],
    [0.5, 0.77, 0.42],
    [0.77, 0.92, 0.12],
  ],
  smooth: [[0, 0.84, 0.55]],
} as const;

// ── Private helpers ───────────────────────
/** How high it is at `t`, of the first hop, and how hard it has just landed, 0 to 1. */
function hop(t: number, full: boolean): [up: number, landed: number] {
  let up = 0;
  let landed = 0;
  for (const [from, to, high] of HOPS[full ? "full" : "smooth"]) {
    const u = (t - from) / (to - from);
    if (u > 0 && u < 1) up = high * 4 * u * (1 - u);
    if (t >= to) landed = Math.max(landed, Math.sqrt(high) * Math.exp(-(t - to) / 0.07));
  }
  return [up, landed];
}

/** The pool of light on the ground under `node`, which stays there as it hops; resolves once it's out. */
async function pool(node: HTMLElement, height: number, full: boolean, duration: number) {
  for (const old of node.querySelectorAll(":scope > .iro-pool")) for (const last of old.getAnimations()) last.cancel();
  const [light, remove] = addPart(node, "iro-pool");
  const keyframes = sampled(48, (t) => {
    const [up, landed] = hop(t, full);
    return {
      transform: `translateY(${(height * up).toFixed(2)}px) scale(${(0.86 + 0.2 * up + 0.16 * landed).toFixed(3)}, ${(1 + 0.3 * up).toFixed(3)})`,
      opacity: ((0.5 - 0.3 * up + 0.5 * landed) * smooth(0, 0.08, t) * (1 - smooth(0.8, 1, t))).toFixed(3),
    };
  });
  await light.animate(keyframes, { duration }).finished.catch(() => undefined);
  remove();
}

// ── Public API ────────────────────────────
/** Bounces `node` to call attention to it; resolves when it has landed. */
export async function bounce(node: HTMLElement, options: BounceOptions = {}): Promise<void> {
  const mode = motionOf(node);
  if (mode === "off") return;
  const speed = held(options.speed, 1, 0.25, 4);
  if (mode === "reduced") return outlineFlash(node, "bounce", "var(--iro-accent)", 1, 520 / speed);
  const full = mode === "full";
  const height = 16 * held(options.height, 1, 0.25, 3);
  // The squash in hundredths of the size, up to about 1.4 px each on a window.
  const give = full ? within(node, 0.01, 1.4) : 0;
  const duration = (full ? 900 : 480) / speed;
  void pool(node, height, full, duration);
  const keyframes = sampled(48, (t) => {
    const up = height * hop(t, full)[0];
    // It crouches before it leaps.
    let tall = t < 0.1 ? -8 * Math.sin((Math.PI * t) / 0.1) : 0;
    for (const [from, to, high] of HOPS[full ? "full" : "smooth"]) {
      const u = (t - from) / (to - from);
      if (u > 0 && u < 1) tall += 6 * high * (1 - 2 * u) ** 2 * Math.min(1, u * 5);
      // Each landing presses it flat, and it springs back.
      const since = t - to;
      if (since >= 0) tall -= 11 * Math.sqrt(high) * Math.exp(-since / 0.035) * Math.cos(since * 42);
    }
    return {
      translate: `0 ${(-up).toFixed(2)}px`,
      scale: `${(1 - give * tall * 0.8).toFixed(4)} ${(1 + give * tall).toFixed(4)}`,
      transformOrigin: "50% 100%",
    };
  });
  return animate(node, "bounce", keyframes, { duration });
}
