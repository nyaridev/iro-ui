// A small burst for rewards: light blooms at an element's center, streaks shoot out of it, and stars and
// specks fly after them. They're thrown, so they slow in the air, drop a little, tumble and twinkle as they fade; a big
// element throws them farther, clear of its edge. Only in full motion: it's decoration, and every other mode skips it.

// ── Dependencies ──────────────────────────
import { motionOf } from "../motion";
import { sampled, smooth } from "./animate";

// ── Constants ─────────────────────────────
const STAR = "M12 3.8l2.5 5.2 5.7.8-4.1 4 1 5.6-5.1-2.7-5.1 2.7 1-5.6-4.1-4 5.7-.8z";
const STARS = 9;
const SPECKS = 16;
const RAYS = 9;
/** How long the slowest piece flies, the streaks and the bloom, in ms. */
const LIFE = 950;
const SHOOT = 460;
const BLOOM = 420;

// ── Private helpers ───────────────────────
/** One flying piece, as keyframes: thrown `far` px along `angle`, turning `turn` degrees, its light flickering from
 *  `phase` on. */
function flight(angle: number, far: number, turn: number, phase: number): Keyframe[] {
  return sampled(28, (t) => {
    // The air stops it early on; then it drops.
    const out = 1 - Math.exp(-4.6 * t);
    const x = Math.cos(angle) * far * out;
    const y = Math.sin(angle) * far * out + 18 * t * t;
    const twinkle = 0.78 + 0.22 * Math.sin(phase + t * 26);
    return {
      transform: `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) rotate(${(turn * out).toFixed(0)}deg) scale(${(0.2 + 0.8 * smooth(0, 0.2, t) - 0.65 * smooth(0.5, 1, t)).toFixed(3)})`,
      opacity: (smooth(0.02, 0.1, t) * (1 - smooth(0.55, 1, t)) * twinkle).toFixed(3),
    };
  });
}

/** A streak along `angle`, `far` px long at most: its tip leaves first and its tail runs after it. */
function streak(angle: number, far: number): Keyframe[] {
  return sampled(20, (t) => {
    const tip = 1 - (1 - t) ** 3;
    const tail = 1 - (1 - Math.max(0, (t - 0.12) / 0.88)) ** 2;
    return {
      transform: `rotate(${angle.toFixed(3)}rad) translateX(${(far * (0.16 + 0.84 * Math.min(tail, tip))).toFixed(1)}px) scaleX(${(0.84 * Math.max(0, tip - tail)).toFixed(3)})`,
      opacity: (smooth(0, 0.08, t) * (1 - smooth(0.6, 1, t))).toFixed(3),
    };
  });
}

// ── Public API ────────────────────────────
/** Bursts sparkles out of `node`'s center. They're drawn over everything and removed once they fade. */
export function burst(node: HTMLElement) {
  if (motionOf(node) !== "full") return;
  const rect = node.getBoundingClientRect();
  const root = node.closest<HTMLElement>("[data-iro-style]") ?? document.body;
  // How much farther than out of an icon it goes.
  const wide = Math.min(1.7, Math.max(1, Math.hypot(rect.width, rect.height) / 48));
  const holder = document.createElement("span");
  holder.className = "iro-burst";
  holder.setAttribute("aria-hidden", "true");
  holder.style.left = `${rect.left + rect.width / 2}px`;
  holder.style.top = `${rect.top + rect.height / 2}px`;
  holder.innerHTML = `<i class="iro-burst-bloom"></i>${'<i class="iro-burst-ray"></i>'.repeat(RAYS)}${'<i class="iro-burst-speck"></i>'.repeat(SPECKS)}${`<svg class="iro-burst-star" viewBox="0 0 24 24"><path d="${STAR}"/></svg>`.repeat(STARS)}`;
  root.appendChild(holder);

  const [bloom, ...rest] = [...holder.children] as (HTMLElement | SVGElement)[];
  bloom.animate(
    sampled(16, (t) => ({
      transform: `scale(${(wide * (0.3 + 0.8 * (1 - (1 - t) ** 3))).toFixed(3)})`,
      opacity: (smooth(0, 0.1, t) * (1 - t) ** 1.6).toFixed(3),
    })),
    { duration: BLOOM, fill: "both" },
  );
  rest.slice(0, RAYS).forEach((ray, i) => {
    // Spaced by hand, not by chance: no gaps, no clumps.
    const angle = ((i + 0.5) / RAYS) * 2 * Math.PI + 0.16 * Math.sin(i * 4);
    const far = (34 + ((i * 5) % 4) * 6) * wide;
    ray.style.width = `${far}px`;
    ray.animate(streak(angle, far), { duration: SHOOT, fill: "both" });
  });
  rest.slice(RAYS).forEach((piece, i) => {
    const star = i - SPECKS;
    const [angle, far, size] =
      star >= 0
        ? [
            (star / STARS) * 2 * Math.PI + 0.4 + 0.2 * Math.sin(star * 5),
            30 + ((star * 5) % 4) * 7,
            (8 + ((star * 7) % 4) * 2.5) * Math.sqrt(wide),
          ]
        : [(i / SPECKS) * 2 * Math.PI + 0.1 + 0.3 * Math.sin(i * 3), 18 + ((i * 7) % 5) * 9, 2 + (i % 3) * 0.9];
    piece.style.setProperty("--size", `${size.toFixed(1)}px`);
    const turn = (star % 2 ? -1 : 1) * (110 + ((i * 31) % 90));
    const duration = LIFE - ((i * 37) % 5) * 60;
    piece.animate(flight(angle, far * wide, turn, i * 1.9), { duration, fill: "both" });
  });
  setTimeout(() => holder.remove(), LIFE + 50);
}
