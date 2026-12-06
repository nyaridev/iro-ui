// CurveChart: one measure over steps (a learning curve). The raw values are drawn faint under a smoothed line, on a
// linear or log axis fitted to the data; the caption gives the latest value. Pointing or the arrow keys show the
// nearest step (Shift: 10 steps), from the latest (ADR-0011).

// ── Dependencies ──────────────────────────
import { type ComponentProps, type PointerEvent, useMemo } from "react";
import { ChartFrame } from "../chart/ChartFrame";
import { Grid } from "../chart/Grid";
import { linePath } from "../chart/paths";
import { Readout } from "../chart/Readout";
import { useActive } from "../chart/useActive";
import { useWidth } from "../chart/useWidth";
import { formatSignificant, formatStep, logTicks, nearestIndex, roundTicks, smooth } from "./curve";

// ── Constants ─────────────────────────────
/** Room around the plot; a fixed y gutter keeps the plots of charts side by side aligned. */
const TOP = 10;
const RIGHT = 16;
const BOTTOM = 26;
const LEFT = 54;
/** Headroom above and below the data, as a share of its range. */
const PAD = 0.06;
/** The data table lists at most this many steps (and the last): a curve can have thousands. */
const TABLE_ROWS = 200;

// ── Types ─────────────────────────────────
export interface CurveChartProps extends Omit<ComponentProps<"figure">, "children"> {
  /** The measure's name, shown above the chart. */
  label: string;
  /** [step, value] pairs in step order. */
  points: [number, number][];
  /** How smooth the line is, 0 (the raw values) to 0.99; above 0 the raw values are drawn faint underneath. */
  smoothing?: number;
  /** A log value axis (values at or below 0 are left out). */
  log?: boolean;
  /** Height in pixels, step labels included (default 200). */
  height?: number;
  /** The line's color (default the accent). */
  color?: string;
  /** How values read on the axis, in the caption and the readout (default: 3 significant digits, 1.2e-4). */
  format?: (value: number) => string;
}

// ── Public API ────────────────────────────
/** A learning curve: one measure over steps, smoothed, on a linear or log axis. */
export function CurveChart({
  label,
  points,
  smoothing = 0,
  log = false,
  height = 200,
  color = "var(--iro-accent)",
  format = formatSignificant,
  ...rest
}: CurveChartProps) {
  const [plot, width] = useWidth<HTMLDivElement>();
  const { xs, raw, smoothed } = useMemo(() => {
    const shown = log ? points.filter((point) => point[1] > 0) : points;
    const raw = shown.map((point) => point[1]);
    return { xs: shown.map((point) => point[0]), raw, smoothed: smooth(raw, smoothing) };
  }, [points, smoothing, log]);
  const count = xs.length;
  const last = count - 1;
  const { active, setActive, keys } = useActive(count, -1);
  const showRaw = smoothing > 0;
  /** The raw line's color, for its key in the readout: as faint as the line. */
  const faint = `color-mix(in oklab, ${color} 25%, transparent)`;

  const table = useMemo(() => {
    const every = Math.ceil(count / TABLE_ROWS);
    const rows = xs.flatMap((step, index) =>
      index % every === 0 || index === count - 1
        ? [[formatStep(step), format(smoothed[index]), ...(showRaw ? [format(raw[index])] : [])]]
        : [],
    );
    return { columns: ["Step", label, ...(showRaw ? ["Raw"] : [])], rows };
  }, [xs, raw, smoothed, showRaw, count, label, format]);

  // The axis fits the data with a little headroom; a measure that never goes below 0 (a loss) doesn't dip under it.
  const w = Math.max(0, width - LEFT - RIGHT);
  const h = height - TOP - BOTTOM;
  const x0 = xs[0] ?? 0;
  const x1 = xs[last] ?? 1;
  const scaled = log ? Math.log10 : (value: number) => value;
  const low = count ? Math.min(...raw) : 0;
  const high = count ? Math.max(...raw) : 1;
  let d0 = scaled(low);
  let d1 = scaled(high);
  if (d1 === d0) {
    const by = log ? 0.5 : Math.abs(d0) * 0.1 || 1;
    d0 -= by;
    d1 += by;
  }
  const pad = (d1 - d0) * PAD;
  d0 = !log && low >= 0 ? Math.max(0, d0 - pad) : d0 - pad;
  d1 += pad;
  const x = (step: number) => LEFT + (x1 > x0 ? ((step - x0) / (x1 - x0)) * w : w / 2);
  const y = (value: number) => TOP + h - ((scaled(value) - d0) / (d1 - d0)) * h;
  const yTicks = (log ? logTicks(10 ** d0, 10 ** d1) : roundTicks(d0, d1, Math.max(2, Math.round(h / 45)))).filter(
    (tick) => scaled(tick) >= d0 && scaled(tick) <= d1,
  );
  const xTicks = roundTicks(x0, x1, Math.max(2, Math.round(w / 110))).filter(
    (tick) => Number.isInteger(tick) && tick >= x0 && tick <= x1,
  );
  const path = (values: number[]) => linePath(values.map((value, index) => [x(xs[index]), y(value)]));

  function pick(event: PointerEvent<HTMLDivElement>) {
    if (!count || !w) return;
    const left = event.clientX - event.currentTarget.getBoundingClientRect().left;
    setActive(nearestIndex(xs, x0 + ((left - LEFT) / w) * (x1 - x0)));
  }

  return (
    <ChartFrame name="curve-chart" label={label} table={table} {...rest}>
      <figcaption className="iro-curve-chart-head">
        <span className="iro-curve-chart-title">{label}</span>
        {count ? (
          <span className="iro-curve-chart-latest">
            {format(smoothed[last])} at step {formatStep(xs[last])}
          </span>
        ) : null}
      </figcaption>
      {/* The plot stays mounted while empty, so its width is measured when the first values come in. */}
      <div ref={plot} className="iro-chart-plot" style={{ height }}>
        {count === 0 ? <div className="iro-curve-chart-empty">No values yet</div> : null}
        {count > 0 && width > 0 ? (
          <svg width={width} height={height} aria-hidden="true">
            <Grid ticks={yTicks} y={y} gutter={LEFT} width={LEFT + w} format={format} />
            {xTicks.map((tick) => (
              <text key={tick} className="iro-chart-axis" x={x(tick)} y={TOP + h + 17} textAnchor="middle">
                {formatStep(tick)}
              </text>
            ))}
            <g className="iro-chart-series" style={{ color }}>
              {showRaw ? <path className="iro-chart-line iro-curve-chart-raw" d={path(raw)} /> : null}
              <path className="iro-chart-line" d={path(smoothed)} />
            </g>
            {active === null ? null : (
              <g style={{ color }}>
                <line className="iro-chart-crosshair" x1={x(xs[active])} x2={x(xs[active])} y1={TOP} y2={TOP + h} />
                <circle className="iro-chart-dot" cx={x(xs[active])} cy={y(smoothed[active])} r={4} />
              </g>
            )}
          </svg>
        ) : null}
        {count > 0 ? (
          <>
            <div
              className="iro-chart-hit"
              role="img"
              aria-label={`${label}, step ${formatStep(x0)} to ${formatStep(x1)}. Arrow keys read each step.`}
              // biome-ignore lint/a11y/noNoninteractiveTabindex: the chart is one stop; the arrow keys move its readout.
              tabIndex={0}
              onPointerMove={pick}
              onPointerDown={pick}
              {...keys}
            />
            <Readout
              open={active !== null}
              x={active === null ? 0 : x(xs[active])}
              y={TOP}
              width={width}
              title={active === null ? "" : `Step ${formatStep(xs[active])}`}
              rows={
                active === null
                  ? []
                  : [
                      { name: label, value: format(smoothed[active]), color, kind: "line" },
                      ...(showRaw
                        ? [{ name: "raw", value: format(raw[active]), color: faint, kind: "line" as const }]
                        : []),
                    ]
              }
            />
          </>
        ) : null}
      </div>
    </ChartFrame>
  );
}
