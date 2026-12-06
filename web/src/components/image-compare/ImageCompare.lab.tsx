// Lab page: ImageCompare as BlomboUI's Lab shows it: two drawn scenes that differ in color and in one detail (a second
// moon), the three ways to look at them, and the dialog picked pictures open in.

import { useState } from "react";
import { CompareIcon } from "../../icons";
import { Button } from "../button/Button";
import { Icon } from "../icon/Icon";
import { Segmented } from "../segmented/Segmented";
import { ImageCompare, type ImageCompareMode } from "./ImageCompare";
import { ImageCompareDialog } from "./ImageCompareDialog";

/** A small scene (data, not UI color): sky, a moon (or two) and a hill. */
const scene = (sky: string, ground: string, moons: number) =>
  `data:image/svg+xml;utf8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 400"><rect width="320" height="400" fill="${sky}"/><circle cx="210" cy="120" r="44" fill="#fde7a8"/>${moons > 1 ? '<circle cx="90" cy="80" r="18" fill="#fde7a8"/>' : ""}<path d="M0 300 Q160 220 320 300 V400 H0Z" fill="${ground}"/></svg>`,
  )}`;
const A = { src: scene("#28324f", "#141a2c", 1), label: "A · euler" };
const B = { src: scene("#6a3d5c", "#2a1830", 2), label: "B · heun" };

const MODES: Array<{ value: ImageCompareMode; label: string }> = [
  { value: "flip", label: "Flip" },
  { value: "slider", label: "Slider" },
  { value: "side", label: "Side by side" },
];

export default function ImageCompareLab() {
  const [mode, setMode] = useState<ImageCompareMode>("slider");
  return (
    <div className="lab-stack" style={{ width: "100%", maxWidth: 672 }}>
      <Segmented size="sm" aria-label="How to compare" options={MODES} value={mode} onValueChange={setMode} />
      <ImageCompare
        mode={mode}
        a={A}
        b={B}
        style={{
          alignSelf: "stretch",
          height: 320,
          background: "var(--iro-sunken)",
          borderRadius: "var(--iro-radius-lg)",
        }}
      />
      <ImageCompareDialog
        a={A}
        b={B}
        trigger={
          <Button size="sm" icon={<Icon icon={CompareIcon} />} data-lab-state="click">
            Open in the dialog
          </Button>
        }
      />
    </div>
  );
}
