// The estimator's picture: the ship your plan is, loading at Harbor's quay on a grey morning. Build minutes are its
// containers, and the painted load line is what the plan includes: more minutes sink it, and the ones past the line stand
// on top in amber. Skiff is a sailing boat with crates, Fleet brings two more ships. Its colors are its own.

// ── Dependencies ──────────────────────────
import type { CSSProperties } from "react";
import type { PlanName } from "./data";

// ── Constants ─────────────────────────────
/** Where the water stands, in the picture's 1200 × 300. */
const WATER = 206;
/** The ship's slots: seven stacks. Two layers are the included minutes, the third is past the line. */
const STACKS = 7;
const LAYERS = 3;
const FULL = STACKS * 2;
const SLOT = { w: 44, h: 21 };
const PAINT = ["#3d6f86", "#8fa3a8", "#2f5468", "#6d8f8f", "#4b6478"];
const AMBER = "#eda63a";

const SLOTS = Array.from({ length: STACKS * LAYERS }, (_, n) => ({
  n,
  x: -124 + (n % STACKS) * SLOT.w,
  y: -47 - (Math.floor(n / STACKS) + 1) * SLOT.h,
  color: n < FULL ? PAINT[(n * 3 + Math.floor(n / STACKS)) % PAINT.length] : AMBER,
}));

/** The skiff's crates, amidships. */
const CRATES = [
  { x: -8, y: -23 },
  { x: 10, y: -23 },
  { x: 28, y: -23 },
  { x: 0, y: -37 },
  { x: 18, y: -37 },
];

// ── Private helpers ───────────────────────
/** The load line's mark: a ring crossed at the depth a full ship sits. */
function LoadMark({ x, r }: { x: number; r: number }) {
  return (
    <g fill="none" stroke="#f4f1e6" strokeWidth={r / 3.4}>
      <circle cx={x} cy="0" r={r} />
      <path d={`M${x - r * 1.9} 0h${r * 3.8}`} />
    </g>
  );
}

/** A coaster with its bridge aft, its load line at 0. */
function Freighter({ filled }: { filled: number }) {
  return (
    <>
      {/* Bridge, funnel with Harbor's flag, mast. */}
      <path fill="#e9e7dc" d="M-206-46v-46h12v-26h50v72z" />
      <path fill="#cfcfc4" d="M-206-70h62v3h-62zM-194-94h50v3h-50z" />
      <path fill="#223544" d="M-188-112h38v11h-38z" />
      <path fill="#e9e7dc" d="M-177-112h2v11h-2zM-164-112h2v11h-2z" />
      <g fill="#223544">
        {[-199, -187, -175, -163, -151].map((x) => (
          <circle key={x} cx={x} cy="-57" r="2.600" />
        ))}
        {[-187, -175, -163, -151].map((x) => (
          <circle key={x} cx={x} cy="-80" r="2.600" />
        ))}
      </g>
      <path fill="#223544" d="M-208-92h12v-24h-12z" />
      <path fill="#f4f1e6" d="M-206-112h4v9h-4z" />
      <path stroke="#223544" strokeWidth="2" d="M-169-118v-26M-177-134h16" />
      <g>
        {SLOTS.map(({ n, x, y, color }) => (
          <g key={n} className="tpl-pricing-box" data-on={n < filled || undefined}>
            <path fill={color} d={`M${x + 0.5} ${y + 0.5}h${SLOT.w - 1}v${SLOT.h - 1}h${1 - SLOT.w}z`} />
            <path
              stroke="#0f1f2a"
              strokeOpacity=".22"
              strokeWidth="1.500"
              d={[6, 11, 16, 21, 26, 31, 36].map((at) => `M${x + at + 0.5} ${y + 4}v${SLOT.h - 8}`).join("")}
            />
            <path fill="#fff" fillOpacity=".2" d={`M${x + 0.5} ${y + 0.5}h${SLOT.w - 1}v2h${1 - SLOT.w}z`} />
          </g>
        ))}
      </g>
      {/* Hull: dark over the line, red under it. */}
      <path fill="#1d3040" d="M-218-47H196l28-13c-6 22-14 42-20 61h-420z" />
      <path fill="#a4483a" d="M-216 1h420c-4 12-8 24-14 32-4 8-12 11-22 11h-366c-14 0-18-8-18-20z" />
      <path fill="#f4f1e6" d="M-216-1.500h420.800l-1 3H-216z" opacity=".55" />
      <path fill="#2d4659" d="M-218-47H196l28-13-1.500 5.500L197-42H-217.600z" />
      <path fill="#7d3429" d="M-216 24l-14-6v24l14-4z" />
      <LoadMark x={-4} r={10} />
      {/* Draught marks at the bow. */}
      <path stroke="#f4f1e6" strokeWidth="2" d="M182-24h9M184-12h6M181 12h9M180 24h6" />
      <path stroke="#f4f1e6" strokeWidth="2" strokeLinecap="round" d="M196-34h10" opacity=".7" />
    </>
  );
}

/** A small sailing boat, its load line at 0. */
function Skiff({ filled }: { filled: number }) {
  return (
    <>
      <path stroke="#5d4331" strokeWidth="4" strokeLinecap="round" d="M-22-16v-142" />
      <path fill="#f1ead8" d="M-17-154c34 26 62 62 72 104H-17z" />
      <path fill="#dcd2ba" d="M-27-146c-14 32-26 62-46 92h46z" />
      <path stroke="#c7bba0" strokeWidth="1.500" d="M-17-118h38M-17-84H42" />
      <path fill="#a4483a" d="M-22-162v11l-17-5.500z" />
      {CRATES.map(({ x, y }, n) => (
        <g key={`${x} ${y}`} className="tpl-pricing-box" data-on={n < filled || undefined}>
          <path fill="#c39a63" d={`M${x} ${y}h17v14h-17z`} />
          <path stroke="#8a6638" strokeWidth="1.500" d={`M${x} ${y + 5}h17M${x} ${y + 10}h17`} />
        </g>
      ))}
      <circle cx="-52" cy="-32" r="6" fill="#e0b48e" />
      <path fill="#223544" d="M-62-10c0-12 4-17 10-17s10 5 10 17z" />
      <path fill="#2f5468" d="M-86-14H78l14-6C84-8 76 2 68 10H-74c-8-8-12-14-12-24z" />
      <path fill="#8a5a3a" d="M-82 1H75c-2 4-4 6-7 9-8 6-14 7-24 7H-52c-12 0-22-6-30-16z" />
      <path fill="#f4f1e6" d="M-86-14H78l14-6-2.500 4.500L78-10H-85z" />
      <LoadMark x={8} r={5} />
    </>
  );
}

// ── Public API ────────────────────────────
/** The ship for a plan; `load` is the build minutes over the included ones, 1 being right at the line. */
export function LoadLine({ plan, load, label }: { plan: PlanName; load: number; label: string }) {
  const skiff = plan === "Skiff";
  const filled = Math.min(Math.ceil(load * (skiff ? CRATES.length : FULL)), skiff ? CRATES.length : SLOTS.length);
  // How far the line stands over the water (up) or under it: an empty ship rides high, an overloaded one sits just past.
  const sink = load <= 1 ? (load - 1) * (skiff ? 10 : 30) : Math.min((load - 1) * 20, 13);

  return (
    <svg
      className="tpl-pricing-scene"
      viewBox="0 0 1200 300"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label={label}
    >
      <path fill="#cfdadd" d="M0 0h1200v300H0z" />
      <path fill="#dfe4e1" d="M0 96h1200v60H0z" />
      <path fill="#e9e8df" d="M0 134h1200v46H0z" />
      {/* The far shore, with the light the landing page has at night. */}
      <path fill="#a9bbc0" d="M0 180v-34c60-12 120-14 180-6s110 24 190 28 130-6 200-4 200 4 300-6 200-22 330-12v34z" />
      <path fill="#8aa0a7" d="M0 180v-24c40-8 84-10 130-2s80 18 120 26z" />
      <path fill="#f0eee4" d="M66 154l4-44h12l4 44z" />
      <path fill="#b4655a" d="M68.700 124h14.600l1 11H67.700z" />
      <path fill="#4c626c" d="M69 110v-9h14v9zM67 101l9-7 9 7z" />
      <path fill="#7ea2aa" d="M0 178h1200v40H0z" />
      <path stroke="#a9c3c7" strokeWidth="1.500" d="M40 190h70M210 186h44M330 194h60M830 188h70M760 196h34" />

      {plan === "Fleet" && (
        <g className="tpl-pricing-far">
          <g transform="translate(106 197) scale(.42)">
            <Freighter filled={11} />
          </g>
          <g transform="translate(284 194) scale(.34)">
            <Freighter filled={14} />
          </g>
          <path fill="#7ea2aa" d="M20 200h440v14H20z" />
        </g>
      )}

      {/* The quay and its crane, which stops at the ship's rail. */}
      <g fill="#5d747c">
        <path d="M962 172v-128h9v128zM1052 172v-128h9v128zM940 44h206v9H940z" />
        <path d="M966 53l90 60v8l-90-60zM1056 53l-90 60v8l90-60z" />
        <path d="M812 40h334v6H812zM1000 14h7v28h-7z" />
        <path d="M1003 14 824 41l-6-2 183-29zM1003 14l138 27 5-3-139-28z" />
      </g>
      <path fill="#41565e" d="M1098 46h34v18h-34zM846 46h18v8h-18z" />
      <path stroke="#41565e" strokeWidth="1.500" d="M850 54v28M860 54v28" />
      <path fill="#41565e" d="M840 82h30v5h-30z" />
      <path fill="#96a09e" d="M930 168h270v132H930z" />
      <path fill="#b9bfb9" d="M930 168h270v9H930z" />
      <path fill="#6f7b7b" d="M930 177h6v123h-6zM1010 177h3v123h-3zM1100 177h3v123h-3z" />
      <path fill="#33474f" d="M946 156h12v12h-12zM943 154h18v5h-18z" />

      {/* The sea behind the hull, the ship, then the same sea over what's under water. */}
      <path fill="#2c5f6d" d={`M0 ${WATER}h930v94H0z`} />
      <g transform={`translate(${skiff ? 604 : 600} ${WATER})`}>
        <g className="tpl-pricing-ship" style={{ "--tpl-pricing-sink": `${sink}px` } as CSSProperties}>
          {skiff ? <Skiff filled={filled} /> : <Freighter filled={filled} />}
        </g>
      </g>
      <path fill="#2c5f6d" fillOpacity=".5" d={`M0 ${WATER}h930v94H0z`} />
      <path fill="#1d4654" fillOpacity=".55" d="M0 262c120-10 230 4 350 0s240-10 360-2 150 4 220 0v40H0z" />
      <path stroke="#d6e6e6" strokeWidth="2" d={`M0 ${WATER}h930`} opacity=".8" />
    </svg>
  );
}
