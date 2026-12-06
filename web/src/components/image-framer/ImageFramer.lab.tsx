// Lab page: ImageFramer as BlomboUI's Lab shows it: the crop box's sample on a wide or tall canvas, cropped to fill,
// fitted (the rest gray) or stretched, with a zoom. Drag it or use the arrow keys, + and −, and 0.

import { useState } from "react";
import { SAMPLE } from "../crop-box/CropBox.lab";
import { Segmented } from "../segmented/Segmented";
import { Slider } from "../slider/Slider";
import { type ImageFrame, type ImageFrameResize, ImageFramer } from "./ImageFramer";

const CANVASES = { tall: { width: 832, height: 1216 }, wide: { width: 1216, height: 832 } };
/** The canvas color a workflow fills with (data, not UI color). */
const CANVAS_FILL = "#808080";

export default function ImageFramerLab() {
  const [frame, setFrame] = useState<ImageFrame>({ resize: "crop", zoom: 1, x: 0, y: 0 });
  const [shape, setShape] = useState<keyof typeof CANVASES>("wide");
  return (
    <div className="lab-stack" style={{ alignItems: "stretch", width: "100%", maxWidth: 576 }}>
      <ImageFramer
        src={SAMPLE}
        alt="Sample"
        image={{ width: 512, height: 640 }}
        canvas={CANVASES[shape]}
        frame={frame}
        onChange={setFrame}
        fill={CANVAS_FILL}
        maxHeight={260}
      />
      <div className="lab-row" style={{ alignItems: "flex-end" }}>
        <Segmented
          size="sm"
          aria-label="Canvas"
          value={shape}
          onValueChange={setShape}
          options={[
            { value: "wide", label: "Wide" },
            { value: "tall", label: "Tall" },
          ]}
        />
        <Segmented<ImageFrameResize>
          size="sm"
          aria-label="Fit"
          value={frame.resize}
          onValueChange={(resize) => setFrame({ ...frame, resize })}
          options={[
            { value: "crop", label: "Crop" },
            { value: "fit", label: "Fit" },
            { value: "stretch", label: "Stretch" },
          ]}
        />
        <div style={{ flex: "1 1 10rem", minWidth: 0 }}>
          <Slider
            label="Zoom"
            value={frame.zoom}
            onValueChange={(zoom) => setFrame({ ...frame, zoom })}
            min={1}
            max={4}
            step={0.05}
            unit="×"
            format={(zoom) => zoom.toFixed(2)}
          />
        </div>
      </div>
    </div>
  );
}
