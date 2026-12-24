// ChartFrame: the figure every chart sits in. It holds the plot, the legend and a data table that only screen readers
// see, so every value can be read without pointing at the chart (ADR-0009).

// ── Dependencies ──────────────────────────
import { type ComponentProps, memo, type ReactNode } from "react";
import { cx } from "../shared/cx";
import { Legend, type LegendItem } from "./Legend";

// ── Types ─────────────────────────────────
/** The chart's numbers as a table: column headings, then one row per label (its first cell names the row). */
export interface ChartTable {
  columns: string[];
  rows: string[][];
}

interface ChartFrameProps extends Omit<ComponentProps<"figure">, "children"> {
  /** The chart's kebab name: `line-chart` gives the figure `iro-line-chart`. */
  name: string;
  label: string;
  legend?: LegendItem[];
  legendLayout?: "inline" | "rows";
  /** Keep it the same object while its numbers are (`useMemo`), so a new width doesn't draw it again. */
  table: ChartTable;
  children: ReactNode;
}

// ── Private helpers ───────────────────────
/** The hidden table. It can hold hundreds of rows, so it's drawn again only for new numbers, not for a new width. */
const Table = memo(function Table({ label, table }: { label: string; table: ChartTable }) {
  return (
    // Hidden in a box: a table never gets narrower than its contents, so it can't be hidden by its own size.
    <div className="iro-chart-table">
      <table>
        <caption>{label}</caption>
        <thead>
          <tr>
            {table.columns.map((column, index) => (
              <th key={column || index} scope="col">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map(([head, ...cells], row) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: rows follow the chart's labels, which may repeat.
            <tr key={row}>
              <th scope="row">{head}</th>
              {cells.map((cell, index) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: one cell per series, in series order.
                <td key={index}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
});

// ── Public API ────────────────────────────
/** A chart's figure: its plot (children), legend and hidden data table. */
export function ChartFrame({
  name,
  label,
  legend,
  legendLayout,
  table,
  className,
  children,
  ...rest
}: ChartFrameProps) {
  return (
    <figure className={cx("iro-chart", `iro-${name}`, className)} aria-label={label} {...rest}>
      {children}
      {legend && legend.length > 0 ? <Legend items={legend} layout={legendLayout} /> : null}
      <Table label={label} table={table} />
    </figure>
  );
}
