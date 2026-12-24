// The gallery's photos of Lisbon: a tram climbing its street, roofs down to the river, a lane with washing out, a tiled
// wall and a plate of custard tarts.

// ── Dependencies ──────────────────────────
import { blur, linear, radial, repeat, round, scatter } from "./draw";

// ── Private helpers ───────────────────────
/** Windows on a house front that leans with the street, in rows and columns between two edges. */
function front(near: number, far: number, wall: string, trim: string, shade: string, seed: number): string {
  // A front runs from its near edge (x, full height) to its far one, where everything is 0.42 as big, around y 330.
  const at = (x: number, y: number): [number, number] => {
    const size = 1 - 0.58 * x;
    return [near + (far - near) * x, 330 + (y - 330) * size];
  };
  const quad = (x: number, y: number, w: number, h: number) =>
    `M${[at(x, y), at(x + w, y), at(x + w, y + h), at(x, y + h)].map((point) => point.map(round).join(" ")).join("L")}z`;
  const holes = repeat(12, (n) => {
    const x = 0.08 + (n % 3) * 0.31;
    const y = -70 + Math.floor(n / 3) * 128;
    const lit = scatter(seed + n);
    return `<path fill="${trim}" d="${quad(x - 0.025, y - 8, 0.2, 96)}"/><path fill="${lit > 0.6 ? "#6f8894" : "#2f4450"}" d="${quad(x, y, 0.15, 82)}"/><path fill="${lit > 0.35 ? "#3f6a58" : trim}" opacity=".9" d="${quad(x, y, 0.045, 82)}"/><path fill="#26282c" d="${quad(x - 0.035, y + 58, 0.22, 4)}${quad(x - 0.035, y + 84, 0.22, 5)}"/>${repeat(7, (bar) => `<path fill="#26282c" d="${quad(x - 0.03 + bar * 0.034, y + 58, 0.005, 28)}"/>`)}`;
  });
  return `<path fill="${wall}" d="${quad(0, -300, 1, 900)}"/><path fill="${shade}" d="${quad(0, 450, 1, 150)}"/>${holes}`;
}

// ── Public API ────────────────────────────
/** A yellow tram on a steep street; drawn 400 × 600. */
export function tram(): string {
  return `<defs>${linear("sky", ["#6aa9d6", "#d9e8ea"])}${linear("road", ["#a59c90", "#6d6862"])}${linear("body", ["#f6c22b", "#e29f12"])}${linear("glass", ["#8fb2bf", "#2d4552"])}${blur("soft", 5)}${linear(
    "shade",
    [
      ["#1a2230", 0, 0.5],
      ["#1a2230", 1, 0.12],
    ],
  )}</defs>
<path fill="url(#sky)" d="M-10-10h420v620H-10z"/><path fill="#c8b9a4" d="M150 200l50-24 52 26v140H150z"/><path fill="#b0583c" d="M146 202l54-32 56 34v8l-56-28-54 26z"/><path fill="#6a7f86" d="M170 220h12v20h-12zM196 220h12v20h-12zM222 220h12v20h-12z"/>
${front(-14, 150, "#e9b99c", "#f7ead9", "#b98a72", 3)}${front(414, 250, "#8fb0bd", "#eef1ea", "#6b8b99", 21)}<path fill="url(#shade)" d="M414-10 250 190v146l164 264z"/>
<path fill="url(#road)" d="M150 340h100l170 270H-20z"/><path fill="#cdc3b4" d="M150 340 -20 560v50h30L160 340zM250 340l170 220v50h-30L240 340z"/><g fill="#8b847a" opacity=".6">${repeat(
    90,
    (n) => {
      const depth = scatter(n + 8) ** 1.4;
      const y = 352 + depth * 246;
      return `<path d="M${round(200 + (scatter(n + 300) - 0.5) * (70 + depth * 250))} ${round(y)}h${round(5 + depth * 15)}" stroke="#7b746b" stroke-width="${round(1 + depth * 2.5)}"/>`;
    },
  )}</g>
<path d="M178 340 92 610M190 340 144 610M210 340l46 270M222 340l86 270" stroke="#4a4a4c" stroke-width="3"/><path d="M178 340 92 610M222 340l86 270" stroke="#d8dadb" stroke-width="1"/>
<path d="M200 178V-10M0 60l400 40M400 20 0 130" stroke="#26282c" stroke-width="1.300" fill="none"/>
<ellipse cx="202" cy="516" rx="112" ry="15" fill="#17181c" opacity=".55" filter="url(#soft)"/>
<path d="M200 250 186 200h28z" fill="none" stroke="#33353a" stroke-width="3"/><path fill="#4c4a47" d="M124 262c8-16 144-16 152 0v10H124z"/><path fill="#f7efdc" d="M112 274c2-12 174-12 176 0l4 122H108z"/><path fill="url(#body)" d="M106 392h188l-3 92c-1 12-8 18-20 18H129c-12 0-19-6-20-18z"/><path fill="#a96d0c" d="M106 392h188v5H106zM109 470h182v4H109z"/>
<path fill="#1f2a30" d="M124 296h44v86h-46zM174 296h52v86h-52zM232 296h44l2 86h-46z"/><path fill="url(#glass)" d="M127 300h38v78h-39zM177 300h46v78h-46zM235 300h38l1 78h-39z"/><path fill="#fff" opacity=".28" d="M127 300h20l-14 78h-7zM177 300h16l-10 78h-6zM235 300h18l-12 78h-6z"/><path fill="#23262a" d="M150 276h100v15H150z"/><path d="M162 284h76" stroke="#f4d774" stroke-width="5" stroke-dasharray="7 3 11 3 5 5"/>
<circle cx="200" cy="432" r="15" fill="#6e6a62"/><circle cx="200" cy="432" r="11" fill="#fff6d2"/><circle cx="196" cy="428" r="4" fill="#fff"/><path d="M128 430h40M232 430h40" stroke="#c98a10" stroke-width="2"/><circle cx="134" cy="456" r="5" fill="#b5301f"/><circle cx="266" cy="456" r="5" fill="#b5301f"/><path fill="#2a2c30" d="M132 502h136l-8 16H140z"/><path fill="#4a4c50" d="M118 486h164v9H118z"/><path d="M116 286l-8 42M284 286l8 42" stroke="#33353a" stroke-width="3"/><path fill="#33353a" d="M99 322h11v22H99zM290 322h11v22h-11z"/><g fill="#39464c"><circle cx="200" cy="348" r="9"/><path d="M184 378c0-26 32-26 32 0z"/></g>`;
}

/** Roofs going down to the river in the last light; drawn 900 × 400. */
export function roofs(): string {
  const row = (base: number, size: number, seed: number, count: number, tint: number) =>
    repeat(count, (n) => {
      const wide = size * (1.1 + scatter(seed + n) * 0.7);
      const x = -40 + (n * 980) / count + scatter(seed + n + 40) * size * 0.4;
      const y = base - scatter(seed + n + 80) * size * 0.75;
      const roof = size * (0.34 + scatter(seed + n + 120) * 0.16);
      const walls = ["#f3dcc0", "#eac7a2", "#f6e8d6", "#d9a98c", "#c7ccd4", "#f0cf9a"];
      const tiles = ["#b5502f", "#c4643b", "#9d4229", "#ad5838"];
      const split = x + wide * (0.58 + scatter(seed + n + 160) * 0.2);
      const holes = repeat(Math.max(2, Math.round(wide / (size * 0.36))) * 2, (hole) => {
        const across = Math.max(2, Math.round(wide / (size * 0.36)));
        const lit = scatter(seed + n * 13 + hole) > 0.74;
        return `<path fill="${lit ? "#ffd27d" : "#5b4a56"}" d="M${round(x + wide * ((hole % across) + 0.32) * (1 / across))} ${round(y + size * 0.2 + Math.floor(hole / across) * size * 0.46)}h${round(size * 0.13)}v${round(size * 0.24)}h${round(-size * 0.13)}z"/>`;
      });
      return `<path fill="${walls[Math.floor(scatter(seed + n + 200) * 6)]}" d="M${round(x)} ${round(y)}h${round(wide)}v${size * 3}h${round(-wide)}z"/><path fill="#5d4266" opacity="${tint}" d="M${round(x)} ${round(y)}h${round(wide)}v${size * 3}h${round(-wide)}z"/><path fill="#4b3358" opacity=".34" d="M${round(split)} ${round(y)}H${round(x + wide)}v${size * 3}H${round(split)}z"/>${holes}<path fill="${tiles[n % 4]}" d="M${round(x - size * 0.06)} ${round(y + 1)}l${round(wide * 0.22)} ${round(-roof)}h${round(wide * 0.62)}l${round(wide * 0.16 + size * 0.12)} ${round(roof)}z"/><path fill="#6e2c26" opacity=".5" d="M${round(split - size * 0.08)} ${round(y + 1)}l${round(size * 0.1)} ${round(-roof)}H${round(x + wide * 0.84)}l${round(wide * 0.16 + size * 0.06)} ${round(roof)}z"/>${n % 3 === 0 ? `<path fill="#e6c8ac" d="M${round(x + wide * 0.4)} ${round(y - roof * 1.55)}h${round(size * 0.13)}v${round(roof)}h${round(-size * 0.13)}z"/>` : ""}`;
    });
  return `<defs>${linear("sky", ["#59699b", "#d98f86", "#ffcf94"])}${linear("river", ["#f0b48a", "#8d7fa0"])}${radial(
    "sun",
    [
      ["#fff4d4", 0, 1],
      ["#ffdc9c", 0.3, 0.7],
      ["#ffd08c", 1, 0],
    ],
  )}</defs><path fill="url(#sky)" d="M-10-10h920v200H-10z"/><circle cx="668" cy="142" r="150" fill="url(#sun)"/><path fill="#8d7396" d="M-10 162c120-22 230-8 330-16s260 8 380-8 160-4 210 4v40H-10z"/><path fill="url(#river)" d="M-10 170h920v90H-10z"/><g stroke="#ffe9bf" stroke-linecap="round" opacity=".8">${repeat(26, (n) => `<path d="M${round(560 + scatter(n + 4) * 220)} ${round(176 + n * 2)}h${round(10 + scatter(n + 40) * 34)}" stroke-width="1.300"/>`)}</g>
<g fill="none" stroke="#7a4a5a"><path d="M150 176h520" stroke-width="3"/><path d="M150 164Q230 176 268 118 350 206 424 176T556 118Q590 176 670 164" stroke-width="1.800"/><path d="M268 196v-80M556 196v-80" stroke-width="5"/>${repeat(28, (n) => `<path d="M${166 + n * 17.5} 176v${n % 2 ? -5 : -8}" stroke-width=".8"/>`)}</g>
${row(222, 28, 4, 24, 0.34)}
<g transform="translate(236 176)"><path fill="#e9d3bf" d="M-40 26h80v60h-80zM-30 0h60v28h-60z"/><path fill="#f3e4d4" d="M-32 0c0-46 64-46 64 0z"/><path fill="#8f7388" opacity=".5" d="M6-34C22-30 32-18 32 0v86H6z"/><path fill="#f3e4d4" d="M-7-50H7v16H-7zM-10-50 0-66l10 16z"/><path fill="#6b5264" d="M-22 8h7v14h-7zM-4 8h7v14h-7zM14 8h7v14h-7zM-24 44h9v24h-9zM-4 44h9v24h-9zM16 44h9v24h-9z"/></g>
${row(278, 46, 60, 16, 0.18)}${row(352, 76, 130, 11, 0.04)}<path fill="#4d5a3c" d="M720 420c-6-44 20-66 40-66 8-24 48-26 58 0 28-4 50 24 46 66z"/><path fill="#6b7a4a" d="M734 384c8-20 24-22 34-18 10-22 34-20 42-4-22-4-34 6-42 16-12-8-24-4-34 6z"/>`;
}

/** Washing between two houses in hard midday light; drawn 400 × 600. */
export function lane(): string {
  const shirt = (x: number, y: number, size: number, color: string, shade: string) =>
    `<g transform="translate(${x} ${y}) scale(${size})"><path fill="${color}" d="M-16 0h32l14 16-9 8-6-6v42h-30V18l-6 6-9-8z"/><path fill="${shade}" d="M4 0h12l14 16-9 8-6-6v42H4c5-20 5-40 0-60z" opacity=".55"/><path fill="${shade}" d="M-7 0c2 7 12 7 14 0z"/><path fill="#b98b55" d="M-14-4h3v9h-3zM11-4h3v9h-3z"/></g>`;
  const cloth = (x: number, y: number, w: number, h: number, color: string, stripe: string) =>
    `<path fill="${color}" d="M${x} ${y}c${w / 3} 4 ${(w * 2) / 3} 4 ${w} 0l3 ${h}c${-w / 4}-7 ${-w / 2} 5 ${-w - 3} 0z"/><path fill="${stripe}" d="M${x} ${y + h * 0.72}c${w / 3} 3 ${(w * 2) / 3} 3 ${w + 2} 0v${h * 0.09}c${-w / 3} 3 ${(-w * 2) / 3} 3 ${-w - 2} 0z"/><path fill="#5b4a56" opacity=".18" d="M${x + w * 0.55} ${y + 2}c${w * 0.2} 1 ${w * 0.3} 0 ${w * 0.45}-2l3 ${h}c-8-3-20-2-${w * 0.4} 0z"/>`;
  const hole = (x: number, y: number, w: number, h: number, door: string) =>
    `<path fill="#fdf3e2" d="M${x - 6} ${y - 6}h${w + 12}v${h + 12}h${-w - 12}z"/><path fill="#35434a" d="M${x} ${y}h${w}v${h}h${-w}z"/><path fill="${door}" d="M${x} ${y}h${w * 0.44}v${h}h${-w * 0.44}zM${x + w * 0.56} ${y}h${w * 0.44}v${h}h${-w * 0.44}z"/>${repeat(Math.floor(h / 9), (n) => `<path d="M${x + 3} ${y + 6 + n * 9}h${w * 0.44 - 6}M${x + w * 0.56 + 3} ${y + 6 + n * 9}h${w * 0.44 - 6}" stroke="#1d2a26" stroke-opacity=".4" stroke-width="1.500"/>`)}<path fill="#d8c4a6" d="M${x - 10} ${y + h + 6}h${w + 20}v7h${-w - 20}z"/>`;
  return `<defs>${linear("sky", ["#2c78bb", "#7db9dd"])}${linear("wall", ["#eab556", "#dc9c3e"])}${linear("other", ["#9a9fb0", "#7d8296"])}${linear("floor", ["#b9ab98", "#877b70"])}</defs><path fill="url(#sky)" d="M-10-10h420v620H-10z"/><path fill="#efe0c8" d="M172 250h70v220h-70z"/><path fill="#b0583c" d="M166 252l40-26 42 26v8h-82z"/><path fill="#7a8d92" d="M190 280h14v26h-14zM214 280h14v26h-14zM190 336h14v26h-14zM214 336h14v26h-14z"/>
<path fill="url(#floor)" d="M176 460h62l200 160H-60z"/><g stroke="#6d6258" stroke-width="2" opacity=".55">${repeat(9, (n) => `<path d="M${176 - n * n * 3.2} ${466 + n * n * 2.2}h${62 + n * n * 6}"/>`)}</g>
<path fill="url(#wall)" d="M-10-10h196v480L-10 600z"/><path fill="#c07f2e" d="M-10 530l196-92v32L-10 600z"/><path fill="#6d4a2a" opacity=".32" d="M-10-10h196v120L-10 330z"/>${hole(20, 60, 56, 104, "#3f7560")}${hole(116, 96, 40, 80, "#3f7560")}${hole(24, 280, 54, 100, "#3f7560")}${hole(118, 270, 38, 78, "#3f7560")}
<path fill="url(#other)" d="M410-10H234v478l176 138z"/><path fill="#5e6378" d="M234 436l176 100v70L234 468z"/>${hole(262, 104, 40, 78, "#a14b38")}${hole(336, 70, 56, 104, "#a14b38")}${hole(264, 276, 38, 76, "#a14b38")}${hole(338, 290, 54, 98, "#a14b38")}
<g fill="none" stroke="#f7f3e8" stroke-width="1.500"><path d="M186 60Q210 84 234 66M60 210Q200 250 350 206M150 350Q200 366 262 346"/></g>${cloth(92, 217, 50, 86, "#fbf6ea", "#d8402f")}${shirt(176, 228, 0.92, "#3f7fae", "#1e4a70")}${shirt(232, 230, 0.86, "#e7d9c0", "#a08c78")}${cloth(268, 222, 46, 66, "#e4806a", "#fbe3d2")}${shirt(186, 356, 0.52, "#fbf6ea", "#a9a6ae")}${shirt(216, 357, 0.5, "#d8b03c", "#94721c")}${cloth(198, 74, 22, 40, "#f3efe6", "#3f7fae")}
<g transform="translate(66 400)"><path fill="#b8603c" d="M-20 0h40l-6 34h-28z"/><path fill="#3f7a3c" d="M-4 0c-30-10-34-42-20-50 2 18 14 24 20 30-6-26 2-46 14-50-2 20-2 32 2 44 6-16 20-20 28-18-4 18-16 38-36 44z"/><circle cx="-20" cy="-34" r="7" fill="#d8344f"/><circle cx="12" cy="-52" r="8" fill="#e4506a"/><circle cx="26" cy="-22" r="6" fill="#d8344f"/></g>`;
}

/** A wall of old blue tiles, one of them lost, with a branch's shadow across; drawn 500 × 500. */
export function tiles(): string {
  const size = 125;
  const tile = `<path fill="#f3efe2" d="M0 0h125v125H0z"/><g fill="none" stroke="#24508c"><circle cx="0" cy="0" r="54" stroke-width="7"/><circle cx="125" cy="0" r="54" stroke-width="7"/><circle cx="0" cy="125" r="54" stroke-width="7"/><circle cx="125" cy="125" r="54" stroke-width="7"/><g stroke-width="2" stroke="#5b86b8"><circle cx="0" cy="0" r="44"/><circle cx="125" cy="0" r="44"/><circle cx="0" cy="125" r="44"/><circle cx="125" cy="125" r="44"/></g></g><g fill="#d9a63a"><path d="M62.500 26 72 53l27 9.500-27 9.500-9.500 27-9.500-27-27-9.500L53 53z"/></g><g fill="#2f63a3">${repeat(4, (n) => `<path transform="rotate(${n * 90 + 45} 62.500 62.500)" d="M62.500 20c11 12 9 24 0 32-9-8-11-20 0-32z"/><path transform="rotate(${n * 90} 0 0) translate(0 0)" d="M0 0h0z"/>`)}<circle cx="62.500" cy="62.500" r="7"/></g>${[
    [0, 0],
    [125, 0],
    [0, 125],
    [125, 125],
  ]
    .map(
      ([x, y]) =>
        `<circle cx="${x}" cy="${y}" r="26" fill="#2f63a3"/><circle cx="${x}" cy="${y}" r="14" fill="#f3efe2"/><circle cx="${x}" cy="${y}" r="7" fill="#d9a63a"/>`,
    )
    .join("")}`;
  const cells = repeat(25, (n) => {
    const [x, y] = [(n % 5) * size - 30, Math.floor(n / 5) * size - 40];
    if (n === 13)
      return `<g transform="translate(${x} ${y})"><path fill="#b79f83" d="M0 0h125v125H0z"/><path fill="#8d7459" d="M0 0h125v8L10 12v113H0z"/>${repeat(12, (line) => `<path d="M12 ${18 + line * 9}q50 ${line % 2 ? 5 : -5} 108 0" stroke="#9d856a" stroke-width="2.500" fill="none"/>`)}<path fill="#f3efe2" d="M125 125H78l12-20 20-6 15-24z"/><path fill="#24508c" d="M125 98a27 27 0 0 0-27 27h-9a36 36 0 0 1 36-36z"/></g>`;
    const wear = scatter(n + 9);
    return `<g transform="translate(${x} ${y})"><g clip-path="url(#one)">${tile}</g><path fill="${wear > 0.5 ? "#2c4a6e" : "#d9b98a"}" opacity="${round(wear * 0.16)}" d="M0 0h125v125H0z"/>${wear > 0.62 ? `<path d="M${round(wear * 90)} 0l-12 44 16 30-8 51" stroke="#6d6a62" stroke-width="1" fill="none" opacity=".7"/>` : ""}<path d="M0 0h125v125H0z" fill="none" stroke="#a89f8a" stroke-width="2.500"/><path d="M2 123V2h121" fill="none" stroke="#fff" stroke-width="1.500" opacity=".7"/></g>`;
  });
  const leaf = (x: number, y: number, turn: number, long: number) =>
    `<path transform="translate(${x} ${y}) rotate(${turn})" d="M0 0c${long * 0.2}-${long * 0.24} ${long * 0.7}-${long * 0.22} ${long} 0-${long * 0.3} ${long * 0.22}-${long * 0.8} ${long * 0.24}-${long} 0z"/>`;
  return `<defs><clipPath id="one"><path d="M0 0h125v125H0z"/></clipPath>${blur("soft", 3.5)}${linear(
    "light",
    [
      ["#fff2cf", 0, 0.3],
      ["#fff2cf", 0.5, 0],
      ["#1c2b4a", 1, 0.34],
    ],
    [0, 0, 1, 1],
  )}</defs>${cells}<path fill="url(#light)" d="M0 0h500v500H0z"/><g fill="#1c2b4a" opacity=".42" filter="url(#soft)"><path d="M520 60C420 130 330 230 300 380l-6-2C322 224 412 116 516 46z"/>${leaf(476, 92, -150, 92)}${leaf(440, 124, 74, 96)}${leaf(404, 160, -164, 104)}${leaf(372, 200, 56, 98)}${leaf(346, 242, -172, 100)}${leaf(324, 290, 44, 92)}${leaf(308, 336, 178, 84)}${leaf(298, 376, 96, 82)}</g>`;
}

/** Custard tarts and a small coffee on a marble table, from above; drawn 600 × 400. */
export function tarts(): string {
  const tart = (x: number, y: number, seed: number) =>
    `<g transform="translate(${x} ${y}) rotate(${seed * 40})"><ellipse cx="6" cy="8" rx="55" ry="54" fill="#5d4a3a" opacity=".35" filter="url(#soft)"/><path fill="#c98a3c" d="M52 0${repeat(
      24,
      (n) => {
        const turn = ((n + 1) * Math.PI) / 12;
        const out = n % 2 ? 53 : 49;
        return `L${round(Math.cos(turn) * out)} ${round(Math.sin(turn) * out)}`;
      },
    )}z"/><g fill="none" stroke="#8f5620"><circle r="48" stroke-width="1.500"/><circle r="45" stroke-width="1"/></g><circle r="42" fill="#e9b565"/><circle r="40" fill="url(#custard)"/><g fill="#5a2b12" filter="url(#burn)">${repeat(
      9,
      (n) => {
        const turn = scatter(seed * 9 + n) * 6.28;
        const out = scatter(seed * 9 + n + 30) * 30;
        return `<ellipse cx="${round(Math.cos(turn) * out)}" cy="${round(Math.sin(turn) * out)}" rx="${round(4 + scatter(seed + n + 60) * 10)}" ry="${round(3 + scatter(seed + n + 90) * 6)}" opacity="${round(0.45 + scatter(seed + n) * 0.5)}"/>`;
      },
    )}</g><path d="M-28-16c8-14 20-18 30-18" fill="none" stroke="#fff8d8" stroke-width="4" stroke-linecap="round" opacity=".7"/></g>`;
  return `<defs>${radial("custard", ["#ffe07a", "#f7c23c", "#e29a24"])}${blur("soft", 7)}${blur("burn", 1.8)}${linear("marble", ["#ece9e4", "#cfcbc6"], [0, 0, 1, 1])}${radial("coffee", ["#3a1d10", "#4f2a16", "#8a5328"])}</defs><path fill="url(#marble)" d="M-10-10h620v420H-10z"/><g fill="none" stroke="#a9a6a4" opacity=".55" filter="url(#burn)"><path d="M-10 90c90 30 130-40 220-10s120 90 220 40 130-20 190-60" stroke-width="4"/><path d="M60 410c30-90 120-90 160-170s130-60 170-140 90-50 130-110" stroke-width="2.500"/><path d="M380 410c30-60 90-50 110-110s60-40 110-80" stroke-width="5"/></g>
<ellipse cx="236" cy="222" rx="176" ry="172" fill="#5d5650" opacity=".38" filter="url(#soft)"/><circle cx="226" cy="208" r="170" fill="#fbfaf6"/><circle cx="226" cy="208" r="164" fill="none" stroke="#2f63a3" stroke-width="3"/><circle cx="226" cy="208" r="156" fill="none" stroke="#2f63a3" stroke-width="1"/><circle cx="226" cy="208" r="118" fill="#efede8"/><circle cx="222" cy="204" r="116" fill="#f8f6f2"/>
${tart(178, 156, 1)}${tart(290, 190, 2)}${tart(196, 270, 3)}<g fill="#b9772e">${repeat(24, (n) => `<circle cx="${round(250 + scatter(n + 5) * 90)}" cy="${round(246 + scatter(n + 55) * 80)}" r="${round(0.8 + scatter(n + 105) * 2.4)}"/>`)}</g>
<ellipse cx="496" cy="140" rx="98" ry="94" fill="#5d5650" opacity=".4" filter="url(#soft)"/><circle cx="486" cy="128" r="92" fill="#fbfaf6"/><circle cx="486" cy="128" r="60" fill="#e9e6e0"/><path fill="none" stroke="#f3f1ec" stroke-width="13" d="M526 158c34 6 38 44 6 38"/><circle cx="482" cy="122" r="52" fill="#fdfcf9"/><circle cx="482" cy="122" r="44" fill="#d9d2c8"/><circle cx="483" cy="124" r="41" fill="url(#coffee)"/><path d="M452 112c8-18 22-22 34-22" stroke="#e0ab6c" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"/><path fill="#c5c6c8" d="M420 216c-14 10-12 24 2 22s18-22 8-26l62-90 4 3z"/><path fill="#fff" d="M428 212l62-90 2 1-62 90z"/>
<path fill="#fffaf0" d="M452 292l112-20 16 96-112 20z"/><path d="M466 306l84-15M469 322l84-15M472 338l56-10" stroke="#8b8a8c" stroke-width="2"/><path fill="#5d5650" opacity=".25" d="M468 388l112-20 4 5-114 21z"/>`;
}
