// The film under review: its two latest cuts as lists of shots, and how a time maps onto them. Times are in seconds at
// 24 frames a second.

// ── Types ─────────────────────────────────
export type Scene = "street" | "hands" | "oven" | "rack" | "bicycle" | "stairs" | "door" | "window" | "titles";

export interface Shot {
  scene: Scene;
  name: string;
  start: number;
  seconds: number;
}

export interface Cut {
  id: "cut-3" | "cut-4";
  name: string;
  /** When it came in, and what the editor said about it. */
  sent: string;
  about: string;
  shots: Shot[];
  seconds: number;
}

// ── Constants ─────────────────────────────
export const FPS = 24;

const NAMES: Record<Scene, string> = {
  street: "Street, before dawn",
  hands: "Hands and dough",
  oven: "Loading the oven",
  rack: "Cooling rack",
  bicycle: "Bicycle",
  stairs: "Stairwell",
  door: "The door",
  window: "Breakfast",
  titles: "Titles",
};

// ── Private helpers ───────────────────────
function cut(id: Cut["id"], name: string, sent: string, about: string, list: [Scene, number][]): Cut {
  let start = 0;
  const shots = list.map(([scene, seconds]) => {
    const shot = { scene, name: NAMES[scene], start, seconds };
    start += seconds;
    return shot;
  });
  return { id, name, sent, about, shots, seconds: start };
}

// ── Public API ────────────────────────────
export const CUTS: Record<Cut["id"], Cut> = {
  "cut-4": cut("cut-4", "Cut 4", "19 November", "Tighter opening, the stairwell is in, first grade", [
    ["street", 9],
    ["hands", 8],
    ["oven", 9],
    ["rack", 6],
    ["bicycle", 13],
    ["stairs", 8],
    ["door", 10],
    ["window", 14],
    ["titles", 11],
  ]),
  "cut-3": cut("cut-3", "Cut 3", "11 November", "First full length, no grade yet", [
    ["street", 12],
    ["hands", 8],
    ["oven", 11],
    ["rack", 9],
    ["bicycle", 13],
    ["door", 10],
    ["window", 14],
    ["titles", 15],
  ]),
};

/** The shot on screen at a time; the last one at the very end. */
export const shotAt = ({ shots }: Cut, time: number): Shot =>
  shots.find(({ start, seconds }) => time < start + seconds) ?? shots[shots.length - 1];

/** The nearest whole frame, inside the cut. */
export const toFrame = (time: number, { seconds }: Cut) =>
  Math.min(Math.max(Math.round(time * FPS), 0), seconds * FPS - 1) / FPS;

/** "0:41:08": minutes, seconds, frames. */
export function timecode(time: number): string {
  const frames = Math.round(time * FPS);
  const seconds = Math.floor(frames / FPS);
  const two = (value: number) => String(value).padStart(2, "0");
  return `${Math.floor(seconds / 60)}:${two(seconds % 60)}:${two(frames % FPS)}`;
}

/** The moment of another cut that shows the same frame of the same shot; null when it doesn't have that shot. */
export function sameShot(from: Cut, time: number, to: Cut): number | null {
  const shot = shotAt(from, time);
  const twin = to.shots.find(({ scene }) => scene === shot.scene);
  return twin ? twin.start + Math.min(time - shot.start, twin.seconds - 1 / FPS) : null;
}

/** What a shot is next to the other cut's: "New", "3 s shorter", or nothing when it's the same. */
export function changeOf(shot: Shot, other: Cut): string | null {
  const twin = other.shots.find(({ scene }) => scene === shot.scene);
  if (!twin) return "New";
  const by = shot.seconds - twin.seconds;
  return by ? `${Math.abs(by)} s ${by < 0 ? "shorter" : "longer"}` : null;
}
