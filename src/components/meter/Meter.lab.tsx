// Lab page: Meter calm, warning and full, and one with its tone off.

import { Meter } from "./Meter";

export default function MeterLab() {
  return (
    <div className="lab-stack">
      <div className="lab-row">
        <Meter label="VRAM" value={9.4} max={24} valueText="9.4/24G" width={80} />
        <Meter label="VRAM" value={19.6} max={24} valueText="19.6/24G" width={80} />
        <Meter label="VRAM" value={23.2} max={24} valueText="23.2/24G" width={80} />
      </div>
      <Meter label="Memory" value={3.2} max={8} valueText="3.2 / 8 GB" />
      <Meter label="Disk" value={81} valueText="81%" />
      <Meter label="Queue" value={19} max={20} valueText="19 / 20" />
      <Meter label="Upload" value={95} tone={false} />
    </div>
  );
}
