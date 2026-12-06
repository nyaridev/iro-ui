// Lab page: Image loaded in a ratio, contained, with a caption, without a ratio, failed, waiting to load, and small
// first. The pictures are drawn here (SVG and canvas), so the page needs no files.

import { type RefObject, useEffect, useRef, useState } from "react";
import { Button } from "../button/Button";
import { Image } from "./Image";

/** A small landscape as a data URL: sky, sun and hills in two hues. Lightbox's page uses it too. */
export function scene(sky: number, land: number, width = 640, height = 400) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}">
    <defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="hsl(${sky} 70% 78%)"/><stop offset="1" stop-color="hsl(${sky + 30} 75% 90%)"/>
    </linearGradient></defs>
    <rect width="100%" height="100%" fill="url(#s)"/>
    <circle cx="${width * 0.72}" cy="${height * 0.32}" r="${height * 0.11}" fill="hsl(${sky + 40} 95% 96%)"/>
    <path d="M0 ${height * 0.7} Q${width * 0.25} ${height * 0.45} ${width * 0.5} ${height * 0.66} T${width} ${height * 0.58} V${height} H0Z" fill="hsl(${land} 35% 52%)"/>
    <path d="M0 ${height * 0.85} Q${width * 0.35} ${height * 0.68} ${width * 0.7} ${height * 0.84} T${width} ${height * 0.8} V${height} H0Z" fill="hsl(${land} 40% 36%)"/>
  </svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

/** A Lab picture: a small and a large copy, flagged as BlomboUI's samples are. */
export interface Sample {
  thumb: string;
  full: string;
  nsfw?: boolean;
  video?: boolean;
}

/**
 * BlomboUI's Lab pictures: four gradients in the look's own colors, each 80 px wide (small) and 480 px (large), 4:5.
 * Read from the element `ref` points at, so they follow its look. ImageCarousel's and ImageStrip's pages use them too.
 */
export function useSamples(): [RefObject<HTMLDivElement | null>, Sample[]] {
  const ref = useRef<HTMLDivElement>(null);
  const [samples, setSamples] = useState<Sample[]>([]);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const css = getComputedStyle(node);
    const make = (from: string, to: string, width: number) => {
      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = Math.round(width * 1.25);
      const ctx = canvas.getContext("2d");
      if (!ctx) return "";
      const fill = ctx.createLinearGradient(0, 0, width, canvas.height);
      fill.addColorStop(0, css.getPropertyValue(`--iro-${from}`).trim());
      fill.addColorStop(1, css.getPropertyValue(`--iro-${to}`).trim());
      ctx.fillStyle = fill;
      ctx.fillRect(0, 0, width, canvas.height);
      return canvas.toDataURL("image/png");
    };
    const pairs: Array<[string, string, Partial<Sample>]> = [
      ["blue", "purple", {}],
      ["orange", "pink", { video: true }],
      ["green", "cyan", { nsfw: true }],
      ["yellow", "red", {}],
    ];
    setSamples(pairs.map(([from, to, flags]) => ({ thumb: make(from, to, 80), full: make(from, to, 480), ...flags })));
  }, []);
  return [ref, samples];
}

/** BlomboUI's sample frame: a 1 px line around a 128 × 160 (or 160 wide) box. */
const FRAMED = { border: "1px solid var(--iro-line)", borderRadius: "var(--iro-radius-md)", overflow: "hidden" };

export default function ImageLab() {
  const [load, setLoad] = useState(false);
  const [ref, samples] = useSamples();
  return (
    <div ref={ref} className="lab-stack" style={{ maxWidth: 640 }}>
      <h3>Ratio and fit</h3>
      <div className="lab-row" style={{ alignItems: "flex-start" }}>
        <Image src={scene(205, 140)} alt="Green hills under a blue sky" ratio={16 / 9} style={{ width: 240 }} />
        <Image src={scene(20, 90)} alt="Olive hills at sunset" ratio="1" fit="contain" style={{ width: 140 }} />
        <Image src={scene(260, 300, 300, 400)} alt="Purple hills at dusk" ratio="3 / 4" style={{ width: 120 }} />
      </div>
      <h3>Caption, no ratio</h3>
      <Image
        src={scene(190, 160, 640, 240)}
        alt="A wide valley"
        caption="The valley in spring, drawn as an SVG."
        style={{ maxWidth: 360 }}
      />
      <h3>Failed and loading</h3>
      <div className="lab-row" style={{ alignItems: "flex-start" }}>
        <Image src="data:image/png;base64,broken" alt="Team photo" ratio={4 / 3} style={{ width: 200 }} />
        <Image src={load ? scene(40, 30) : undefined} alt="Desert dunes" ratio={4 / 3} style={{ width: 200 }} />
        <Button onClick={() => setLoad(!load)}>{load ? "Unload" : "Load"}</Button>
      </div>
      <h3>Small first, large when ready</h3>
      {samples.length ? (
        <div className="lab-row" style={{ alignItems: "flex-start" }}>
          <Image
            src={samples[0].full}
            preview={samples[0].thumb}
            alt="Blue to purple"
            ratio="126 / 158"
            style={{ ...FRAMED, width: 126 }}
          />
          <Image
            src={samples[1].full}
            preview={samples[1].thumb}
            alt="Orange to pink"
            style={{ ...FRAMED, width: 158 }}
          />
        </div>
      ) : null}
    </div>
  );
}
