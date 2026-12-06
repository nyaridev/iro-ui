// Lab page: every IconButton variant at every size, then BlomboUI's Lab rows: toggles, shortcuts, a badge, loading,
// the tall and extra-small sizes, and the variants for pictures and dark backdrops.

import { useState } from "react";
import {
  BellIcon,
  BroomIcon,
  ChevronLeftIcon,
  ChipDownIcon,
  CloseIcon,
  CompareIcon,
  DiceIcon,
  DownloadIcon,
  HeartIcon,
  MoreHorizontalIcon,
  PlusIcon,
  RefreshIcon,
  SettingsIcon,
  TrashIcon,
} from "../../icons";
import { CountBubble } from "../count-bubble/CountBubble";
import { Icon } from "../icon/Icon";
import { IconButton } from "./IconButton";

const VARIANTS = ["ghost", "secondary", "primary", "danger"] as const;
const SIZES = ["xs", "sm", "md", "lg"] as const;

/** A stand-in picture: a gradient of two palette fills. */
const PICTURE = { background: "linear-gradient(135deg, var(--iro-blue), var(--iro-purple))" };
/** A stand-in for a lightbox's dark backdrop. */
const BACKDROP = { background: "color-mix(in oklab, var(--iro-image-scrim) 85%, transparent)" };

export default function IconButtonLab() {
  const [active, setActive] = useState(true);

  return (
    <div className="lab-stack">
      {SIZES.map((size) => (
        <div key={size} className="lab-row">
          {VARIANTS.map((variant) => (
            <IconButton
              key={variant}
              variant={variant}
              size={size}
              icon={<Icon icon={PlusIcon} />}
              label={`Add (${variant})`}
            />
          ))}
        </div>
      ))}

      <p className="lab-hint">A toolbar: a shortcut in the tooltip, on (active), a badge, loading</p>
      <div className="lab-row">
        <IconButton icon={<Icon icon={ChipDownIcon} />} label="Unload models" />
        <IconButton icon={<Icon icon={BroomIcon} />} label="Free cache" />
        <IconButton icon={<Icon icon={RefreshIcon} />} label="Rescan models" shortcut="R" />
        <IconButton
          icon={<Icon icon={CompareIcon} />}
          label="Compare"
          active={active}
          onClick={() => setActive(!active)}
        />
        <IconButton icon={<Icon icon={SettingsIcon} />} label="Settings" variant="secondary" />
        <IconButton icon={<Icon icon={PlusIcon} />} label="Add" variant="primary" />
        <IconButton icon={<Icon icon={TrashIcon} />} label="Delete" variant="danger" />
        <IconButton icon={<Icon icon={BellIcon} />} label="3 errors" badge={<CountBubble count={3} corner />} />
        <IconButton icon={<Icon icon={DownloadIcon} />} label="Adding" variant="secondary" loading />
        <IconButton icon={<Icon icon={CloseIcon} />} label="Close" size="xs" />
      </div>

      <p className="lab-hint">Disabled</p>
      <div className="lab-row">
        {VARIANTS.map((variant) => (
          <IconButton key={variant} variant={variant} icon={<Icon icon={DiceIcon} />} label="Random seed" disabled />
        ))}
      </div>

      <p className="lab-hint">Tall (as tall as its row), over a picture (overlay) and on a dark backdrop (scrim)</p>
      <div className="lab-row">
        <div style={{ display: "flex", height: 64 }}>
          <IconButton icon={<Icon icon={ChevronLeftIcon} />} label="Previous" size="tall" variant="secondary" />
        </div>
        <div
          style={{
            ...PICTURE,
            display: "flex",
            gap: 4,
            height: 64,
            padding: "8px 8px 8px 40px",
            borderRadius: "var(--iro-radius-lg)",
          }}
        >
          <IconButton icon={<Icon icon={HeartIcon} />} label="Favorite" size="sm" variant="overlay" />
          <IconButton icon={<Icon icon={MoreHorizontalIcon} />} label="Options" size="sm" variant="overlay" />
        </div>
        <div
          style={{
            ...BACKDROP,
            display: "flex",
            gap: 4,
            alignItems: "center",
            height: 64,
            padding: 8,
            borderRadius: "var(--iro-radius-lg)",
          }}
        >
          <IconButton icon={<Icon icon={DownloadIcon} />} label="Add to gallery" variant="scrim" />
          <IconButton icon={<Icon icon={CloseIcon} />} label="Close" variant="scrim" />
          <IconButton icon={<Icon icon={TrashIcon} />} label="Delete" variant="scrim" disabled />
        </div>
      </div>
    </div>
  );
}
