// The landing page's scene: a freighter follows a channel of lit buoys into Harbor's port, the last pair green. It's a
// deploy's route as a picture, drawn as SVG so the Lab ships no image files. Its colors are its own, a night in every
// look, and its left side stays empty for the headline.

// ── Constants ─────────────────────────────
const HORIZON = 540;
const AMBER = "#ffb454";
const GREEN = "#62e0a0";
const LAMP = "#ffcf83";
/** The channel's buoys from the open sea to the port: place and size. Each has a twin across the channel. */
const BUOYS = [
  { x: 560, y: 780, gap: 300, r: 7, color: AMBER },
  { x: 800, y: 690, gap: 190, r: 5, color: AMBER },
  { x: 960, y: 632, gap: 120, r: 3.8, color: AMBER },
  { x: 1070, y: 594, gap: 78, r: 3, color: AMBER },
  { x: 1150, y: 568, gap: 50, r: 2.4, color: GREEN },
];
/** The town's houses along the quay: where each starts, how wide and how tall. */
const HOUSES = [
  [1010, 34, 26],
  [1046, 26, 40],
  [1074, 40, 30],
  [1118, 24, 52],
  [1144, 36, 36],
  [1236, 30, 44],
  [1268, 44, 32],
  [1314, 26, 58],
  [1342, 38, 38],
  [1382, 30, 30],
];

// ── Private helpers ───────────────────────
/** The same scattered numbers every time, 0 to 1. */
const scatter = (n: number) => {
  const x = Math.sin(n * 91.7) * 47453.5;
  return x - Math.floor(x);
};

const STARS = Array.from({ length: 70 }, (_, n) => ({
  x: Math.round(scatter(n + 1) * 1600),
  y: Math.round(scatter(n + 101) ** 1.6 * 440),
  r: 0.6 + scatter(n + 201) * 0.9,
  opacity: 0.25 + scatter(n + 301) * 0.6,
  // None behind the words, where they'd read as specks on the letters.
})).filter(({ x, y }) => x > 800 || y < 120);

const WINDOWS = HOUSES.flatMap(([x, width, height], house) => {
  const across = Math.floor(width / 10);
  return Array.from({ length: across * Math.floor(height / 12) }, (_, n) => ({
    x: x + 4 + (n % across) * 10,
    y: HORIZON - height + 5 + Math.floor(n / across) * 12,
    lit: scatter(house * 17 + n) > 0.45,
  }));
}).filter(({ lit }) => lit);

/** A light on the water: short strokes under it, fainter as they come closer. */
function Shimmer({ x, y, size, color }: { x: number; y: number; size: number; color: string }) {
  return [1, 2, 3, 4].map((n) => (
    <path
      key={n}
      d={`M${x - size * (0.5 + n * 0.25)} ${y + n * size * 1.5}h${size * (1 + n * 0.5)}`}
      stroke={color}
      strokeWidth={size * 0.45}
      strokeLinecap="round"
      opacity={0.6 - n * 0.12}
    />
  ));
}

// ── Public API ────────────────────────────
/** The night harbor, filling its box; the port stays in view as the box narrows. */
export function NightHarbor({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 1600 860" preserveAspectRatio="xMaxYMax slice" aria-hidden="true">
      <defs>
        <linearGradient id="landing-sky" x2="0" y2="1">
          <stop stopColor="#070d1c" />
          <stop offset=".62" stopColor="#12233f" />
          <stop offset="1" stopColor="#2c4a66" />
        </linearGradient>
        <linearGradient id="landing-sea" x2="0" y2="1">
          <stop stopColor="#1c3650" />
          <stop offset=".35" stopColor="#0e1f35" />
          <stop offset="1" stopColor="#060b17" />
        </linearGradient>
        <linearGradient id="landing-beam" x1="1" x2="0">
          <stop stopColor="#fff1c4" stopOpacity=".5" />
          <stop offset="1" stopColor="#fff1c4" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="landing-glow">
          <stop stopColor="#ffc873" stopOpacity=".3" />
          <stop offset="1" stopColor="#ffc873" stopOpacity="0" />
        </radialGradient>
        {[AMBER, GREEN].map((color) => (
          <radialGradient key={color} id={`landing-halo-${color.slice(1)}`}>
            <stop stopColor={color} stopOpacity=".4" />
            <stop offset="1" stopColor={color} stopOpacity="0" />
          </radialGradient>
        ))}
      </defs>

      <path fill="url(#landing-sky)" d={`M0 0h1600v${HORIZON}H0z`} />
      {STARS.map(({ x, y, r, opacity }) => (
        <circle key={`${x} ${y}`} cx={x} cy={y} r={r} fill="#dfe8fb" opacity={opacity} />
      ))}

      {/* The far coast, and the glow over the town. */}
      <path fill="#17294a" d={`M700 ${HORIZON}c90-26 170-34 260-52s150-60 250-66 210 28 390-6V${HORIZON}z`} />
      <ellipse cx="1200" cy={HORIZON} rx="330" ry="110" fill="url(#landing-glow)" />
      <path fill="url(#landing-sea)" d={`M0 ${HORIZON}h1600v320H0z`} />

      {/* The town, with a gap for the harbor's mouth. */}
      <g fill="#0b1526">
        {HOUSES.map(([x, width, height]) => (
          <path
            key={x}
            d={`M${x} ${HORIZON + 4}v${-height}l${width / 2} ${-width * 0.32}l${width / 2} ${width * 0.32}v${height}z`}
          />
        ))}
      </g>
      <g fill={LAMP}>
        {WINDOWS.map(({ x, y }) => (
          <rect key={`${x} ${y}`} x={x} y={y} width="4" height="6" />
        ))}
      </g>
      {[1024, 1086, 1130, 1250, 1290, 1326, 1360].map((x) => (
        <Shimmer key={x} x={x} y={HORIZON + 4} size={6} color={LAMP} />
      ))}

      {/* The headland and its light. */}
      <path fill="url(#landing-beam)" d="M1489 372 900 262v158z" />
      <path fill="#0a1323" d={`M1360 ${HORIZON + 44}c30-50 70-62 110-74s90-14 130-8v104c-90 12-180 8-240-22z`} />
      <path fill="#cfd8e8" d="M1474 474l7-88h22l7 88z" />
      <path fill="#a8483c" d="M1477.500 430l2-24h25l2 24zM1474 474l1.800-22h32.400l1.800 22z" />
      <path fill="#0a1323" d="M1475 386h34v-5h-34zM1481 364h22l-11-12z" />
      <path fill="#fff3c9" d="M1483 364h18v17h-18z" />

      {/* The channel. */}
      {BUOYS.map(({ x, y, gap, r, color }) =>
        [x, x + gap].map((at) => (
          <g key={at}>
            <circle cx={at} cy={y - r * 3} r={r * 6} fill={`url(#landing-halo-${color.slice(1)})`} />
            <path stroke="#0a1323" strokeWidth={r * 0.8} d={`M${at} ${y}v${-r * 3}`} />
            <path fill="#0a1323" d={`M${at - r * 1.6} ${y}h${r * 3.2}l${-r * 0.6} ${r}h${-r * 2}z`} />
            <circle cx={at} cy={y - r * 3} r={r} fill={color} />
            <Shimmer x={at} y={y + r} size={r * 1.5} color={color} />
          </g>
        )),
      )}

      {/* The freighter, on its way in. */}
      <g transform="translate(893 668) scale(.72)">
        <path fill="#050a14" d="M-92-14h168l22-14h14l-22 40H-78z" />
        <path fill="#b5483a" d="M-85 2H95l-5 9H-79z" />
        <path fill="#2f5d7c" d="M-52-32h30v18h-30zM10-32h30v18H10z" />
        <path fill="#c98a3d" d="M-21-32h30v18h-30z" />
        <path fill="#46566e" d="M-52-51h30v18h-30zM-21-51h30v18h-30z" />
        <path fill="#dbe3ef" d="M-86-52h26v38h-26zM-82-62h16v10h-16z" />
        <path fill={LAMP} d="M-82-46h5v5h-5zM-73-46h5v5h-5zM-82-36h5v5h-5zM-73-36h5v5h-5z" />
        <path stroke="#dbe3ef" strokeWidth="2" d="M-74-62v-16" />
        <circle cx="-74" cy="-79" r="2.500" fill="#fff3c9" />
        <Shimmer x={-72} y={12} size={8} color={LAMP} />
        <path
          stroke="#a9bfd6"
          strokeWidth="2"
          strokeLinecap="round"
          opacity=".35"
          d="M-96 14h-60M-104 20h-96M108 13h26"
        />
      </g>
    </svg>
  );
}
