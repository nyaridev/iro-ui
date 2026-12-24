// Lab page: ContextMenu on a dashed drop area and on a card-like area.

import { useState } from "react";
import { FolderOpenIcon, HeartIcon, InfoIcon, TrashIcon } from "../../icons";
import { Icon } from "../icon/Icon";
import { CloseGlyph, PlusGlyph } from "../shared/glyphs";
import { ContextMenu } from "./ContextMenu";

export default function ContextMenuLab() {
  const [last, setLast] = useState("nothing yet");

  return (
    <div className="lab-stack">
      <ContextMenu
        items={[
          { label: "Model info…", icon: <Icon icon={InfoIcon} />, onSelect: () => setLast("Model info") },
          { label: "Add to favorites", icon: <Icon icon={HeartIcon} />, onSelect: () => setLast("Add to favorites") },
          "separator",
          { label: "Show in folder", icon: <Icon icon={FolderOpenIcon} />, onSelect: () => setLast("Show in folder") },
          {
            label: "Move to trash",
            icon: <Icon icon={TrashIcon} />,
            danger: true,
            onSelect: () => setLast("Move to trash"),
          },
        ]}
      >
        <button
          type="button"
          style={{
            display: "grid",
            placeItems: "center",
            width: "100%",
            maxWidth: 224,
            height: 80,
            color: "var(--iro-fg-3)",
            font: "inherit",
            fontSize: "var(--iro-text-sm)",
            background: "transparent",
            border: "1px dashed var(--iro-line-strong)",
            borderRadius: "var(--iro-radius-lg)",
          }}
        >
          Right-click here (or Shift+F10)
        </button>
      </ContextMenu>
      <ContextMenu
        items={[
          { label: "Open", icon: <Icon icon={FolderOpenIcon} />, onSelect: () => setLast("Open") },
          { label: "Duplicate", icon: <PlusGlyph />, shortcut: "Ctrl D", onSelect: () => setLast("Duplicate") },
          "separator",
          { label: "Delete", icon: <CloseGlyph />, danger: true, onSelect: () => setLast("Delete") },
        ]}
      >
        <div className="lab-card" data-lab-state="contextmenu">
          Right-click here (or focus it and press Shift+F10)
        </div>
      </ContextMenu>
      <p className="lab-hint">Last picked: {last}</p>
    </div>
  );
}
