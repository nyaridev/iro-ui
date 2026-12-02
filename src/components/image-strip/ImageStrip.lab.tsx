// Lab page: ImageStrip as BlomboUI's Lab shows it: thirty tiles from the sample pictures with the fourth picked, and a
// short one of four smaller tiles. The side buttons go round from the last to the first; the wheel scrolls it.

import { useState } from "react";
import { useSamples } from "../image/Image.lab";
import { ImageStrip } from "./ImageStrip";

export default function ImageStripLab() {
  const [ref, samples] = useSamples();
  const [index, setIndex] = useState(3);
  const [looped, setLooped] = useState(0);
  const tile = (at: number) => (samples.length ? <img src={samples[at % samples.length]?.thumb} alt="" /> : null);
  return (
    <div ref={ref} className="lab-stack" style={{ alignItems: "stretch", width: "100%", maxWidth: 390 }}>
      <ImageStrip
        count={30}
        index={index}
        onIndexChange={setIndex}
        tileLabel={(at) => `Sample ${at + 1}`}
        renderTile={tile}
      />
      <ImageStrip
        count={4}
        index={looped}
        onIndexChange={setLooped}
        tile={{ width: 44, height: 56 }}
        tileLabel={(at) => `Sample ${at + 1}`}
        renderTile={tile}
      />
    </div>
  );
}
