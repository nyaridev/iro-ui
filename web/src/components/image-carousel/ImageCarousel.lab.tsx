// Lab page: ImageCarousel as BlomboUI's Lab shows it: the four sample pictures (the second a video, the third NSFW),
// and an empty one with placeholder art. Point at the stage for its buttons; the arrow keys step while it's focused.

import { useSamples } from "../image/Image.lab";
import { PlaceholderArt } from "../placeholder-art/PlaceholderArt";
import { ImageCarousel } from "./ImageCarousel";

export default function ImageCarouselLab() {
  const [ref, samples] = useSamples();
  return (
    <div ref={ref} className="lab-row" style={{ alignItems: "flex-start" }}>
      {samples.length ? (
        <ImageCarousel images={samples} label="Sample images" style={{ width: "100%", maxWidth: 224 }} />
      ) : null}
      <ImageCarousel
        images={[]}
        label="No images"
        style={{ width: 112 }}
        empty={<PlaceholderArt seed="carousel-empty" style={{ width: "100%", height: "100%" }} />}
      />
    </div>
  );
}
