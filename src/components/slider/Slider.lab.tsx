// Lab page: Slider with a label and typeable value, with marks and a reset, uncontrolled, and disabled; then BlomboUI's
// rows: marks, the small and large sizes, the action tone, and the number box (also set for a group with
// SliderDefaults).

import { useState } from "react";
import { Slider, SliderDefaults } from "./Slider";

export default function SliderLab() {
  const [volume, setVolume] = useState(70);
  const [committed, setCommitted] = useState(70);
  const [steps, setSteps] = useState(28);
  const [amount, setAmount] = useState(0.38);
  const [strength, setStrength] = useState(5.5);

  return (
    <div className="lab-stack">
      <div className="lab-stack" style={{ width: "100%", maxWidth: 360 }}>
        <Slider
          label="Volume"
          value={volume}
          onValueChange={setVolume}
          onValueCommit={setCommitted}
          min={0}
          max={100}
          step={1}
          resetValue={70}
          marks={[50, 70]}
        />
        <p className="lab-hint">
          Saved: {committed}. Click the value to type one; double-click the track to reset to 70.
        </p>
        <Slider
          label="Opacity"
          defaultValue={0.35}
          min={0}
          max={1}
          step={0.05}
          format={(v) => `${Math.round(v * 100)}%`}
        />
        <Slider defaultValue={40} aria-label="No label" />
        <Slider label="Disabled" defaultValue={60} disabled />
      </div>

      <div
        className="lab-grid"
        style={{ gridTemplateColumns: "repeat(auto-fit, minmax(min(260px, 100%), 1fr))", width: "100%", maxWidth: 720 }}
      >
        <Slider
          label="Slider · Steps"
          value={steps}
          onValueChange={setSteps}
          min={1}
          max={100}
          resetValue={28}
          marks={[20, 30]}
        />
        <Slider label="Small · Amount" value={amount} onValueChange={setAmount} min={0} max={1} step={0.01} size="sm" />
        <Slider
          label="Action tone"
          value={amount}
          onValueChange={setAmount}
          min={0}
          max={1}
          step={0.01}
          tone="action"
          size="lg"
        />
        <Slider label="Disabled" value={0.5} min={0} max={1} step={0.1} disabled />
        <Slider
          label="Large with a number box · Steps"
          value={steps}
          onValueChange={setSteps}
          min={1}
          max={100}
          size="lg"
          field
        />
        <Slider
          label="Number box · Strength"
          value={strength}
          onValueChange={setStrength}
          min={1}
          max={15}
          step={0.5}
          size="lg"
          field
        />
      </div>

      <SliderDefaults size="lg" field>
        <div className="lab-stack" style={{ width: "100%", maxWidth: 360 }}>
          <p className="lab-hint">Two sliders inside SliderDefaults: large, with number boxes.</p>
          <Slider label="Width" defaultValue={1024} min={256} max={2048} step={64} unit="px" />
          <Slider label="Height" defaultValue={768} min={256} max={2048} step={64} unit="px" />
        </div>
      </SliderDefaults>
    </div>
  );
}
