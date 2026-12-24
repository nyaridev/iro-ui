// Harbor, the made-up product the templates are screens of: its mark (the signal flag for H, one half filled) and its
// route line, the commit → build → live track shown wherever a deploy appears.

// ── Types ─────────────────────────────────
/** How far a deploy has come; `failed` stopped at its build. */
export type RouteStage = "building" | "failed" | "live";

// ── Constants ─────────────────────────────
const STAGES: Record<RouteStage, string> = { building: "Building", failed: "Build failed", live: "Live" };

// ── Public API ────────────────────────────
/** Harbor's mark, in the text's color. */
export function HarborMark({ size = 20 }: { size?: number }) {
  return (
    <svg className="tpl-harbor-mark" viewBox="0 0 20 20" width={size} height={size} aria-hidden="true">
      <rect x="2" y="2" width="16" height="16" rx="3.5" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M10 2h4.5A3.5 3.5 0 0 1 18 5.5v9a3.5 3.5 0 0 1-3.5 3.5H10z" fill="currentColor" />
    </svg>
  );
}

/** A deploy's route: three stops, filled as far as it has come, and the stage in words. */
export function Route({ stage }: { stage: RouteStage }) {
  return (
    <span className="tpl-route" data-stage={stage}>
      <span className="tpl-route-track" aria-hidden="true">
        <i />
        <i />
        <i />
      </span>
      {STAGES[stage]}
    </span>
  );
}
