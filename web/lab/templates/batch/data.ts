// The Batch template's sample: BlomboUI's Lab batch, six files captioned into one folder, the fourth running.

export type BatchState = "queued" | "running" | "done" | "skipped" | "error" | "cancelled";

export interface BatchItem {
  name: string;
  state: BatchState;
  /** The files it saved. */
  outputs: string[];
  /** The caption it got, or null before it has one. */
  text: string | null;
  error: string | null;
}

export const OUTPUT = "D:/shots";

const CAPTION = "1girl, solo, long hair, looking at viewer, smile, outdoors";

export const ITEMS: BatchItem[] = [
  { name: "IMG_0001.png", state: "done", outputs: ["IMG_0001.txt"], text: CAPTION, error: null },
  { name: "IMG_0002.png", state: "skipped", outputs: ["IMG_0002.txt"], text: CAPTION, error: null },
  {
    name: "IMG_0003.png",
    state: "error",
    outputs: [],
    text: null,
    error: "Couldn't read D:/shots/IMG_0003.png. Was it moved or deleted?",
  },
  { name: "IMG_0004.png", state: "running", outputs: [], text: null, error: null },
  { name: "IMG_0005.png", state: "queued", outputs: [], text: null, error: null },
  { name: "IMG_0006.png", state: "cancelled", outputs: [], text: null, error: null },
];
