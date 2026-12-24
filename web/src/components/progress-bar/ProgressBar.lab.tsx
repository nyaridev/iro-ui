// Lab page: ProgressBar at a few values, in every tone, both sizes, unknown, and as segments.

import { useState } from "react";
import { Slider } from "../slider/Slider";
import { ProgressBar } from "./ProgressBar";

export default function ProgressBarLab() {
  const [value, setValue] = useState(0.42);

  return (
    <div className="lab-stack" style={{ maxWidth: 420 }}>
      <ProgressBar value={value} label="Download" />
      <Slider
        className="lab-fill"
        min={0}
        max={1}
        step={0.01}
        value={value}
        onValueChange={setValue}
        aria-label="Lab: set the progress"
      />
      <ProgressBar value={1} tone="success" label="Done" />
      <ProgressBar value={0.7} tone="danger" label="Stopped" />
      <ProgressBar value={0.3} size="sm" label="Small" />
      <ProgressBar value={null} label="Waiting for the server" />
      <ProgressBar value={value} segments={40} label="Coverage, in segments" />
      <ProgressBar value={0.6} segments={10} size="sm" tone="success" label="Steps done" />
    </div>
  );
}
