// The review's screen: the frame, with what a note drew on it, or a fresh sheet to draw on with the grease pencil. While
// comparing, the two cuts side by side.

// ── Dependencies ──────────────────────────
import { type PointerEvent, useRef, useState } from "react";
import { Frame } from "./Frame";
import { type Cut, shotAt, timecode } from "./film";
import type { Stroke } from "./notes";

// ── Types ─────────────────────────────────
interface StageProps {
  cut: Cut;
  time: number;
  other: { cut: Cut; time: number | null } | null;
  /** The marks on the frame. */
  strokes: Stroke[];
  /** Set while drawing: gets each finished line. */
  onStroke?: (stroke: Stroke) => void;
}

// ── Private helpers ───────────────────────
/** A line through its points, each one a bend rather than a corner. */
function pathOf(stroke: Stroke): string {
  const points = stroke.map(([x, y]) => [x * 960, y * 432]);
  const bends = points.slice(1, -1).map(([x, y], n) => {
    const [nextX, nextY] = points[n + 2];
    return `Q${x} ${y} ${(x + nextX) / 2} ${(y + nextY) / 2}`;
  });
  return `M${points[0].join(" ")}${bends.join("")}L${points[points.length - 1].join(" ")}`;
}

/** Lines in wax: a dark edge keeps them readable on a bright frame. */
function Marks({ strokes }: { strokes: Stroke[] }) {
  return (
    <svg className="tpl-review-marks" viewBox="0 0 960 432" aria-hidden="true">
      {["edge", "wax"].map((part) => (
        <g key={part} data-part={part}>
          {strokes.map((stroke, n) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: lines are only ever added at the end.
            <path key={n} d={pathOf(stroke)} />
          ))}
        </g>
      ))}
    </svg>
  );
}

// ── Public API ────────────────────────────
/** The film at a moment, alone or beside another cut. */
export function Stage({ cut, time, other, strokes, onStroke }: StageProps) {
  const [line, setLine] = useState<Stroke>([]);
  const screen = useRef<HTMLDivElement>(null);

  if (other)
    return (
      <div className="tpl-review-stage" data-compare="">
        {[other, { cut, time }].map((side) => (
          <figure key={side.cut.id}>
            {side.time === null ? (
              <p>This shot isn't in {side.cut.name.toLowerCase()}</p>
            ) : (
              <Frame cut={side.cut} time={side.time} label={`${side.cut.name}: ${shotAt(side.cut, side.time).name}`} />
            )}
            <figcaption>
              <strong>{side.cut.name}</strong>
              {side.time === null ? null : <span>{timecode(side.time)}</span>}
            </figcaption>
          </figure>
        ))}
      </div>
    );

  const pointAt = (event: PointerEvent): Stroke[number] => {
    const box = screen.current?.getBoundingClientRect();
    if (!box) return [0, 0];
    const within = (value: number) => Math.min(Math.max(value, 0), 1);
    return [within((event.clientX - box.left) / box.width), within((event.clientY - box.top) / box.height)];
  };
  const finish = () => {
    if (line.length > 1) onStroke?.(line);
    setLine([]);
  };

  return (
    <div className="tpl-review-stage">
      <div
        ref={screen}
        className="tpl-review-screen"
        data-drawing={onStroke ? true : undefined}
        onPointerDown={(event) => {
          if (!onStroke || event.button !== 0) return;
          event.currentTarget.setPointerCapture(event.pointerId);
          setLine([pointAt(event)]);
        }}
        onPointerMove={(event) => {
          if (line.length) setLine([...line, pointAt(event)]);
        }}
        onPointerUp={finish}
        onPointerCancel={() => setLine([])}
      >
        <Frame cut={cut} time={time} label={`${shotAt(cut, time).name}, ${timecode(time)}`} />
        <Marks strokes={line.length > 1 ? [...strokes, line] : strokes} />
      </div>
    </div>
  );
}
