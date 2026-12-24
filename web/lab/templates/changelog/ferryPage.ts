// The site the changelog's previews show: a ferry company's front page in two releases, summer's and winter's. A drawn
// picture of somebody's website, so its colors are its own.

// ── Types ─────────────────────────────────
export type Season = "summer" | "winter";

// ── Constants ─────────────────────────────
const LOOKS = {
  summer: {
    sky: "#a9d3e0",
    low: "#e6efe6",
    sea: "#2e7a90",
    deep: "#23657a",
    far: "#8db4ae",
    near: "#5f8f7f",
    ink: "#14323d",
    button: "#c9492f",
    sun: `<circle cx="640" cy="112" r="26" fill="#fff6d8"/>`,
    title: ["Every island,", "every hour"],
    lead: "Six islands, 41 sailings a day until October",
    rows: [
      ["08:00", "Harbour Street to Skerry", "35 min", "€ 9"],
      ["08:20", "Harbour Street to Lamb Holm", "50 min", "€ 12"],
      ["09:00", "Harbour Street to Skerry", "35 min", "€ 9"],
      ["09:15", "Harbour Street to North Ness", "1 h 10", "€ 16"],
    ],
  },
  winter: {
    sky: "#40506b",
    low: "#7d6474",
    sea: "#2a3f55",
    deep: "#203246",
    far: "#6b6f84",
    near: "#3a4659",
    ink: "#ffffff",
    button: "#e3a443",
    sun: `<circle cx="640" cy="176" r="24" fill="#ffdfae"/>`,
    title: ["Winter crossings", "from 1 November"],
    lead: "Three islands, 12 sailings a day until March",
    rows: [
      ["08:00", "Harbour Street to Skerry", "35 min", "€ 9"],
      ["10:30", "Harbour Street to Lamb Holm", "50 min", "€ 12"],
      ["13:00", "Harbour Street to Skerry", "35 min", "€ 9"],
      ["15:30", "Harbour Street to Lamb Holm", "50 min", "€ 12"],
    ],
  },
};
const FONT = `font-family="Segoe UI, system-ui, sans-serif"`;

// ── Public API ────────────────────────────
/** The front page in one release, 960 × 600, as an image address. */
export function ferryPage(season: Season) {
  const look = LOOKS[season];
  const buttonInk = season === "summer" ? "#ffffff" : "#1d2733";
  const rows = look.rows
    .map(
      ([time, route, takes, price], index) =>
        `<g transform="translate(56 ${436 + index * 42})"><path stroke="#dfe5e6" d="M0 14h848"/><text font-weight="600">${time}</text><text x="120">${route}</text><text x="560" fill="#5d7078">${takes}</text><text x="848" text-anchor="end">${price}</text></g>`,
    )
    .join("");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 600" ${FONT}>
<rect width="960" height="600" fill="#ffffff"/>
<rect width="960" height="44" fill="#e7ebec"/><rect x="300" y="9" width="360" height="26" rx="13" fill="#ffffff"/><text x="480" y="27" font-size="14" fill="#5d7078" text-anchor="middle">ternferries.example</text>
<g transform="translate(56 64)" fill="#14323d"><path d="M0 20c10-2 16-8 20-18 2 8 8 14 18 16-10 0-14 4-18 12-4-8-10-10-20-10z"/><text x="50" y="22" font-size="20" font-weight="600">Tern Ferries</text></g>
<g font-size="16" fill="#14323d" text-anchor="end"><text x="904" y="86">Tickets</text><text x="816" y="86">Islands</text><text x="730" y="86">Timetable</text></g>
<svg y="108" width="960" height="284" viewBox="0 0 960 284">
<rect width="960" height="284" fill="${look.sky}"/><rect y="130" width="960" height="70" fill="${look.low}"/>${look.sun}
<path fill="${look.far}" d="M420 200c60-34 130-58 210-40s110-20 180-10 100 26 150 30v20z"/><path fill="${look.near}" d="M700 204c60-26 110-44 160-40s70 16 100 18v22z"/>
<rect y="200" width="960" height="84" fill="${look.sea}"/><path fill="${look.deep}" d="M0 244c160-10 320 6 480 0s320-8 480 0v40H0z"/>
<g transform="translate(560 214)"><path fill="#ffffff" d="M10-44h118v18H10z"/><path fill="#ffffff" d="M34-62h52v18H34z"/><path fill="#23404b" d="M42-56h8v7h-8zM56-56h8v7h-8zM70-56h8v7h-8zM20-39h12v7H20zM40-39h12v7H40zM60-39h12v7H60zM80-39h12v7H80zM100-39h12v7h-12z"/><path fill="${look.button}" d="M92-68h14v24H92z"/><path fill="#1c3a48" d="M-8-26h158c-4 14-10 24-18 30H8C0-2-6-12-8-26z"/><path fill="#ffffff" d="M-7-22h155l-1 4H-6z"/></g>
<path stroke="#ffffff" stroke-opacity=".5" stroke-width="2" d="M430 220h110M470 230h80M716 220h60"/>
<g fill="${look.ink}"><text x="56" y="66" font-size="42" font-weight="600">${look.title[0]}</text><text x="56" y="112" font-size="42" font-weight="600">${look.title[1]}</text></g>
<text x="56" y="160" font-size="17" fill="${look.ink}">${look.lead}</text>
<rect x="56" y="216" width="150" height="42" rx="6" fill="${look.button}"/><text x="131" y="243" font-size="16" font-weight="600" fill="${buttonInk}" text-anchor="middle">Buy a ticket</text>
</svg>
<g font-size="17" fill="#14323d">${rows}</g></svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}
