// Tap: "got your press". The element gives a little under the press, and a ripple in its own text color runs out from
// where it was pressed (or its center): a thin bright front with a faint wash behind it, kept inside its rounded edge,
// fainter on a big element such as a window. Smooth motion plays it quicker, without the give; reduced motion only washes the element in and out; off does nothing. While it plays, the element
// is positioned and isolated to hold the circle.

// ── Dependencies ──────────────────────────
import { motionOf } from "../motion";
import { held, spotOf, type TapOptions } from "../options";
import { addPart, animate, sampled, smooth, within } from "./animate";

// ── Public API ────────────────────────────
/** Spreads a press circle across `node` from `options.from` (a pointer event's point, say); resolves when faded. */
export async function tap(node: HTMLElement, options: TapOptions = {}): Promise<void> {
  const mode = motionOf(node);
  if (mode === "off") return;
  const speed = held(options.speed, 1, 0.25, 4);
  const box = node.getBoundingClientRect();
  const spot = spotOf(options.from, box);
  const x = spot.x - box.left;
  const y = spot.y - box.top;
  const radius = Math.hypot(Math.max(x, box.width - x), Math.max(y, box.height - y));

  const [holder, remove] = addPart(node, "iro-tap");
  const ink = document.createElement("span");
  ink.className = "iro-tap-ink";
  Object.assign(ink.style, {
    left: `${x - radius}px`,
    top: `${y - radius}px`,
    width: `${2 * radius}px`,
    height: `${2 * radius}px`,
  });
  holder.appendChild(ink);

  // A button's circle is strong; across a whole window the same ink would gray it out, so it thins with size.
  const strength = 0.4 + 0.6 * within(node, 1, 60);
  const keyframes =
    mode === "reduced"
      ? [{ opacity: 0 }, { opacity: 0.16 * strength }, { opacity: 0 }]
      : [
          { transform: "scale(0.05)", opacity: 0.75 * strength, easing: "cubic-bezier(0.2, 0.55, 0.35, 1)" },
          { transform: "scale(0.95)", opacity: 0.42 * strength, offset: 0.6, easing: "ease-out" },
          { transform: "scale(1.2)", opacity: 0 },
        ];
  if (mode === "reduced") ink.style.background = "currentColor";
  const duration = (mode === "full" ? 720 : 460) / speed;
  if (mode === "full") {
    const give = within(node, 0.03, 3);
    const pressed = sampled(24, (t) => ({
      scale: (1 - give * smooth(0, 0.12, t) * (1 - smooth(0.14, 0.5, t))).toFixed(4),
    }));
    void animate(node, "tap", pressed, { duration });
  }
  const animation = ink.animate(keyframes, { duration });
  await animation.finished.catch(() => undefined);
  remove();
}
