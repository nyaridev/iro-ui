// Success: "saved" or "done". Two comets of light leave the middle of the top edge, run down either side and meet at the
// bottom. As they meet, the element lifts like a spring, a sheen crosses it behind its content, and the light lets go of
// the edge as a soft halo. Smooth motion lifts less and keeps the halo closer; reduced motion only glows; off does
// nothing. It moves with `scale`, so it adds to the element's own transform.

// ── Dependencies ──────────────────────────
import { css, shade } from "../color";
import { motionOf } from "../motion";
import { type FeedbackOptions, held } from "../options";
import { addPart, animate, sampled, smooth, within } from "./animate";
import { rimLight, sheen, spread } from "./light";

// ── Constants ─────────────────────────────
/** When the comets meet, 0 to 1. */
const MET = 0.4;
/** A comet's tail, of its side of the edge, and in how many strokes laid on each other it thins out. */
const TAIL = 0.55;
const STROKES = 7;

// ── Private helpers ───────────────────────
/** How far the comets have come, 0 to 1: they gather speed and arrive with it. */
const run = (t: number) => {
  const x = Math.min(1, t / MET);
  return x * x * (2.1 - 1.1 * x);
};

/** Both halves of a line on `node`'s edge, from the middle of its top to the middle of its bottom. */
function halves(node: HTMLElement) {
  const [width, height] = [node.offsetWidth, node.offsetHeight];
  const round = parseFloat(getComputedStyle(node).borderTopLeftRadius) || 0;
  const r = Math.max(0, Math.min(round, width / 2, height / 2) - 0.75);
  const [x, y, right, bottom] = [0.75, 0.75, width - 0.75, height - 0.75];
  const middle = width / 2;
  return {
    size: [width, height],
    paths: [
      `M${middle} ${y}H${right - r}A${r} ${r} 0 0 1 ${right} ${y + r}V${bottom - r}A${r} ${r} 0 0 1 ${right - r} ${bottom}H${middle}`,
      `M${middle} ${y}H${x + r}A${r} ${r} 0 0 0 ${x} ${y + r}V${bottom - r}A${r} ${r} 0 0 0 ${x + r} ${bottom}H${middle}`,
    ],
  };
}

/** Runs the two comets around `node`; resolves once their light is gone. */
async function comets(node: HTMLElement, color: string, duration: number) {
  const { size, paths } = halves(node);
  const [holder, remove] = addPart(node, "iro-trace");
  // A part starts inside the border; the light runs on it.
  Object.assign(holder.style, { left: `${-node.clientLeft}px`, top: `${-node.clientTop}px` });
  const strokes = Array.from({ length: STROKES + 1 }, (_, i) => i);
  // The first stroke is the faint line that stays behind them; the others make the tail, each shorter and wider.
  holder.innerHTML = `<svg width="${size[0]}" height="${size[1]}">${paths
    .map((d) =>
      strokes
        .map((i) => `<path pathLength="1" d="${d}" stroke-width="${i ? 1.1 + (1.5 * i) / STROKES : 1.5}"/>`)
        .join(""),
    )
    .join("")}</svg>`;
  const svg = holder.firstElementChild as SVGSVGElement;
  svg.style.color = css(shade(node, color));
  const lines = [...svg.querySelectorAll("path")].map((path, ix) => {
    const i = ix % (STROKES + 1);
    path.style.opacity = i ? "0.34" : "0.4";
    return path.animate(
      sampled(40, (t) => {
        const head = run(t);
        // Once they've met, the tails run in after them.
        const tail = TAIL * (1 - (i - 1) / STROKES) * (1 - smooth(MET, MET + 0.16, t));
        const from = i ? Math.max(0, head - tail) : 0;
        return {
          strokeDasharray: `${(head - from).toFixed(4)} 3`,
          strokeDashoffset: `${(-from).toFixed(4)}`,
          // A dash of no length still leaves a dot.
          strokeOpacity: head - from > 0.002 ? 1 : 0,
        };
      }),
      { duration },
    ).finished;
  });
  const fade = svg.animate(
    sampled(24, (t) => ({ opacity: smooth(0, 0.05, t) * (1 - smooth(MET + 0.04, 0.86, t)) })),
    { duration },
  );
  await Promise.all([fade.finished, ...lines]).catch(() => undefined);
  remove();
}

// ── Public API ────────────────────────────
/** Runs light around `node`, then lifts it and lets the light go; resolves when it has faded. */
export async function success(node: HTMLElement, options: FeedbackOptions = {}): Promise<void> {
  const mode = motionOf(node);
  if (mode === "off") return;
  const speed = held(options.speed, 1, 0.25, 4);
  const color = options.color ?? "var(--iro-success)";
  const { glow, waves } = rimLight(node, color);
  if (mode === "reduced") {
    const keyframes = [{ boxShadow: glow(16, 2, 0) }, { boxShadow: glow(16, 2, 1) }, { boxShadow: glow(16, 2, 0) }];
    return animate(node, "success", keyframes, { duration: 700 / speed });
  }
  const full = mode === "full";
  const lift = full ? within(node, 0.035, 9) : within(node, 0.014, 4);
  const reach = full ? 18 : 8;
  const duration = (full ? 1050 : 800) / speed;
  // A new one takes the place of one still running.
  for (const old of node.querySelectorAll(":scope > .iro-trace *"))
    for (const last of old.getAnimations()) last.cancel();
  void comets(node, color, duration);
  void sheen(node, color, 0.2, duration, MET - 0.06, MET + 0.42);
  const keyframes = sampled(48, (t) => {
    const since = Math.max(0, t - MET + 0.02);
    // Let go like a spring: past its size, a hair under, and still.
    const spring = Math.exp(-since * 8.5) * Math.sin(since * 15) * 1.65;
    return {
      scale: (1 + lift * spring).toFixed(4),
      boxShadow: waves(0, [spread(since / 0.6, reach, 0.3), spread((since - 0.05) / 0.6, reach * 0.5, 0.2)], 0.7),
    };
  });
  return animate(node, "success", keyframes, { duration });
}
