// Lab page: Veil over placeholder art and colorful tiles, full, compact and off, then larger; click to reveal, the button veils them
// again.

import { useState } from "react";
import { Button } from "../button/Button";
import { PlaceholderArt } from "../placeholder-art/PlaceholderArt";
import { Veil } from "./Veil";

const TILE = {
  width: 180,
  height: 120,
  borderRadius: "var(--iro-radius-lg)",
  overflow: "hidden",
};
const ART = {
  width: "100%",
  height: "100%",
  background: "linear-gradient(135deg, var(--iro-pink), var(--iro-orange) 50%, var(--iro-cyan))",
};

export default function VeilLab() {
  const [active, setActive] = useState(true);

  return (
    <div className="lab-stack">
      <div className="lab-row">
        {[
          { seed: "veil-a", compact: false },
          { seed: "veil-b", compact: true },
          { seed: "veil-c", off: true },
        ].map((tile) => (
          <div
            key={tile.seed}
            style={{ width: 112, height: 128, overflow: "hidden", borderRadius: "var(--iro-radius-md)" }}
          >
            <Veil active={active && !tile.off} compact={tile.compact}>
              <PlaceholderArt seed={tile.seed} style={{ width: "100%", height: "100%" }} />
            </Veil>
          </div>
        ))}
      </div>
      <div className="lab-row">
        <div style={TILE}>
          <Veil active={active}>
            <div style={ART} />
          </Veil>
        </div>
        <div style={{ ...TILE, width: 90, height: 90 }}>
          <Veil active={active} compact>
            <div style={ART} />
          </Veil>
        </div>
      </div>
      <Button size="sm" onClick={() => setActive(!active)}>
        {active ? "Turn the veil off" : "Turn the veil on"}
      </Button>
    </div>
  );
}
