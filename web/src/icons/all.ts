// The icon set by category, and every icon in one list sorted by name: for the Lab, the tests, and apps that look
// icons up by name. Importing it bundles the whole set.

// ── Dependencies ──────────────────────────
import type { IconData } from "./icon";
import * as ai from "./set/ai";
import * as animals from "./set/animals";
import * as arrows from "./set/arrows";
import * as basics from "./set/basics";
import * as brandsAi from "./set/brands-ai";
import * as brandsApps from "./set/brands-apps";
import * as brandsCloud from "./set/brands-cloud";
import * as brandsCode from "./set/brands-code";
import * as brandsGames from "./set/brands-games";
import * as brandsShops from "./set/brands-shops";
import * as brandsSocial from "./set/brands-social";
import * as brandsSystems from "./set/brands-systems";
import * as brandsTravel from "./set/brands-travel";
import * as charts from "./set/charts";
import * as chevrons from "./set/chevrons";
import * as clothing from "./set/clothing";
import * as code from "./set/code";
import * as communication from "./set/communication";
import * as controls from "./set/controls";
import * as devices from "./set/devices";
import * as editing from "./set/editing";
import * as faces from "./set/faces";
import * as files from "./set/files";
import * as folders from "./set/folders";
import * as food from "./set/food";
import * as games from "./set/games";
import * as hands from "./set/hands";
import * as health from "./set/health";
import * as history from "./set/history";
import * as household from "./set/household";
import * as layout from "./set/layout";
import * as marks from "./set/marks";
import * as math from "./set/math";
import * as media from "./set/media";
import * as nature from "./set/nature";
import * as people from "./set/people";
import * as places from "./set/places";
import * as science from "./set/science";
import * as security from "./set/security";
import * as shapes from "./set/shapes";
import * as shopping from "./set/shopping";
import * as status from "./set/status";
import * as structure from "./set/structure";
import * as time from "./set/time";
import * as tools from "./set/tools";
import * as transport from "./set/transport";
import * as weather from "./set/weather";

// ── Types ─────────────────────────────────
/** A category of the set: one file in `set/`, its icons sorted by name. */
export interface IconCategory {
  name: string;
  icons: IconData[];
}

// ── Private helpers ───────────────────────
const byName = (a: IconData, b: IconData) => a.name.localeCompare(b.name);
const category = (name: string, set: Record<string, IconData>): IconCategory => ({
  name,
  icons: Object.values(set).sort(byName),
});

// ── Public API ────────────────────────────
/** The set by category, in the order the Lab shows them. */
export const iconCategories: IconCategory[] = [
  /* @__PURE__ */ category("Basics", basics),
  /* @__PURE__ */ category("Arrows", arrows),
  /* @__PURE__ */ category("Chevrons", chevrons),
  /* @__PURE__ */ category("History and order", history),
  /* @__PURE__ */ category("Status", status),
  /* @__PURE__ */ category("Marks", marks),
  /* @__PURE__ */ category("Controls", controls),
  /* @__PURE__ */ category("Security", security),
  /* @__PURE__ */ category("Files", files),
  /* @__PURE__ */ category("Folders and storage", folders),
  /* @__PURE__ */ category("Editing", editing),
  /* @__PURE__ */ category("Text and code", code),
  /* @__PURE__ */ category("Media", media),
  /* @__PURE__ */ category("Layout", layout),
  /* @__PURE__ */ category("Structure", structure),
  /* @__PURE__ */ category("Shapes", shapes),
  /* @__PURE__ */ category("Math", math),
  /* @__PURE__ */ category("AI", ai),
  /* @__PURE__ */ category("People", people),
  /* @__PURE__ */ category("Faces", faces),
  /* @__PURE__ */ category("Hands", hands),
  /* @__PURE__ */ category("Communication", communication),
  /* @__PURE__ */ category("Devices", devices),
  /* @__PURE__ */ category("Charts", charts),
  /* @__PURE__ */ category("Time", time),
  /* @__PURE__ */ category("Places", places),
  /* @__PURE__ */ category("Transport", transport),
  /* @__PURE__ */ category("Weather", weather),
  /* @__PURE__ */ category("Nature", nature),
  /* @__PURE__ */ category("Animals", animals),
  /* @__PURE__ */ category("Food and drink", food),
  /* @__PURE__ */ category("Shopping and money", shopping),
  /* @__PURE__ */ category("Health", health),
  /* @__PURE__ */ category("Science and learning", science),
  /* @__PURE__ */ category("Sports and games", games),
  /* @__PURE__ */ category("Tools", tools),
  /* @__PURE__ */ category("Household", household),
  /* @__PURE__ */ category("Clothing", clothing),
  /* @__PURE__ */ category("Social and media brands", brandsSocial),
  /* @__PURE__ */ category("Languages and frameworks", brandsCode),
  /* @__PURE__ */ category("Developer and cloud brands", brandsCloud),
  /* @__PURE__ */ category("AI brands", brandsAi),
  /* @__PURE__ */ category("Systems, browsers and editors", brandsSystems),
  /* @__PURE__ */ category("Game brands", brandsGames),
  /* @__PURE__ */ category("Work and design brands", brandsApps),
  /* @__PURE__ */ category("Money and shop brands", brandsShops),
  /* @__PURE__ */ category("Travel and car brands", brandsTravel),
];

/** Every icon, sorted by name. */
export const allIcons: IconData[] = iconCategories.flatMap(({ icons }) => icons).sort(byName);
