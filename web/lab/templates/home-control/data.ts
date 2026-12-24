// Home control template data: Porchlight's house on Alder Street, on Thursday, November 12, 2026 at 18:40. Its rooms with
// their place on the plan, the lamps and heating in them, the scenes that set them all, and the day's readings.

// ── Dependencies ──────────────────────────
import { FilmIcon, type IconData, LampIcon, LockIcon, MoonIcon, SunriseIcon } from "../../../src/icons";

// ── Constants ─────────────────────────────
/** The hours read so far today, midnight to six in the evening. */
export const HOURS = Array.from({ length: 19 }, (_, hour) => `${String(hour).padStart(2, "0")}:00`);

/** Degrees outside at each hour. */
export const OUTSIDE = [4.1, 3.8, 3.4, 3.1, 2.9, 2.8, 3, 3.6, 4.7, 6.2, 7.6, 8.8, 9.5, 9.8, 9.4, 8.5, 7.5, 6.7, 6.1];

/** Kilowatt-hours used in each full hour, and what yesterday had used by now. */
export const ENERGY = [0.3, 0.3, 0.2, 0.2, 0.3, 0.5, 1.1, 1.4, 0.9, 0.6, 0.5, 0.5, 0.8, 0.6, 0.5, 0.6, 0.9, 1.6];
export const YESTERDAY = 13.1;

/** Watts that are always in use, and what the heat pump draws for a room it's heating. */
const ALWAYS = 210;
const HEATING = 380;

/** The house as it stands, room by room; places are on the plan's 960 by 620 grid. */
export const ROOMS: Room[] = [
  {
    id: "living",
    name: "Living room",
    box: { x: 330, y: 20, width: 360, height: 330 },
    temperature: 20.6,
    target: 21.5,
    heating: true,
    blinds: 0,
    window: "closed",
    humidity: 46,
    motion: "Now",
    lamps: [
      { id: "floor", name: "Floor lamp", on: true, level: 70, watts: 12, x: 372, y: 62, reach: 190 },
      { id: "ceiling", name: "Ceiling", on: false, level: 80, watts: 28, x: 510, y: 185, reach: 260 },
      { id: "shelf", name: "Shelf lights", on: true, level: 40, watts: 9, x: 668, y: 100, reach: 170 },
    ],
  },
  {
    id: "kitchen",
    name: "Kitchen",
    box: { x: 20, y: 20, width: 310, height: 290 },
    temperature: 21.8,
    target: 20.5,
    heating: true,
    blinds: 20,
    window: "closed",
    humidity: 52,
    motion: "18:36",
    lamps: [
      { id: "table", name: "Over the table", on: true, level: 85, watts: 14, x: 200, y: 215, reach: 190 },
      { id: "counter", name: "Counter", on: true, level: 60, watts: 16, x: 120, y: 60, reach: 170 },
    ],
  },
  {
    id: "bedroom",
    name: "Bedroom",
    box: { x: 690, y: 20, width: 250, height: 230 },
    temperature: 17.2,
    target: 19,
    heating: true,
    blinds: 0,
    window: "open",
    since: "17:52",
    humidity: 58,
    motion: "17:51",
    lamps: [
      { id: "left", name: "Left bedside", on: false, level: 45, watts: 6, x: 725, y: 55, reach: 130 },
      { id: "right", name: "Right bedside", on: false, level: 45, watts: 6, x: 905, y: 55, reach: 130 },
    ],
  },
  {
    id: "bath",
    name: "Bathroom",
    box: { x: 690, y: 250, width: 250, height: 130 },
    temperature: 22.4,
    target: 22,
    heating: true,
    blinds: 100,
    window: "closed",
    humidity: 61,
    motion: "18:12",
    lamps: [{ id: "mirror", name: "Mirror", on: false, level: 90, watts: 10, x: 827, y: 272, reach: 170 }],
  },
  {
    id: "kids",
    name: "Kids' room",
    box: { x: 690, y: 380, width: 250, height: 200 },
    temperature: 20.9,
    target: 20.5,
    heating: true,
    blinds: 60,
    window: "closed",
    humidity: 48,
    motion: "Now",
    lamps: [
      { id: "desk", name: "Desk lamp", on: true, level: 75, watts: 8, x: 726, y: 552, reach: 150 },
      { id: "moon", name: "Moon light", on: true, level: 30, watts: 4, x: 908, y: 415, reach: 120 },
    ],
  },
  {
    id: "study",
    name: "Study",
    box: { x: 20, y: 310, width: 310, height: 270 },
    temperature: 18.7,
    target: 17,
    heating: false,
    blinds: 0,
    window: "closed",
    humidity: 44,
    motion: "16:20",
    lamps: [
      { id: "desk", name: "Desk lamp", on: false, level: 80, watts: 9, x: 58, y: 404, reach: 160 },
      { id: "reading", name: "Reading light", on: false, level: 50, watts: 8, x: 238, y: 552, reach: 160 },
    ],
  },
  {
    id: "hall",
    name: "Hall",
    box: { x: 330, y: 350, width: 360, height: 230 },
    temperature: 19.3,
    target: 18,
    heating: true,
    humidity: 49,
    motion: "18:31",
    door: "unlocked",
    lamps: [
      { id: "ceiling", name: "Ceiling", on: true, level: 35, watts: 18, x: 510, y: 460, reach: 210 },
      { id: "porch", name: "Porch light", on: true, level: 100, watts: 7, x: 520, y: 596, reach: 120 },
    ],
  },
];

export const SCENES: Scene[] = [
  { id: "morning", name: "Morning", icon: SunriseIcon, says: "Blinds up, kitchen bright" },
  { id: "evening", name: "Evening", icon: LampIcon, says: "Lamps low, blinds down" },
  { id: "film", name: "Film", icon: FilmIcon, says: "Living room dark but the shelf" },
  { id: "night", name: "Night", icon: MoonIcon, says: "All off, heating down, door locked" },
  { id: "leaving", name: "Leaving", icon: LockIcon, says: "All off but the porch, door locked" },
];

// ── Types ─────────────────────────────────
export type RoomId = "living" | "kitchen" | "bedroom" | "bath" | "kids" | "study" | "hall";

export interface Lamp {
  id: string;
  name: string;
  on: boolean;
  /** Percent; kept while it's off. */
  level: number;
  watts: number;
  x: number;
  y: number;
  /** How far its light goes, on the plan's grid. */
  reach: number;
}

export interface Room {
  id: RoomId;
  name: string;
  box: { x: number; y: number; width: number; height: number };
  lamps: Lamp[];
  temperature: number;
  target: number;
  heating: boolean;
  humidity: number;
  /** When something last moved. */
  motion: string;
  /** Percent closed; a room without a window has none. */
  blinds?: number;
  window?: "open" | "closed";
  /** When the window was opened. */
  since?: string;
  door?: "locked" | "unlocked";
}

export interface Scene {
  id: "morning" | "evening" | "film" | "night" | "leaving";
  name: string;
  icon: IconData;
  says: string;
}

// ── Private helpers ───────────────────────
/** Lamps to light in a scene, by room and lamp, with their level; the rest go out. */
const LIT: Record<Scene["id"], Record<string, number>> = {
  morning: { "kitchen table": 100, "kitchen counter": 100, "hall ceiling": 60, "bath mirror": 100 },
  evening: {
    "living floor": 60,
    "living shelf": 35,
    "kitchen table": 50,
    "bedroom left": 30,
    "bedroom right": 30,
    "kids moon": 30,
    "study reading": 40,
    "hall ceiling": 25,
    "hall porch": 100,
  },
  film: { "living shelf": 12, "kitchen counter": 20, "kids moon": 30, "hall porch": 100 },
  night: { "kids moon": 10 },
  leaving: { "hall porch": 100 },
};
/** Percent the blinds are closed; a film only closes the living room's. */
const BLINDS: Record<Scene["id"], number | null> = { morning: 0, evening: 100, film: null, night: 100, leaving: 100 };

// ── Public API ────────────────────────────
export const degrees = (value: number) => `${value.toFixed(1)}°`;

/** Whether a room's heating is running: on, and more than a little below what's asked. */
export const isHeating = ({ heating, temperature, target }: Room) => heating && target - temperature > 0.2;

export const lampsOn = (rooms: Room[]) => rooms.flatMap(({ lamps }) => lamps).filter(({ on }) => on).length;

/** Watts in use right now. */
export function wattsNow(rooms: Room[]): number {
  const lamps = rooms.flatMap((room) => room.lamps).reduce((sum, lamp) => sum + litWatts(lamp), 0);
  return Math.round(ALWAYS + lamps + rooms.filter(isHeating).length * HEATING);
}
const litWatts = ({ on, level, watts }: Lamp) => (on ? (watts * level) / 100 : 0);

/** The house after a scene. */
export function setScene(rooms: Room[], scene: Scene["id"]): Room[] {
  return rooms.map((room) => {
    const blinds = BLINDS[scene] ?? (room.id === "living" ? 100 : room.blinds);
    const saves = scene === "night" || scene === "leaving";
    return {
      ...room,
      lamps: room.lamps.map((lamp) => {
        const level = LIT[scene][`${room.id} ${lamp.id}`];
        return level === undefined ? { ...lamp, on: false } : { ...lamp, on: true, level };
      }),
      blinds: room.blinds === undefined ? undefined : blinds,
      target: saves ? Math.min(room.target, 17) : room.target,
      door: room.door && saves ? "locked" : room.door,
    };
  });
}

/** A room's degrees at each hour: down through the night, up with the heating and the day, to what it reads now. */
export function dayOf({ temperature, target }: Room): number[] {
  const low = Math.min(temperature, target) - 2.4;
  const shape = [
    0.5, 0.38, 0.27, 0.17, 0.08, 0.02, 0.2, 0.55, 0.78, 0.82, 0.8, 0.84, 0.9, 0.95, 0.98, 1, 1.02, 1.03, 1,
  ];
  return shape.map((part) => Math.round((low + (temperature - low) * part) * 10) / 10);
}
