// Notes' stage plan: a scene's floor and furniture seen from above, painted as the audience will see them, with a mark
// per part to drag or move with the arrow keys. A picture, so its colors are its own in every theme.

// ── Dependencies ──────────────────────────
import { type CSSProperties, type KeyboardEvent, type PointerEvent, useId, useRef } from "react";
import { type Floor, type Mark, type Piece, type PieceKind, STAGE, type StagePlanData } from "./data";

// ── Constants ─────────────────────────────
/** The dark around the stage, in centimeters. */
const WINGS = 70;
const WIDTH = STAGE.width + 2 * WINGS;
const HEIGHT = STAGE.depth + WINGS + 100;
/** How far an arrow key moves a mark; Shift makes it a fine step. */
const STEP = 25;
const FINE = 5;
const FLOORS: Record<Floor, { base: string; boards: [string, string]; line: string }> = {
  court: { base: "#5d6b80", boards: ["#65748a", "#566377"], line: "#465265" },
  storm: { base: "#34465a", boards: ["#3b4f65", "#2e3f52"], line: "#263443" },
  field: { base: "#c79a4b", boards: ["#d0a557", "#bd9042"], line: "#a37a33" },
};
/** The floor's edge: straight sides and a front that bows toward the audience. */
const EDGE = `M0 0H${STAGE.width}V540Q${STAGE.width / 2} 640 0 540Z`;
const BOARD = 60;

/** Each piece of furniture from above, around its own middle. */
const PIECES: Record<PieceKind, React.ReactNode> = {
  throne: (
    <>
      <rect x="-52" y="-46" width="104" height="92" rx="8" fill="#3f2a1e" />
      <rect x="-60" y="-56" width="120" height="22" rx="8" fill="#57391f" />
      <rect x="-34" y="-28" width="68" height="64" rx="10" fill="#a8332c" />
      <path d="M-34 4h68" stroke="#8a2620" strokeWidth="3" />
    </>
  ),
  bench: (
    <>
      <rect x="-90" y="-22" width="180" height="44" rx="5" fill="#7b5634" />
      <path d="M-90 -7h180M-90 8h180" stroke="#5f4026" strokeWidth="3" />
    </>
  ),
  stool: (
    <>
      <circle r="26" fill="#7b5634" />
      <circle r="17" fill="none" stroke="#5f4026" strokeWidth="3" />
    </>
  ),
  rug: (
    <>
      <ellipse rx="230" ry="130" fill="#7d2f35" />
      <ellipse rx="208" ry="112" fill="none" stroke="#d9b77a" strokeWidth="5" />
      <ellipse rx="120" ry="58" fill="#8f3a3e" stroke="#d9b77a" strokeWidth="3" />
    </>
  ),
  cradle: (
    <>
      <rect x="-30" y="-19" width="60" height="38" rx="15" fill="#c9a26a" />
      <rect x="-22" y="-12" width="44" height="24" rx="11" fill="#f1e8d6" />
      <circle cx="-11" r="7" fill="#e3b591" />
    </>
  ),
  bars: (
    <>
      <rect x="-170" y="-9" width="340" height="18" fill="#22272f" />
      {[-150, -110, -70, -30, 10, 50, 90, 130].map((x) => (
        <circle key={x} cx={x + 10} r="9" fill="#8d96a3" />
      ))}
    </>
  ),
  dock: (
    <>
      <path d="M-62 46v-92h124v92" fill="none" stroke="#3f2a1e" strokeWidth="16" strokeLinejoin="round" />
      <path d="M-62 46v-92h124v92" fill="none" stroke="#8a6239" strokeWidth="7" strokeLinejoin="round" />
    </>
  ),
  rock: (
    <>
      <path d="M-105 20L-70 -52 0 -72 72 -50 108 10 60 62 -40 66z" fill="#59646e" />
      <path d="M-58 -10L-8 -52 52 -34 66 14 10 36z" fill="#76828c" />
      <path d="M-8 -52L10 36M-58 -10L10 36" stroke="#59646e" strokeWidth="3" />
    </>
  ),
  snow: (
    <path
      d="M-90 6C-84 -34 -34 -26 -8 -36S70 -40 88 -8 58 34 14 32 -40 44 -64 34 -92 24 -90 6z"
      fill="#dfe8ee"
      opacity="0.9"
    />
  ),
  table: (
    <>
      <rect x="-135" y="-45" width="270" height="90" rx="4" fill="#f0e7d3" />
      <path d="M-135 -20h270M-135 20h270" stroke="#b8453c" strokeWidth="5" />
      <circle cx="-80" cy="2" r="21" fill="#b98342" />
      <circle cx="-15" cy="-6" r="13" fill="#7a2c38" />
      <circle cx="22" cy="14" r="13" fill="#7a2c38" />
      <circle cx="84" cy="-2" r="25" fill="#e6c65c" />
      <path d="M84 -2V-27M84 -2L103 14" stroke="#c4a13b" strokeWidth="3" />
    </>
  ),
  bale: (
    <>
      <rect x="-55" y="-34" width="110" height="68" rx="6" fill="#ecd07c" />
      <path d="M-50 -18h100M-50 0h100M-50 18h100" stroke="#d5b45c" strokeWidth="4" strokeDasharray="16 9" />
      <path d="M-22 -34v68M22 -34v68" stroke="#a0522f" strokeWidth="4" />
    </>
  ),
  hourglass: (
    <>
      <circle r="60" fill="#8a6239" />
      <circle r="44" fill="#dfe8ee" />
      <circle r="24" fill="#e6c65c" />
    </>
  ),
  plinth: (
    <>
      <rect x="-72" y="-58" width="144" height="116" fill="#b9bcbf" />
      <rect x="-54" y="-42" width="108" height="84" fill="#e9e8e4" />
    </>
  ),
  curtain: (
    <path
      d="M-190 0q12 -16 24 0t24 0 24 0 24 0 24 0M190 0q-12 -16 -24 0t-24 0 -24 0 -24 0 -24 0"
      fill="none"
      stroke="#a8332c"
      strokeWidth="12"
      strokeLinecap="round"
    />
  ),
};

// ── Types ─────────────────────────────────
interface StagePlanProps {
  /** The scene's name, for screen readers. */
  scene: string;
  plan: StagePlanData;
  marks: Mark[];
  onMove: (part: string, x: number, y: number) => void;
}

// ── Private helpers ───────────────────────
const clamp = (value: number, most: number) => Math.round(Math.min(most, Math.max(0, value)));
const meters = (value: number) => (value / 100).toFixed(1);

function Furniture({ kind, x, y, turn = 0 }: Piece) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${turn})`}>
      <g opacity="0.25" transform="translate(6 9)" style={{ filter: "brightness(0)" }}>
        {kind === "rug" || kind === "snow" || kind === "curtain" ? null : PIECES[kind]}
      </g>
      {PIECES[kind]}
    </g>
  );
}

// ── Public API ────────────────────────────
/** A scene's ground plan. */
export function StagePlan({ scene, plan, marks, onMove }: StagePlanProps) {
  const box = useRef<HTMLDivElement>(null);
  /** Where in the mark the pointer took hold, so it doesn't jump. */
  const held = useRef<{ part: string; x: number; y: number } | null>(null);
  const id = useId().replace(/:/g, "");
  const { base, boards, line } = FLOORS[plan.floor];

  /** A pointer's place on the stage. */
  const placeOf = (event: PointerEvent) => {
    const { left, top, width } = (box.current as HTMLElement).getBoundingClientRect();
    const scale = WIDTH / width;
    return { x: (event.clientX - left) * scale - WINGS, y: (event.clientY - top) * scale - WINGS };
  };
  const put = (part: string, x: number, y: number) => onMove(part, clamp(x, STAGE.width), clamp(y, STAGE.depth));
  const onKeyDown = (event: KeyboardEvent, { part, x, y }: Mark) => {
    const step = event.shiftKey ? FINE : STEP;
    const [right, down] = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[
      event.key
    ] ?? [0, 0];
    if (!right && !down) return;
    event.preventDefault();
    put(part, x + right * step, y + down * step);
  };

  return (
    <div ref={box} className="tpl-notes-stage">
      <svg viewBox={`${-WINGS} ${-WINGS} ${WIDTH} ${HEIGHT}`} role="img" aria-label={`Ground plan of ${scene}`}>
        <defs>
          <clipPath id={`${id}-floor`}>
            <path d={EDGE} />
          </clipPath>
          <marker
            id={`${id}-arrow`}
            viewBox="0 0 10 10"
            refX="6"
            refY="5"
            markerWidth="5"
            markerHeight="5"
            orient="auto-start-reverse"
          >
            <path d="M0 0L10 5 0 10z" fill="#fff8ea" />
          </marker>
        </defs>
        <rect x={-WINGS} y={-WINGS} width={WIDTH} height={HEIGHT} fill="#17181c" />
        <g clipPath={`url(#${id}-floor)`}>
          <rect width={STAGE.width} height="640" fill={base} />
          {Array.from({ length: 11 }, (_, row) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: a board is its place on the floor.
            <g key={row}>
              {[0, 1, 2, 3].map((column) => (
                <rect
                  key={column}
                  x={column * 260 - (row % 3) * 85}
                  y={row * BOARD}
                  width="260"
                  height={BOARD}
                  fill={boards[(row * 2 + column + (row % 3)) % 2]}
                  stroke={line}
                  strokeWidth="2"
                />
              ))}
            </g>
          ))}
        </g>
        {/* the masking flats at both sides, and the back wall */}
        <path d={`M-20 -22H${STAGE.width + 20}`} stroke="#4a4e58" strokeWidth="14" />
        {[90, 270, 450].map((y) => (
          <path key={y} d={`M-64 ${y}L-12 ${y - 22}M864 ${y}L812 ${y - 22}`} stroke="#4a4e58" strokeWidth="12" />
        ))}
        {/* the prompt corner, where the stage manager sits */}
        <circle cx="836" cy="548" r="15" fill="#e8b95a" />
        {plan.set.map((piece) => (
          <Furniture key={`${piece.kind}-${piece.x}-${piece.y}`} {...piece} />
        ))}
        {plan.moves?.map((path) => (
          <path
            key={path}
            d={path}
            fill="none"
            stroke="#fff8ea"
            strokeWidth="6"
            strokeDasharray="4 14"
            strokeLinecap="round"
            markerEnd={`url(#${id}-arrow)`}
          />
        ))}
      </svg>
      {marks.map((mark) => (
        <button
          key={mark.part}
          type="button"
          className="tpl-notes-mark"
          style={
            {
              left: `${((mark.x + WINGS) / WIDTH) * 100}%`,
              top: `${((mark.y + WINGS) / HEIGHT) * 100}%`,
            } as CSSProperties
          }
          aria-label={`${mark.part}, ${meters(mark.x)} m from stage right, ${meters(STAGE.depth - mark.y)} m from the front`}
          onKeyDown={(event) => onKeyDown(event, mark)}
          onPointerDown={(event) => {
            const at = placeOf(event);
            held.current = { part: mark.part, x: mark.x - at.x, y: mark.y - at.y };
            event.currentTarget.setPointerCapture(event.pointerId);
          }}
          onPointerMove={(event) => {
            if (held.current?.part !== mark.part) return;
            const at = placeOf(event);
            put(mark.part, at.x + held.current.x, at.y + held.current.y);
          }}
          onPointerUp={() => {
            held.current = null;
          }}
          onPointerCancel={() => {
            held.current = null;
          }}
        >
          {/* Drawn by CSS: the two letters aren't a word of the button's name. */}
          <i data-short={mark.part.slice(0, 2)} />
          <span>{mark.part}</span>
        </button>
      ))}
    </div>
  );
}
