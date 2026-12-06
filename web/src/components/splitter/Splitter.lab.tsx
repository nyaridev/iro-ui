// Lab page: a bordered row split 60/40 (double-click resets), then two panes with a Splitter between them; the saved
// share shows under them.

import { useRef, useState } from "react";
import { Splitter } from "./Splitter";

const DEFAULT_SHARE = 0.4;

export default function SplitterLab() {
  const row = useRef<HTMLDivElement>(null);
  const [share, setShare] = useState(DEFAULT_SHARE);
  const [saved, setSaved] = useState(DEFAULT_SHARE);
  const small = useRef<HTMLDivElement>(null);
  const [params, setParams] = useState(0.6);
  const pane = { display: "grid", placeItems: "center", color: "var(--iro-fg-3)", fontSize: "var(--iro-text-xs)" };

  return (
    <div className="lab-stack" style={{ alignItems: "stretch" }}>
      <div
        ref={small}
        style={{
          display: "flex",
          height: 96,
          border: "1px solid var(--iro-line)",
          borderRadius: "var(--iro-radius-md)",
        }}
      >
        <div style={{ ...pane, width: `${params * 100}%` }}>Params {Math.round(params * 100)}%</div>
        <Splitter
          container={small}
          share={params}
          onShareChange={setParams}
          onReset={() => setParams(0.6)}
          minStart={60}
          minEnd={60}
          label="Params and image"
        />
        <div style={{ ...pane, flex: 1 }}>Image</div>
      </div>
      <div ref={row} style={{ display: "flex", height: 140 }}>
        <div
          className="lab-card"
          style={{
            boxSizing: "border-box",
            flex: `0 0 calc(${share * 100}% - (var(--iro-space-4) + var(--iro-space-2)) / 2)`,
          }}
        >
          Start pane
        </div>
        <Splitter
          container={row}
          share={share}
          onShareChange={setShare}
          onCommit={setSaved}
          onReset={() => {
            setShare(DEFAULT_SHARE);
            setSaved(DEFAULT_SHARE);
          }}
          minStart={160}
          minEnd={160}
        />
        <div className="lab-card" style={{ flex: 1 }}>
          End pane
        </div>
      </div>
      <p className="lab-hint">
        Share {Math.round(share * 100)}%, saved {Math.round(saved * 100)}%. Drag, use ← → when focused, or double-click
        to reset.
      </p>
    </div>
  );
}
