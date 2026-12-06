// Lab page: MediaCard as BlomboUI's Lab shows its model cards: pictures, empty faces in each kind's color, the status
// marks, a footer and an NSFW picture. Click picks a card; hover shows info and the heart.

import { useState } from "react";
import {
  ArrowUpIcon,
  BracesIcon,
  CheckIcon,
  CubeIcon,
  DownloadIcon,
  FaceScanIcon,
  FigureIcon,
  HashIcon,
  type IconData,
  LayersIcon,
  ScaleUpIcon,
  TypeIcon,
  WaveIcon,
} from "../../icons";
import type { AvatarColor } from "../avatar/Avatar";
import { Icon } from "../icon/Icon";
import { PlaceholderArt } from "../placeholder-art/PlaceholderArt";
import { Switch } from "../switch/Switch";
import { MediaCard, type MediaCardProps } from "./MediaCard";

const KINDS: Record<string, { label: string; icon: IconData; color: AvatarColor }> = {
  checkpoint: { label: "Checkpoint", icon: CubeIcon, color: "blue" },
  diffusion: { label: "Diffusion", icon: CubeIcon, color: "cyan" },
  lora: { label: "LoRA", icon: LayersIcon, color: "purple" },
  vae: { label: "VAE", icon: WaveIcon, color: "green" },
  text: { label: "Text encoder", icon: TypeIcon, color: "green" },
  upscaler: { label: "Upscaler", icon: ScaleUpIcon, color: "orange" },
  controlnet: { label: "ControlNet", icon: FigureIcon, color: "pink" },
  embedding: { label: "Embedding", icon: HashIcon, color: "yellow" },
  detector: { label: "Detector", icon: FaceScanIcon, color: "red" },
  wildcard: { label: "Wildcard", icon: BracesIcon, color: "cyan" },
};

type Card = Omit<MediaCardProps, "typeLabel" | "icon" | "color" | "picture"> & { kind: string; art?: string };

const CARDS: Card[] = [
  { title: "WAI Illustrious v14", kind: "checkpoint", tag: "IL", art: "wai14" },
  { title: "Detailer Slider XL", kind: "lora", tag: "IL", art: "detail" },
  { title: "pixel_art_v3", kind: "lora", tag: "SDXL" },
  { title: "sdxl_vae_fp16fix", kind: "vae", tag: "SDXL" },
  { title: "4x-UltraSharp", kind: "upscaler" },
  { title: "controlnet-openpose-sdxl", kind: "controlnet", tag: "SDXL" },
  { title: "face_yolov8m", kind: "detector" },
  { title: "easynegative", kind: "embedding", tag: "SD1.5" },
  { title: "qwen_3_4b", kind: "text" },
  { title: "characters/heroes", kind: "wildcard" },
  { title: "anima-base-fp8", kind: "diffusion", tag: "Anima" },
  {
    title: "Installed mark",
    kind: "lora",
    tag: "IL",
    art: "mark-a",
    mark: { label: "Installed", icon: <Icon icon={CheckIcon} />, tone: "success" },
  },
  {
    title: "Update mark",
    kind: "checkpoint",
    tag: "SDXL",
    art: "mark-b",
    mark: { label: "Update", icon: <Icon icon={ArrowUpIcon} />, tone: "warning" },
  },
  {
    title: "Downloading mark",
    kind: "lora",
    tag: "Pony",
    mark: { label: "Downloading", icon: <Icon icon={DownloadIcon} />, tone: "accent" },
    footer: <span className="lab-hint">With a footer (a source's stats)</span>,
  },
  { title: "NSFW picture (blurred)", kind: "lora", tag: "IL", art: "nsfw-a", nsfw: true, meta: "144 MB" },
  // Not in BlomboUI's Lab: its buttons covered the mark and sat under the veil.
  {
    title: "Mark, buttons and a veil",
    kind: "lora",
    tag: "IL",
    art: "nsfw-b",
    nsfw: true,
    mark: { label: "Installed", icon: <Icon icon={CheckIcon} />, tone: "success" },
  },
];

/** The cards with info and the heart (BlomboUI's second and third, and the last). */
const WITH_BUTTONS = new Set(["Detailer Slider XL", "pixel_art_v3", "Mark, buttons and a veil"]);

export default function MediaCardLab() {
  const [selected, setSelected] = useState("WAI Illustrious v14");
  const [favorites, setFavorites] = useState(new Set(["Detailer Slider XL"]));
  const [blurNsfw, setBlurNsfw] = useState(true);
  const [last, setLast] = useState("Nothing yet");
  const toggleFavorite = (title: string) =>
    setFavorites((now) => {
      const next = new Set(now);
      if (!next.delete(title)) next.add(title);
      return next;
    });

  return (
    <div className="lab-stack" style={{ alignItems: "stretch", width: "100%", maxWidth: 1116 }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))", gap: 12 }}>
        {CARDS.map(({ kind, art, ...card }) => {
          const k = KINDS[kind] ?? KINDS.checkpoint;
          const buttons = WITH_BUTTONS.has(card.title);
          return (
            <MediaCard
              key={card.title}
              {...card}
              typeLabel={k.label}
              icon={<Icon icon={k.icon} />}
              color={k.color}
              picture={art ? <PlaceholderArt seed={art} /> : undefined}
              selected={selected === card.title}
              blurNsfw={blurNsfw}
              onClick={() => setSelected(card.title)}
              onMiddleClick={() => setLast(`Middle click: ${card.title}`)}
              favorite={favorites.has(card.title)}
              onFavorite={buttons ? () => toggleFavorite(card.title) : undefined}
              onInfo={buttons ? () => setLast(`Info: ${card.title}`) : undefined}
            />
          );
        })}
      </div>
      <div className="lab-row">
        <Switch label="Blur NSFW" checked={blurNsfw} onCheckedChange={setBlurNsfw} />
        <span className="lab-hint">{last}</span>
      </div>
    </div>
  );
}
