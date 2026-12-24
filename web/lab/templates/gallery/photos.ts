// The gallery's photos, newest first: which drawing each is and how it's framed, where and when it was taken and what's
// on it; then the trips they belong to and the albums at first.

// ── Dependencies ──────────────────────────
import { lane, roofs, tarts, tiles, tram } from "./city";
import { imageOf } from "./draw";
import { cake, cat, sunflower, tomatoes } from "./home";
import { avenue, beach, hut, kite, lake, meadow, ridges, road, shore, snow } from "./outdoors";

// ── Types ─────────────────────────────────
interface Take {
  id: string;
  draw: () => string;
  /** The part of the drawing in the picture: x, y, width, height. */
  view: [number, number, number, number];
  /** What's on it, as someone would tell it: its alt text and caption. */
  about: string;
  time: string;
}

interface Day {
  /** "2026-11-22". */
  date: string;
  place: string;
  takes: Take[];
}

export interface Trip {
  title: string;
  days: Day[];
}

export interface Photo extends Omit<Take, "draw" | "view"> {
  date: string;
  place: string;
  trip: string;
  /** Its width over its height. */
  ratio: number;
}

export interface Album {
  id: string;
  name: string;
  photos: string[];
}

// ── Constants ─────────────────────────────
const TRIPS: Trip[] = [
  {
    title: "November at home",
    days: [
      {
        date: "2026-11-22",
        place: "Lužánky park, Brno",
        takes: [
          {
            id: "avenue",
            draw: avenue,
            view: [0, 0, 400, 600],
            about: "Lime avenue with the red umbrella",
            time: "10:42",
          },
          { id: "leaves", draw: avenue, view: [20, 344, 376, 250], about: "Leaves on the path", time: "10:47" },
        ],
      },
      {
        date: "2026-11-21",
        place: "Home, Brno",
        takes: [
          { id: "cat", draw: cat, view: [0, 0, 600, 400], about: "Miso watching the rain", time: "16:20" },
          { id: "cat-close", draw: cat, view: [206, 88, 244, 260], about: "Miso, from behind", time: "16:21" },
        ],
      },
    ],
  },
  {
    title: "Nela turns six",
    days: [
      {
        date: "2026-10-17",
        place: "Home, Brno",
        takes: [
          { id: "cake", draw: cake, view: [0, 0, 500, 500], about: "Six candles, lights off", time: "18:05" },
          {
            id: "candles",
            draw: cake,
            view: [112, 112, 276, 184],
            about: "The candles, just before the wish",
            time: "18:06",
          },
        ],
      },
    ],
  },
  {
    title: "Hut to hut in the Dolomites",
    days: [
      {
        date: "2026-09-13",
        place: "Passo Giau, Italy",
        takes: [
          {
            id: "sunrise",
            draw: () => ridges("sunrise"),
            view: [0, 0, 900, 400],
            about: "Sunrise over the ridges",
            time: "6:48",
          },
          {
            id: "cloud",
            draw: () => ridges("cloud"),
            view: [330, 30, 540, 360],
            about: "The same ridges, an hour later",
            time: "7:55",
          },
          { id: "road", draw: road, view: [0, 0, 600, 400], about: "The road home, rain ahead", time: "13:30" },
        ],
      },
      {
        date: "2026-09-12",
        place: "Rifugio Averau, Italy",
        takes: [
          { id: "hut", draw: hut, view: [140, 0, 400, 600], about: "The hut under the stars", time: "22:14" },
          { id: "meadow", draw: meadow, view: [0, 0, 600, 400], about: "Daisies above the tree line", time: "11:36" },
          { id: "bells", draw: meadow, view: [40, 120, 200, 260], about: "Bellflowers", time: "11:38" },
        ],
      },
      {
        date: "2026-09-11",
        place: "Lago di Braies, Italy",
        takes: [
          {
            id: "lake-dusk",
            draw: () => lake("dusk"),
            view: [0, 40, 600, 338],
            about: "The lake after everyone left",
            time: "19:22",
          },
          {
            id: "lake",
            draw: () => lake("noon"),
            view: [0, 0, 600, 400],
            about: "Rowing boats at the jetty",
            time: "12:08",
          },
        ],
      },
    ],
  },
  {
    title: "The allotment",
    days: [
      {
        date: "2026-08-22",
        place: "Allotment, Kohoutovice",
        takes: [
          { id: "tomatoes", draw: tomatoes, view: [0, 0, 500, 500], about: "The first bowl of tomatoes", time: "9:15" },
          {
            id: "sunflower",
            draw: sunflower,
            view: [0, 0, 400, 600],
            about: "The sunflower by the shed",
            time: "9:31",
          },
          { id: "bee", draw: sunflower, view: [130, 100, 230, 172], about: "A bee on the sunflower", time: "9:32" },
        ],
      },
    ],
  },
  {
    title: "A week by the sea",
    days: [
      {
        date: "2026-07-16",
        place: "Łeba, Poland",
        takes: [
          { id: "beach", draw: beach, view: [0, 0, 600, 600], about: "The beach from the lighthouse", time: "13:10" },
          { id: "tideline", draw: beach, view: [250, 120, 350, 210], about: "Where the sand stops", time: "13:12" },
        ],
      },
      {
        date: "2026-07-15",
        place: "Łeba dunes, Poland",
        takes: [
          { id: "shore", draw: shore, view: [0, 0, 600, 400], about: "A last walk before supper", time: "20:58" },
          { id: "kite", draw: kite, view: [0, 0, 400, 600], about: "Nela and the kite", time: "16:40" },
        ],
      },
    ],
  },
  {
    title: "Three days in Lisbon",
    days: [
      {
        date: "2026-05-09",
        place: "Miradouro da Graça, Lisbon",
        takes: [
          { id: "roofs", draw: roofs, view: [0, 0, 900, 400], about: "Roofs down to the river", time: "20:31" },
          { id: "dome", draw: roofs, view: [90, 70, 330, 220], about: "The dome and the bridge", time: "20:33" },
        ],
      },
      {
        date: "2026-05-08",
        place: "Alfama, Lisbon",
        takes: [
          { id: "lane", draw: lane, view: [0, 0, 400, 600], about: "Washing day", time: "12:52" },
          { id: "tarts", draw: tarts, view: [0, 0, 600, 400], about: "Custard tarts, still warm", time: "10:15" },
        ],
      },
      {
        date: "2026-05-07",
        place: "Graça, Lisbon",
        takes: [
          { id: "tram", draw: tram, view: [0, 0, 400, 600], about: "The tram up the hill", time: "15:06" },
          { id: "tiles", draw: tiles, view: [0, 0, 500, 500], about: "One tile missing", time: "15:24" },
        ],
      },
    ],
  },
  {
    title: "Snow in Jizerka",
    days: [
      {
        date: "2026-02-14",
        place: "Jizerka, Czechia",
        takes: [
          {
            id: "snow-dusk",
            draw: () => snow("dusk"),
            view: [0, 0, 600, 400],
            about: "The way back at dusk",
            time: "17:02",
          },
          {
            id: "snow",
            draw: () => snow("noon"),
            view: [0, 0, 600, 400],
            about: "Our track through the pines",
            time: "11:47",
          },
          { id: "pine", draw: () => snow("noon"), view: [400, 60, 200, 300], about: "The big pine", time: "11:52" },
        ],
      },
    ],
  },
];

const TAKES = new Map(TRIPS.flatMap(({ days }) => days.flatMap(({ takes }) => takes)).map((take) => [take.id, take]));

const cache = new Map<string, string>();

const DAY = new Intl.DateTimeFormat("en-GB", { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" });
const FULL = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
const MONTH = new Intl.DateTimeFormat("en-GB", { month: "long", timeZone: "UTC" });

// ── Public API ────────────────────────────
/** Every photo, newest day first. */
export const PHOTOS: Photo[] = TRIPS.flatMap(({ title, days }) =>
  days.flatMap(({ date, place, takes }) =>
    takes.map(({ id, view, about, time }) => ({ id, about, time, date, place, trip: title, ratio: view[2] / view[3] })),
  ),
);

export const ALBUMS: Album[] = [
  { id: "dolomites", name: "Dolomites, September", photos: ["sunrise", "hut", "lake", "meadow", "lake-dusk"] },
  { id: "wall", name: "To print for the hall", photos: ["roofs", "avenue", "kite", "snow-dusk"] },
  { id: "nela", name: "Nela", photos: ["cake", "candles", "kite"] },
];

export const FAVORITES = ["avenue", "cat", "sunrise", "hut", "beach", "tram", "snow-dusk"];
export const HIDDEN = ["cloud"];

/** The photo's picture, drawn the first time it's asked for; big enough for the whole window. */
export function pictureOf(id: string): string {
  let url = cache.get(id);
  const take = TAKES.get(id);
  if (!url && take) {
    url = imageOf(take.view, take.draw(), 1600 / Math.max(take.view[2], take.view[3]));
    cache.set(id, url);
  }
  return url ?? "";
}

/** "Sunday 22 November". */
export const dayName = (date: string) => DAY.format(new Date(date)).replace(",", "");

/** "22 November 2026". */
export const fullDate = (date: string) => FULL.format(new Date(date));

/** "November". */
export const monthName = (month: string) => MONTH.format(new Date(`${month}-01`));

/** "11 to 13 September", or one day's date; days come newest first. */
export function span(dates: string[]): string {
  const [last, first] = [dates[0], dates[dates.length - 1]];
  if (last === first) return fullDate(last).slice(0, -5);
  const from = Number(first.slice(8));
  return first.slice(0, 7) === last.slice(0, 7)
    ? `${from} to ${fullDate(last).slice(0, -5)}`
    : `${monthName(first.slice(0, 7))} to ${monthName(last.slice(0, 7))} ${last.slice(0, 4)}`;
}

/** "1 photo", "8 photos". */
export const count = (photos: number) => `${photos} ${photos === 1 ? "photo" : "photos"}`;

/** Whether a photo has every word, in what's on it, its place, its trip or its month. */
export function matches(photo: Photo, words: string[]): boolean {
  const text = `${photo.about} ${photo.place} ${photo.trip} ${monthName(photo.date.slice(0, 7))}`.toLowerCase();
  // "Łeba" is found by typing "leba": the strokes aren't accents Unicode can take off.
  const plain = text.normalize("NFD").replace(/\p{M}/gu, "").replaceAll("ł", "l");
  return words.every((word) => text.includes(word) || plain.includes(word));
}
