// Lab page: Lightbox opened from a gallery at the picture clicked, from a button, with a video, and as a viewer: three
// tall pictures (wheel on one to zoom, drag it, wheel beside it to step), and the small-first samples with an action.

import { useState } from "react";
import { DownloadIcon, ExpandIcon } from "../../icons";
import { Button } from "../button/Button";
import { Icon } from "../icon/Icon";
import { IconButton } from "../icon-button/IconButton";
import { Image } from "../image/Image";
import { scene, useSamples } from "../image/Image.lab";
import { Lightbox, type LightboxImage } from "./Lightbox";
import { CLIP } from "./sampleClip";

const PICTURES: LightboxImage[] = [
  { src: scene(205, 140), alt: "Green hills under a blue sky", caption: "Morning over the hills." },
  { src: scene(20, 90), alt: "Olive hills at sunset" },
  { src: scene(260, 300), alt: "Purple hills at dusk", caption: "Dusk, an hour later." },
  { src: scene(40, 30), alt: "Desert dunes at noon" },
];

/** A video and a picture, so stepping away from it shows too. */
const CLIPS: LightboxImage[] = [
  { src: scene(205, 140, 640, 360), alt: "The sun crosses the sky", caption: "Eight seconds, looped.", video: CLIP },
  { src: scene(20, 90), alt: "Olive hills at sunset" },
];

/** The viewer's samples: 832 × 1216 pictures in three colors with a pale disc (data, not UI color). */
const TALL: LightboxImage[] = ["#3b82f6", "#a855f7", "#f97316"].map((color, at) => ({
  alt: `Sample ${at + 1}`,
  src: `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="832" height="1216"><rect width="100%" height="100%" fill="${color}"/><circle cx="416" cy="520" r="220" fill="white" fill-opacity=".35"/></svg>`,
  )}`,
}));

/** The viewer: the tall samples, or the small-first ones with an action. */
function ViewerDemo() {
  const [ref, samples] = useSamples();
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const [previews, setPreviews] = useState(false);
  const images = previews
    ? samples.map((sample, at) => ({
        src: sample.full,
        alt: `Sample ${at + 1}`,
        preview: sample.thumb,
        width: 480,
        height: 600,
      }))
    : TALL;
  const show = (withPreviews: boolean) => {
    setPreviews(withPreviews);
    setIndex(0);
    setOpen(true);
  };
  return (
    <div ref={ref} className="lab-row">
      <Button icon={<Icon icon={ExpandIcon} />} onClick={() => show(false)} data-lab-state="click">
        Open the viewer
      </Button>
      <Button variant="ghost" onClick={() => show(true)}>
        With previews
      </Button>
      <Lightbox
        images={images}
        open={open}
        onOpenChange={setOpen}
        index={index}
        onIndexChange={setIndex}
        actions={() => (
          <IconButton
            icon={<Icon icon={DownloadIcon} />}
            label="An action (Add to gallery)"
            size="sm"
            variant="overlay"
          />
        )}
      />
    </div>
  );
}

export default function LightboxLab() {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  return (
    <div className="lab-stack" style={{ maxWidth: 560 }}>
      <h3>Gallery</h3>
      <div className="lab-row">
        {PICTURES.map((picture, at) => (
          <button
            key={picture.src}
            type="button"
            style={{ width: 120, padding: 0, font: "inherit", cursor: "zoom-in", background: "none", border: 0 }}
            aria-label={`Open ${picture.alt}`}
            onClick={() => {
              setIndex(at);
              setOpen(true);
            }}
          >
            <Image src={picture.src} alt="" ratio={1} />
          </button>
        ))}
      </div>
      <Lightbox images={PICTURES} open={open} onOpenChange={setOpen} index={index} onIndexChange={setIndex} />
      <h3>From a button</h3>
      <Lightbox images={PICTURES.slice(2)} trigger={<Button data-lab-state="click">Open the dusk pictures</Button>} />
      <h3>A video</h3>
      <Lightbox images={CLIPS} trigger={<Button data-lab-state="click">Play the sunrise</Button>} />
      <h3>Viewer</h3>
      <ViewerDemo />
    </div>
  );
}
