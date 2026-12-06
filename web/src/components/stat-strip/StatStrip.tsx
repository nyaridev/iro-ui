// StatStrip: headline numbers as one strip of cells, four across (two in a narrow container), for the top of a
// dashboard. Put it in a Panel without padding. `loading` draws skeletons in place of the values.

// ── Dependencies ──────────────────────────
import type { ComponentProps, ReactNode } from "react";
import { cx } from "../shared/cx";
import { Skeleton } from "../skeleton/Skeleton";

// ── Types ─────────────────────────────────
/** One cell: what it counts, the number, and optionally an icon and a line under it. */
export interface StatStripItem {
  /** Unique within the strip. */
  label: string;
  value: ReactNode;
  icon?: ReactNode;
  /** A muted line under the value: "about 12 epochs". */
  sub?: ReactNode;
}

export interface StatStripProps extends Omit<ComponentProps<"div">, "children"> {
  stats: StatStripItem[];
  /** Skeletons in place of the values while they load. */
  loading?: boolean;
}

// ── Public API ────────────────────────────
/** A strip of headline numbers, divided by hairlines. */
export function StatStrip({ stats, loading = false, className, ...rest }: StatStripProps) {
  return (
    <div className={cx("iro-stat-strip", className)} {...rest}>
      {stats.map((stat) => (
        <div key={stat.label} className="iro-stat-strip-cell">
          <span className="iro-stat-strip-label">
            {stat.icon}
            {stat.label}
          </span>
          {loading ? <Skeleton width={64} height={28} /> : <span className="iro-stat-strip-value">{stat.value}</span>}
          {stat.sub ? <span className="iro-stat-strip-sub">{stat.sub}</span> : null}
        </div>
      ))}
    </div>
  );
}
