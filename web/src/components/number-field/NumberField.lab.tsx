// Lab page: BlomboUI's rows (a width in px, a rate with its e-notation), then NumberField at every size, with limits, a
// percent format, invalid and disabled.

import { useState } from "react";
import { Field } from "../field/Field";
import { NumberField } from "./NumberField";

export default function NumberFieldLab() {
  const [quantity, setQuantity] = useState<number | null>(28);
  const [width, setWidth] = useState<number | null>(1024);
  const [rate, setRate] = useState<number | null>(0.0001);

  return (
    <div className="lab-stack">
      <div className="lab-grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(min(240px, 100%), 1fr))" }}>
        <Field label="Number · Width">
          <NumberField value={width} onValueChange={setWidth} min={64} max={4096} step={8} unit="px" />
        </Field>
        <Field label="Number · Rate (exp)">
          <NumberField value={rate} onValueChange={setRate} min={0.000001} max={1} step={0.000001} exp />
        </Field>
      </div>
      <div className="lab-row">
        <NumberField size="sm" defaultValue={1} aria-label="Small" />
        <NumberField value={quantity} onValueChange={setQuantity} min={1} max={150} aria-label="Quantity" />
        <NumberField size="lg" defaultValue={7.5} step={0.5} aria-label="Large" />
      </div>
      <div className="lab-row">
        <NumberField defaultValue={0.35} step={0.05} format={{ style: "percent" }} aria-label="Discount" />
        <NumberField defaultValue={0} invalid aria-label="Invalid" />
        <NumberField defaultValue={8} disabled aria-label="Disabled" />
      </div>
      <p className="lab-hint">Quantity: {quantity ?? "empty"} (1–150). Hover and use the wheel, or the arrow keys.</p>
    </div>
  );
}
