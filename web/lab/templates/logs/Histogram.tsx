// Logs' histogram: the last half hour in bars of 30 seconds, errors at the foot so they compare, with a flag where the
// last release went live. Dragging over it narrows the time; the two ends of the range are sliders, so keys do too.

// ── Dependencies ──────────────────────────
import { type CSSProperties, type KeyboardEvent, type PointerEvent, useRef, useState } from "react";
import { BUCKET, clock, DEPLOY, LEVELS, type Level } from "./data";

// ── Types ─────────────────────────────────
export interface Bucket {
  at: number;
  counts: Record<Level, number>;
  total: number;
}

/** From the first moment up to, not including, the last. */
export interface TimeRange {
  from: number;
  to: number;
}

interface HistogramProps {
  buckets: Bucket[];
  range: TimeRange | null;
  onRangeChange: (range: TimeRange | null) => void;
}

// ── Private helpers ───────────────────────
const lines = (count: number) => `${count.toLocaleString("en-US")} ${count === 1 ? "line" : "lines"}`;
const held = (value: number, low: number, high: number) => Math.min(Math.max(value, low), high);

// ── Public API ────────────────────────────
/** Lines over time, with a range to drag. */
export function Histogram({ buckets, range, onRangeChange }: HistogramProps) {
  const plot = useRef<HTMLDivElement>(null);
  /** The bar the drag began on. */
  const began = useRef<number | null>(null);
  const [over, setOver] = useState<number | null>(null);

  const count = buckets.length;
  const start = buckets[0].at;
  const top = Math.max(1, ...buckets.map(({ total }) => total));
  // A range older than the window shows as far as it still reaches.
  const from = range ? held((range.from - start) / BUCKET, 0, count - 1) : 0;
  const to = range ? held((range.to - start) / BUCKET, from + 1, count) : count;
  const timeAt = (edge: number) => start + edge * BUCKET;
  const pick = (first: number, last: number) =>
    onRangeChange(first === 0 && last === count ? null : { from: timeAt(first), to: timeAt(last) });

  const barAt = (event: PointerEvent) => {
    const box = plot.current?.getBoundingClientRect();
    if (!box) return 0;
    return held(Math.floor(((event.clientX - box.left) / box.width) * count), 0, count - 1);
  };
  const move = (event: PointerEvent) => {
    const bar = barAt(event);
    setOver(bar);
    if (began.current === null) return;
    pick(Math.min(began.current, bar), Math.max(began.current, bar) + 1);
  };

  const slide = (edge: "from" | "to") => (event: KeyboardEvent) => {
    const now = edge === "from" ? from : to;
    const steps: Record<string, number> = {
      ArrowLeft: now - 1,
      ArrowDown: now - 1,
      ArrowRight: now + 1,
      ArrowUp: now + 1,
      PageDown: now - 10,
      PageUp: now + 10,
      Home: 0,
      End: count,
    };
    if (event.key === "Escape" && range) {
      event.stopPropagation();
      return onRangeChange(null);
    }
    if (!(event.key in steps)) return;
    event.preventDefault();
    if (edge === "from") pick(held(steps[event.key], 0, to - 1), to);
    else pick(from, held(steps[event.key], from + 1, count));
  };

  const shown = over === null ? null : buckets[over];
  const sum = buckets.slice(from, to).reduce((all, { total }) => all + total, 0);
  const errors = buckets.slice(from, to).reduce((all, { counts }) => all + counts.error, 0);
  const flag = (DEPLOY.at - start) / BUCKET / count;

  return (
    <section
      className="tpl-logs-time"
      aria-label="Lines over time"
      style={{ "--from": from / count, "--to": to / count } as CSSProperties}
    >
      <p className="tpl-logs-readout">
        <strong>
          {shown
            ? `${clock(shown.at)} to ${clock(shown.at + BUCKET)}`
            : range
              ? `${clock(timeAt(from))} to ${clock(timeAt(to))}`
              : "Last 30 minutes"}
        </strong>
        <span>{lines(shown ? shown.total : sum)}</span>
        <span data-bad={(shown ? shown.counts.error : errors) > 0 || undefined}>
          {shown ? shown.counts.error : errors} {(shown ? shown.counts.error : errors) === 1 ? "error" : "errors"}
        </span>
      </p>
      <div className="tpl-logs-frame">
        <span className="tpl-logs-top">{top}</span>
        <div
          ref={plot}
          className="tpl-logs-plot"
          onPointerDown={(event) => {
            if (event.button !== 0) return;
            event.currentTarget.setPointerCapture(event.pointerId);
            began.current = barAt(event);
            move(event);
          }}
          onPointerMove={move}
          onPointerUp={() => {
            began.current = null;
          }}
          onPointerCancel={() => {
            began.current = null;
          }}
          onPointerLeave={() => setOver(null)}
        >
          <svg viewBox={`0 0 ${count} ${top}`} preserveAspectRatio="none" aria-hidden="true">
            {buckets.map(({ at, counts }, index) => {
              let y = top;
              return LEVELS.map(({ id }) => {
                y -= counts[id];
                return counts[id] ? (
                  <rect
                    key={`${at} ${id}`}
                    data-level={id}
                    data-out={index < from || index >= to || undefined}
                    x={index + 0.1}
                    y={y}
                    width={0.8}
                    height={counts[id]}
                  />
                ) : null;
              });
            })}
          </svg>
          {range ? <span className="tpl-logs-range" /> : null}
          {flag > 0 ? (
            <span className="tpl-logs-flag" style={{ left: `${flag * 100}%` }}>
              <span>#{DEPLOY.id} live</span>
            </span>
          ) : null}
        </div>
        {(["from", "to"] as const).map((edge) => (
          <div
            key={edge}
            className="tpl-logs-handle"
            data-edge={edge}
            data-set={range ? true : undefined}
            role="slider"
            tabIndex={0}
            aria-label={edge === "from" ? "Start of the time shown" : "End of the time shown"}
            aria-valuemin={edge === "from" ? 0 : from + 1}
            aria-valuemax={edge === "from" ? to - 1 : count}
            aria-valuenow={edge === "from" ? from : to}
            aria-valuetext={clock(timeAt(edge === "from" ? from : to))}
            onKeyDown={slide(edge)}
            onPointerDown={(event) => {
              event.currentTarget.setPointerCapture(event.pointerId);
              // The other end stays put while this one is dragged.
              began.current = edge === "from" ? to - 1 : from;
            }}
            onPointerMove={(event) => {
              if (began.current !== null) move(event);
            }}
            onPointerUp={() => {
              began.current = null;
              setOver(null);
            }}
            onPointerCancel={() => {
              began.current = null;
            }}
          />
        ))}
      </div>
      <div className="tpl-logs-hours" aria-hidden="true">
        {[0, 1, 2, 3].map((third) => (
          <span key={third}>{clock(start + (third * count * BUCKET) / 3).slice(0, 5)}</span>
        ))}
      </div>
    </section>
  );
}
