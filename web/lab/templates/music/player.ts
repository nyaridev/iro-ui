// The music player's works: what plays, what's next and what has played, and the timer that stands in for sound. The
// timer runs only while something plays and goes with the screen.

// ── Dependencies ──────────────────────────
import { useEffect, useReducer } from "react";
import { scatter } from "../gallery/draw";
import { TRACKS } from "./data";

// ── Types ─────────────────────────────────
/** A track in the queue: the same one can be in it twice, so each has a key of its own. */
export interface Entry {
  key: number;
  track: string;
  /** Its place before shuffling. */
  order: number;
}

export type Repeat = "off" | "all" | "one";

export interface PlayerState {
  current: Entry;
  upcoming: Entry[];
  past: Entry[];
  /** Seconds into the current track. */
  time: number;
  playing: boolean;
  shuffle: boolean;
  repeat: Repeat;
  volume: number;
  muted: boolean;
}

export type PlayerAction =
  | { type: "tick"; seconds: number }
  | { type: "toggle" }
  | { type: "seek"; time: number }
  | { type: "next" }
  | { type: "previous" }
  /** Starts a list of tracks at one of them; the ones before it count as played. */
  | { type: "play"; tracks: string[]; at?: number }
  | { type: "jump"; key: number }
  | { type: "add"; tracks: string[]; next?: boolean }
  | { type: "remove"; key: number }
  | { type: "move"; key: number; to: number }
  | { type: "clear" }
  /** Puts back what was cleared, before anything added since. */
  | { type: "restore"; entries: Entry[] }
  | { type: "shuffle" }
  | { type: "repeat" }
  | { type: "volume"; volume: number }
  | { type: "mute" };

// ── Constants ─────────────────────────────
const TICK = 250;
/** Past this, Previous starts the track over. */
const RESTART_AFTER = 3;
const NEXT_REPEAT: Record<Repeat, Repeat> = { off: "all", all: "one", one: "off" };

// ── Private helpers ───────────────────────
const lengthOf = ({ track }: Entry) => TRACKS.get(track)?.seconds ?? 0;
const byOrder = (a: Entry, b: Entry) => a.order - b.order;
/** Mixed the same way every time, so the screen can be checked. */
const mixed = (entries: Entry[]) => [...entries].sort((a, b) => scatter(a.key * 7.3) - scatter(b.key * 7.3));
/** Fresh places in the order they're in now. */
const numbered = (entries: Entry[], from: number) => entries.map((entry, n) => ({ ...entry, order: from + n + 1 }));

const newestKey = ({ current, upcoming, past }: PlayerState) =>
  Math.max(...[current, ...upcoming, ...past].map(({ key }) => key));

/** On to the next track; at the queue's end, round again or stop. */
function advance(state: PlayerState): PlayerState {
  const { current, upcoming, past, repeat, shuffle } = state;
  if (upcoming.length)
    return { ...state, current: upcoming[0], upcoming: upcoming.slice(1), past: [...past, current], time: 0 };
  if (repeat === "off") return { ...state, playing: false, time: 0 };
  const all = [...past, current].sort(byOrder);
  const [first, ...rest] = shuffle ? mixed(all) : all;
  return { ...state, current: first, upcoming: rest, past: [], time: 0 };
}

function start(tracks: string[], at: number, state: PlayerState): PlayerState {
  const from = newestKey(state) + 1;
  const entries = tracks.map((track, n) => ({ key: from + n, track, order: n }));
  const rest = entries.slice(at + 1);
  return {
    ...state,
    current: entries[at],
    past: entries.slice(0, at),
    upcoming: state.shuffle ? mixed(rest) : rest,
    time: 0,
    playing: true,
  };
}

function reduce(state: PlayerState, action: PlayerAction): PlayerState {
  const { current, upcoming, past } = state;
  switch (action.type) {
    case "tick": {
      if (!state.playing) return state;
      const time = state.time + action.seconds;
      if (time < lengthOf(current)) return { ...state, time };
      return state.repeat === "one" ? { ...state, time: 0 } : advance(state);
    }
    case "toggle":
      return { ...state, playing: !state.playing };
    case "seek":
      return { ...state, time: Math.min(Math.max(action.time, 0), lengthOf(current) - 1) };
    case "next":
      return advance(state);
    case "previous": {
      const before = past[past.length - 1];
      if (state.time > RESTART_AFTER || !before) return { ...state, time: 0 };
      return { ...state, current: before, past: past.slice(0, -1), upcoming: [current, ...upcoming], time: 0 };
    }
    case "play":
      return start(action.tracks, action.at ?? 0, state);
    case "jump": {
      const at = upcoming.findIndex(({ key }) => key === action.key);
      if (at < 0) return state;
      return {
        ...state,
        current: upcoming[at],
        past: [...past, current, ...upcoming.slice(0, at)],
        upcoming: upcoming.slice(at + 1),
        time: 0,
        playing: true,
      };
    }
    case "add": {
      const from = newestKey(state) + 1;
      const last = Math.max(...[current, ...upcoming, ...past].map(({ order }) => order));
      const fresh = action.tracks.map((track, n) => ({ key: from + n, track, order: last + n + 1 }));
      if (!action.next) return { ...state, upcoming: [...upcoming, ...fresh] };
      return { ...state, upcoming: numbered([...fresh, ...upcoming], current.order) };
    }
    case "remove":
      return { ...state, upcoming: upcoming.filter(({ key }) => key !== action.key) };
    case "move": {
      const moved = upcoming.find(({ key }) => key === action.key);
      if (!moved) return state;
      const rest = upcoming.filter((entry) => entry !== moved);
      return {
        ...state,
        upcoming: numbered([...rest.slice(0, action.to), moved, ...rest.slice(action.to)], current.order),
      };
    }
    case "clear":
      return { ...state, upcoming: [] };
    case "restore": {
      const from = newestKey(state) + 1;
      const back = action.entries.map((entry, n) => ({ ...entry, key: from + n }));
      return { ...state, upcoming: numbered([...back, ...upcoming], current.order) };
    }
    case "shuffle":
      return {
        ...state,
        shuffle: !state.shuffle,
        upcoming: state.shuffle ? [...upcoming].sort(byOrder) : mixed(upcoming),
      };
    case "repeat":
      return { ...state, repeat: NEXT_REPEAT[state.repeat] };
    case "volume":
      return { ...state, volume: action.volume, muted: action.volume === 0 };
    case "mute":
      return { ...state, muted: !state.muted, volume: state.muted && state.volume === 0 ? 40 : state.volume };
  }
}

// ── Public API ────────────────────────────
/** The player, opened paused where it was left: at `at` in a list of tracks. */
export function usePlayer(tracks: string[], at: number, time: number) {
  const [state, dispatch] = useReducer(reduce, null, (): PlayerState => {
    const entries = tracks.map((track, n) => ({ key: n, track, order: n }));
    return {
      current: entries[at],
      past: entries.slice(0, at),
      upcoming: entries.slice(at + 1),
      time,
      playing: false,
      shuffle: false,
      repeat: "off",
      volume: 70,
      muted: false,
    };
  });

  useEffect(() => {
    if (!state.playing) return;
    let last = performance.now();
    const timer = setInterval(() => {
      const now = performance.now();
      dispatch({ type: "tick", seconds: (now - last) / 1000 });
      last = now;
    }, TICK);
    return () => clearInterval(timer);
  }, [state.playing]);

  return [state, dispatch] as const;
}
