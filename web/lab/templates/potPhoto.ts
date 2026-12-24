// Kiln Lane's product photos, drawn as SVG so the Lab ships no image files: a piece on a pale table, glazed down to a
// wavy line with the bare clay under it. They stand in for photographs, so their colors never follow the look.

// ── Types ─────────────────────────────────
export type Glaze = "tide" | "oat" | "iron";
export type Piece = "mug" | "above" | "three" | "bowl" | "vase" | "plate";

// ── Constants ─────────────────────────────
/** A glaze from light to dark, for the rim, the body and the pooled edge. */
const GLAZES: Record<Glaze, [string, string, string]> = {
  tide: ["#9cc3c2", "#4f8790", "#275560"],
  oat: ["#f4ead8", "#dfcdb0", "#b89d78"],
  iron: ["#8a5a48", "#54322a", "#2f1b18"],
};
const CLAY = "#c79a76";

/** What a turned piece looks like from the side: its outline, its rim, half its width, and where its glaze ends. */
const SHAPES = {
  mug: { body: "M160 118v138c0 26 20 42 46 42h68c26 0 46-16 46-42V118z", rim: [240, 118, 80, 17], half: 80, line: 246 },
  bowl: {
    body: "M108 168c4 78 60 128 104 130h56c44-2 100-52 104-130z",
    rim: [240, 168, 132, 26],
    half: 132,
    line: 250,
  },
  vase: {
    body: "M206 74c2 44-56 66-56 134 0 56 36 90 64 90h52c28 0 64-34 64-90 0-68-58-90-56-134z",
    rim: [240, 74, 34, 8],
    half: 90,
    line: 236,
  },
} as const;

const cache = new Map<string, string>();

// ── Private helpers ───────────────────────
/** Iron specks in the clay: the same ones every time. */
const specks = Array.from({ length: 46 }, (_, i) => {
  const x = 112 + ((i * i * 37 + i * 71) % 256);
  const y = 100 + ((i * i * 53 + i * 19) % 196);
  return `<circle cx="${x}" cy="${y}" r="${0.7 + (i % 3) * 0.45}"/>`;
}).join("");

const glazeStops = ([light, mid, dark]: [string, string, string]) =>
  `<stop stop-color="${light}"/><stop offset=".22" stop-color="${mid}"/><stop offset=".86" stop-color="${mid}"/><stop offset="1" stop-color="${dark}"/>`;

/** A turned piece, standing on y 298. */
function turned(shape: keyof typeof SHAPES, glaze: Glaze, id: string): string {
  const { body, rim, half, line } = SHAPES[shape];
  const [cx, cy, rx, ry] = rim;
  const [light, , dark] = GLAZES[glaze];
  const edge = `M80 60h320v${line - 60}c-22 12-40-8-62 2s-34 14-56 2-36-8-58 4-38 4-58-4-42-6-86 2z`;
  return `<defs>
<clipPath id="${id}c"><path d="${body}"/></clipPath>
<linearGradient id="${id}g" x2="0" y2="1" gradientUnits="userSpaceOnUse" y1="${cy}">${glazeStops(GLAZES[glaze])}</linearGradient>
<linearGradient id="${id}v" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="${cy}" y2="${line + 8}">${glazeStops(GLAZES[glaze])}</linearGradient>
</defs>
<ellipse cx="256" cy="300" rx="${half + 26}" ry="13" fill="#5b4634" opacity=".28" filter="url(#soft)"/>
${shape === "mug" ? `<path d="M312 146c62-14 76 92-4 92" fill="none" stroke="${GLAZES[glaze][1]}" stroke-width="21" stroke-linecap="round"/><path d="M316 142c52-8 60 60 28 82" fill="none" stroke="#fff" stroke-opacity=".2" stroke-width="4" stroke-linecap="round"/>` : ""}
<g clip-path="url(#${id}c)">
<path fill="${CLAY}" d="M80 60h320v260H80z"/>
<path fill="${dark}" opacity=".55" d="${edge}" transform="translate(0 4)"/>
<path fill="url(#${id}v)" d="${edge}"/>
<g fill="#3b2418" opacity=".32">${specks}</g>
<path fill="url(#side)" d="M${cx - half} 60h${half * 2}v260H${cx - half}z"/>
</g>
<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${light}"/>
<ellipse cx="${cx}" cy="${cy + 1.5}" rx="${rx - 6}" ry="${ry - 3.5}" fill="${dark}"/>
<ellipse cx="${cx + rx * 0.12}" cy="${cy + ry * 0.45}" rx="${rx * 0.7}" ry="${ry * 0.42}" fill="${GLAZES[glaze][1]}" opacity=".7"/>`;
}

const mugFromAbove = (glaze: Glaze) => {
  const [light, mid, dark] = GLAZES[glaze];
  return `<defs><radialGradient id="in"><stop stop-color="${mid}"/><stop offset=".7" stop-color="${dark}"/><stop offset="1" stop-color="${mid}"/></radialGradient></defs>
<ellipse cx="252" cy="214" rx="120" ry="112" fill="#5b4634" opacity=".26" filter="url(#soft)"/>
<path d="M318 172 392 138" stroke="${mid}" stroke-width="28" stroke-linecap="round"/><path d="M322 164 388 134" stroke="#fff" stroke-opacity=".22" stroke-width="5" stroke-linecap="round"/>
<circle cx="232" cy="200" r="104" fill="${mid}"/><circle cx="232" cy="200" r="104" fill="none" stroke="${light}" stroke-width="7"/>
<circle cx="232" cy="200" r="90" fill="url(#in)"/><circle cx="238" cy="208" r="58" fill="none" stroke="${light}" stroke-opacity=".18" stroke-width="3"/><circle cx="240" cy="210" r="34" fill="none" stroke="${light}" stroke-opacity=".22" stroke-width="3"/><circle cx="241" cy="211" r="12" fill="${light}" fill-opacity=".25"/>
<path d="M160 158c14-28 40-44 70-46" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="6" stroke-linecap="round"/>`;
};

const plate = (glaze: Glaze) => {
  const [light, mid, dark] = GLAZES[glaze];
  return `<ellipse cx="252" cy="276" rx="170" ry="30" fill="#5b4634" opacity=".28" filter="url(#soft)"/>
<path d="M76 236c10 34 80 54 164 54s154-20 164-54z" fill="${CLAY}"/>
<ellipse cx="240" cy="232" rx="166" ry="50" fill="${mid}"/><ellipse cx="240" cy="230" rx="166" ry="50" fill="none" stroke="${light}" stroke-width="4"/>
<ellipse cx="240" cy="238" rx="116" ry="32" fill="${dark}" opacity=".55"/><ellipse cx="240" cy="241" rx="112" ry="29" fill="${mid}"/><ellipse cx="240" cy="243" rx="50" ry="12" fill="none" stroke="${light}" stroke-opacity=".35" stroke-width="2.500"/>
<path d="M104 214c30-20 72-30 116-32" fill="none" stroke="#fff" stroke-opacity=".4" stroke-width="5" stroke-linecap="round"/>`;
};

const placed = (x: number, y: number, scale: number, piece: string) =>
  `<g transform="translate(${x} ${y}) scale(${scale})">${piece}</g>`;

function subject(piece: Piece, glaze: Glaze): string {
  if (piece === "above") return mugFromAbove(glaze);
  if (piece === "plate") return plate(glaze);
  if (piece !== "three") return turned(piece, glaze, "a");
  const others = (Object.keys(GLAZES) as Glaze[]).filter((each) => each !== glaze);
  return (
    placed(-6, 78, 0.62, turned("mug", others[0], "b")) +
    placed(208, 78, 0.62, turned("mug", others[1], "d")) +
    placed(72, 74, 0.74, turned("mug", glaze, "a"))
  );
}

// ── Public API ────────────────────────────
/** A photo of a piece in a glaze, as an image address. */
export function potPhoto(piece: Piece, glaze: Glaze): string {
  const key = `${piece} ${glaze}`;
  let url = cache.get(key);
  if (!url) {
    const table =
      piece === "above"
        ? ""
        : `<path fill="#d9ccba" d="M0 262h480v118H0z"/><path fill="url(#fall)" d="M0 262h480v40H0z"/>`;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 380" width="960" height="760">
<defs>
<linearGradient id="wall" x2="1" y2="1"><stop stop-color="#efe7db"/><stop offset="1" stop-color="#dccfbd"/></linearGradient>
<linearGradient id="fall" x2="0" y2="1"><stop stop-color="#c3b39c" stop-opacity=".7"/><stop offset="1" stop-color="#c3b39c" stop-opacity="0"/></linearGradient>
<linearGradient id="side"><stop stop-color="#1c120c" stop-opacity=".12"/><stop offset=".2" stop-color="#fff" stop-opacity=".28"/><stop offset=".42" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#1c120c" stop-opacity=".45"/></linearGradient>
<filter id="soft" x="-30%" y="-120%" width="160%" height="340%"><feGaussianBlur stdDeviation="7"/></filter>
</defs>
<path fill="url(#wall)" d="M0 0h480v380H0z"/>${table}
${subject(piece, glaze)}
</svg>`;
    url = `data:image/svg+xml,${encodeURIComponent(svg)}`;
    cache.set(key, url);
  }
  return url;
}
