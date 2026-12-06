// Lab page: CurveChart with a made-up learning curve (a falling, noisy loss, and a learning rate that warms up and
// decays), driven by a smoothing slider and a log scale switch, and an empty chart before the first step.

import { useMemo, useState } from "react";
import { Panel } from "../panel/Panel";
import { Slider } from "../slider/Slider";
import { Switch } from "../switch/Switch";
import { CurveChart } from "./CurveChart";

/** A seeded random (mulberry32), so the curve is the same on every load. */
function seeded(seed: number) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export default function CurveChartLab() {
  const [smoothing, setSmoothing] = useState(0.6);
  const [log, setLog] = useState(false);
  const { loss, rate } = useMemo(() => {
    const random = seeded(7);
    const loss: [number, number][] = [];
    const rate: [number, number][] = [];
    for (let step = 1; step <= 3000; step++) {
      loss.push([step, 0.04 + 0.12 * Math.exp(-step / 700) + (random() - 0.5) * 0.06]);
      rate.push([step, 1e-4 * Math.min(1, step / 200) * (0.5 + 0.5 * Math.cos((Math.PI * step) / 3000))]);
    }
    return { loss, rate };
  }, []);
  return (
    <div className="lab-stack" style={{ width: "100%" }}>
      <div className="lab-row lab-fill" style={{ gap: 24 }}>
        <div style={{ flex: "0 1 256px", minWidth: 0 }}>
          <Slider
            label="Smoothing"
            value={smoothing}
            onValueChange={setSmoothing}
            min={0}
            max={0.99}
            step={0.01}
            format={(value) => value.toFixed(2)}
          />
        </div>
        <Switch label="Log scale" checked={log} onCheckedChange={setLog} />
      </div>
      <div
        className="lab-fill"
        style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 22rem), 1fr))", gap: 20 }}
      >
        <Panel>
          <CurveChart label="Loss" points={loss} smoothing={smoothing} log={log} />
        </Panel>
        <Panel>
          <CurveChart label="Learning rate" points={rate} log={log} />
        </Panel>
        <Panel>
          <CurveChart label="Empty (before the first step)" points={[]} />
        </Panel>
      </div>
    </div>
  );
}
