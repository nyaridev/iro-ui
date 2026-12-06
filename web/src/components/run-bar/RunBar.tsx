// RunBar: a job's progress as a flat strip whose fill carries the text at its end ("45% · ETA 12s"); the fill is never
// narrower than its text, so it reads at 0 %. `parts` splits the strip into a run's equal stages.

// ── Dependencies ──────────────────────────
import { Progress } from "@base-ui/react/progress";
import { cx } from "../shared/cx";

// ── Types ─────────────────────────────────
export interface RunBarProps {
  /** Done so far, 0–1. */
  value: number;
  /** The text in the fill; also the bar's name for screen readers. */
  label: string;
  /** The run's stages, in order: a line between each, and each one's name as its tooltip. */
  parts?: string[];
  className?: string;
}

// ── Public API ────────────────────────────
/** A run's progress strip with its text in the fill. */
export function RunBar({ value, label, parts, className }: RunBarProps) {
  return (
    <Progress.Root
      value={Math.min(Math.max(value, 0), 1) * 100}
      aria-label={label}
      className={cx("iro-run-bar", className)}
    >
      <Progress.Track className="iro-run-bar-track">
        <Progress.Indicator className="iro-run-bar-fill">
          <span className="iro-run-bar-label">{label}</span>
        </Progress.Indicator>
      </Progress.Track>
      {parts && parts.length > 1 ? (
        <span className="iro-run-bar-parts" aria-hidden="true">
          {parts.map((name, index) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: two stages can share a name; their place is their identity.
            <span key={index} className="iro-run-bar-part" title={name} />
          ))}
        </span>
      ) : null}
    </Progress.Root>
  );
}
