// What the team has said about each cut: notes tied to a moment, some with a mark drawn on the frame, and the replies.

// ── Dependencies ──────────────────────────
import type { AvatarColor } from "../../../src";
import type { Cut } from "./film";

// ── Types ─────────────────────────────────
export type PersonId = keyof typeof PEOPLE;

/** A line drawn on the frame, in shares of its width and height. */
export type Stroke = [x: number, y: number][];

export interface Reply {
  by: PersonId;
  when: string;
  text: string;
}

export interface Note extends Reply {
  id: string;
  cut: Cut["id"];
  /** The moment it's about, in seconds. */
  at: number;
  drawing?: Stroke[];
  replies: Reply[];
  resolved: boolean;
}

// ── Private helpers ───────────────────────
/** A ring drawn by hand: not quite round, its ends overlapping. */
const ring = (x: number, y: number, w: number, h: number): Stroke =>
  Array.from({ length: 27 }, (_, n) => {
    const turn = (n / 24) * Math.PI * 2 - 2;
    const wobble = 1 + Math.sin(n * 1.7) * 0.035 + n * 0.004;
    return [x + Math.cos(turn) * w * wobble, y + Math.sin(turn) * h * wobble];
  });

// ── Public API ────────────────────────────
export const PEOPLE = {
  maren: { name: "Maren Oduya", role: "Director", color: "orange" },
  tobias: { name: "Tobias Lindqvist", role: "Editor", color: "blue" },
  priya: { name: "Priya Raman", role: "Producer", color: "green" },
  jonas: { name: "Jonas Weck", role: "Sound", color: "purple" },
  aiko: { name: "Aiko Brandt", role: "Color", color: "pink" },
} as const satisfies Record<string, { name: string; role: string; color: AvatarColor }>;

/** Who's using the screen. */
export const ME: PersonId = "maren";

/** Whose yes a cut needs, and when they gave it. */
export const APPROVALS: { by: PersonId; when: string | null }[] = [
  { by: "priya", when: "20 November" },
  { by: "maren", when: null },
  { by: "aiko", when: null },
];

export const NOTES: Note[] = [
  {
    id: "n1",
    cut: "cut-4",
    at: 2.25,
    by: "priya",
    when: "20 November, 9:12",
    text: "The light in the window comes on before we've read the street. Eight more frames of dark?",
    replies: [
      { by: "tobias", when: "20 November, 10:03", text: "I tried twelve and it drags. Eight is in the next cut." },
    ],
    resolved: true,
  },
  {
    id: "n2",
    cut: "cut-4",
    at: 13.5,
    by: "aiko",
    when: "20 November, 11:40",
    text: "The flour clips to white along here. I'll pull the highlights down so the dough stays the brightest thing.",
    drawing: [ring(0.29, 0.52, 0.09, 0.3)],
    replies: [],
    resolved: false,
  },
  {
    id: "n3",
    cut: "cut-4",
    at: 20.5,
    by: "jonas",
    when: "20 November, 14:26",
    text: "The peel is silent on stone. I have a real scrape from the second day, want it here?",
    replies: [
      { by: "tobias", when: "20 November, 15:01", text: "Yes, and let it run a little over the cut to the rack." },
    ],
    resolved: false,
  },
  {
    id: "n4",
    cut: "cut-4",
    at: 36.25,
    by: "tobias",
    when: "21 November, 9:30",
    text: "The lamp post wipes across her just as the scarf lifts. Trim the head by a second so we lose it?",
    drawing: [
      ring(0.605, 0.4, 0.06, 0.34),
      [
        [0.72, 0.16],
        [0.69, 0.22],
        [0.665, 0.29],
      ],
      [
        [0.666, 0.22],
        [0.664, 0.295],
        [0.692, 0.285],
      ],
    ],
    replies: [],
    resolved: false,
  },
  {
    id: "n5",
    cut: "cut-4",
    at: 49,
    by: "priya",
    when: "20 November, 9:18",
    text: "The new shot earns its place. Now we know how far up she carries the bread.",
    replies: [],
    resolved: true,
  },
  {
    id: "n6",
    cut: "cut-4",
    at: 60,
    by: "tobias",
    when: "21 November, 9:44",
    text: "Hold until we see the slippers, or cut as soon as the light hits the floor?",
    replies: [
      { by: "priya", when: "21 November, 12:10", text: "Slippers. It's the only look we get at who the bread is for." },
    ],
    resolved: false,
  },
  {
    id: "n7",
    cut: "cut-4",
    at: 85,
    by: "priya",
    when: "21 November, 12:14",
    text: "Nadia signs her release as Lindmann, with two n's. Please check before this goes to the festival.",
    drawing: [
      [
        [0.505, 0.465],
        [0.55, 0.47],
        [0.6, 0.462],
        [0.645, 0.468],
      ],
    ],
    replies: [],
    resolved: false,
  },
  {
    id: "o1",
    cut: "cut-3",
    at: 8,
    by: "maren",
    when: "12 November, 16:20",
    text: "Twelve seconds of street is too long. We get it at nine.",
    replies: [{ by: "tobias", when: "13 November, 9:05", text: "Nine in cut 4." }],
    resolved: true,
  },
  {
    id: "o2",
    cut: "cut-3",
    at: 53.5,
    by: "priya",
    when: "12 November, 17:02",
    text: "She's on a bicycle, then the bread is on a door. Didn't we shoot a stairwell?",
    replies: [{ by: "tobias", when: "13 November, 9:11", text: "We did, 8 seconds of it. It's in cut 4." }],
    resolved: true,
  },
];

/** "Maren" of "Maren Oduya". */
export const firstName = (by: PersonId) => PEOPLE[by].name.split(" ")[0];
