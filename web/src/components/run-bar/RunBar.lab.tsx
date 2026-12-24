// Lab page: RunBar starting, part way with its time left, split into a run's stages, and a stage's own bar under it.

import { RunBar } from "./RunBar";

export default function RunBarLab() {
  return (
    <div className="lab-stack" style={{ width: "100%", maxWidth: 420 }}>
      <RunBar value={0} label="Starting…" className="lab-fill" />
      <RunBar value={0.45} label="45% · ETA 12s" className="lab-fill" />
      <div className="lab-fill">
        <RunBar value={0.62} label="62% · ETA 9s" parts={["Sampling", "Hires fix", "Face fix"]} />
        <RunBar value={0.4} label="Hires fix · 6 / 15" />
      </div>
    </div>
  );
}
