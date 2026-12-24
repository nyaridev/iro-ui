// The music player's records: every artist, title and label is made up. A record has two sides, each track its length in
// seconds, and a spine in its sleeve's colors.

// ── Dependencies ──────────────────────────
import type { Cover } from "./covers";

// ── Types ─────────────────────────────────
export interface Album {
  id: Cover;
  title: string;
  artist: string;
  year: number;
  label: string;
  catalog: string;
  /** The day it joined the shelf. */
  added: string;
  /** The spine's paper and its ink. */
  spine: [paper: string, ink: string];
  sides: [Side, Side];
}

type Side = [title: string, seconds: number][];

export interface Track {
  id: string;
  album: Album;
  title: string;
  /** "A3": its side and its place on it. */
  place: string;
  seconds: number;
}

// ── Constants ─────────────────────────────
export const ALBUMS: Album[] = [
  {
    id: "weekend",
    title: "The Long Weekend Tapes",
    artist: "Juno Abara",
    year: 2019,
    label: "Kettle & Wire",
    catalog: "KW 014",
    added: "2026-11-14",
    spine: ["#c9402f", "#fff4e6"],
    sides: [
      [
        ["Friday, Late", 214],
        ["Nobody's Bicycle", 187],
        ["Keys in the Bowl", 246],
        ["Half a Lemon", 171],
        ["The Neighbors Are Dancing", 262],
      ],
      [
        ["Saturday Has a Limp", 229],
        ["Radio in the Bath", 198],
        ["What the Dog Heard", 156],
        ["Sunday, Early", 341],
      ],
    ],
  },
  {
    id: "mercury",
    title: "Mercury in the Kitchen",
    artist: "Low Ceiling",
    year: 1994,
    label: "Spare Room",
    catalog: "SPR 31",
    added: "2026-03-02",
    spine: ["#234a41", "#f3ead6"],
    sides: [
      [
        ["Second Cup", 203],
        ["Tablecloth", 178],
        ["Everything Rolls", 231],
        ["Fuse Box Hymn", 264],
      ],
      [
        ["Mercury in the Kitchen", 312],
        ["Drawer of String", 169],
        ["Lightbulb, Lightbulb", 147],
        ["Wipe Your Feet", 221],
        ["Last One Up", 258],
      ],
    ],
  },
  {
    id: "pool",
    title: "Closed Pool",
    artist: "Lifeguard Off Duty",
    year: 1983,
    label: "Verruca",
    catalog: "FOOT 2",
    added: "2026-08-19",
    spine: ["#e7ff3a", "#101010"],
    sides: [
      [
        ["No Running", 94],
        ["Deep End", 121],
        ["Chlorine Boys", 108],
        ["Lost Property", 137],
        ["Ten Lengths", 89],
        ["Verruca Sock", 76],
      ],
      [
        ["Closed Pool", 164],
        ["Vending Machine", 101],
        ["My Mum's Car", 118],
        ["Whistle", 63],
        ["Everybody Out", 143],
      ],
    ],
  },
  {
    id: "tide",
    title: "Low Tide Arithmetic",
    artist: "Marrow & Reed",
    year: 1971,
    label: "Meridian Grafik",
    catalog: "MG 2207",
    added: "2025-12-24",
    spine: ["#ece3cf", "#1c4a52"],
    sides: [
      [
        ["Carry the One", 388],
        ["Sandbar", 295],
        ["Remainders", 412],
      ],
      [
        ["Low Tide Arithmetic", 674],
        ["Long Division of the Bay", 351],
      ],
    ],
  },
  {
    id: "motorway",
    title: "Paper Motorway",
    artist: "Odile Brandt",
    year: 1986,
    label: "Nachtstrom",
    catalog: "NS 086",
    added: "2026-10-30",
    spine: ["#14183a", "#ffdf9a"],
    sides: [
      [
        ["Slip Road", 252],
        ["Ausfahrt 41", 306],
        ["Paper Motorway", 348],
        ["Sodium Light", 271],
      ],
      [
        ["Rest Stop, 3 a.m.", 224],
        ["Folding Map", 289],
        ["The Whole Dashboard", 317],
        ["Home by Six", 402],
      ],
    ],
  },
  {
    id: "rooms",
    title: "Nine Rooms",
    artist: "The Tessel Quartet",
    year: 1962,
    label: "Cobbler",
    catalog: "CST 4062",
    added: "2026-01-11",
    spine: ["#0f3c8c", "#fff3d2"],
    sides: [
      [
        ["Room One, Please", 397],
        ["Corner Piece", 443],
        ["Blue Grout", 368],
      ],
      [
        ["Somebody Left a Light On", 521],
        ["Ninth Room", 456],
        ["Key Under the Mat", 334],
      ],
    ],
  },
  {
    id: "sugar",
    title: "Sugar Duty",
    artist: "Dolly Overdrive",
    year: 1974,
    label: "Tangerine Depot",
    catalog: "TD 740",
    added: "2026-06-05",
    spine: ["#e87722", "#2c120a"],
    sides: [
      [
        ["Declare Your Honey", 218],
        ["Sugar Duty", 243],
        ["Vinyl Seats", 207],
        ["Two-Tone Sunday", 236],
        ["Van With a Sunset On It", 281],
      ],
      [
        ["Glove Box Romance", 225],
        ["Customs Man", 198],
        ["Brown Paper, Gold Shoes", 254],
        ["Roll the Window Down", 312],
      ],
    ],
  },
  {
    id: "hothouse",
    title: "Hothouse Weather",
    artist: "Palmira Sul",
    year: 1978,
    label: "Folha",
    catalog: "FL 118",
    added: "2026-09-08",
    spine: ["#1f5b4a", "#f7d9cc"],
    sides: [
      [
        ["Vidro", 233],
        ["Condensation", 261],
        ["The Orchid Is Lying", 198],
        ["Paper Parrot", 244],
      ],
      [
        ["Hothouse Weather", 327],
        ["Watering Can Samba", 186],
        ["Afternoon With the Door Shut", 295],
        ["Fern", 142],
      ],
    ],
  },
  {
    id: "trains",
    title: "Slow Trains 2",
    artist: "H. Osei",
    year: 2011,
    label: "Siding",
    catalog: "SDG 009",
    added: "2026-11-02",
    spine: ["#c9c3b4", "#2b2b28"],
    sides: [
      [
        ["Platform 4, Rain", 482],
        ["Between Stations (Beets)", 537],
        ["Signal Failure", 311],
      ],
      [
        ["Dining Car, Closed", 394],
        ["Between Stations (Dark)", 618],
        ["Terminus", 229],
      ],
    ],
  },
  {
    id: "kilowatt",
    title: "Kilowatt Hours",
    artist: "Fennick Stahl",
    year: 2003,
    label: "Umspannwerk",
    catalog: "UW 12",
    added: "2026-04-17",
    spine: ["#111111", "#ff8a5c"],
    sides: [
      [
        ["Meter Reading", 419],
        ["Phase / Neutral", 386],
        ["Off-Peak", 447],
      ],
      [
        ["Hum", 512],
        ["Kilowatt Hours", 463],
        ["Trip Switch", 298],
      ],
    ],
  },
  {
    id: "moth",
    title: "Moth Season",
    artist: "The Vellum Sisters",
    year: 1968,
    label: "Hollow Oak",
    catalog: "HO 33",
    added: "2026-02-20",
    spine: ["#efe4cb", "#3a2a1f"],
    sides: [
      [
        ["Candle Law", 191],
        ["Moth Season", 238],
        ["The Miller's Third Wife", 312],
        ["Hem of the Dress", 167],
        ["Dust Is a Kind of Wing", 224],
      ],
      [
        ["Lamp Oil", 183],
        ["Two Sisters, One Coat", 276],
        ["Owl Said No", 154],
        ["Winter Drawers", 209],
        ["Out", 118],
      ],
    ],
  },
  {
    id: "station",
    title: "Songs for an Empty Station",
    artist: "Irena Vollmer",
    year: 1957,
    label: "Akademia",
    catalog: "AK 1903",
    added: "2026-07-01",
    spine: ["#e3c594", "#33241f"],
    sides: [
      [
        ["I. The Clock Is Wrong", 347],
        ["II. Porters", 218],
        ["III. A Glove on the Bench", 429],
      ],
      [
        ["IV. Timetable (Allegro)", 263],
        ["V. No Train Until Morning", 581],
      ],
    ],
  },
];

// ── Public API ────────────────────────────
/** A record's tracks in the order they play. */
export const tracksOf = (album: Album): Track[] =>
  album.sides.flatMap((side, at) =>
    side.map(([title, seconds], n) => {
      const place = `${"AB"[at]}${n + 1}`;
      return { id: `${album.id}-${place}`, album, title, place, seconds };
    }),
  );

/** Every track by its id. */
export const TRACKS = new Map(ALBUMS.flatMap(tracksOf).map((track) => [track.id, track]));

export const lengthOf = (album: Album) => tracksOf(album).reduce((sum, { seconds }) => sum + seconds, 0);

/** "3:07". */
export const clock = (seconds: number) =>
  `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`;

/** "38 min", "1 hr 4 min". */
export function duration(seconds: number): string {
  const minutes = Math.round(seconds / 60);
  return minutes < 60 ? `${minutes} min` : `${Math.floor(minutes / 60)} hr ${minutes % 60} min`;
}
