// Lab page: InheritField following its base value, and with a value of its own; the link switches between the two.

import { useState } from "react";
import { NumberField } from "../number-field/NumberField";
import { TextField } from "../text-field/TextField";
import { InheritField } from "./InheritField";

export default function InheritFieldLab() {
  const [steps, setSteps] = useState(false);
  const [stepCount, setStepCount] = useState<number | null>(14);
  const [sampler, setSampler] = useState(true);
  const [samplerName, setSamplerName] = useState("Euler a");
  return (
    <div className="lab-stack" style={{ alignItems: "stretch", width: "100%", maxWidth: 360 }}>
      <InheritField label="Steps" inherited="28" overridden={steps} onOverriddenChange={setSteps}>
        <NumberField value={stepCount} onValueChange={setStepCount} min={1} max={100} />
      </InheritField>
      <InheritField label="Sampler" inherited="DPM++ 2M" overridden={sampler} onOverriddenChange={setSampler}>
        <TextField value={samplerName} onChange={(event) => setSamplerName(event.target.value)} />
      </InheritField>
    </div>
  );
}
