// Confetti for a big moment (a goal reached, a plan bought), where `burst` is for a small one: paper is thrown up out of
// an element, slows in the air and flutters down. Some pieces are nearer than others: bigger,
// quicker and brighter. Each catches the light as it turns over. Only in full motion: it's decoration, and every other
// mode skips it.

// ── Dependencies ──────────────────────────
import { css, type Rgb, shade } from "../color";
import { motionOf } from "../motion";

// ── Constants ─────────────────────────────
const COUNT = 110;
/** How long it lasts, in seconds. */
const LIFE = 2.8;
/** How quickly the air stops a piece, and how fast it falls once it has, in px a second. */
const DRAG = 3.4;
const FALL = 150;
/** How far around the element it's drawn, in px: nothing flies farther. */
const ROOM = { side: 420, top: 400, bottom: 480 };
const COLORS = ["accent", "spark", "pink", "yellow", "success"].map((name) => `var(--iro-${name})`);
/** How many steps of light a color has, from turned away to full on. */
const LIGHTS = 12;

// ── Private helpers ───────────────────────
/** An even number from 0 to 1 for piece `i`, another for each `k`: spread out, not random, so there are no clumps. */
const part = (i: number, k: number) => (0.5 + i * (0.7548777 + 0.1031 * k) + k * 0.5698403) % 1;

const smooth = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

/** How near piece `i` is, 0.7 to 1.3. */
const near = (i: number) => 0.7 + 0.6 * part(i, 10);

/** `rgb` as paper tipped by `facing` (-1 to 1) shows it: its back is darker, and full on to the light it shines. */
function paper(rgb: Rgb, facing: number): Rgb {
  const light = facing > 0 ? 0.66 + 0.34 * facing : 0.6 - 0.12 * facing;
  const shine = 0.45 * smooth(0.82, 1, facing);
  return rgb.map((part) => Math.round(part * light + (255 - part * light) * shine)) as Rgb;
}

/** Piece `i`, `t` seconds in: where it is from the element's center, its turn, how it's tipped, and how solid it is. */
function piece(i: number, t: number) {
  const angle = -Math.PI / 2 + (part(i, 1) - 0.5) * 2.3;
  const speed = (460 + 620 * part(i, 2)) * near(i);
  const gone = (1 - Math.exp(-DRAG * t)) / DRAG;
  // The lighter it falls, the wider it sways.
  const sway = 10 + 22 * part(i, 3);
  const beat = 3 + 3 * part(i, 4);
  const fluttering = 1 - Math.exp(-1.6 * t);
  return {
    x: Math.cos(angle) * speed * gone + Math.sin(t * beat + i) * sway * fluttering,
    y: Math.sin(angle) * speed * gone + FALL * near(i) * (0.7 + 0.6 * part(i, 5)) * (t - gone),
    turn: i + (part(i, 6) - 0.5) * 9 * t + 0.5 * Math.sin(t * beat + i),
    tip: Math.cos(t * (6 + 9 * part(i, 7)) + i * 2),
    solid: smooth(0, 0.05, t) * (1 - smooth(LIFE * (0.55 + 0.2 * part(i, 8)), LIFE * (0.8 + 0.2 * part(i, 8)), t)),
  };
}

/** Draws one piece: strips, squares and disks. `colors` are its own from dark to light. */
function draw(on: CanvasRenderingContext2D, i: number, t: number, colors: string[]) {
  const { x, y, turn, tip, solid } = piece(i, t);
  if (solid <= 0) return;
  const lit = (facing: number) => colors[Math.round(((facing + 1) / 2) * (LIGHTS - 1))];
  on.save();
  on.translate(x, y);
  on.globalAlpha = solid;
  const size = (6 + 4 * part(i, 9)) * near(i);
  const long = i % 3 === 0 ? size * 1.7 : size;
  on.rotate(turn);
  // Edge on it's nearly gone, but never quite.
  on.scale(1, Math.sign(tip || 1) * Math.max(Math.abs(tip), 0.08));
  on.fillStyle = lit(tip);
  on.beginPath();
  if (i % 5 === 4) on.arc(0, 0, size / 2, 0, 2 * Math.PI);
  else on.rect(-long / 2, -size / 2, long, i % 3 === 0 ? size * 0.55 : size);
  on.fill();
  on.restore();
}

// ── Public API ────────────────────────────
/** Throws confetti up out of `node`'s center. It's drawn over everything and removed once it has fallen. */
export function confetti(node: HTMLElement) {
  if (motionOf(node) !== "full") return;
  const box = node.getBoundingClientRect();
  const canvas = document.createElement("canvas");
  const on = canvas.getContext("2d");
  if (!on) return;
  const papers = COLORS.map((color) => {
    const rgb = shade(node, color);
    return Array.from({ length: LIGHTS }, (_, i) => css(paper(rgb, (i / (LIGHTS - 1)) * 2 - 1)));
  });
  const [x, y] = [box.left + box.width / 2, box.top + box.height / 2];
  const [width, height] = [ROOM.side * 2, ROOM.top + ROOM.bottom];
  const ratio = Math.min(devicePixelRatio || 1, 2);
  canvas.className = "iro-confetti";
  canvas.setAttribute("aria-hidden", "true");
  canvas.width = width * ratio;
  canvas.height = height * ratio;
  Object.assign(canvas.style, { left: `${x - ROOM.side}px`, top: `${y - ROOM.top}px`, width: `${width}px` });
  document.body.appendChild(canvas);

  const start = performance.now();
  // The far pieces first, so the near ones fly in front of them.
  const order = Array.from({ length: COUNT }, (_, i) => i).sort((a, b) => near(a) - near(b));
  const frame = () => {
    const t = (performance.now() - start) / 1000;
    if (t >= LIFE) return canvas.remove();
    on.setTransform(ratio, 0, 0, ratio, ROOM.side * ratio, ROOM.top * ratio);
    on.clearRect(-ROOM.side, -ROOM.top, width, height);
    for (const i of order) draw(on, i, t, papers[i % papers.length]);
    requestAnimationFrame(frame);
  };
  frame();
}
