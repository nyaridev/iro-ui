// Lab page: Menu from a ⋯ button and text buttons: icons, shortcuts, a separator, danger and disabled items, a mode
// picked with a check, headings, and a header over the items.

import { useState } from "react";
import {
  DuplicateIcon,
  FlowIcon,
  ImageIcon,
  LogOutIcon,
  MoreHorizontalIcon,
  PencilIcon,
  SettingsIcon,
  TrashIcon,
  TrayOutIcon,
  TypeIcon,
} from "../../icons";
import { Badge } from "../badge/Badge";
import { Button } from "../button/Button";
import { Icon } from "../icon/Icon";
import { IconButton } from "../icon-button/IconButton";
import { CheckGlyph, CloseGlyph, InfoGlyph, PlusGlyph } from "../shared/glyphs";
import { Menu } from "./Menu";
import type { MenuEntry } from "./MenuEntries";

const STARTS = [
  { label: "Text to image", icon: TypeIcon },
  { label: "Image to image", icon: ImageIcon },
  { label: "Inpaint", icon: PencilIcon },
];

export default function MenuLab() {
  const [last, setLast] = useState("nothing yet");
  const [start, setStart] = useState("Inpaint");
  const pick = (name: string) => () => setLast(name);

  const items: MenuEntry[] = [
    { label: "Duplicate", icon: <PlusGlyph />, shortcut: "Ctrl D", onSelect: pick("Duplicate") },
    { label: "Rename", icon: <CheckGlyph />, shortcut: "F2", onSelect: pick("Rename") },
    { label: "Show in folder", icon: <InfoGlyph />, onSelect: pick("Show in folder") },
    { label: "Export (soon)", icon: <Icon icon={TrayOutIcon} />, onSelect: pick("Export"), disabled: true },
    "separator",
    { label: "Delete", icon: <CloseGlyph />, danger: true, onSelect: pick("Delete") },
  ];

  return (
    <div className="lab-stack">
      <div className="lab-row">
        <Menu
          trigger={<Button icon={<Icon icon={MoreHorizontalIcon} />}>Open menu</Button>}
          items={[
            {
              label: "Duplicate",
              icon: <Icon icon={DuplicateIcon} />,
              shortcut: "Ctrl D",
              onSelect: pick("Duplicate"),
            },
            { label: "Edit in the editor", icon: <Icon icon={FlowIcon} />, onSelect: pick("Edit") },
            { label: "Export", icon: <Icon icon={TrayOutIcon} />, onSelect: pick("Export") },
            "separator",
            { label: "Delete", icon: <Icon icon={TrashIcon} />, danger: true, onSelect: pick("Delete") },
          ]}
        />
        <Menu
          trigger={<Button>Starts from: {start}</Button>}
          items={[
            { heading: "First pass" },
            ...STARTS.map(({ label, icon }) => ({
              label,
              icon: <Icon icon={icon} />,
              checked: start === label,
              onSelect: () => setStart(label),
            })),
          ]}
        />
        <Menu
          trigger={<Button>Signed in</Button>}
          width={264}
          align="end"
          header={
            <p className="lab-hint" style={{ padding: "var(--iro-space-2)" }}>
              Signed in as Ada
            </p>
          }
          items={[
            {
              label: "Settings",
              icon: <Icon icon={SettingsIcon} />,
              hint: <Badge>2</Badge>,
              onSelect: pick("Settings"),
            },
            "separator",
            { label: "Sign out", icon: <Icon icon={LogOutIcon} />, onSelect: pick("Sign out") },
          ]}
        />
      </div>
      <div className="lab-row">
        <Menu
          trigger={<IconButton icon={<InfoGlyph />} label="More actions" variant="secondary" data-lab-state="click" />}
          items={items}
        />
        <Menu
          trigger={<Button>Sort by</Button>}
          items={[
            { label: "Newest", onSelect: pick("Newest") },
            { label: "Oldest", onSelect: pick("Oldest") },
            { label: "Name", onSelect: pick("Name") },
          ]}
        />
      </div>
      <p className="lab-hint">Last picked: {last}</p>
    </div>
  );
}
