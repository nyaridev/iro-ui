// Placeholder art: layered radial light over a deep base plus film grain, seeded, so a seed always gives the same
// picture. The colors are the picture's own (data, not UI color), so they stay the same in every style and theme.

// ── Dependencies ──────────────────────────
import type { CSSProperties } from "react";

// ── Constants ─────────────────────────────
const GRAIN =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 .5 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")";

/** Two hues each: dusk blue → amber, violet → pink, teal → green, ember, night sea, orchid, moss → gold. */
const PALETTES: Array<[number, number]> = [
  [215, 28],
  [265, 330],
  [190, 150],
  [12, 40],
  [230, 200],
  [300, 260],
  [160, 50],
];

// ── Public API ────────────────────────────
/** FNV-1a: a string's 32-bit hash. */
export function hashString(text: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

/** mulberry32: a small seeded generator of numbers in [0, 1). */
export function rng(seed: number | string): () => number {
  let a = typeof seed === "string" ? hashString(seed) : seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** The background that draws a seed's picture. */
export function artStyle(seed: string): CSSProperties {
  const r = rng(seed);
  const [h1, h2] = PALETTES[Math.floor(r() * PALETTES.length)] ?? [215, 28];
  const spot = (h: number, s: number, l: number, a: number) => {
    const x = Math.round(r() * 100);
    const y = Math.round(r() * 100);
    const size = Math.round(35 + r() * 45);
    return `radial-gradient(${size}% ${size}% at ${x}% ${y}%, hsl(${h} ${s}% ${l}% / ${a}), transparent 70%)`;
  };
  // Each call takes the generator's next numbers, so the order (angle, then the spots) is the picture.
  const angle = Math.round(r() * 360);
  const spots = [
    spot(h2, 90, 62, 0.85),
    spot(h1, 80, 55, 0.75),
    spot((h1 + h2) / 2, 70, 70, 0.4),
    spot(h2 + 20, 85, 50, 0.5),
  ];
  return {
    backgroundImage: [GRAIN, ...spots, `linear-gradient(${angle}deg, hsl(${h1} 45% 12%), hsl(${h2} 40% 18%))`].join(
      ",",
    ),
    backgroundSize: "160px 160px, cover, cover, cover, cover, cover",
    backgroundBlendMode: "overlay, screen, screen, screen, normal, normal",
  };
}
