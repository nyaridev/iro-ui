// The gallery's photos taken outside: a mountain lake, a ridge, a hut at night, a meadow, an avenue in autumn, snow,
// and the seaside. Each is drawn 600 × 400 unless it says so, with something past the edges for a crop to use.

// ── Dependencies ──────────────────────────
import { blur, linear, pine, pines, radial, range, repeat, round, scatter, skyline } from "./draw";

// ── Private helpers ───────────────────────
/** Broken lines of light lying on water, closer together towards the horizon. */
const ripples = (count: number, top: number, bottom: number, color: string, seed: number, width = 600) =>
  repeat(count, (n) => {
    const at = scatter(seed + n) ** 1.7;
    const long = 14 + at * 80 * scatter(seed + n + 200);
    return `<path d="M${round(scatter(seed + n + 100) * width - long / 2)} ${round(top + at * (bottom - top))}h${round(long)}" stroke="${color}" stroke-width="${round(0.7 + at * 1.8)}" opacity="${round(0.2 + scatter(seed + n + 300) * 0.4)}"/>`;
  });

// ── Public API ────────────────────────────
/** An alpine lake with rowing boats at a jetty. */
export function lake(hour: "noon" | "dusk"): string {
  const noon = hour === "noon";
  const sky = noon ? ["#4f8fc4", "#a9cde2", "#dcebee"] : ["#38406e", "#b0688a", "#f4a977"];
  const [lit, shade] = noon ? ["#c9c3b8", "#8a919c"] : ["#d98f7d", "#5d4c70"];
  const wood = noon ? "#3f6b52" : "#2c3550";
  const near = noon ? "#23483b" : "#191f38";
  const land = `${range(
    [
      [-20, 190],
      [60, 96],
      [120, 170],
      [214, 44],
      [282, 132],
      [330, 78],
      [392, 150],
      [470, 60],
      [560, 168],
      [600, 120],
      [640, 190],
    ],
    232,
    lit,
    shade,
    11,
    3,
  )}<path fill="${wood}" d="M-10 232V150c60 12 120 34 176 62l50 20zM610 232V138c-70 14-130 44-190 74l-40 20z"/><path fill="${wood}" d="${pines([-6, 160], [190, 226], 24, 40, 5)}${pines([606, 152], [402, 226], 25, 42, 40)}"/><path fill="${near}" d="${pines([-6, 226], [128, 232], 15, 46, 70)}${pines([606, 224], [470, 232], 15, 52, 90)}"/>`;
  const boat = (x: number, y: number, scale: number, hull: string, turn: number) =>
    `<g transform="translate(${x} ${y}) rotate(${turn}) scale(${scale})"><ellipse cx="4" cy="17" rx="74" ry="7" fill="#08182a" opacity=".38"/><path fill="${hull}" d="M-74-8c30 10 116 10 148 0-6 18-18 25-36 25h-74c-20 0-32-7-38-25z"/><path fill="#5e3a22" d="M-74-8c34-10 114-10 148 0-32 10-118 10-148 0z"/><path fill="#c9995f" d="M-40-11h12l-3 9h-12zM0-13h13l1 11H1zM36-11h11l5 8H40z"/><path d="M-74-8c30 10 116 10 148 0" fill="none" stroke="#f3dcb4" stroke-width="2.500"/></g>`;
  return `<defs>${linear("sky", sky)}${linear("water", noon ? ["#5fa7a4", "#1f6f7c", "#0f4a5c"] : ["#d48a78", "#5a4a74", "#1c2142"])}${linear(
    "fade",
    [
      ["#fff", 0, 0.75],
      ["#fff", 1, 0.05],
    ],
  )}<clipPath id="lake"><path d="M-10 232h620v180H-10z"/></clipPath><mask id="deep"><path fill="url(#fade)" d="M-10 232h620v180H-10z"/></mask>${blur("soft", 1.6)}</defs>
<path fill="url(#sky)" d="M-10-10h620v250H-10z"/>
${noon ? `<g fill="#fff" filter="url(#soft)"><path opacity=".85" d="M330 40c12-16 34-14 42-4 16-8 32 2 34 12 16 0 20 8 20 10H306c2-10 12-18 24-18z"/><path opacity=".6" d="M70 62c10-10 24-8 30-2 12-6 22 0 24 10H52c2-4 10-8 18-8z"/></g>` : `<g fill="#ffd2a6" opacity=".55" filter="url(#soft)"><path d="M0 92c120-14 210-4 330-12v6C210 94 120 88 0 98zM330 66c90-8 170-2 280-8v5c-110 6-190 2-280 8z"/></g>`}
<g id="land">${land}</g>
<path fill="url(#water)" d="M-10 232h620v180H-10z"/>
<g clip-path="url(#lake)" mask="url(#deep)"><g transform="translate(0 464) scale(1 -1)" filter="url(#soft)">${land}</g></g>
<g fill="none" stroke-linecap="round">${ripples(46, 238, 400, noon ? "#e9f6f2" : "#ffd9bd", 11)}</g>
<path fill="${noon ? "#7c5c40" : "#33253a"}" d="M-10 336 250 316l8 6-268 26zM40 342h7v44h-7zM130 334h7v38h-7zM216 326h6v28h-6z"/><path d="M-10 336 250 316" stroke="${noon ? "#c9a67c" : "#8a5a62"}" stroke-width="2"/>
${boat(384, 330, 1.02, noon ? "#a3482f" : "#5b2b38", -4)}${boat(250, 368, 1.3, noon ? "#2f6d74" : "#28334f", 3)}`;
}

/** Ridges one behind the other, paler with distance; drawn 900 × 400. */
export function ridges(hour: "sunrise" | "cloud"): string {
  const sunrise = hour === "sunrise";
  const sky = sunrise ? ["#6f86ad", "#e8b7a4", "#ffe0b8"] : ["#9fb0bb", "#cfd6d6", "#e9e8e2"];
  const tints = sunrise
    ? [
        ["#e9a393", "#a77c96"],
        ["#b57a86", "#75618a"],
        ["#5d5277", "#40406a"],
      ]
    : [
        ["#b9c4c6", "#a3b1b6"],
        ["#8b9ca2", "#73868e"],
        ["#4f6468", "#3d5157"],
      ];
  const fog = (y: number, opacity: number) =>
    `<path filter="url(#fog)" fill="${sunrise ? "#ffdcc0" : "#eef0ec"}" opacity="${opacity}" d="M-40 ${y}c140-26 220 8 360-8s240-22 340-4 180 0 280-12v54H-40z"/>`;
  return `<defs>${linear("sky", sky)}${blur("fog", 13)}${radial("sun", [
    ["#fff3d6", 0, 1],
    ["#ffd9a4", 0.25, 0.6],
    ["#ffd9a4", 1, 0],
  ])}</defs><path fill="url(#sky)" d="M-10-10h920v430H-10z"/>${sunrise ? `<circle cx="652" cy="150" r="190" fill="url(#sun)"/>` : ""}
${range(
  [
    [-20, 190],
    [70, 120],
    [150, 186],
    [240, 70],
    [300, 130],
    [352, 58],
    [430, 176],
    [520, 128],
    [600, 190],
    [720, 104],
    [800, 170],
    [860, 122],
    [930, 180],
  ],
  420,
  tints[0][0],
  tints[0][1],
  13,
  21,
)}${fog(214, 0.85)}
${range(
  [
    [-20, 262],
    [120, 208],
    [230, 270],
    [380, 196],
    [500, 268],
    [640, 214],
    [760, 262],
    [850, 206],
    [930, 250],
  ],
  420,
  tints[1][0],
  tints[1][1],
  12,
  57,
)}${fog(292, 0.7)}
${range(
  [
    [-20, 318],
    [160, 300],
    [330, 352],
    [560, 296],
    [700, 340],
    [880, 288],
    [930, 300],
  ],
  420,
  tints[2][0],
  tints[2][1],
  9,
  83,
)}<path fill="${sunrise ? "#2a2c4d" : "#263a3f"}" d="M-10 420V372c120-20 210 16 330 8s210-26 330-10 170 6 260-14v64z${pines([-4, 380], [320, 388], 26, 40, 7)}${pines([560, 380], [905, 368], 27, 44, 60)}"/>`;
}

/** A mountain hut under the stars, its windows lit; drawn 600 × 600. */
export function hut(): string {
  const stars = repeat(150, (n) => {
    const y = scatter(n + 400) ** 1.3 * 390;
    return `<circle cx="${round(scatter(n + 1) * 600)}" cy="${round(y)}" r="${round(0.5 + scatter(n + 700) ** 3 * 1.7)}" opacity="${round(0.35 + scatter(n + 900) * 0.65)}"/>`;
  });
  return `<defs>${linear("sky", ["#050a1c", "#142347", "#3b4a6e"])}${blur("milk", 24)}${blur("glow", 16)}${radial(
    "spill",
    [
      ["#ffbf62", 0, 0.6],
      ["#ffbf62", 1, 0],
    ],
  )}</defs><path fill="url(#sky)" d="M0 0h600v600H0z"/>
<path d="M90-20C200 130 330 210 640 300" fill="none" stroke="#8fa3d8" stroke-width="86" opacity=".26" filter="url(#milk)"/><path d="M130-20C240 120 370 200 640 270" fill="none" stroke="#e4d6e6" stroke-width="22" opacity=".3" filter="url(#milk)"/><g fill="#eef3ff">${stars}</g>
${range(
  [
    [-20, 410],
    [70, 330],
    [150, 398],
    [260, 296],
    [360, 392],
    [450, 340],
    [530, 402],
    [620, 350],
    [650, 380],
  ],
  610,
  "#1a2646",
  "#101a34",
  12,
  9,
)}
<path fill="#0a1124" d="M-10 610V480c110-26 210-20 320-34s200-8 300 20v144z"/><ellipse cx="330" cy="520" rx="220" ry="52" fill="url(#spill)"/>
<path fill="#0b1226" d="${pines([10, 498], [150, 486], 11, 92, 14)}${pines([520, 482], [600, 490], 7, 110, 33)}"/>
<path fill="#2b2430" d="M232 420h214v86H232z"/><path fill="#4a3a38" d="M232 474h214v32H232z"/>${repeat(22, (n) => `<rect x="${234 + (n % 11) * 19.2 + (n > 10 ? 5 : 0)}" y="${n > 10 ? 492 : 477}" width="16" height="11" rx="3" fill="${n % 3 ? "#5d4b45" : "#6d5a50"}"/>`)}${repeat(5, (n) => `<path d="M232 ${430 + n * 9}h214" stroke="#191525" stroke-width="1.500"/>`)}
<path fill="#0c1020" d="M208 428 338 350l134 78-8 8-126-72-122 72z"/><path fill="#3a2e36" d="M236 420 338 358l106 62z"/><path fill="#14162a" d="M392 366h18v36h-18z"/>
<g fill="#ffb347" filter="url(#glow)" opacity=".7"><path d="M250 436h40v34h-40zM384 436h40v34h-40zM326 388h24v20h-24z"/></g>
<g fill="#ffd787"><path d="M252 438h36v30h-36zM386 438h36v30h-36zM328 389h20v17h-20z"/><path fill="#e8923a" d="M322 442h30v64h-30z"/></g><path d="M270 438v30M252 453h36M404 438v30M386 453h36M338 389v17" stroke="#3a2630" stroke-width="2.500"/><circle cx="346" cy="476" r="2" fill="#3a2630"/>
<path d="M400 366c-10-24 14-34 2-58s10-34 4-54" fill="none" stroke="#a9b4d6" stroke-width="13" stroke-linecap="round" opacity=".22" filter="url(#milk)"/>
<path d="M326 506c-6 34-46 52-70 100M352 506c8 36 0 60 8 100" fill="none" stroke="#e8a95a" stroke-width="2" opacity=".28"/>`;
}

/** Flowers in a high meadow, the peaks behind them out of focus. */
export function meadow(): string {
  const daisy = (x: number, y: number, r: number, stem: number, tilt: number) =>
    `<path d="M${x} ${y}q${tilt} ${stem / 2} ${tilt * 0.4} ${stem}" stroke="#4d7a35" stroke-width="${r * 0.13}" fill="none"/><g transform="translate(${x} ${y}) rotate(${tilt}) scale(1 .82)">${repeat(16, (n) => `<ellipse cx="0" cy="${-r * 0.62}" rx="${r * 0.15}" ry="${r * 0.42}" fill="${n % 3 ? "#fffdf6" : "#e6e4e6"}" transform="rotate(${n * 22.5})"/>`)}<circle r="${r * 0.3}" fill="#e9ad22"/><circle cx="${-r * 0.06}" cy="${-r * 0.08}" r="${r * 0.2}" fill="#f8cf4d"/></g>`;
  const bell = (x: number, y: number, size: number) =>
    `<path d="M${x} ${y}q-4 60 4 190" stroke="#567f45" stroke-width="2.500" fill="none"/>${repeat(4, (n) => `<g transform="translate(${x + (n % 2 ? 9 : -9)} ${y + n * size * 0.95}) rotate(${n % 2 ? -24 : 24}) scale(${size / 20})"><path fill="#6558b8" d="M-8 0c0-12 16-12 16 0 0 8 4 12 6 16-6-3-9-2-14 3-5-5-8-6-14-3 2-4 6-8 6-16z"/><path fill="#8d83db" d="M-5 1c0-8 5-9 6-8-2 6-1 12-2 20-3-2-4-6-4-12z"/></g>`)}`;
  return `<defs>${linear("sky", ["#79aedb", "#d5e6ea"])}${linear("grass", ["#a9bf5e", "#5f8a3a", "#2e5524"])}${blur("far", 9)}${blur("mid", 4)}${blur("close", 11)}</defs>
<path fill="url(#sky)" d="M-10-10h620v420H-10z"/><g filter="url(#far)">${range(
    [
      [-40, 190],
      [90, 82],
      [180, 170],
      [300, 60],
      [410, 160],
      [520, 100],
      [640, 190],
    ],
    240,
    "#b9bcc4",
    "#8894a6",
    8,
    4,
  )}<path fill="#5d8a5b" d="M-40 260c120-60 200-50 330-40s240-34 350-10v80H-40z"/></g>
<path fill="url(#grass)" filter="url(#mid)" d="M-30 250c160-20 420-12 660-4v180H-30z"/>
<g filter="url(#mid)">${repeat(46, (n) => `<circle cx="${round(scatter(n + 20) * 600)}" cy="${round(256 + scatter(n + 60) ** 2 * 90)}" r="${round(3 + scatter(n + 90) * 4)}" fill="${["#fffbe8", "#f3c93a", "#d86a8a", "#fff"][n % 4]}" opacity=".85"/>`)}</g>
<g stroke-linecap="round" fill="none">${repeat(70, (n) => {
    const x = scatter(n + 300) * 600;
    const tall = 70 + scatter(n + 340) * 110;
    return `<path d="M${round(x)} 410q${round((scatter(n + 380) - 0.5) * 30)} ${round(-tall * 0.6)} ${round((scatter(n + 420) - 0.5) * 60)} ${round(-tall)}" stroke="${["#6f9a3f", "#3f6f2c", "#96b552"][n % 3]}" stroke-width="${round(1.4 + scatter(n) * 2)}"/>`;
  })}</g>
${bell(128, 190, 24)}${bell(468, 214, 20)}${daisy(226, 206, 42, 210, -8)}${daisy(352, 170, 54, 250, 10)}${daisy(300, 306, 34, 110, -4)}${daisy(520, 296, 38, 120, 12)}${daisy(66, 312, 36, 100, -12)}
<g filter="url(#close)" opacity=".9"><circle cx="24" cy="386" r="42" fill="#f3d14c"/><circle cx="586" cy="372" r="50" fill="#e07d97"/></g>`;
}

/** An avenue of limes in November, someone walking away under an umbrella; drawn 400 × 600. */
export function avenue(): string {
  const leaves = (count: number, seed: number, box: [number, number, number, number], size: number, colors: string[]) =>
    repeat(
      count,
      (n) =>
        `<ellipse cx="${round(box[0] + scatter(seed + n) * box[2])}" cy="${round(box[1] + scatter(seed + n + 500) * box[3])}" rx="${round(size * (0.5 + scatter(seed + n + 800)))}" ry="${round(size * (0.3 + scatter(seed + n + 900) * 0.4))}" transform="rotate(${Math.round(scatter(seed + n + 40) * 90)} ${round(box[0] + scatter(seed + n) * box[2])} ${round(box[1] + scatter(seed + n + 500) * box[3])})" fill="${colors[n % colors.length]}"/>`,
    );
  const trunk = (x: number, foot: number, wide: number, lean: number) =>
    `<path fill="#33241f" d="M${x - wide / 2} ${foot}c${wide * 0.2}-${foot * 0.4} ${-wide * 0.1}-${foot * 0.7} ${lean}-${foot + 20}h${wide * 0.7}c${-lean * 0.6} ${foot * 0.4} ${wide * 0.1} ${foot * 0.7} ${wide * 0.5} ${foot + 20}z"/><path fill="#6b4a37" opacity=".55" d="M${x - wide / 2} ${foot}c${wide * 0.2}-${foot * 0.4} ${-wide * 0.1}-${foot * 0.7} ${lean}-${foot + 20}h${wide * 0.18}c${-lean * 0.5} ${foot * 0.5} 0 ${foot * 0.7} 0 ${foot + 20}z"/>`;
  return `<defs>${linear("sky", ["#e6d3a8", "#f7ead0"])}${linear("path", ["#d9b27a", "#8a5c3a"])}${blur("far", 6)}${blur("near", 2)}</defs>
<path fill="url(#sky)" d="M-10-10h420v620H-10z"/><g filter="url(#far)"><path fill="#d99a4a" d="M-20 60h170c40 80 50 180 36 270H-20zM420 40H260c-34 90-44 190-34 290h200z"/><path fill="#a8733c" d="M-20 300h440v40H-20z"/></g>
<path fill="#8f5b2e" d="M-10 334h420v276H-10z"/><path fill="url(#path)" d="M190 330h24l116 280H36z"/>
<g filter="url(#near)">${trunk(166, 350, 9, -2)}${trunk(236, 350, 9, 2)}${trunk(148, 372, 14, -3)}${trunk(258, 372, 14, 3)}</g>${trunk(114, 414, 24, -8)}${trunk(292, 414, 24, 8)}${trunk(42, 512, 46, -18)}${trunk(366, 512, 46, 18)}
${leaves(260, 10, [-20, -20, 440, 270], 15, ["#d9822b", "#e7a33a", "#c4621f", "#f0bd55", "#a94f1c"])}${leaves(90, 700, [130, 90, 140, 180], 8, ["#f3cf78", "#e9b04e", "#fbe2a6"])}
${leaves(150, 1200, [-10, 380, 420, 220], 8, ["#c8641e", "#e9a544", "#7a3c1a", "#f2c566"])}
<path fill="#3b2417" opacity=".35" d="M178 446c30-6 54-4 60 0-10 8-50 8-60 0z"/><path fill="#26303f" d="M194 392c2-16 22-16 24 0l5 38h-34zM196 430h8v18h-8zM209 430h8v18h-8z"/><circle cx="206" cy="374" r="7" fill="#4b2f22"/><path fill="#b3282d" d="M166 370c4-40 76-42 82 0-8-5-14-5-20 0-6-5-14-5-21 0-7-5-14-5-20 0-7-5-14-5-21 0z"/><path fill="#7c1820" d="M187 370c1-20 9-30 20-32 11 2 20 14 21 32-6-5-14-5-21 0-7-5-14-5-20 0z" opacity=".6"/><path d="M207 336v52" stroke="#1d1510" stroke-width="2"/>`;
}

/** A forest under snow with a track through it. */
export function snow(hour: "noon" | "dusk"): string {
  const noon = hour === "noon";
  const [ground, blue, tree, far] = noon
    ? ["#f4f7fb", "#b6cbe2", "#2f4a4e", "#93aab8"]
    : ["#dcc6d8", "#7f7fb0", "#232a4a", "#8a7fa8"];
  const white = noon ? "#fbfdff" : "#e7cfda";
  const tree1 = (x: number, y: number, height: number, seed: number) =>
    `<path fill="${blue}" opacity=".7" d="M${x} ${y}l${height * 0.75} ${height * 0.2}-${height * 0.55} ${height * 0.02}z"/><path fill="${tree}" d="${pine(x, y, height, seed)}"/><path fill="${white}" transform="translate(0 ${round(-height * 0.035)})" d="${repeat(
      5,
      (n) => {
        const out = height * (0.065 + n * 0.04);
        const at = y - height * (1 - (n + 1) / 5.35);
        return `M${round(x)} ${round(at - height * 0.17)}L${round(x + out)} ${round(at)}q${round(-out * 0.35)} ${round(-height * 0.05)} ${round(-out * 0.7)} ${round(-height * 0.01)}t${round(-out * 0.8)} 0L${round(x - out * 0.8)} ${round(at - 1)}z`;
      },
    )}"/>`;
  return `<defs>${linear("sky", noon ? ["#7fa9d4", "#d6e4ef"] : ["#454a83", "#d98a94", "#ffc48f"])}${linear("ground", [ground, noon ? "#d3e0ef" : "#a08fc0"])}${blur("far", 2.4)}</defs>
<path fill="url(#sky)" d="M-10-10h620v300H-10z"/><g filter="url(#far)"><path fill="${far}" d="${pines([-10, 236], [610, 220], 58, 62, 12)}M-10 230h620v40H-10z"/><path fill="${white}" opacity=".5" d="${pines([-14, 228], [606, 212], 58, 34, 12)}"/></g>
<path fill="url(#ground)" d="M-10 240c140-22 260 6 360-8s190-14 260-6v190H-10z"/><path fill="${blue}" opacity=".5" d="M-10 330c150-40 240 14 380-20s180-14 240-26v24c-90 14-170 8-260 30S130 352-10 372z"/>
${tree1(60, 262, 150, 2)}${tree1(132, 250, 106, 8)}${tree1(536, 258, 168, 17)}${tree1(462, 246, 112, 29)}${tree1(400, 240, 72, 41)}${tree1(196, 242, 66, 53)}
<path d="M300 236c-14 24 60 44 26 84s-120 40-136 92M318 236c-8 22 70 46 40 86s-112 46-118 90" fill="none" stroke="${blue}" stroke-width="5" stroke-linecap="round"/><path d="M302 239c-14 24 60 44 26 84s-120 40-136 92" fill="none" stroke="${white}" stroke-width="1.500" opacity=".8"/>
${tree1(28, 372, 250, 61)}${tree1(590, 380, 270, 73)}
<g fill="${white}">${repeat(26, (n) => `<circle cx="${round(scatter(n + 70) * 600)}" cy="${round(scatter(n + 170) * 380)}" r="${round(0.8 + scatter(n + 270) * 1.6)}" opacity=".8"/>`)}</g>`;
}

/** A low sun over the sea, two people at the water's edge. */
export function shore(): string {
  const person = (x: number, y: number, size: number, shirt: string) =>
    `<g transform="translate(${x} ${y}) scale(${size})"><path fill="${shirt}" d="M-6-30c2-6 10-6 12 0l3 18h-18z"/><path fill="#2a1d2c" d="M-7-13H7L5 0H1l-1-9-2 9h-4z"/><circle cy="-38" r="5" fill="#3a2430"/><path d="M6-27l7 11M-6-27l-7 10" stroke="${shirt}" stroke-width="3" stroke-linecap="round"/></g><path fill="#4a2e42" opacity=".45" d="M${x - 5 * size} ${y + 2}h${11 * size}l-${3 * size} ${46 * size}h-${6 * size}z"/>`;
  return `<defs>${linear("sky", ["#5d6fa0", "#e79b84", "#ffd08c"])}${linear("sea", ["#f2b283", "#8f7a98", "#5a688f"])}${linear("sand", ["#b88a86", "#c9a086", "#8a6664"])}${radial(
    "sun",
    [
      ["#fff6dc", 0, 1],
      ["#ffe2a4", 0.18, 0.9],
      ["#ffcf8a", 1, 0],
    ],
  )}${blur("soft", 5)}</defs><path fill="url(#sky)" d="M-10-10h620v210H-10z"/><g fill="#8c6c92" opacity=".6" filter="url(#soft)"><path d="M-10 60c90-12 170 6 260-2s100-16 160-10v10c-60-4-90 12-170 14S60 66-10 76zM300 108c80-10 200-2 310-12v8c-120 12-220 0-310 12z"/></g><circle cx="396" cy="164" r="110" fill="url(#sun)"/><circle cx="396" cy="164" r="17" fill="#fffbee"/>
<path fill="url(#sea)" d="M-10 190h620v130H-10z"/><g fill="none" stroke-linecap="round">${ripples(40, 194, 292, "#ffe3b8", 31)}</g><g stroke="#fff0c9" stroke-linecap="round">${repeat(13, (n) => `<path d="M${round(396 - (6 + n * 3) * (n % 2 ? 0.6 : 1))} ${194 + n * 7}h${round((12 + n * 6) * (n % 2 ? 0.6 : 1))}" stroke-width="${round(1.6 + n * 0.16)}" opacity="${round(0.9 - n * 0.05)}"/>`)}</g>
<path fill="url(#sand)" d="M-10 300c120-16 220 14 340 0s190-16 280-6v116H-10z"/><path fill="#f6c89c" opacity=".55" d="M-10 304c120-16 220 14 340 0s190-16 280-6v26c-110-8-170 12-290 18S90 322-10 330z"/><path d="M-10 303c120-16 220 14 340 0s190-16 280-6" fill="none" stroke="#fff3e2" stroke-width="4"/><path d="M-10 332c110-10 230 18 330 10s180-26 290-18" fill="none" stroke="#fbe3cd" stroke-width="1.500" opacity=".7"/>
${person(188, 326, 1.25, "#3d5a78")}${person(222, 330, 1.05, "#b5473c")}<g fill="#6b4a4c" opacity=".55">${repeat(14, (n) => `<ellipse cx="${240 + n * 24}" cy="${340 + n * 3.5 + (n % 2) * 6}" rx="4" ry="1.700"/>`)}</g>`;
}

/** A child flying a kite over the dunes; drawn 400 × 600. */
export function kite(): string {
  const grass = (x: number, y: number, seed: number, tall: number) =>
    repeat(
      16,
      (n) =>
        `<path d="M${round(x + (scatter(seed + n) - 0.5) * 60)} ${y}q${round(4 + scatter(seed + n + 30) * 16)} ${round(-tall * 0.6)} ${round(18 + scatter(seed + n + 60) * 34)} ${round(-tall * (0.6 + scatter(seed + n + 90) * 0.5))}"/>`,
    );
  return `<defs>${linear("sky", ["#2f7fbf", "#8fc3de", "#e9f0e4"])}${linear("sand", ["#f0dcb0", "#cba874"])}${blur("soft", 3)}</defs><path fill="url(#sky)" d="M-10-10h420v520H-10z"/>
<g fill="#fff" filter="url(#soft)"><path opacity=".9" d="M210 330c16-30 52-28 66-8 22-14 48 0 52 18 26-2 38 12 40 22H176c0-18 14-32 34-32z"/><path opacity=".6" d="M-10 262c14-16 36-14 46-4 16-8 32 0 36 14H-10z"/></g>
<path fill="#4f94ad" d="M-10 412h420v30H-10z"/><path fill="url(#sand)" d="M-10 446c80-40 150-30 220-8s130 2 200-26v200H-10z"/><path fill="#b98f5c" opacity=".55" d="M190 432c60 26 130 10 220-26v60c-90 30-160 20-250 144H70c30-90 70-130 120-178z"/>
<path d="M170 452C190 330 230 210 290 128" fill="none" stroke="#fff" stroke-width="1" opacity=".85"/>
<g transform="translate(290 118) rotate(24)"><path fill="#d8402f" d="M0-52 34 0H0z"/><path fill="#f0b429" d="M0-52-34 0H0z"/><path fill="#f0b429" d="M34 0 0 62V0z"/><path fill="#a92d24" d="M-34 0 0 62V0z"/><path d="M0-52V62M-34 0h68" stroke="#5b2a1c" stroke-width="1.500"/><path d="M0 62c-14 26 18 40 2 66s14 34 4 56" fill="none" stroke="#d8402f" stroke-width="2.500"/><path fill="#f0b429" d="M-6 88l14-6-2 14zM-6 126l16-2-6 12zM0 160l14-4-4 14z"/></g>
<path fill="#8a6a42" opacity=".5" d="M154 498l74 14-66 4z"/><path fill="#d9563c" d="M143 462c3-10 17-10 20 0l3 22h-26z"/><path fill="#274868" d="M141 482h24l-1 20h-8l-2-12-3 12h-9z"/><circle cx="152" cy="446" r="8.500" fill="#8a4f2e"/><path fill="#4b2a18" d="M143 446c0-14 18-14 18-1-6-4-12-4-18 1z"/><path d="M160 464l11-10M146 464l20-8" stroke="#e2a988" stroke-width="4" stroke-linecap="round"/>
<g fill="none" stroke="#7d8f4a" stroke-width="2.200" stroke-linecap="round">${grass(30, 560, 3, 110)}${grass(330, 590, 40, 130)}${grass(100, 604, 80, 90)}</g><g fill="none" stroke="#b7b565" stroke-width="1.400" stroke-linecap="round">${grass(50, 580, 130, 120)}${grass(350, 604, 170, 120)}</g>`;
}

/** A beach from straight above: umbrellas, towels, the edge of the water; drawn 600 × 600. */
export function beach(): string {
  const umbrella = (x: number, y: number, r: number, a: string, b: string, turn: number) =>
    `<ellipse cx="${x + r * 0.55}" cy="${y + r * 0.6}" rx="${r}" ry="${r * 0.94}" fill="#8a6a44" opacity=".42"/><g transform="translate(${x} ${y}) rotate(${turn})">${repeat(
      10,
      (n) => {
        const [from, to] = [n, n + 1].map((step) => (step * Math.PI) / 5);
        return `<path fill="${n % 2 ? a : b}" d="M0 0L${round(Math.cos(from) * r)} ${round(Math.sin(from) * r)}Q${round(Math.cos((from + to) / 2) * r * 0.97)} ${round(Math.sin((from + to) / 2) * r * 0.97)} ${round(Math.cos(to) * r)} ${round(Math.sin(to) * r)}z"/>`;
      },
    )}</g><path d="M${x - r * 0.93} ${y - r * 0.3}A${r} ${r} 0 0 1 ${x + r * 0.2} ${y - r * 0.97}L${x} ${y}z" fill="#fff" opacity=".18"/><circle cx="${x}" cy="${y}" r="3.500" fill="#fffaf0"/>`;
  const towel = (x: number, y: number, turn: number, a: string, b: string) =>
    `<g transform="translate(${x} ${y}) rotate(${turn})"><path fill="#8a6a44" opacity=".3" d="M-14-28h34v66h-34z"/><path fill="${a}" d="M-17-33h34v66h-34z"/><path fill="${b}" d="M-17-24h34v5h-34zM-17-14h34v5h-34zM-17 19h34v5h-34z"/></g>`;
  const foam = (offset: number) => `M${430 + offset}-10c-34 70 26 120-8 190s28 118-4 188 22 120-10 180l-8 62H620V-10z`;
  return `<defs>${linear("sea", ["#5fbdb8", "#2f97a5", "#17657f"], [0, 0, 1, 0])}${blur("soft", 3)}</defs><path fill="#ecd3a2" d="M-10-10h620v620H-10z"/><g fill="#c9a870">${repeat(170, (n) => `<circle cx="${round(scatter(n + 5) * 430)}" cy="${round(scatter(n + 205) * 600)}" r="${round(0.7 + scatter(n + 405) * 1.4)}" opacity=".6"/>`)}</g>
<path fill="#cfac77" opacity=".75" d="${foam(-26)}"/><path fill="#fff" d="${foam(0)}"/><path fill="#a6dcd3" d="${foam(12)}"/><path fill="url(#sea)" d="${foam(42)}"/><path d="M500-10c-20 60 30 130 4 190s24 130 0 200 20 130-4 230" fill="none" stroke="#e9fbf6" stroke-width="5" opacity=".65" filter="url(#soft)"/><path d="M560-10c-16 80 24 140 0 220s20 160-4 240-6 100-6 160" fill="none" stroke="#bfeae6" stroke-width="3" opacity=".5"/>
${towel(150, 96, 12, "#e4644f", "#f7e6cf")}${towel(300, 170, -8, "#35709a", "#e8eef0")}${towel(74, 300, 20, "#f0b84a", "#fff4dc")}${towel(286, 356, 4, "#6d9a72", "#f2ecd6")}${towel(140, 486, -14, "#d9839a", "#fbeff0")}${towel(352, 520, 10, "#274b66", "#e6b54e")}
${umbrella(96, 84, 50, "#d8402f", "#fff5e6", 8)}${umbrella(246, 118, 54, "#2d7f9e", "#fdf6e6", 20)}${umbrella(58, 226, 46, "#f2f0e4", "#e6a72e", 4)}${umbrella(216, 296, 56, "#d8402f", "#fff5e6", 32)}${umbrella(340, 262, 42, "#4f8a63", "#f6f1df", 0)}${umbrella(92, 424, 54, "#2d7f9e", "#fdf6e6", 14)}${umbrella(286, 462, 50, "#e6a72e", "#fff8e6", 26)}${umbrella(196, 566, 44, "#d8402f", "#fff5e6", 10)}
<g fill="#7a5a3c" opacity=".5">${repeat(18, (n) => `<ellipse cx="${round(352 + (n % 2) * 7 - n * 1.5)}" cy="${n * 13 + 30}" rx="2.200" ry="3.600"/>`)}</g><g fill="#a5613c"><circle cx="498" cy="246" r="6"/><path d="M490 252h16l-2 16h-12z" fill="#e4644f"/><path d="M490 254l-12-6M506 254l12-8" stroke="#a5613c" stroke-width="4" stroke-linecap="round"/></g>`;
}

/** An empty road between fields, rain coming down ahead. */
export function road(): string {
  return `<defs>${linear("sky", ["#5a6a78", "#a9b4b6", "#d9d6c8"])}${blur("rain", 18)}</defs><path fill="url(#sky)" d="M-10-10h620v300H-10z"/><g filter="url(#rain)" fill="#48586a" opacity=".55"><path d="M60 40h180l-70 220H20zM400 20h150l-40 230H360z"/></g><path fill="#76858a" d="M-10 260${skyline(
    [
      [-10, 220],
      [110, 176],
      [240, 226],
      [380, 170],
      [500, 214],
      [610, 186],
    ],
    7,
    6,
  )}V270H-10z"/><path fill="#8e8a4e" d="M-10 250c160-16 420-20 620-6v170H-10z"/><path fill="#5f6b38" d="M-10 292c100-14 170-8 240-34l-60 154H-10zM610 290c-90-10-160-10-240-32l100 154h140z"/><path fill="#3b4147" d="M288 250h24l210 162H78z"/><g fill="#eef0ea"><path d="M299 256h2l1 10h-4zM297 276h5l3 18h-10zM293 310h13l6 32h-25zM285 366h29l9 46h-48z"/></g>${repeat(
    7,
    (n) => {
      const at = (n + 1) / 7;
      return `<path stroke="#2d2a26" stroke-width="${round(1 + at * 4)}" d="M${round(316 + at * at * 250)} ${round(252 + at * 60)}v${round(-26 - at * at * 170)}"/>`;
    },
  )}<path d="M317 226C360 170 460 120 610 40" stroke="#2d2a26" stroke-width="1.200" fill="none"/>`;
}
