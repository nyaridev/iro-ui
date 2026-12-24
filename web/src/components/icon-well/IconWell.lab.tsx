// Lab page: IconWell in its three sizes, at rest and lit, and beside a name.

import { FolderIcon, ImagesIcon, TerminalIcon } from "../../icons";
import { Icon } from "../icon/Icon";
import { IconWell } from "./IconWell";

const SIZES = [34, 42, 64];

export default function IconWellLab() {
  return (
    <div className="lab-stack">
      {[false, true].map((lit) => (
        <div key={String(lit)} className="lab-row" style={{ gap: 18 }}>
          {SIZES.map((size) => (
            <IconWell key={size} size={size} lit={lit}>
              <Icon icon={FolderIcon} />
            </IconWell>
          ))}
          {lit ? "lit" : "at rest"}
        </div>
      ))}
      <div className="lab-row" style={{ gap: 12 }}>
        <IconWell>
          <Icon icon={TerminalIcon} />
        </IconWell>
        <span>Command line</span>
        <IconWell lit>
          <Icon icon={ImagesIcon} />
        </IconWell>
        <span>Gallery, syncing</span>
      </div>
    </div>
  );
}
