// Lab page: StatStrip in a panel with four numbers, then loading; narrow the column to see it go two across.

import { CalendarIcon, ImageIcon, LayersIcon, StairsIcon } from "../../icons";
import { Icon } from "../icon/Icon";
import { Panel } from "../panel/Panel";
import { StatStrip } from "./StatStrip";

export default function StatStripLab() {
  return (
    <div className="lab-stack" style={{ width: "100%", maxWidth: 520 }}>
      <Panel padded={false} className="lab-fill">
        <StatStrip
          stats={[
            { icon: <Icon icon={StairsIcon} />, label: "Steps", value: "1,200", sub: "about 12 epochs" },
            { icon: <Icon icon={ImageIcon} />, label: "Images", value: 48, sub: "46 captioned" },
            { icon: <Icon icon={LayersIcon} />, label: "Model", value: "SDXL", sub: "Character" },
            { icon: <Icon icon={CalendarIcon} />, label: "Made", value: "Nov 27", sub: "Not started yet" },
          ]}
        />
      </Panel>
      <Panel padded={false} className="lab-fill">
        <StatStrip
          loading
          stats={[
            { icon: <Icon icon={StairsIcon} />, label: "Steps", value: "" },
            { icon: <Icon icon={ImageIcon} />, label: "Images", value: "" },
          ]}
        />
      </Panel>
    </div>
  );
}
