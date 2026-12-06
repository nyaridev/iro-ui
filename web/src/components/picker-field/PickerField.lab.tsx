// Lab page: PickerField picked (a name and a path) and empty, as BlomboUI's Lab shows them, then disabled.

import { useState } from "react";
import { PickerField } from "./PickerField";

export default function PickerFieldLab() {
  const [opened, setOpened] = useState(0);

  return (
    <div className="lab-stack" style={{ maxWidth: 576 }}>
      <div className="lab-grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(min(240px, 100%), 1fr))" }}>
        <PickerField
          title="brand-kit"
          detail="assets/brand-kit/logo-final.svg"
          placeholder="Pick a file"
          onClick={() => setOpened((count) => count + 1)}
        />
        <PickerField title={null} placeholder="Pick a file" onClick={() => setOpened((count) => count + 1)} />
      </div>
      <PickerField title="Archived" detail="archive/2025" placeholder="Pick a file" disabled />
      <p className="lab-hint">{opened ? `The picker would open here (${opened}).` : "Press one: a picker opens."}</p>
    </div>
  );
}
