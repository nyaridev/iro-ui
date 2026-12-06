// Lab page: Segmented at both sizes, with icons, icon-only, filling the row, and with a disabled option.

import { useState } from "react";
import { ExpandIcon, GridIcon, RowsIcon } from "../../icons";
import { Icon } from "../icon/Icon";
import { CheckGlyph, InfoGlyph } from "../shared/glyphs";
import { Segmented } from "./Segmented";

export default function SegmentedLab() {
  const [view, setView] = useState<"grid" | "list" | "compact">("grid");
  const [mode, setMode] = useState<"brush" | "eraser">("brush");
  const [layout, setLayout] = useState<"rows" | "grid" | "single">("rows");
  const [captions, setCaptions] = useState<"tags" | "sentences">("tags");

  return (
    <div className="lab-stack">
      <Segmented
        aria-label="View"
        value={view}
        onValueChange={setView}
        options={[
          { value: "grid", label: "Grid" },
          { value: "list", label: "List" },
          { value: "compact", label: "Compact list" },
        ]}
      />
      <Segmented
        aria-label="Tool"
        size="sm"
        value={mode}
        onValueChange={setMode}
        options={[
          { value: "brush", label: "Brush", icon: <CheckGlyph /> },
          { value: "eraser", label: "Eraser", icon: <InfoGlyph /> },
        ]}
      />
      <Segmented
        aria-label="Layout"
        size="sm"
        value={layout}
        onValueChange={setLayout}
        options={[
          { value: "rows", icon: <Icon icon={RowsIcon} />, title: "Rows" },
          { value: "grid", icon: <Icon icon={GridIcon} />, title: "Grid" },
          { value: "single", icon: <Icon icon={ExpandIcon} />, title: "Single" },
        ]}
      />
      <div style={{ width: 288, maxWidth: "100%" }}>
        <Segmented
          aria-label="Captioner"
          full
          size="sm"
          value={captions}
          onValueChange={setCaptions}
          options={[
            { value: "tags", label: "Short tags" },
            { value: "sentences", label: "Full sentences" },
          ]}
        />
      </div>
      <div style={{ maxWidth: 420 }}>
        <Segmented
          aria-label="View, full width"
          full
          value={view}
          onValueChange={setView}
          options={[
            { value: "grid", label: "Grid" },
            { value: "list", label: "List" },
            { value: "compact", label: "Compact", disabled: true },
          ]}
        />
      </div>
    </div>
  );
}
