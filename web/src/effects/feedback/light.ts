// The light feedback throws around an element's edge, as shadows: they follow its corners, take no room, and add to the
// shadows it has.

// ── Dependencies ──────────────────────────
import { css, shade } from "../color";
import { addPart, sampled, smooth } from "./animate";

// ── Types ─────────────────────────────────
/** A soft band around the element: how far out it has come, in px, and how strong it is. */
export type Wave = readonly [out: number, alpha: number];

// ── Public API ────────────────────────────
/** Light on `node`'s edge in `color`, as values for `boxShadow`. */
export function rimLight(node: HTMLElement, color: string, strength = 1) {
  const rgb = shade(node, color);
  const own = getComputedStyle(node).boxShadow;
  const under = own && own !== "none" ? `, ${own}` : "";
  const lit = (alpha: number) => css(rgb, Math.min(alpha * strength, 1));
  return {
    /** A glow around the rim, `blur` px soft and spread `spread` px, at `alpha`: a tight light, a wide one and a faint
     *  far one, as light falls off, and a little on the element's own edge. */
    glow: (blur: number, spread: number, alpha: number) =>
      [
        `0 0 ${(blur * 0.35).toFixed(1)}px ${(spread * 0.5).toFixed(1)}px ${lit(alpha * 0.5)}`,
        `0 0 ${blur.toFixed(1)}px ${spread.toFixed(1)}px ${lit(alpha * 0.32)}`,
        `0 0 ${(blur * 2.6).toFixed(1)}px ${(spread * 1.5).toFixed(1)}px ${lit(alpha * 0.18)}`,
        `inset 0 0 ${(blur * 0.8).toFixed(1)}px 0px ${lit(alpha * 0.2)}${under}`,
      ].join(", "),
    /** A thin line of light on the edge, at `rim`, and the waves that have left it: the farther they are the softer, by
     *  `soft` of the way they've come. */
    waves: (rim: number, waves: readonly Wave[], soft = 0.3) =>
      [
        `0 0 0 1.5px ${lit(rim)}`,
        ...waves.map(([out, alpha]) => `0 0 ${(1 + out * soft).toFixed(1)}px ${out.toFixed(1)}px ${lit(alpha)}`),
      ].join(", ") + under,
    /** Light where it's struck from inside: a thin line all around at `rim`, and a deep one on its right side (`push`
     *  1) or its left (-1) at `alpha`. */
    struck: (rim: number, push: number, alpha: number) =>
      `0 0 0 1.5px ${lit(rim)}, inset ${(-15 * push).toFixed(1)}px 0 18px -8px ${lit(alpha)}${under}`,
  };
}

/** A band of light that crosses `node` behind its content from `from` to `to` (0 to 1) of `duration`; resolves once the
 *  duration is over. A new one takes the place of one still crossing. */
export async function sheen(
  node: HTMLElement,
  color: string,
  alpha: number,
  duration: number,
  from: number,
  to: number,
) {
  for (const old of node.querySelectorAll(":scope > .iro-under > .iro-sheen"))
    for (const last of old.getAnimations()) last.cancel();
  const [holder, remove] = addPart(node, "iro-under");
  const light = document.createElement("span");
  light.className = "iro-sheen";
  const rgb = shade(node, color);
  light.style.backgroundImage = `linear-gradient(105deg, ${css(rgb, 0)} 25%, ${css(rgb, alpha)} 50%, ${css(rgb, 0)} 75%)`;
  holder.appendChild(light);
  const keyframes = sampled(30, (t) => ({
    transform: `translateX(${(-100 + 200 * smooth(from, to, t)).toFixed(1)}%)`,
  }));
  await light.animate(keyframes, { duration, fill: "both" }).finished.catch(() => undefined);
  remove();
}

/** A wave `u` (0 to 1) of its way out to `reach` px: it leaves fast, slows, and thins as it spreads. */
export function spread(u: number, reach: number, alpha: number): Wave {
  const at = Math.min(1, Math.max(0, u));
  return [reach * (1 - (1 - at) ** 2.6), alpha * Math.min(1, at * 12) * (1 - at) ** 1.5];
}
