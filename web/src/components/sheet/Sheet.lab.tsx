// Lab page: bare sheets from either side (BlomboUI's narrow-screen sidebars), a sheet from the right (with header
// actions, resizable, keeping its width between openings) and one from the left.

import { useState } from "react";
import { DownloadIcon, ExternalLinkIcon } from "../../icons/set/arrows";
import { Button } from "../button/Button";
import { Checkbox } from "../checkbox/Checkbox";
import { Icon } from "../icon/Icon";
import { IconButton } from "../icon-button/IconButton";
import { Sheet } from "./Sheet";

export default function SheetLab() {
  const [width, setWidth] = useState<number | null>(null);
  const [side, setSide] = useState<"left" | "right">("left");
  const [open, setOpen] = useState(false);
  return (
    <div className="lab-row">
      {(["left", "right"] as const).map((from) => (
        <Button
          key={from}
          onClick={() => {
            setSide(from);
            setOpen(true);
          }}
        >
          Open from the {from}
        </Button>
      ))}
      <Sheet open={open} onOpenChange={setOpen} side={side} bare aria-label="Example sheet">
        <div
          style={{ display: "flex", flex: 1, flexDirection: "column", gap: 8, padding: 16, color: "var(--iro-fg-2)" }}
        >
          A sidebar on narrow screens (libraries, details).
          <Button style={{ marginTop: "auto" }} onClick={() => setOpen(false)}>
            Close
          </Button>
        </div>
      </Sheet>
      <Sheet
        trigger={<Button data-lab-state="click">File details</Button>}
        title="annual-report.pdf"
        resizable
        defaultWidth={width ?? undefined}
        onWidthChange={setWidth}
        actions={
          <>
            <IconButton size="sm" icon={<Icon icon={DownloadIcon} />} label="Download" />
            <IconButton size="sm" icon={<Icon icon={ExternalLinkIcon} />} label="Open in a new tab" />
          </>
        }
      >
        <p>2.4 MB · 12 pages · edited yesterday.</p>
      </Sheet>
      <Sheet trigger={<Button>Libraries</Button>} title="Libraries" side="left">
        <div className="lab-stack">
          <Checkbox label="Documents" defaultChecked />
          <Checkbox label="Favorites" />
          <Checkbox label="Shared with me" />
        </div>
      </Sheet>
    </div>
  );
}
