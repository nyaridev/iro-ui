// The templates' photos: views of one harbor at different hours, drawn as SVG so the Lab ships no image files. They stand
// in for a person's pictures, so their colors are their own and never follow the look.

// ── Types ─────────────────────────────────
export type HarborHour = "dawn" | "noon" | "dusk" | "night" | "fog" | "storm";

/** What an editor did to a photo. Every number is -100 to 100, and 0 leaves it alone. */
export interface PhotoEdit {
  exposure: number;
  contrast: number;
  color: number;
  warmth: number;
  /** What's kept, in the photo's own 480 × 360. */
  crop: { x: number; y: number; w: number; h: number };
  /** In the photo's own pixels; crop away as much at the edges, where it fades out. */
  blur?: number;
}

interface Light {
  /** Top and bottom of the sky, then of the water. */
  sky: [string, string];
  water: [string, string];
  /** Far hills, near headland. */
  land: [string, string];
  sun: { x: number; y: number; r: number; color: string };
  tower: string;
  /** Where the boat is, and how big; none in bad weather. */
  boat?: { x: number; scale: number };
  beam?: boolean;
}

// ── Constants ─────────────────────────────
const LIGHTS: Record<HarborHour, Light> = {
  dawn: {
    sky: ["#8fa9c4", "#f6d9bd"],
    water: ["#e2c3ad", "#5f7d93"],
    land: ["#a3a7b4", "#4b5a66"],
    sun: { x: 150, y: 186, r: 20, color: "#fff1d6" },
    tower: "#f3e9dc",
    boat: { x: 214, scale: 1 },
  },
  noon: {
    sky: ["#5d9cc9", "#cfe5ee"],
    water: ["#7fb3c8", "#1f5d7a"],
    land: ["#8fb0b3", "#48695a"],
    sun: { x: 96, y: 58, r: 18, color: "#fffbe9" },
    tower: "#ffffff",
    boat: { x: 170, scale: 1.25 },
  },
  dusk: {
    sky: ["#3d4a73", "#f09a63"],
    water: ["#d98a63", "#27324f"],
    land: ["#76608a", "#2a2b45"],
    sun: { x: 176, y: 196, r: 26, color: "#ffd9a0" },
    tower: "#e8cdb8",
    boat: { x: 262, scale: 0.9 },
  },
  night: {
    sky: ["#0b1226", "#25365a"],
    water: ["#22345a", "#080d1c"],
    land: ["#1c2845", "#0c1222"],
    sun: { x: 118, y: 70, r: 14, color: "#e9eefb" },
    tower: "#8f9bb8",
    boat: { x: 206, scale: 0.9 },
    beam: true,
  },
  fog: {
    sky: ["#c3cbcf", "#dfe2e1"],
    water: ["#cdd3d3", "#93a1a5"],
    land: ["#cbd0d1", "#8d9a9d"],
    sun: { x: 130, y: 120, r: 22, color: "#f4f3ee" },
    tower: "#e6e8e7",
    beam: true,
  },
  storm: {
    sky: ["#39434d", "#8c979b"],
    water: ["#66757b", "#1f2a31"],
    land: ["#5f6b71", "#252f35"],
    sun: { x: 90, y: 90, r: 0, color: "#ffffff" },
    tower: "#c4cbcd",
    beam: true,
  },
};

const cache = new Map<HarborHour, string>();

// ── Private helpers ───────────────────────
/** The light's path on the water: strokes that widen towards the viewer. */
const glitter = ({ x, r, color }: Light["sun"]) =>
  r === 0
    ? ""
    : Array.from({ length: 9 }, (_, i) => {
        const half = r * (0.5 + i * 0.16) * (i % 2 ? 0.7 : 1);
        return `<path d="M${x - half} ${230 + i * 13}h${half * 2}" stroke="${color}" stroke-width="${1.5 + i * 0.35}" opacity="${0.6 - i * 0.05}"/>`;
      }).join("");

/** An edit's filter, on the group that holds the scene. */
const filterOf = ({ exposure, contrast, color, blur }: PhotoEdit) =>
  `brightness(${1 + exposure / 160}) contrast(${1 + contrast / 160}) saturate(${1 + color / 100})${blur ? ` blur(${blur}px)` : ""}`;

/** Warmth, as a wash of amber or blue over the scene. */
const washOf = ({ warmth }: PhotoEdit) =>
  warmth === 0
    ? ""
    : `<path fill="${warmth > 0 ? "#ff9a2e" : "#2e86ff"}" opacity="${Math.abs(warmth) / 140}" style="mix-blend-mode:soft-light" d="M0 0h480v360H0z"/>`;

function draw({ sky, water, land, sun, tower, boat, beam }: Light, edit?: PhotoEdit): string {
  const { x, y, w, h } = edit?.crop ?? { x: 0, y: 0, w: 480, h: 360 };
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x} ${y} ${w} ${h}" width="${w * 2}" height="${h * 2}">
<defs>
<linearGradient id="s" x2="0" y2="1"><stop stop-color="${sky[0]}"/><stop offset="1" stop-color="${sky[1]}"/></linearGradient>
<linearGradient id="w" x2="0" y2="1"><stop stop-color="${water[0]}"/><stop offset="1" stop-color="${water[1]}"/></linearGradient>
<radialGradient id="g"><stop stop-color="${sun.color}" stop-opacity=".55"/><stop offset="1" stop-color="${sun.color}" stop-opacity="0"/></radialGradient>
<linearGradient id="b"><stop stop-color="#fff4cf" stop-opacity="0"/><stop offset="1" stop-color="#fff4cf" stop-opacity=".5"/></linearGradient>
</defs>
<g${edit ? ` style="filter:${filterOf(edit)}"` : ""}>
<path fill="url(#s)" d="M0 0h480v222H0z"/>
${sun.r ? `<circle cx="${sun.x}" cy="${sun.y}" r="${sun.r * 5}" fill="url(#g)"/><circle cx="${sun.x}" cy="${sun.y}" r="${sun.r}" fill="${sun.color}"/>` : ""}
<path fill="${land[0]}" d="M0 206c40-14 78-20 118-12s70 4 112-8 96-26 142-14 74 10 108 4v46H0z"/>
<path fill="url(#w)" d="M0 220h480v140H0z"/>
<g fill="none" stroke-linecap="round">${glitter(sun)}</g>
${beam ? `<path fill="url(#b)" d="M383 119 60 72v66z"/>` : ""}
<path fill="${land[1]}" d="M300 232c14-20 34-24 52-34s44-20 76-18 40 8 52 10v58c-60 4-130 6-180-16z"/>
<path fill="${tower}" d="M375 188l4-62h16l4 62z"/>
<path fill="#b5483a" d="M377.600 150l1-14h17l1 14zM375.700 178l1-14h20.600l1 14z" opacity="${beam ? 0.75 : 0.95}"/>
<path fill="${land[1]}" d="M376 126h22v-3h-22zM380 112h14l-7-8z"/>
<path fill="${beam ? "#ffeeb0" : "#fdf6e3"}" d="M381 113h12v10h-12z"/>
${
  boat
    ? `<g transform="translate(${boat.x} 262) scale(${boat.scale})"><path fill="#fbf7f0" d="M-2-58C10-40 18-22 20-8H-2z"/><path fill="#e7dfd4" d="M-6-48C-14-32-20-20-22-8h16z"/><path fill="#7b3f33" d="M-26-5h52c-4 9-9 13-16 13h-22c-7 0-11-5-14-13z"/><path fill="#fbf7f0" opacity=".22" d="M-20 12h38l-8 5h-24zM-12 21h24l-6 4h-14z"/></g>`
    : ""
}
<path fill="${land[1]}" d="M0 330c30-14 52-12 78-4s40 18 62 34H0z"/>
</g>
${edit ? washOf(edit) : ""}
</svg>`;
}

// ── Public API ────────────────────────────
/** A photo of the harbor at an hour, as an image address; with an edit, the photo as edited. */
export function harborPhoto(hour: HarborHour, edit?: PhotoEdit): string {
  if (edit) return `data:image/svg+xml,${encodeURIComponent(draw(LIGHTS[hour], edit))}`;
  let url = cache.get(hour);
  if (!url) {
    url = `data:image/svg+xml,${encodeURIComponent(draw(LIGHTS[hour]))}`;
    cache.set(hour, url);
  }
  return url;
}
