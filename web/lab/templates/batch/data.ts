// The Batch template's sample: six photos captioned into one folder, the fourth running.

// ── Dependencies ──────────────────────────
import type { HarborHour } from "../harborPhoto";

// ── Types ─────────────────────────────────
export type BatchState = "queued" | "running" | "done" | "skipped" | "error";

export interface BatchItem {
  name: string;
  photo: HarborHour;
  state: BatchState;
  /** The caption it has, or gets once it's run. */
  text: string;
}

// ── Constants ─────────────────────────────
export const OUTPUT = "D:/shots";

export const ITEMS: BatchItem[] = [
  {
    name: "IMG_0001.png",
    photo: "dawn",
    state: "done",
    text: "sailboat, lighthouse on a headland, low sun, pale sky, calm water",
  },
  {
    name: "IMG_0002.png",
    photo: "noon",
    state: "skipped",
    text: "sailboat close to shore, lighthouse, blue sky, bright daylight",
  },
  {
    name: "IMG_0003.png",
    photo: "storm",
    state: "error",
    text: "lighthouse in a storm, dark clouds, rough water",
  },
  {
    name: "IMG_0004.png",
    photo: "dusk",
    state: "running",
    text: "sailboat, lighthouse, sun on the horizon, orange sky",
  },
  {
    name: "IMG_0005.png",
    photo: "night",
    state: "queued",
    text: "sailboat at night, lighthouse, moon, stars, dark water",
  },
  { name: "IMG_0006.png", photo: "fog", state: "queued", text: "lighthouse in fog, gray sky, still water" },
];
