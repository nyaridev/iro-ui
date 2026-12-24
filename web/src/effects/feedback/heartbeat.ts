// Heartbeat: "liked". Two beats, lub-dub, the second softer: the element swells a little, flushes warm behind its content
// and sends a soft wave out with each, and a few small hearts drift up from its top. Smooth motion beats smaller, without
// the hearts; reduced motion only flushes; off does nothing. It moves with `scale`, so it adds to the element's own
// transform.

// ── Dependencies ──────────────────────────
import { css, shade } from "../color";
import { motionOf } from "../motion";
import { type FeedbackOptions, held } from "../options";
import { addPart, animate, sampled, smooth, within } from "./animate";
import { rimLight, spread } from "./light";

// ── Constants ─────────────────────────────
const HEART =
  "M12 20.6C5.4 15.9 2.6 12.6 2.6 8.9 2.6 6 4.8 3.9 7.5 3.9c1.8 0 3.5.9 4.5 2.5 1-1.6 2.7-2.5 4.5-2.5 2.7 0 4.9 2.1 4.9 5 0 3.7-2.8 7-9.4 11.7z";
/** When each heart leaves, left to right: spread by hand, so no two side by side leave together. */
const LEAVES = [2, 0, 4, 1, 5, 3];
/** When the beats come, 0 to 1. */
const LUB = 0.13;
const DUB = 0.36;

// ── Private helpers ───────────────────────
/** One beat at `when`: up quickly, down slower. */
const thump = (t: number, when: number) => Math.exp(-(((t - when) / (t < when ? 0.055 : 0.1)) ** 2));

/** The warmth behind `node`'s content, which rises with each beat; resolves once it's cool. */
async function flush(node: HTMLElement, color: string, duration: number, warmth: (t: number) => number) {
  const [holder, remove] = addPart(node, "iro-under iro-flush");
  const rgb = shade(node, color);
  holder.style.backgroundImage = `radial-gradient(120% 130% at 50% 60%, ${css(rgb, 0.34)}, ${css(rgb, 0.12)} 60%, ${css(rgb, 0.05)})`;
  const keyframes = sampled(30, (t) => ({ opacity: warmth(t).toFixed(3) }));
  await holder.animate(keyframes, { duration }).finished.catch(() => undefined);
  remove();
}

/** Lets a few hearts drift up from `node`'s top, swaying, each at its own pace. */
function hearts(node: HTMLElement, color: string, speed: number) {
  const box = node.getBoundingClientRect();
  const holder = document.createElement("span");
  holder.className = "iro-burst";
  holder.setAttribute("aria-hidden", "true");
  Object.assign(holder.style, { left: `${box.left + box.width / 2}px`, top: `${box.top}px` });
  holder.innerHTML = `<svg class="iro-heart" viewBox="0 0 24 24"><path d="${HEART}"/></svg>`.repeat(LEAVES.length);
  (node.closest<HTMLElement>("[data-iro-style]") ?? document.body).appendChild(holder);
  const tint = css(shade(node, color));
  const wide = Math.min(box.width * 0.7, 110);
  const flights = [...holder.children].map((heart, i) => {
    const piece = heart as SVGElement;
    const x = ((i + 0.5) / LEAVES.length - 0.5) * wide;
    const size = 9 + ((i * 7) % 4) * 2;
    const rise = 34 + ((i * 11) % 5) * 9;
    piece.style.setProperty("--size", `${size}px`);
    piece.style.color = tint;
    const keyframes = sampled(28, (t) => {
      const sway = Math.sin(t * 5 + i * 2.1) * 5 * t;
      const grown = smooth(0, 0.2, t) * (1 + 0.25 * Math.sin(Math.PI * smooth(0.05, 0.4, t)));
      return {
        transform: `translate(${(x + sway).toFixed(1)}px, ${(6 - rise * (1 - (1 - t) ** 1.9)).toFixed(1)}px) rotate(${(Math.cos(t * 5 + i * 2.1) * 14).toFixed(1)}deg) scale(${grown.toFixed(3)})`,
        opacity: (smooth(0, 0.12, t) * (1 - smooth(0.5, 1, t))).toFixed(3),
      };
    });
    const timing = { duration: (900 + (i % 3) * 130) / speed, delay: (100 + LEAVES[i] * 60) / speed };
    return piece.animate(keyframes, { ...timing, fill: "both" }).finished;
  });
  void Promise.allSettled(flights).then(() => holder.remove());
}

// ── Public API ────────────────────────────
/** Beats `node` twice, for a like or a favorite; resolves when it's still. */
export async function heartbeat(node: HTMLElement, options: FeedbackOptions = {}): Promise<void> {
  const mode = motionOf(node);
  if (mode === "off") return;
  const speed = held(options.speed, 1, 0.25, 4);
  const color = options.color ?? "var(--iro-pink)";
  const full = mode === "full";
  const duration = (mode === "reduced" ? 900 : 1000) / speed;
  const beats = (t: number) => (thump(t, LUB) + 0.6 * thump(t, DUB)) * smooth(0, 0.05, t);
  const warmth = (t: number) => Math.max(beats(t), 0.55 * smooth(0.05, LUB, t)) * (1 - smooth(0.45, 1, t));
  // A new one takes the place of one still beating.
  for (const old of node.querySelectorAll(":scope > .iro-flush")) for (const last of old.getAnimations()) last.cancel();
  const warm = flush(node, color, duration, warmth);
  if (mode === "reduced") return warm;
  if (full) hearts(node, color, speed);
  const { waves } = rimLight(node, color);
  const swell = within(node, full ? 0.075 : 0.035, full ? 10 : 5);
  const reach = full ? 16 : 7;
  const keyframes = sampled(50, (t) => ({
    // Between the beats it draws in a hair, as a heart does.
    scale: (1 + swell * (beats(t) - 0.14 * thump(t, 0.24)) * (1 - smooth(0.62, 0.9, t))).toFixed(4),
    boxShadow: waves(0.6 * warmth(t), [
      spread((t - LUB + 0.03) / 0.55, reach, 0.34),
      spread((t - DUB + 0.03) / 0.6, reach * 0.75, 0.24),
    ]),
  }));
  await animate(node, "heartbeat", keyframes, { duration });
}
