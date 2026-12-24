// Template data: Notes. The stage manager's notes on The Winter's Tale as blocks of text, and the ground plan of every
// scene: its floor, its furniture and where each part starts, in centimeters from the back corner at stage right.

// ── Dependencies ──────────────────────────
import { NOW, TODAY } from "../calendar/company";

// ── Types ─────────────────────────────────
export type BlockKind = "text" | "heading" | "check" | "cue";

export interface Block {
  id: string;
  kind: BlockKind;
  text: string;
  done?: boolean;
  /** Whose cue it is and its number: "LX 31". */
  cue?: string;
}

/** What a note is about: a scene or a person, as "scene 3.3" or "person joe"; "" for neither. */
export type Link = string;

export interface Note {
  id: string;
  title: string;
  pinned: boolean;
  link: Link;
  /** The day and minute it was last changed. */
  day: string;
  at: number;
  blocks: Block[];
}

export type Floor = "court" | "storm" | "field";

export type PieceKind =
  | "throne"
  | "bench"
  | "stool"
  | "rug"
  | "cradle"
  | "bars"
  | "dock"
  | "rock"
  | "snow"
  | "table"
  | "bale"
  | "hourglass"
  | "plinth"
  | "curtain";

export interface Piece {
  kind: PieceKind;
  x: number;
  y: number;
  /** Degrees. */
  turn?: number;
}

export interface Mark {
  part: string;
  x: number;
  y: number;
}

export interface StagePlanData {
  floor: Floor;
  set: Piece[];
  marks: Mark[];
  /** Moves drawn on the floor, as SVG paths. */
  moves?: string[];
}

// ── Constants ─────────────────────────────
/** The stage's size in centimeters. */
export const STAGE = { width: 800, depth: 600 };

// ── Private helpers ───────────────────────
let count = 0;
const block = (kind: BlockKind, text: string, rest: Partial<Block> = {}): Block => ({
  id: `block-${count++}`,
  kind,
  text,
  ...rest,
});
const text = (words: string) => block("text", words);
const heading = (words: string) => block("heading", words);
const todo = (words: string, done = false) => block("check", words, { done });
const cue = (label: string, words: string) => block("cue", words, { cue: label });

const piece = (kind: PieceKind, x: number, y: number, turn = 0): Piece => ({ kind, x, y, turn });
const marks = (places: Record<string, [number, number]>): Mark[] =>
  Object.entries(places).map(([part, [x, y]]) => ({ part, x, y }));

const COURT = [piece("rug", 400, 300), piece("throne", 400, 110)];

// ── Public API ────────────────────────────
/** A new, empty line. */
export const lineOf = (id: string, kind: BlockKind, words = ""): Block => ({
  id,
  kind,
  text: words,
  done: kind === "check" ? false : undefined,
  cue: kind === "cue" ? "LX" : undefined,
});

/** A new, empty note, changed now. */
export const emptyNote = (id: string): Note => ({
  id,
  title: "",
  pinned: false,
  link: "",
  day: TODAY,
  at: NOW,
  blocks: [lineOf(`${id}-first`, "text")],
});

export const NOTES: Note[] = [
  {
    id: "bear",
    title: "The bear chase",
    pinned: true,
    link: "scene 3.3",
    day: "2026-11-17",
    at: 17 * 60 + 42,
    blocks: [
      text(
        "Ran it at full speed for the first time. Sunil leaves the baby on the low rock, sees the bear on “the day frowns”, and goes round the back of the big rock, never over it.",
      ),
      heading("Cues"),
      cue("SD 12", "Thunder, on “this is the chase”"),
      cue("LX 31", "Snap to the storm state, with the roar"),
      cue("LX 32", "Slow dawn once the Shepherd is on, 40 seconds"),
      heading("Before Thursday"),
      todo("Tape the bear’s path through the wings, 90 cm wide", true),
      todo("Second pair of knee pads for Joe", true),
      todo("Move the water bottles off the exit"),
      todo("Ask Colm for a blue working light in the van-side wing"),
      heading("The change"),
      text(
        "Bear off to Clown on is 21 lines of the Shepherd. We need 90 seconds and had 84 today. Ruth can hold the scroll longer.",
      ),
    ],
  },
  {
    id: "van",
    title: "Packing the van",
    pinned: true,
    link: "",
    day: "2026-11-16",
    at: 12 * 60 + 5,
    blocks: [
      text("Last in, first out. Everything for the get-in sits by the back doors."),
      heading("In this order"),
      todo("Plinth, on its side against the bulkhead"),
      todo("Both rocks, nested"),
      todo("Throne, wrapped, nothing on top"),
      todo("Six bales, three and three"),
      todo("Costume rails, brakes off, strapped"),
      todo("Lighting stands and the two cable trunks"),
      heading("Keep in the cab"),
      text("The bear’s head, the accordion, the prompt book. In that order of price."),
    ],
  },
  {
    id: "statue",
    title: "The statue has to breathe out",
    pinned: false,
    link: "scene 5.3",
    day: "2026-11-18",
    at: 9 * 60 + 50,
    blocks: [
      text(
        "Nkechi holds for eleven minutes. She can’t shift her weight once the curtain opens, so the pose starts on both feet.",
      ),
      cue("LX 58", "Curtain open, only the plinth lit"),
      cue("SD 21", "Music, on “strike”. Paulina gives it, not me"),
      heading("For tomorrow, on the real plinth"),
      todo("Heat pad under the drape, tested by Fran", true),
      todo("Leontes no closer than a meter until she moves"),
      todo("Perdita kneels to stage left, or the drape catches"),
    ],
  },
  {
    id: "songs",
    title: "Songs in the sheep shearing",
    pinned: false,
    link: "scene 4.4",
    day: "2026-11-17",
    at: 11 * 60 + 15,
    blocks: [
      text("Three songs, one dance. Accordion from the first entrance, so Idris brings it on as part of the pack."),
      heading("Running order"),
      text("Lawn as white as driven snow: solo, down center"),
      text("Get you hence: Autolycus, Dorcas and the Clown on the bales"),
      text("The dance: everyone but Polixenes and Camillo, who watch from the table"),
      heading("Still open"),
      todo("Cut the second verse of the ballad?"),
      todo("Quiet shoes for the dance, Priya has a list", true),
    ],
  },
  {
    id: "trial",
    title: "Trial, where to put the dock",
    pinned: false,
    link: "scene 3.2",
    day: "2026-11-17",
    at: 13 * 60 + 2,
    blocks: [
      text(
        "The dock was too far upstage: from the side seats at Penrow nobody would see Hermione. Moved it a meter down and turned it a little toward the throne.",
      ),
      todo("Redraw it for the Old Maltings, the pillar is in the way"),
      cue("LX 24", "Oracle: house lights to a third"),
    ],
  },
  {
    id: "joe",
    title: "Joe, bear to Clown",
    pinned: false,
    link: "person joe",
    day: "2026-11-16",
    at: 16 * 60 + 30,
    blocks: [
      text("Head off first, then the gloves. The smock goes over everything and the paws stay on under it until 4.3."),
      todo("Velcro on the smock instead of ties"),
      todo("Someone to hold the head, not on the floor"),
    ],
  },
  {
    id: "idris",
    title: "Idris, beard and accordion",
    pinned: false,
    link: "person idris",
    day: "2026-11-12",
    at: 17 * 60 + 20,
    blocks: [
      text(
        "Sixteen years older between 3.2 and 5.1, but Autolycus in between is clean-shaven. So the gray beard is glued in the last interval of the act, not before.",
      ),
      todo("Spirit gum, the skin-safe one", true),
      todo("Accordion strap shortened for the coat"),
    ],
  },
  {
    id: "jealousy",
    title: "The jealousy, second pass",
    pinned: false,
    link: "scene 1.2",
    day: "2026-11-12",
    at: 16 * 60 + 58,
    blocks: [
      text("Leontes stays on the throne until “too hot, too hot”. Everything before that is a nice evening."),
      text("Mamillius plays with the rug’s fringe. Keep it."),
    ],
  },
  {
    id: "thornby",
    title: "Two pillars at Thornby",
    pinned: false,
    link: "",
    day: "2026-11-10",
    at: 10 * 60 + 12,
    blocks: [
      text(
        "The upstage pillar stands exactly where the plinth goes. Everything moves half a meter to stage left, floor tape included.",
      ),
      todo("Mark a second set of positions in yellow tape"),
      todo("Tell Colm, his special on the plinth moves too", true),
    ],
  },
];

/** The ground plan of each scene. */
export const PLANS: Record<string, StagePlanData> = {
  "1.2": {
    floor: "court",
    set: [...COURT, piece("bench", 180, 330, 12), piece("stool", 600, 350)],
    marks: marks({
      Leontes: [400, 190],
      Hermione: [540, 300],
      Polixenes: [650, 390],
      Mamillius: [350, 390],
      Camillo: [150, 230],
    }),
  },
  "2.1": {
    floor: "court",
    set: [...COURT, piece("bench", 230, 380, 8)],
    marks: marks({ Hermione: [230, 310], Mamillius: [320, 400], Leontes: [580, 230], Antigonus: [670, 360] }),
    moves: ["M560 255 Q440 330 300 325"],
  },
  "2.2": {
    floor: "court",
    set: [piece("bars", 400, 180), piece("stool", 560, 330)],
    marks: marks({ Paulina: [340, 380], Gaoler: [520, 260] }),
  },
  "2.3": {
    floor: "court",
    set: [...COURT, piece("cradle", 420, 400)],
    marks: marks({ Leontes: [400, 200], Paulina: [300, 390], Antigonus: [620, 300] }),
    moves: ["M120 420 Q200 440 262 400"],
  },
  "3.2": {
    floor: "court",
    set: [...COURT, piece("dock", 230, 380, -14), piece("stool", 620, 380)],
    marks: marks({ Leontes: [400, 190], Hermione: [235, 375], Officer: [600, 300], Paulina: [130, 230] }),
  },
  "3.3": {
    floor: "storm",
    set: [
      piece("rock", 540, 190),
      piece("rock", 300, 330, 150),
      piece("snow", 650, 430),
      piece("snow", 170, 180),
      piece("cradle", 370, 420),
    ],
    marks: marks({
      Antigonus: [430, 340],
      Bear: [90, 110],
      Mariner: [700, 330],
      "Old Shepherd": [180, 480],
      Clown: [80, 400],
    }),
    moves: ["M125 120 Q300 160 395 300", "M455 310 Q520 60 680 140 T850 250"],
  },
  "4.1": { floor: "storm", set: [piece("hourglass", 400, 330)], marks: marks({ Time: [400, 430] }) },
  "4.2": {
    floor: "field",
    set: [piece("bench", 400, 300)],
    marks: marks({ Polixenes: [310, 380], Camillo: [500, 380] }),
  },
  "4.3": {
    floor: "field",
    set: [piece("bale", 560, 260, 10), piece("bale", 200, 200, -20)],
    marks: marks({ Autolycus: [330, 400], Clown: [540, 390] }),
    moves: ["M80 300 Q180 420 290 410"],
  },
  "4.4": {
    floor: "field",
    set: [
      piece("table", 590, 170, 6),
      piece("bale", 160, 180, -12),
      piece("bale", 250, 140, 8),
      piece("bale", 150, 420, 70),
      piece("bale", 690, 430, 20),
    ],
    marks: marks({
      Perdita: [340, 320],
      Florizel: [470, 375],
      "Old Shepherd": [290, 210],
      Clown: [160, 330],
      Autolycus: [330, 450],
      Dorcas: [230, 480],
      Polixenes: [520, 250],
      Camillo: [670, 260],
    }),
    moves: ["M375 300 C440 250 560 300 545 380 S430 440 380 370"],
  },
  "5.1": {
    floor: "court",
    set: [...COURT],
    marks: marks({ Leontes: [400, 200], Paulina: [270, 230], Florizel: [500, 420], Perdita: [400, 450] }),
  },
  "5.2": {
    floor: "court",
    set: [piece("bench", 520, 260, -8)],
    marks: marks({ Autolycus: [250, 350], "Old Shepherd": [470, 340], Clown: [600, 350] }),
  },
  "5.3": {
    floor: "court",
    set: [piece("curtain", 400, 90), piece("plinth", 400, 170)],
    marks: marks({
      Hermione: [400, 165],
      Paulina: [530, 200],
      Leontes: [360, 330],
      Perdita: [480, 320],
      Florizel: [600, 380],
      Polixenes: [250, 420],
      Camillo: [160, 330],
    }),
    moves: ["M365 300 L385 240"],
  },
};
