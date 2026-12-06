// Lab page: CropBox as BlomboUI's Lab shows it: a drawn picture with a crop box, free or square, against a smallest
// width and height (red under them), and the read-only look a saved crop has.

import { useState } from "react";
import { NumberField } from "../number-field/NumberField";
import { Segmented } from "../segmented/Segmented";
import { CropBox, type CropRect } from "./CropBox";

/** A dusk scene with a moon (data, not UI color). Exported for the framer's and the mask painter's pages. */
export const SAMPLE = `data:image/svg+xml;utf8,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="512" height="640"><rect width="512" height="640" fill="#28324f"/><circle cx="330" cy="200" r="80" fill="#fde7a8"/><path d="M0 480 Q256 360 512 480 V640 H0Z" fill="#141a2c"/></svg>',
)}`;

const SIZE = { width: 512, height: 640 };
const WELL = { background: "var(--iro-sunken)", borderRadius: "var(--iro-radius-md)", minWidth: 0 };

export default function CropBoxLab() {
  const [rect, setRect] = useState<CropRect>({ x: 56, y: 80, w: 400, h: 400 });
  const [ratio, setRatio] = useState<"free" | "square">("free");
  const [min, setMin] = useState({ width: 384, height: 448 });
  return (
    <div className="lab-stack" style={{ alignItems: "stretch", width: "100%", maxWidth: 576 }}>
      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 12, height: 288 }}>
        <CropBox
          src={SAMPLE}
          alt="Sample"
          size={SIZE}
          value={rect}
          onChange={setRect}
          ratio={ratio === "square" ? 1 : null}
          min={min}
          style={{ ...WELL, padding: 8 }}
        />
        <CropBox readOnly src={SAMPLE} alt="Sample" size={SIZE} value={rect} style={WELL} />
      </div>
      <div className="lab-row" style={{ alignItems: "flex-end" }}>
        <Segmented
          size="sm"
          aria-label="Shape"
          value={ratio}
          onValueChange={setRatio}
          options={[
            { value: "free", label: "Free" },
            { value: "square", label: "1:1" },
          ]}
        />
        <div style={{ display: "grid", width: 112 }}>
          <NumberField
            size="sm"
            aria-label="Smallest width"
            value={min.width}
            onValueChange={(width) => setMin({ ...min, width: width ?? 16 })}
            min={16}
            max={512}
          />
        </div>
        <div style={{ display: "grid", width: 112 }}>
          <NumberField
            size="sm"
            aria-label="Smallest height"
            value={min.height}
            onValueChange={(height) => setMin({ ...min, height: height ?? 16 })}
            min={16}
            max={640}
          />
        </div>
      </div>
    </div>
  );
}
