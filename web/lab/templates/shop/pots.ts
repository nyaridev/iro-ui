// Kiln Lane's pots, as photos for Shop and cut out of them, so Checkout can pack them and Order tracking can fire them. They're drawn in potPhoto.ts's hand, all at one scale (18 units to a centimeter), with the shapes it
// doesn't have. A piece can also be bare clay waiting for its firing, or gone, with only its outline left.

// ── Dependencies ──────────────────────────
import { type Glaze, potPhoto } from "../potPhoto";

// ── Types ─────────────────────────────────
export type Shape = "mug" | "tumbler" | "bowl" | "serving" | "plate" | "vase" | "bottle" | "jug" | "teapot";
export type Finish = Glaze | "bare";

interface Drawing {
  body: string;
  /** Its opening: center, then half its width and height. */
  rim?: [number, number, number, number];
  /** Half its width. */
  half: number;
  /** Where its glaze ends. */
  line: number;
  /** What the cutout shows: left, top, width, height. Every piece stands on the bottom edge. */
  box: [number, number, number, number];
}

// ── Constants ─────────────────────────────
/** From light to dark, as in potPhoto.ts; bare clay comes out of its first firing pink. */
const COLORS: Record<Finish, [string, string, string]> = {
  tide: ["#9cc3c2", "#4f8790", "#275560"],
  oat: ["#f4ead8", "#dfcdb0", "#b89d78"],
  iron: ["#8a5a48", "#54322a", "#2f1b18"],
  bare: ["#e9c4ad", "#d6a78c", "#a87b62"],
};
const CLAY = "#c79a76";
const FLOOR = 298;

const DRAWINGS: Record<Shape, Drawing> = {
  mug: {
    body: "M160 118v138c0 26 20 42 46 42h68c26 0 46-16 46-42V118z",
    rim: [240, 118, 80, 17],
    half: 80,
    line: 246,
    box: [156, 98, 222, 200],
  },
  tumbler: {
    body: "M176 170l9 106c2 14 12 22 27 22h56c15 0 25-8 27-22l9-106z",
    rim: [240, 170, 64, 13],
    half: 64,
    line: 250,
    box: [172, 154, 136, 144],
  },
  bowl: {
    body: "M108 168c4 78 60 128 104 130h56c44-2 100-52 104-130z",
    rim: [240, 168, 132, 26],
    half: 132,
    line: 250,
    box: [104, 138, 272, 160],
  },
  serving: {
    body: "M54 146c8 92 86 148 150 152h72c64-4 142-60 150-152z",
    rim: [240, 146, 186, 32],
    half: 186,
    line: 236,
    box: [50, 110, 380, 188],
  },
  plate: { body: "M240 6a146 146 0 1 0 .1 0z", half: 146, line: 224, box: [90, 2, 300, 296] },
  vase: {
    body: "M206 74c2 44-56 66-56 134 0 56 36 90 64 90h52c28 0 64-34 64-90 0-68-58-90-56-134z",
    rim: [240, 74, 34, 8],
    half: 90,
    line: 236,
    box: [146, 62, 188, 236],
  },
  bottle: {
    body: "M220-34c3 80-50 104-50 214 0 74 22 118 44 118h52c22 0 44-44 44-118 0-110-53-134-50-214z",
    rim: [240, -34, 20, 5],
    half: 70,
    line: 206,
    box: [166, -42, 148, 340],
  },
  jug: {
    body: "M190 62c4 42-48 70-48 144 0 58 36 92 64 92h68c28 0 64-34 64-92 0-74-52-102-48-144z",
    rim: [240, 62, 50, 11],
    half: 98,
    line: 226,
    box: [138, 44, 262, 254],
  },
  teapot: {
    body: "M196 160c-40 8-62 36-62 68 0 44 36 70 66 70h80c30 0 66-26 66-70 0-32-22-60-62-68z",
    half: 106,
    line: 254,
    box: [54, 104, 352, 194],
  },
};

const urls = new Map<string, string>();

// ── Private helpers ───────────────────────
/** Iron specks in the clay: the same ones every time. */
const specks = Array.from({ length: 74 }, (_, i) => {
  const x = 56 + ((i * i * 37 + i * 71) % 368);
  const y = ((i * i * 53 + i * 19) % 326) - 30;
  return `<circle cx="${x}" cy="${y}" r="${0.7 + (i % 3) * 0.45}"/>`;
}).join("");

const SIDE = `<linearGradient id="side"><stop stop-color="#1c120c" stop-opacity=".12"/><stop offset=".2" stop-color="#fff" stop-opacity=".28"/><stop offset=".42" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#1c120c" stop-opacity=".45"/></linearGradient>`;

/** What sticks out of a piece, behind its body: a handle, a spout. */
function behind(shape: Shape, mid: string): string {
  const handle = (path: string, light: string, width: number) =>
    `<path d="${path}" fill="none" stroke="${mid}" stroke-width="${width}" stroke-linecap="round"/><path d="${light}" fill="none" stroke="#fff" stroke-opacity=".2" stroke-width="4" stroke-linecap="round"/>`;
  if (shape === "mug") return handle("M312 146c62-14 76 92-4 92", "M316 142c52-8 60 60 28 82", 21);
  if (shape === "jug")
    return `${handle("M286 84c74-22 112 18 96 68-8 28-30 44-54 54", "M296 78c56-12 86 14 82 52", 20)}<path d="M206 54c-20-6-42-4-52 4 18 8 32 22 42 44z" fill="${mid}"/>`;
  if (shape === "teapot")
    return `${handle("M326 186c62-20 88 66 14 78", "M332 180c44-8 60 34 36 58", 18)}<path d="M150 210c-36-4-44-36-62-66l-26 8c10 54 30 106 84 116z" fill="${mid}"/><path d="M88 146c16 28 24 56 54 66" fill="none" stroke="#fff" stroke-opacity=".25" stroke-width="4" stroke-linecap="round"/><ellipse cx="75" cy="148" rx="14" ry="5" fill="#1c120c" opacity=".5" transform="rotate(-17 75 148)"/>`;
  return "";
}

/** What closes a piece at the top: its opening, a lid, or a plate's well. */
function top(shape: Shape, [light, mid, dark]: [string, string, string]): string {
  if (shape === "teapot")
    return `<path d="M194 162c4-26 24-34 46-34s42 8 46 34z" fill="${mid}"/><path d="M206 146c6-10 18-14 30-14" fill="none" stroke="#fff" stroke-opacity=".4" stroke-width="4" stroke-linecap="round"/><path d="M190 162c16 9 84 9 100 0" fill="none" stroke="${dark}" stroke-width="5" stroke-linecap="round"/><circle cx="240" cy="119" r="13" fill="${mid}"/><circle cx="236" cy="114" r="4" fill="${light}"/>`;
  if (shape === "plate")
    return `<circle cx="240" cy="152" r="143" fill="none" stroke="${light}" stroke-width="5"/><circle cx="240" cy="154" r="98" fill="none" stroke="${dark}" stroke-opacity=".5" stroke-width="7"/><circle cx="240" cy="157" r="97" fill="none" stroke="${light}" stroke-opacity=".5" stroke-width="2.5"/><circle cx="240" cy="156" r="40" fill="none" stroke="${light}" stroke-opacity=".28" stroke-width="2.5"/>`;
  const [cx, cy, rx, ry] = DRAWINGS[shape].rim ?? [0, 0, 0, 0];
  return `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${light}"/><ellipse cx="${cx}" cy="${cy + 1.5}" rx="${rx * 0.92}" ry="${ry * 0.79}" fill="${dark}"/><ellipse cx="${cx + rx * 0.12}" cy="${cy + ry * 0.45}" rx="${rx * 0.7}" ry="${ry * 0.42}" fill="${mid}" opacity=".7"/>`;
}

/** A piece standing on y 298, with the gradients it needs. */
function drawn(shape: Shape, finish: Finish): string {
  const { body, half, line, box } = DRAWINGS[shape];
  const colors = COLORS[finish];
  const [light, mid, dark] = colors;
  const start = box[1];
  const stops = `<stop stop-color="${light}"/><stop offset=".22" stop-color="${mid}"/><stop offset=".86" stop-color="${mid}"/><stop offset="1" stop-color="${dark}"/>`;
  // The wavy line potPhoto.ts draws, carried on to both sides for the wide pieces.
  const edge = `M20-60h440v${line + 60}c-20 8-40-6-60 0s-40-8-62 2-34 14-56 2-36-8-58 4-38 4-58-4-42-6-86 2-40 6-60-2z`;
  const glazed =
    finish === "bare"
      ? `<path fill="${mid}" d="M20-60h440v380H20z"/>`
      : `<path fill="${CLAY}" d="M20-60h440v380H20z"/><path fill="${dark}" opacity=".55" d="${edge}" transform="translate(0 4)"/><path fill="url(#glaze)" d="${edge}"/>`;
  return `<defs>${SIDE}<clipPath id="body"><path d="${body}"/></clipPath><linearGradient id="glaze" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="${start}" y2="${line + 8}">${stops}</linearGradient></defs>
${behind(shape, mid)}<g clip-path="url(#body)">${glazed}<g fill="#3b2418" opacity=".32">${specks}</g><path fill="url(#side)" d="M${240 - half}-60h${half * 2}v380H${240 - half}z"/></g>${top(shape, colors)}`;
}

function url(key: string, draw: () => string): string {
  let made = urls.get(key);
  if (!made) {
    made = `data:image/svg+xml,${encodeURIComponent(draw())}`;
    urls.set(key, made);
  }
  return made;
}

// ── Public API ────────────────────────────
/** A piece's cutout: how wide and tall it is, in the units every piece shares. */
export const sizeOf = (shape: Shape): { width: number; height: number } => {
  const [, , width, height] = DRAWINGS[shape].box;
  return { width, height };
};

/** A piece without its background, standing on the image's bottom edge. */
export const potCutout = (shape: Shape, finish: Finish): string =>
  url(`cutout ${shape} ${finish}`, () => {
    const [x, y, width, height] = DRAWINGS[shape].box;
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x} ${y} ${width} ${height}" width="${width * 2}" height="${height * 2}">${drawn(shape, finish)}</svg>`;
  });

/** A piece's photo on the pale table: potPhoto.ts's own where it has the shape. */
export function potShot(shape: Shape, finish: Finish): string {
  if (finish !== "bare" && (shape === "mug" || shape === "bowl" || shape === "vase" || shape === "plate"))
    return potPhoto(shape, finish);
  return url(`shot ${shape} ${finish}`, () => {
    const { half, box } = DRAWINGS[shape];
    // Tall and wide pieces step back from the camera until they fit.
    const scale = Math.min(1, 236 / box[3], 300 / box[2]);
    const middle = box[0] + box[2] / 2;
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 380" width="960" height="760"><defs>
<linearGradient id="wall" x2="1" y2="1"><stop stop-color="#efe7db"/><stop offset="1" stop-color="#dccfbd"/></linearGradient>
<linearGradient id="fall" x2="0" y2="1"><stop stop-color="#c3b39c" stop-opacity=".7"/><stop offset="1" stop-color="#c3b39c" stop-opacity="0"/></linearGradient>
<filter id="soft" x="-30%" y="-120%" width="160%" height="340%"><feGaussianBlur stdDeviation="7"/></filter></defs>
<path fill="url(#wall)" d="M0 0h480v380H0z"/><path fill="#d9ccba" d="M0 262h480v118H0z"/><path fill="url(#fall)" d="M0 262h480v40H0z"/>
<ellipse cx="256" cy="302" rx="${(shape === "plate" ? 70 : half) * scale + 26}" ry="13" fill="#5b4634" opacity=".28" filter="url(#soft)"/>
<g transform="translate(${240 - middle * scale} ${FLOOR - FLOOR * scale}) scale(${scale})">${drawn(shape, finish)}</g></svg>`;
  });
}
