// Template data: Recordings. A harbor museum's oral history interviews, each with its transcript, and the sound made up
// for them: a quiet hum that follows who is speaking, so the Lab ships no audio files.

// ── Types ─────────────────────────────────
export interface Line {
  /** Seconds from the start. */
  start: number;
  end: number;
  speaker: string;
  text: string;
}

export interface Recording {
  id: string;
  title: string;
  /** The person interviewed; the other voice asks. */
  guest: string;
  about: string;
  recorded: string;
  place: string;
  lines: Line[];
}

/** One bar of the waveform. */
export interface Bar {
  height: number;
  guest: boolean;
}

// ── Constants ─────────────────────────────
const HOST = "Ines Ferreira";
/** How many bars a waveform has. */
export const BARS = 144;
const RATE = 8000;

/** Lines from [seconds, speaker, text], each lasting to just before the next. */
const linesOf = (guest: string, length: number, rows: [number, "host" | "guest", string][]): Line[] =>
  rows.map(([start, who, text], index) => ({
    start,
    end: (rows[index + 1]?.[0] ?? length) - 0.6,
    speaker: who === "host" ? HOST : guest,
    text,
  }));

export const RECORDINGS: Recording[] = [
  {
    id: "slipway",
    title: "The last wooden trawler",
    guest: "Tom Reyes",
    about: "Boatbuilder, 1961 to 1998",
    recorded: "Nov 4",
    place: "Reyes boatyard",
    lines: linesOf("Tom Reyes", 92, [
      [0, "host", "Could you start with where we're standing?"],
      [5, "guest", "This is the big slip. Everything over forty feet went down here, stern first, on the spring tide."],
      [15, "guest", "You can still see the grease in the timbers if you kneel down."],
      [22, "host", "And the last one was the Marguerite."],
      [
        26,
        "guest",
        "The Marguerite, yes. Larch on oak. We laid the keel in the autumn of '89 and she took us two winters.",
      ],
      [
        38,
        "guest",
        "By then everybody wanted steel. My father said we were building a coffin for the yard, and he wasn't wrong.",
      ],
      [50, "host", "What was launch day like?"],
      [
        54,
        "guest",
        "Quiet. You'd think there'd be a band. We knocked out the wedges and nobody said a word until she floated.",
      ],
      [66, "guest", "Then my mother started clapping, on her own, and it went all the way round the harbor."],
      [76, "host", "Is she still working?"],
      [80, "guest", "She's in Brittany. They send me a photograph every year, on the fourteenth of April."],
    ]),
  },
  {
    id: "light",
    title: "Keeping the light",
    guest: "Sara Novak",
    about: "Lighthouse keeper's daughter",
    recorded: "Oct 28",
    place: "Museum studio",
    lines: linesOf("Sara Novak", 48, [
      [0, "host", "How old were you when you moved out to the point?"],
      [5, "guest", "Six. There was one other child on the headland and we didn't get along."],
      [
        13,
        "guest",
        "At night the beam went over my ceiling every twelve seconds. I still count it when I can't sleep.",
      ],
      [24, "host", "What happened when it went automatic?"],
      [29, "guest", "A man came with a van and was finished by lunch. Dad made him a sandwich."],
      [38, "guest", "Then he went up and cleaned the glass anyway. He did that for another year."],
    ]),
  },
  {
    id: "market",
    title: "Four in the morning at the market",
    guest: "Leo Park",
    about: "Auctioneer, 1974 to 2009",
    recorded: "Oct 21",
    place: "Fish market hall",
    lines: linesOf("Leo Park", 40, [
      [0, "guest", "You sold with your eyes. A buyer would touch his cap and that was forty boxes of hake gone."],
      [11, "host", "Did anyone ever touch his cap by accident?"],
      [16, "guest", "Once. A tourist. He was very good about it, and we split the fish between the crew."],
      [27, "guest", "The hall's too warm now, that's what I notice. It should smell of ice."],
    ]),
  },
];

// ── Private helpers ───────────────────────
/** A steady made-up number from 0 to 1 for a whole number. */
const noise = (n: number) => {
  const x = Math.sin(n * 127.1) * 43758.5453;
  return x - Math.floor(x);
};

// ── Public API ────────────────────────────
export const lengthOf = ({ lines }: Recording) => Math.ceil(lines[lines.length - 1].end);

/** The line being spoken at a time, or the last one before it. */
export const lineAt = ({ lines }: Recording, time: number) =>
  lines.filter(({ start }) => start <= time).at(-1) ?? lines[0];

/** "1:06". */
export const clock = (seconds: number) =>
  `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`;

/** The waveform: loud while someone speaks, near nothing between lines. */
export function barsOf(recording: Recording): Bar[] {
  const length = lengthOf(recording);
  return Array.from({ length: BARS }, (_, index) => {
    const time = (index / BARS) * length;
    const line = lineAt(recording, time);
    const speaking = time < line.end;
    const swell = 0.55 + 0.45 * Math.sin((time - line.start) * 1.9 + line.start);
    return {
      height: speaking ? 0.18 + 0.82 * swell * (0.45 + 0.55 * noise(index + 1)) : 0.06,
      guest: line.speaker === recording.guest,
    };
  });
}

/** The recording as a WAV address, to be revoked when done: a hum that rises and falls with the waveform. */
export function soundOf(recording: Recording): string {
  const bars = barsOf(recording);
  const length = lengthOf(recording) * RATE;
  const view = new DataView(new ArrayBuffer(44 + length));
  const word = (at: number, text: string) => {
    for (const [index, char] of [...text].entries()) view.setUint8(at + index, char.charCodeAt(0));
  };
  word(0, "RIFF");
  view.setUint32(4, 36 + length, true);
  word(8, "WAVEfmt ");
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, RATE, true);
  view.setUint32(28, RATE, true);
  view.setUint16(32, 1, true);
  view.setUint16(34, 8, true);
  word(36, "data");
  view.setUint32(40, length, true);
  for (let sample = 0; sample < length; sample++) {
    const bar = bars[Math.floor((sample / length) * BARS)];
    const pitch = bar.guest ? 118 : 196;
    const syllable = 0.5 + 0.5 * Math.sin((sample / RATE) * 2 * Math.PI * 3.5);
    const wave = Math.sin((sample / RATE) * 2 * Math.PI * pitch);
    view.setUint8(44 + sample, 128 + Math.round(16 * bar.height * syllable * wave));
  }
  return URL.createObjectURL(new Blob([view.buffer], { type: "audio/wav" }));
}
