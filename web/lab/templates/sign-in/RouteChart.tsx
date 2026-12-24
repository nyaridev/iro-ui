// Sign in's picture: a nautical chart of a harbor, with a deploy's route sailed across it from commit to build to live.

// ── Constants ─────────────────────────────
/** The shoreline, and how far out each depth line lies from it. */
const SHORE = "M-20 660C90 610 170 640 250 590S330 520 420 500 520 420 560 330 640 220 680 200";
const DEPTHS = [44, 96, 160, 238, 330];
/** Depth soundings: x, y, fathoms. */
const SOUNDINGS = [
  [70, 330, 18],
  [180, 150, 31],
  [330, 90, 27],
  [150, 470, 11],
  [300, 420, 7],
  [440, 250, 9],
  [500, 90, 14],
  [60, 560, 4],
];
const STOPS = [
  { x: 96, y: 212, name: "Commit", detail: "4f2a91c" },
  { x: 268, y: 322, name: "Build", detail: "37 s" },
  { x: 398, y: 430, name: "Live", detail: "harbor-web" },
];

// ── Public API ────────────────────────────
/** The chart; it says nothing the caption beside it doesn't, so screen readers skip it. */
export function RouteChart() {
  return (
    <svg className="tpl-signin-chart" viewBox="-20 0 570 720" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <g className="tpl-signin-depths">
        {DEPTHS.map((far) => (
          <path key={far} d={SHORE} transform={`translate(${-far * 0.6} ${-far})`} />
        ))}
      </g>
      <g className="tpl-signin-soundings">
        {SOUNDINGS.map(([x, y, depth]) => (
          <text key={`${x}-${y}`} x={x} y={y}>
            {depth}
          </text>
        ))}
      </g>
      <path className="tpl-signin-land" d={`${SHORE}V760H-20Z`} />
      <g className="tpl-signin-land">
        <path d="M424 514 388 460 402 451 440 508Z" />
        <path d="M506 446 462 396 475 385 520 436Z" />
      </g>
      <path className="tpl-signin-route" d="M96 212C170 214 190 300 268 322S350 372 398 430" />
      {STOPS.map(({ x, y, name, detail }, index) => (
        <g key={name} className="tpl-signin-stop" transform={`translate(${x} ${y})`}>
          <circle r={index === STOPS.length - 1 ? 9 : 6} />
          {/* The last one is named on its other side, clear of the piers. */}
          <g transform={index === STOPS.length - 1 ? "translate(-24 42)" : "translate(16 0)"}>
            <text y="-26" textAnchor={index === STOPS.length - 1 ? "end" : "start"}>
              {name}
            </text>
            <text y="-10" textAnchor={index === STOPS.length - 1 ? "end" : "start"}>
              {detail}
            </text>
          </g>
        </g>
      ))}
    </svg>
  );
}
