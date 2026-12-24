// Flash: "this changed" or "found it". A stroke of highlight sweeps across the element behind its content, bright at its
// front like a marker still wet, rests a moment, and wipes off the way it came, the way an updated row or a search hit
// catches the eye. The stroke is its own layer, over the element's background and any backdrop in it, and keeps to its
// corners. Under reduced motion it lights up and fades without sweeping; off does nothing.

// ── Dependencies ──────────────────────────
import { css, shade } from "../color";
import { motionOf } from "../motion";
import { type FeedbackOptions, held } from "../options";
import { addPart, sampled, smooth } from "./animate";

// ── Public API ────────────────────────────
/** Sweeps a highlight across `node`; resolves when it's gone. */
export async function flash(node: HTMLElement, options: FeedbackOptions = {}): Promise<void> {
  const mode = motionOf(node);
  if (mode === "off") return;
  const speed = held(options.speed, 1, 0.25, 4);
  // A new flash replaces one still fading.
  for (const old of node.querySelectorAll(":scope > .iro-sweep, :scope > .iro-sweep > .iro-stroke"))
    for (const run of old.getAnimations()) run.cancel();
  const [holder, remove] = addPart(node, "iro-under iro-sweep");
  const rgb = shade(node, options.color ?? "var(--iro-yellow)");
  const ink = (alpha: number) => css(rgb, alpha);
  if (mode === "reduced") {
    holder.style.backgroundColor = ink(0.26);
    const keyframes = [
      { opacity: 0, offset: 0 },
      { opacity: 1, offset: 0.12, easing: "ease-out" },
      { opacity: 0, offset: 1 },
    ];
    await holder.animate(keyframes, { duration: 1200 / speed }).finished.catch(() => undefined);
    return remove();
  }
  const stroke = document.createElement("span");
  stroke.className = "iro-stroke";
  // Three times as wide as the element: a long tail that thins out, the wash, and the wet front.
  stroke.style.backgroundImage = `linear-gradient(100deg, ${ink(0)} 2%, ${ink(0.17)} 22%, ${ink(0.24)} 62%, ${ink(0.6)} 67%, ${ink(0)} 69%)`;
  holder.appendChild(stroke);
  const keyframes = sampled(48, (t) => {
    // Across quickly, a slow drift while it's read, and off.
    const along = -70 + 45 * (1 - (1 - Math.min(1, t / 0.32)) ** 2.4) + 4 * t + 66 * smooth(0.42, 1.06, t) ** 1.3;
    return { transform: `translateX(${along.toFixed(2)}%)`, opacity: (1 - smooth(0.62, 1, t)).toFixed(3) };
  });
  await stroke
    .animate(keyframes, { duration: (mode === "full" ? 1250 : 1000) / speed })
    .finished.catch(() => undefined);
  remove();
}
