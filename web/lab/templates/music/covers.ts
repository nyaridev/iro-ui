// The music player's sleeves, drawn as SVG and each as if by its own designer: a Swiss grid, light trails, a jazz label's
// blue print, paper cut-outs, op art, an engraving, a photocopy, an arcade, seventies stripes, a train window, a still
// life and one unbroken line. They stand in for printed sleeves, so their colors never follow the look.

// ── Dependencies ──────────────────────────
import { blur, imageOf, linear, radial, repeat, round, scatter } from "../gallery/draw";

// ── Constants ─────────────────────────────
const SANS = `font-family="Helvetica Neue,Arial,sans-serif"`;
const SERIF = `font-family="Georgia,Times New Roman,serif"`;
const HEAVY = `font-family="Arial Black,Arial,sans-serif" font-weight="900"`;
const MONO = `font-family="Courier New,monospace" font-weight="700"`;

// ── Private helpers ───────────────────────
/** A line of type, held to a width so it sits the same in any fallback font. */
const type = (x: number, y: number, size: number, text: string, wide: number, rest: string) =>
  `<text x="${x}" y="${y}" font-size="${size}" textLength="${wide}" lengthAdjust="spacingAndGlyphs" ${rest}>${text}</text>`;

/** Half circles on a grid, turning like the moon through a month. */
const tide = () => {
  const inks = ["#d8432b", "#1c4a52", "#e2a63b"];
  return `<path fill="#ece3cf" d="M0 0h600v600H0z"/>${repeat(20, (n) => {
    const [x, y] = [90 + (n % 5) * 105, 226 + Math.floor(n / 5) * 100];
    const phase = n / 19;
    const bulge = round(44 * Math.cos(phase * Math.PI));
    return `<circle cx="${x}" cy="${y}" r="44" fill="#1c4a52" opacity=".13"/><path fill="${inks[n === 11 ? 0 : 1]}" d="M${x} ${y - 44}a44 44 0 0 1 0 88a${Math.abs(bulge)} 44 0 0 ${bulge > 0 ? 0 : 1} 0-88z"/>`;
  })}${type(46, 84, 40, "low tide arithmetic", 330, `${SANS} font-weight="700" fill="#1c4a52"`)}${type(46, 122, 25, "marrow &amp; reed", 160, `${SANS} fill="#1c4a52"`)}<path fill="#d8432b" d="M508 48h46v46h-46z"/>`;
};

/** Head and tail lights drawn out along a night road. */
const motorway = () => {
  const trail = (n: number, side: 1 | -1) => {
    const out = 24 + n * 23 + scatter(n + 3) * 14;
    const color = side === 1 ? ["#ff5136", "#d31f2c", "#ff8a5c"][n % 3] : ["#fff6dc", "#ffdf9a", "#dfeaff"][n % 3];
    return `<path d="M${300 + side * (4 + n)} ${246 + n * 0.6}C${300 + side * (30 + n * 5)} 330 ${300 + side * out * 1.1} 420 ${300 + side * out * 2.7} 620" stroke="${color}" stroke-width="${round(1.2 + scatter(n + 9) * 5)}" opacity="${round(0.55 + scatter(n + 21) * 0.45)}"/>`;
  };
  return `<defs>${linear("sky", ["#070a1a", "#1a1f45", "#7a3a5c", "#e08a5a"])}${blur("glow", 9)}</defs><path fill="#0b0d1c" d="M0 0h600v600H0z"/><path fill="url(#sky)" d="M0 0h600v250H0z"/><path fill="#090a16" d="M0 214l70-16 60 14 90-34 70 40 90-28 80 22 140-20v60H0z"/><g fill="none" stroke-linecap="round" filter="url(#glow)" opacity=".8">${repeat(9, (n) => trail(n, 1) + trail(n, -1))}</g><g fill="none" stroke-linecap="round">${repeat(12, (n) => trail(n, 1) + trail(n, -1))}</g><g stroke="#2b2f52" stroke-width="5">${repeat(6, (n) => `<path d="M${330 + n * n * 9} ${246 - n}v${-24 - n * n * 9}"/>`)}</g>${repeat(6, (n) => `<circle cx="${330 + n * n * 9 - 6 - n * 3}" cy="${222 - n - n * n * 9}" r="${2 + n * 1.6}" fill="#ffdf9a"/>`)}${type(40, 70, 24, "ODILE BRANDT", 210, `${SANS} fill="#f3ead8"`)}${type(40, 102, 24, "Paper Motorway", 196, `${SANS} fill="#f3ead8" opacity=".75"`)}`;
};

/** A jazz label's blue print: nine rooms, one with the light on and a bass player in the door. */
const rooms = () =>
  `<path fill="#e9e6da" d="M0 0h600v600H0z"/><path fill="#0f3c8c" d="M0 164h600v436H0z"/>${repeat(9, (n) => {
    const [x, y] = [28 + (n % 3) * 184, 188 + Math.floor(n / 3) * 132];
    const lit = n === 5;
    return `<path fill="${lit ? "#f0b52a" : ["#0a2c69", "#174da8", "#0c357c"][n % 3]}" d="M${x} ${y}h176v124h-176z"/>${
      lit
        ? `<g transform="translate(${x + 88} ${y + 124})" fill="#071a3f"><path d="M-14 0c-26 0-30-26-18-40-10-14 0-30 14-30l3-34h6l3 34c14 0 24 16 14 30 12 14 8 40-22 40z"/><circle cx="26" cy="-86" r="11"/><path d="M16-74c16-6 26 4 26 22L38 0H20l-4-34-28-14 2-8 26 6z"/></g>`
        : `<path fill="#fff" opacity=".07" d="M${x + 20 + (n % 3) * 34} ${y + 24}h44v100h-44z"/>`
    }`;
  })}${type(28, 108, 100, "NINE ROOMS", 544, `font-family="Impact,Arial Narrow,sans-serif" fill="#0f3c8c"`)}${type(30, 144, 22, "the tessel quartet", 190, `${SANS} font-weight="700" fill="#0b1c3c"`)}${type(470, 144, 17, "stereo", 54, `${SANS} fill="#0b1c3c"`)}<circle cx="552" cy="138" r="12" fill="#f0b52a"/>`;

/** Leaves cut from painted paper. */
const hothouse = () => {
  const frond = (x: number, y: number, turn: number, size: number, color: string) =>
    `<path transform="translate(${x} ${y}) rotate(${turn}) scale(${size})" fill="${color}" d="M0 0C-8-30-46-22-52-44c22 2 34-2 40-8-14-14-46-14-46-36 24 8 40 8 46 0-10-16-34-24-30-46 20 14 32 18 36 10-2-18-12-32 6-52 18 20 8 34 6 52 4 8 16 4 36-10 4 22-20 30-30 46 6 8 22 8 46 0 0 22-32 22-46 36 6 6 18 10 40 8C46-22 8-30 0 0z"/>`;
  return `<path fill="#f3b6a4" d="M0 0h600v600H0z"/><path fill="#e2543c" d="M0 0h286v348H0z"/><path fill="#f2e6cf" d="M286 348h314v252H286z"/><path fill="#1f5b4a" d="M392 0h208v232H392z"/><path fill="#e9b43c" d="M0 470h180v130H0z"/>${frond(158, 340, 6, 1.5, "#f2e6cf")}${frond(500, 236, 14, 1.2, "#f3b6a4")}${frond(236, 566, -26, 1.45, "#1f5b4a")}${frond(90, 604, 18, 1.05, "#e2543c")}${frond(484, 586, 24, 1.35, "#e2543c")}${frond(306, 190, 170, 0.86, "#1d2c4a")}<circle cx="344" cy="96" r="34" fill="#e9b43c"/>${type(316, 396, 38, "Hothouse", 170, `${SERIF} fill="#1d2c4a"`)}${type(316, 434, 38, "Weather", 150, `${SERIF} fill="#1d2c4a"`)}${type(28, 42, 21, "Palmira Sul", 112, `${SERIF} fill="#f2e6cf"`)}`;
};

/** Straight lines pushed out by something behind them. */
const kilowatt = () => {
  const line = (y: number) => {
    const steps = Array.from({ length: 41 }, (_, n) => {
      const x = n * 15;
      const push = Math.exp(-((x - 330) ** 2 + (y - 300) ** 2) / 24000);
      const twist = Math.exp(-((x - 150) ** 2 + (y - 470) ** 2) / 9000);
      return `${x} ${round(y + (y - 300) * push * 0.95 + Math.sin(x / 26) * 14 * push - (y - 470) * twist * 0.6)}`;
    });
    return `<path d="M${steps.join("L")}"/>`;
  };
  return `<path fill="#f4f2ec" d="M0 0h600v600H0z"/><g fill="none" stroke="#111" stroke-width="7.5">${repeat(42, (n) => line(n * 15 - 8))}</g><path fill="#ff5a1f" d="M0 540h600v60H0z"/>${type(24, 579, 24, "FENNICK STAHL", 214, `${SANS} font-weight="700" fill="#111"`)}${type(388, 579, 24, "KILOWATT HOURS", 190, `${SANS} fill="#111"`)}`;
};

/** A moth as an old engraving, in one ink. */
const moth = () => {
  const lines = (count: number, from: [number, number], to: (n: number) => [number, number]) =>
    repeat(count, (n) => {
      const [x, y] = to(n / (count - 1));
      return `<path d="M${from[0]} ${from[1]}Q${round((from[0] + x) / 2)} ${round((from[1] + y) / 2 - 12)} ${round(x)} ${round(y)}"/>`;
    });
  const half = `<g clip-path="url(#fore)"><g stroke-width="1.3">${lines(46, [306, 262], (at) => [330 + 230 * Math.sin(at * 2.1 + 0.2), 130 + at * 260])}</g><path d="M300 262C400 150 500 150 580 180" stroke-width="7" opacity=".35"/></g><g clip-path="url(#hind)"><g stroke-width="1.200">${lines(34, [304, 304], (at) => [310 + 190 * Math.sin(at * 1.9 + 0.35), 300 + at * 190])}</g></g><path stroke-width="3" d="${"M304 256C370 150 480 116 556 138c-2 60-34 128-92 150-60 20-124 2-160 6z"}"/><path stroke-width="3" d="M306 300c60 2 118-4 140 14 6 60-32 120-84 130-34-18-52-84-56-144z"/><path stroke-width="2" d="M516 150c-8 50-34 92-80 112M422 326c-2 40-24 74-56 92"/><circle cx="450" cy="204" r="24" fill="#efe4cb" stroke-width="3"/><circle cx="450" cy="204" r="13" fill="#3a2a1f"/><circle cx="446" cy="199" r="4" fill="#efe4cb" stroke="none"/><circle cx="380" cy="352" r="15" fill="#efe4cb" stroke-width="3"/><circle cx="380" cy="352" r="7" fill="#3a2a1f"/><path stroke-width="2" d="M304 224c10-40 34-62 64-72${repeat(9, (n) => `M${308 + n * 6} ${212 - n * 7}l${10 - n * 0.4} 5`)}"/>`;
  return `<defs><clipPath id="fore"><path d="M304 256C370 150 480 116 556 138c-2 60-34 128-92 150-60 20-124 2-160 6z"/></clipPath><clipPath id="hind"><path d="M306 300c60 2 118-4 140 14 6 60-32 120-84 130-34-18-52-84-56-144z"/></clipPath></defs><path fill="#efe4cb" d="M0 0h600v600H0z"/><g fill="none" stroke="#3a2a1f"><path stroke-width="3" d="M26 26h548v548H26z"/><path stroke-width="1" d="M34 34h532v532H34z"/>${half}<g transform="matrix(-1 0 0 1 600 0)">${half}</g></g><g fill="#3a2a1f"><path d="M300 214c12 0 16 12 14 26 6 16 6 44 2 62 2 40-4 92-16 122-12-30-18-82-16-122-4-18-4-46 2-62-2-14 2-26 14-26z"/></g><g stroke="#efe4cb" stroke-width="2">${repeat(9, (n) => `<path d="M${289 + n * 0.8} ${316 + n * 11}h${22 - n * 1.6}"/>`)}</g>${type(170, 92, 46, "Moth Season", 260, `${SERIF} fill="#3a2a1f"`)}${type(196, 520, 24, "The Vellum Sisters", 208, `${SERIF} fill="#3a2a1f"`)}<path d="M150 512h30M420 512h30" stroke="#3a2a1f" stroke-width="1.500"/>`;
};

/** A photocopied flyer: a pool ladder in coarse dots, type cut out and stuck on. */
const pool = () => {
  const dots = repeat(34 * 26, (n) => {
    const [x, y] = [n % 34, Math.floor(n / 34)];
    const wave = Math.sin(x * 0.55 + y * 0.9) + Math.sin(x * 0.21 - y * 0.62);
    const size = Math.max(0, (y > 9 ? 3.4 + wave * 1.9 : 1.2 + y * 0.22) + (scatter(n) - 0.5));
    return `<circle cx="${x * 18 + (y % 2) * 9}" cy="${130 + y * 18}" r="${round(size * 1.35)}"/>`;
  });
  const strip = (x: number, y: number, turn: number, text: string, size: number, wide: number, dark: boolean) =>
    `<g transform="translate(${x} ${y}) rotate(${turn})"><path fill="${dark ? "#101010" : "#fbfbf4"}" d="M-10 ${-size * 0.9}l${wide + 22}-4-3 ${size * 1.26}-${wide + 16} 3z"/>${type(0, 0, size, text, wide, `${HEAVY} fill="${dark ? "#e7ff3a" : "#101010"}"`)}</g>`;
  return `<path fill="#e7ff3a" d="M0 0h600v600H0z"/><g fill="#101010">${dots}</g><g fill="none" stroke="#101010" stroke-width="22" stroke-linecap="round"><path d="M356 560V214c0-54 78-54 78 0M472 560V214c0-54 78-54 78 0"/></g><g fill="none" stroke="#fbfbf4" stroke-width="9" stroke-linecap="round"><path d="M356 560V214c0-54 78-54 78 0M472 560V214c0-54 78-54 78 0"/></g><g stroke="#101010" stroke-width="20"><path d="M356 330h116M356 410h116M356 490h116"/></g>${strip(34, 104, -4, "CLOSED", 84, 330, true)}${strip(116, 186, 3, "POOL", 76, 226, false)}${strip(30, 556, -2, "lifeguard off duty", 32, 290, true)}<path fill="#101010" opacity=".8" d="M0 0h600v7H0zM592 0h8v600h-8z"/>`;
};

/** An arcade in low sun, nobody in it. */
const station = () =>
  `<defs>${linear("sky", ["#3f6f86", "#9dbcb8", "#ecd9ad"])}${linear("wall", ["#e8cfa0", "#c99a66"])}${linear("floor", ["#d9ab72", "#a96f45"])}</defs><path fill="url(#sky)" d="M0 0h600v600H0z"/><path fill="url(#floor)" d="M0 420h600v180H0z"/><path fill="#7d4b34" opacity=".8" d="M330 424 600 600H0z"/><path fill="url(#floor)" d="M330 424 470 600H352zM330 424 250 600H100z" opacity=".9"/><path fill="url(#wall)" d="M600 60v480L330 424V236z"/><path fill="#9c6a48" d="M600 60v14L330 242v-6zM600 500v40L330 424v-9z"/>${repeat(
    5,
    (n) => {
      const near = 1 - n * 0.185;
      const [x, wide] = [330 + 262 * near * near, 74 * near * near + 6];
      const top = 236 - (x - 330) * 0.46;
      const foot = 420 + (x - 330) * 0.4;
      return `<path fill="#4a2f2c" d="M${round(x - wide)} ${round(foot - wide * 0.4)}V${round(top + wide * 1.5)}C${round(x - wide)} ${round(top + wide * 0.7)} ${round(x)} ${round(top + wide * 0.3)} ${round(x)} ${round(top + wide * 1.5)}V${round(foot)}z"/><path fill="#8c5a40" d="M${round(x - wide)} ${round(foot - wide * 0.4)}V${round(top + wide * 1.5)}l${round(wide * 0.22)} ${round(-wide * 0.3)}V${round(foot - wide * 0.3)}z"/>`;
    },
  )}<circle cx="150" cy="300" r="42" fill="#f6ead0"/><path d="M150 342v84" stroke="#4a2f2c" stroke-width="7"/><circle cx="150" cy="300" r="42" fill="none" stroke="#4a2f2c" stroke-width="7"/><path d="M150 300v-26M150 300l20 10" stroke="#4a2f2c" stroke-width="4" stroke-linecap="round"/><path fill="#4a2f2c" opacity=".45" d="M146 426h8L70 600H30z"/><path fill="#f6ead0" d="M40 40h330v104H40z"/>${type(60, 82, 27, "Irena Vollmer", 168, `${SERIF} fill="#33241f"`)}${type(60, 118, 24, "Songs for an Empty Station", 288, `${SERIF} font-style="italic" fill="#33241f"`)}`;

/** Stripes that run round the corner, as on a van in 1974. */
const sugar = () => {
  const inks = ["#5a2a1c", "#b5401f", "#e87722", "#f5b335"];
  return `<path fill="#f7e3b4" d="M0 0h600v600H0z"/><g fill="none" stroke-width="36">${inks
    .map((ink, n) => {
      const r = 226 - n * 36;
      return `<path stroke="${ink}" d="M-20 ${430 - r}H250a${r} ${r} 0 0 1 0 ${r * 2}H-20"/>`;
    })
    .join(
      "",
    )}</g><circle cx="250" cy="430" r="66" fill="#5a2a1c"/>${type(300, 96, 92, "Sugar", 262, `${HEAVY} fill="#5a2a1c"`)}${type(300, 176, 92, "Duty", 208, `${HEAVY} fill="#e87722"`)}${type(38, 60, 24, "Dolly", 62, `${HEAVY} fill="#5a2a1c"`)}${type(38, 88, 24, "Overdrive", 124, `${HEAVY} fill="#5a2a1c"`)}`;
};

/** Fields smeared past a train window. */
const trains = () => {
  const bands = ["#a9b7bd", "#c6cdc6", "#8b9a72", "#5f7748", "#c0a04c", "#3f5a3a", "#7b8a4e", "#2f4330"];
  return `<defs><filter id="smear" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="30 1.500"/></filter><clipPath id="pane"><rect x="58" y="118" width="484" height="330" rx="34"/></clipPath>${linear("frame", ["#d7d2c6", "#b9b3a4"])}</defs><path fill="url(#frame)" d="M0 0h600v600H0z"/><rect x="42" y="102" width="516" height="362" rx="46" fill="#8b8678"/><g clip-path="url(#pane)"><path fill="#b9c8d0" d="M0 100h600v400H0z"/><g filter="url(#smear)">${bands.map((ink, n) => `<path fill="${ink}" d="M0 ${220 + n * 28}h600v40H0z"/>`).join("")}${repeat(60, (n) => `<path fill="${["#e7d9a0", "#26361f", "#d8dfe0", "#93743a"][n % 4]}" opacity=".7" d="M${round(scatter(n + 2) * 640 - 60)} ${round(236 + scatter(n + 62) * 220)}h${round(60 + scatter(n + 122) * 160)}v${round(2 + scatter(n + 182) * 7)}H${round(scatter(n + 2) * 640 - 60)}z"/>`)}<path fill="#7c3b2c" d="M330 262h70v32h-70z"/></g><path fill="#fff" opacity=".13" d="M120 118h90L90 448H0z"/></g><path fill="#a49e8f" d="M0 500h600v6H0z"/>${type(58, 66, 23, "H. OSEI", 100, `${MONO} fill="#2b2b28"`)}${type(328, 66, 23, "SLOW TRAINS", 150, `${MONO} fill="#2b2b28"`)}${type(496, 66, 23, "2", 14, `${MONO} fill="#a8321f"`)}${type(58, 556, 17, "six recordings made between stations", 340, `${MONO} fill="#2b2b28"`)}`;
};

/** A kitchen table, a coffee pot and something bright running off the edge. */
const mercury = () =>
  `<defs>${linear("wall", ["#2f5d50", "#234a41"])}${linear("pot", ["#eef0f0", "#8d979b", "#d8dddd", "#5a6468"], [0, 0, 1, 0])}${radial("bead", ["#fff", "#c9d2d6", "#69767d", "#e7ecee"])}</defs><path fill="url(#wall)" d="M0 0h600v600H0z"/><g fill="#f3ead6" opacity=".09">${repeat(30, (n) => `<path d="M${(n % 6) * 104 + 26 + (Math.floor(n / 6) % 2) * 52} ${Math.floor(n / 6) * 66 + 22}l12 18-12 18-12-18z"/>`)}</g><path fill="#f3ead6" d="M0 392h600v208H0z"/>${repeat(
    6,
    (row) => {
      const [y, h] = [392 + row * row * 6.4, 6.4 * (row * 2 + 1)];
      return repeat(24, (n) => {
        if ((n + row) % 2) return "";
        const spread = (at: number, x: number) => round(300 + (x - 300) * (0.55 + (at - 392) / 260));
        const [left, right] = [n * 40 - 180, n * 40 - 140];
        return `<path fill="#c0392b" d="M${spread(y, left)} ${y}H${spread(y, right)}L${spread(y + h, right)} ${y + h}H${spread(y + h, left)}z"/>`;
      });
    },
  )}<ellipse cx="236" cy="470" rx="112" ry="17" fill="#3a1a14" opacity=".35"/><path fill="url(#pot)" d="M172 300h112l18 164c-24 14-124 14-148 0z"/><path fill="url(#pot)" d="M184 188h88l12 102h-112z"/><path fill="#596367" d="M168 288h120v16H168z"/><path fill="url(#pot)" d="M180 190l-30 10 24 32zM182 190c10-24 82-24 92 0z"/><circle cx="228" cy="160" r="10" fill="#1d1d1d"/><path d="M276 200h44c14 0 16 12 14 24l-14 60" fill="none" stroke="#1d1d1d" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/><path d="M196 306l-10 156M228 306v160M260 306l12 156" stroke="#fff" stroke-width="2" opacity=".4"/><path fill="url(#bead)" d="M330 474c30-18 90-16 122-4 34 14 74 0 92 20 14 18-14 30-40 30-16 0-14 26-14 44s-22 20-22 0 0-36-22-40c-46-8-140-8-116-50z"/><path d="M352 480c30-10 66-8 90 2" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="556" cy="548" r="12" fill="url(#bead)"/><circle cx="312" cy="528" r="8" fill="url(#bead)"/><circle cx="430" cy="150" r="56" fill="#f2c14e"/><path fill="#f2c14e" opacity=".16" d="M374 150a56 56 0 0 1 112 0l70 242H304z"/><path d="M430 0v94" stroke="#1d1d1d" stroke-width="4"/><path fill="#c0392b" d="M368 150c0-78 124-78 124 0z"/>${type(26, 46, 25, "Low Ceiling", 128, `${SANS} font-weight="700" fill="#f3ead6"`)}${type(26, 78, 25, "Mercury in the Kitchen", 252, `${SANS} fill="#f3ead6"`)}`;

/** A sleeping face in one line that never leaves the paper. */
const weekend = () =>
  `<path fill="#c9402f" d="M0 0h600v600H0z"/><path fill="none" stroke="#fbeedd" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" d="M-10 474c70-10 110-6 150-34 34-24 20-66 34-96 10-22 34-22 34-40 0-14-20-18-16-34 4-14 22-10 26-24 4-16-24-16-26-34-4-30 20-34 44-50 44-30 60-84 130-90 86-8 160 48 168 138 6 70-40 92-46 150-4 44 30 66 122 72M226 246c22 14 48 10 62-6M218 304c20-6 34 2 46 12-16 8-36 6-50-2M300 196c-24-14-50-10-66 4M262 262c-10 16-18 24-34 26M394 262c-20-22 6-52 30-36 24 18 8 58-22 60-10 0-14-10-8-24M330 88c-30 30-20 66 20 74s80 20 70 58"/><path fill="none" stroke="#fbeedd" stroke-width="5" stroke-linecap="round" d="M404 296c-4 12-2 20 6 26"/><circle cx="412" cy="338" r="13" fill="#f3b73a"/>${type(38, 556, 27, "juno abara", 128, `${SERIF} font-style="italic" fill="#fbeedd"`)}${type(236, 556, 27, "the long weekend tapes", 322, `${SERIF} font-style="italic" fill="#fbeedd"`)}`;

const DRAWINGS = {
  tide,
  motorway,
  rooms,
  hothouse,
  kilowatt,
  moth,
  pool,
  station,
  sugar,
  trains,
  mercury,
  weekend,
};

const cache = new Map<Cover, string>();

// ── Public API ────────────────────────────
export type Cover = keyof typeof DRAWINGS;

/** A sleeve's front as an image address. */
export function coverOf(cover: Cover): string {
  let url = cache.get(cover);
  if (!url) {
    url = imageOf([0, 0, 600, 600], DRAWINGS[cover]());
    cache.set(cover, url);
  }
  return url;
}
