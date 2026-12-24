// The parcel's way from the studio to the coast, on a map glazed like Kiln Lane's pots: oat for the land, tide for the
// sea, and a bare clay line where they meet. A stop picked here or in the list gets a paper label. It's a picture, so its
// colors are its own.

// ── Dependencies ──────────────────────────
import { type CSSProperties, useId } from "react";
import { STOPS, type Step } from "./data";

// ── Constants ─────────────────────────────
/** The coast from New Hampshire round Cape Cod to Rhode Island, traced at 178 units to a degree of longitude. */
const COAST =
  "L640-6C634 8 632 14 630 20 620 40 618 62 622 82 634 90 652 104 660 120 650 134 638 134 628 139 620 142 614 146 612 151 616 154 612 162 604 172 600 180 588 184 584 192 590 200 602 200 610 205 622 214 632 220 638 230 640 250 640 270 649 286 654 306 664 324 680 334 692 340 704 342 714 341 734 340 752 338 764 326 768 312 764 302 760 292 752 280 742 274 734 264 726 254 744 254 754 266 766 280 774 296 776 316 778 334 776 346 770 356 756 362 744 362 730 362 706 368 684 380 660 387 652 372 656 352 654 338 642 346 634 360 622 366 612 376 600 380 592 392L590 406";
const LAND = `M-6-6${COAST}H532C530 380 526 344 517 324 508 344 508 384 504 406H-6z`;
const RIVERS = [
  "M112-6C108 40 92 80 99 120S84 180 86 216 70 310 62 406",
  "M330-6C326 40 304 90 310 134S316 210 306 252 284 320 296 406",
];
/** The hills between the two rivers: a short stroke for each, the same ones every time. */
const HILLS = Array.from({ length: 34 }, (_, n) => {
  const y = 24 + ((n * 47) % 372);
  const x = 176 + ((n * 29) % 74) + Math.sin(y / 60) * 12;
  const size = 9 + ((n * 7) % 6);
  return { x: Math.round(x), y, size };
})
  // None under the road or its towns, and the nearer ones in front.
  .filter(({ y }) => y < 180 || y > 262)
  .sort((a, b) => a.y - b.y);
const SPECKS = Array.from({ length: 90 }, (_, n) => ({
  x: (n * n * 37 + n * 71) % 800,
  y: (n * n * 53 + n * 19) % 400,
  r: 0.7 + (n % 3) * 0.45,
}));

// ── Types ─────────────────────────────────
interface RouteMapProps {
  steps: Step[];
  /** The id of the stop with the label. */
  picked: string;
  onPick: (id: string) => void;
}

// ── Public API ────────────────────────────
/** The map, with a button on each stop. */
export function RouteMap({ steps, picked, onPick }: RouteMapProps) {
  const id = useId();
  const stops = STOPS.map((stop) => ({ ...stop, step: steps.find((each) => each.id === stop.id) ?? steps[0] }));

  return (
    <div className="tpl-tracking-map">
      <svg viewBox="0 0 800 400" aria-hidden="true">
        <defs>
          <linearGradient id={`${id}sea`} x1="0.6" x2="1" y2="1">
            <stop stopColor="#5d959c" />
            <stop offset="1" stopColor="#2d5f6b" />
          </linearGradient>
          <linearGradient id={`${id}land`} x2="1" y2="1">
            <stop stopColor="#f4ead8" />
            <stop offset="1" stopColor="#e0cfb3" />
          </linearGradient>
        </defs>
        <rect width="800" height="400" fill={`url(#${id}sea)`} />
        {/* The glaze thins toward the shore. */}
        {[64, 40, 20].map((width) => (
          <path key={width} d={LAND} fill="none" stroke="#9cc3c2" strokeOpacity=".2" strokeWidth={width} />
        ))}
        <path d={LAND} fill={`url(#${id}land)`} stroke="#c79a76" strokeWidth="5" strokeLinejoin="round" />
        {RIVERS.map((river) => (
          <path key={river} d={river} fill="none" stroke="#7fb0b3" strokeWidth="4" strokeLinecap="round" />
        ))}
        <path fill="#7fb0b3" d="M352 158c8-6 14 0 12 10s0 20-8 26-14-2-10-12-2-18 6-24z" />
        <path
          d="M158-6 146 262H444M150 104H560"
          fill="none"
          stroke="#a98a66"
          strokeOpacity=".55"
          strokeWidth="1.4"
          strokeDasharray="2 6"
          strokeLinecap="round"
        />
        <g fill="#ecdec5" stroke="#c0a27c" strokeWidth="2" strokeLinecap="round">
          {HILLS.map(({ x, y, size }) => (
            <path key={`${x} ${y}`} d={`M${x} ${y}q${size / 2}-${size} ${size}-${size}t${size} ${size}`} />
          ))}
        </g>
        <g fill="#3b2418" opacity=".22">
          {SPECKS.map(({ x, y, r }) => (
            <circle key={`${x} ${y}`} cx={x} cy={y} r={r} />
          ))}
        </g>
        <g fill="none" strokeLinecap="round">
          {stops.map(({ id: stop, road, step }) =>
            road ? (
              step.state === "next" ? (
                <path key={stop} d={road} stroke="#54322a" strokeWidth="3.500" strokeDasharray="1 9" />
              ) : (
                <path key={stop} d={road} stroke="#54322a" strokeWidth="5" />
              )
            ) : null,
          )}
        </g>
      </svg>
      <span className="tpl-tracking-region" style={{ left: "62%", top: "63%" }}>
        Massachusetts
      </span>
      <span className="tpl-tracking-region" data-sea style={{ left: "89%", top: "44%" }}>
        Atlantic
      </span>
      {stops.map(({ id: stop, town, x, y, step }) => (
        <button
          key={stop}
          type="button"
          className="tpl-tracking-stop"
          data-state={step.state}
          data-edge={x < 130 || undefined}
          aria-pressed={picked === stop}
          aria-label={`${step.title}, ${step.time}`}
          style={{ "--x": `${x / 8}%`, "--y": `${y / 4}%` } as CSSProperties}
          onClick={() => onPick(stop)}
        >
          <span className="tpl-tracking-town">
            {town}
            {/* The space keeps the town and time apart in the stop's text, as its name has them. */}
            {picked === stop ? (
              <>
                {" "}
                <span>{step.time}</span>
              </>
            ) : null}
          </span>
        </button>
      ))}
    </div>
  );
}
