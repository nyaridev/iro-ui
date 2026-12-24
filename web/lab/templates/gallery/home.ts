// The gallery's photos taken at home and on the allotment: a cat at a wet window, a birthday cake in the dark, a bowl of
// tomatoes and a sunflower.

// ── Dependencies ──────────────────────────
import { blur, linear, radial, repeat, round, scatter } from "./draw";

// ── Public API ────────────────────────────
/** A cat on the sill, watching the rain; drawn 600 × 400. */
export function cat(): string {
  const drops = repeat(120, (n) => {
    const x = 60 + scatter(n + 11) * 480;
    const y = scatter(n + 211) * 300;
    const r = 1.2 + scatter(n + 411) ** 3 * 5;
    return `<g transform="translate(${round(x)} ${round(y)})">${n % 11 === 0 ? `<path d="M0 0v${round(-30 - scatter(n) * 70)}" stroke="#e6eef2" stroke-width="${round(r * 0.8)}" opacity=".22" stroke-linecap="round"/>` : ""}<ellipse rx="${round(r)}" ry="${round(r * 1.2)}" fill="#24333f" opacity=".5"/><ellipse cy="${round(r * 0.35)}" rx="${round(r * 0.8)}" ry="${round(r * 0.7)}" fill="#dfeaf0" opacity=".75"/></g>`;
  });
  const lights = [
    [120, 236, 26, "#ffb45e"],
    [178, 250, 20, "#ff7a4d"],
    [236, 226, 30, "#ffd28a"],
    [430, 244, 24, "#ffb45e"],
    [488, 222, 32, "#9cc7e6"],
    [318, 256, 18, "#7fd0a4"],
    [90, 180, 18, "#ffe2b0"],
  ] as const;
  return `<defs>${linear("out", ["#4d6377", "#7f909a", "#6b6f74"])}${blur("far", 10)}${blur("bokeh", 1.2)}${linear("sill", ["#efe6d8", "#c2b29c"])}${linear("fur", ["#d98a3e", "#a85a22"])}${radial(
    "rim",
    [
      ["#fff", 0.7, 0],
      ["#dfeaf2", 1, 0.5],
    ],
  )}</defs><path fill="#d8cdbd" d="M-10-10h620v420H-10z"/><path fill="url(#out)" d="M50-10h500v322H50z"/><g filter="url(#far)"><path fill="#3f505c" d="M40 312V150h70v-40h70v70h60v-90h90v110h60v-60h80v90h90v82z"/><path fill="#55606a" d="M40 312V230c140-24 340-10 520-4v86z"/></g><g filter="url(#bokeh)">${lights.map(([x, y, r, color]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}" opacity=".55"/><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${color}" stroke-width="2" opacity=".5"/>`).join("")}</g>${drops}
<path fill="#f3ece1" d="M30-10h22v324H30zM548-10h22v324h-22zM292-10h16v324h-16z"/><path fill="#b7a892" d="M50-10h5v322h-5zM307-10h5v322h-5zM30 306h540v8H30z"/><path fill="url(#sill)" d="M-10 312h620v52H-10z"/><path fill="#a08e76" d="M-10 360h620v8H-10z"/><path fill="#cfc2af" d="M-10 368h620v42H-10z"/>
<path fill="#6d5a44" opacity=".4" d="M196 330c60-14 190-14 236 4-30 14-200 16-236-4z"/>
<path fill="url(#fur)" d="M262 334c-22-6-30-60-12-110 8-24 20-40 24-58-8-22-6-48 2-60l18 22c10-4 22-4 32 0l18-22c10 14 10 40 2 60 8 20 26 38 34 66 14 50 4 96-18 102z"/><path fill="#7c3f18" opacity=".55" d="M300 132c6 10 14 10 20 0l-4 26h-12zM262 214c26 8 60 8 96-2l4 12c-32 12-74 12-104 2zM252 248c30 12 84 12 122-2l3 13c-38 16-94 16-127 2zM250 284c36 12 92 12 128 0v13c-38 12-94 12-127 0z"/><path fill="#f7d9b4" opacity=".55" d="M276 106c-8 12-10 38-2 60-4 18-16 34-24 58-8 24-10 50-6 72-6-24-6-50 2-76 8-24 20-38 24-56-8-20-6-44 2-58z"/><path fill="#8f4a1e" d="M280 116l12 14-14 8c-2-8-1-16 2-22zM340 116l-12 14 14 8c2-8 1-16-2-22z"/><path fill="none" stroke="url(#fur)" stroke-width="19" stroke-linecap="round" d="M366 324c40 10 84 4 92-20 4-14-8-24-18-16"/><path fill="none" stroke="#7c3f18" stroke-width="19" stroke-dasharray="7 15" opacity=".5" d="M366 324c40 10 84 4 92-20 4-14-8-24-18-16"/>
<g><path fill="#c96a46" d="M98 262h74l-9 66h-56z"/><path fill="#a14f31" d="M94 256h82v14H94zM150 270h20l-7 58h-20z"/><g fill="#3f6e4a"><path d="M134 258c-40-20-54-60-46-86 22 14 40 42 46 86z"/><path d="M134 258c-8-46 4-90 30-108 10 34 0 74-30 108z"/><path fill="#5a8d5c" d="M134 258c-20-34-22-76-6-104 16 22 20 66 6 104z"/><path fill="#5a8d5c" d="M134 258c18-34 46-48 66-44-8 26-34 42-66 44z"/><path d="M134 258c-26-6-50-4-62 10 20 12 46 6 62-10z"/></g></g>
<path fill="#355f86" d="M478 330V288h48v42c0 5-4 8-9 8h-30c-5 0-9-3-9-8z"/><path d="M526 296c20-2 20 26 0 26" fill="none" stroke="#355f86" stroke-width="7"/><ellipse cx="502" cy="288" rx="24" ry="6" fill="#4a2f1f"/><ellipse cx="502" cy="288" rx="24" ry="6" fill="none" stroke="#7fa4c4" stroke-width="2"/><path d="M494 280c-8-14 8-20 0-36M508 280c-8-12 8-18 2-30" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".22" filter="url(#bokeh)"/>`;
}

/** A cake with its candles lit, the only light in the room; drawn 500 × 500. */
export function cake(): string {
  const candles = [168, 200, 232, 264, 296, 328];
  /** The front of the cake's top edge at x. */
  const edge = (x: number) => round(232 + 38 * Math.sqrt(Math.max(0, 1 - ((x - 250) / 140) ** 2)));
  const icing = `M110 232${repeat(14, (n) => {
    const x = 110 + n * 20;
    const down = round(edge(x + 10) + 16 + scatter(n + 3) * 34);
    return `C${x} ${down} ${x + 20} ${down} ${x + 20} ${edge(x + 20) + 6}`;
  })}V232A140 38 0 0 1 110 232z`;
  const candle = (x: number, n: number) => {
    const y = 218 + (n % 2) * 16;
    const colors = ["#e8788a", "#f2c14e", "#7fb7a8"];
    return `<path fill="${colors[n % 3]}" d="M${x} ${y - 56}h8v60h-8z"/><path fill="#fff" opacity=".4" d="M${x} ${y - 56}h2.500v60H${x}z"/><path d="M${x + 4} ${y - 56}v-6" stroke="#2a1712" stroke-width="1.500"/><circle cx="${x + 4}" cy="${y - 74}" r="46" fill="url(#flame)"/><path fill="#ffb13d" d="M${x + 4} ${y - 100}c9 14 10 22 8 30-2 9-14 9-16 0-2-8 1-16 8-30z"/><path fill="#fff6d0" d="M${x + 4} ${y - 86}c5 8 5 13 4 18-1 5-7 5-8 0-1-5 0-10 4-18z"/>`;
  };
  return `<defs>${radial("room", ["#7a3d1c", "#3a1a12", "#120808"])}${radial("flame", [
    ["#ffdf94", 0, 0.75],
    ["#ffb04a", 0.4, 0.25],
    ["#ffb04a", 1, 0],
  ])}${linear("side", ["#f9e2c4", "#d99a62", "#7c4424"])}${linear(
    "shade",
    [
      ["#1a0a06", 0, 0.7],
      ["#1a0a06", 0.4, 0],
      ["#1a0a06", 1, 0.75],
    ],
    [0, 0, 1, 0],
  )}${blur("far", 12)}${blur("soft", 6)}</defs><path fill="url(#room)" d="M0 0h500v500H0z"/><g filter="url(#far)"><circle cx="60" cy="120" r="20" fill="#e8913a" opacity=".45"/><circle cx="430" cy="90" r="24" fill="#c9552e" opacity=".4"/><circle cx="392" cy="168" r="14" fill="#f0c15a" opacity=".35"/><path fill="#a8602e" opacity=".55" d="M26 330c-10-90 20-130 60-130s60 50 50 130zM372 330c-10-80 16-120 52-120s62 44 56 120z"/><circle cx="84" cy="170" r="36" fill="#d08a54" opacity=".75"/><circle cx="426" cy="178" r="33" fill="#c77e4a" opacity=".7"/></g>
<path fill="#4a2413" d="M-10 380c160-24 360-24 520 0v130H-10z"/><ellipse cx="250" cy="392" rx="220" ry="42" fill="#e59a4a" opacity=".35" filter="url(#soft)"/><ellipse cx="250" cy="388" rx="182" ry="34" fill="#f3e6d4"/><ellipse cx="250" cy="383" rx="182" ry="34" fill="#c9a886"/><ellipse cx="250" cy="382" rx="166" ry="28" fill="#8d5c3a"/>
<path fill="url(#side)" d="M110 232v138c0 44 280 44 280 0V232z"/><path fill="#8c2f2a" d="M110 292c20 40 260 40 280 0v16c-20 40-260 40-280 0z"/><path fill="url(#shade)" d="M110 232v138c0 44 280 44 280 0V232z"/><ellipse cx="250" cy="232" rx="140" ry="38" fill="#fff0d2"/><ellipse cx="250" cy="232" rx="126" ry="31" fill="#ffe7bd"/><path fill="#fff0d2" d="${icing}"/><path fill="url(#shade)" opacity=".7" d="${icing}"/>
${[
  [140, 244],
  [186, 256],
  [250, 262],
  [312, 256],
  [360, 244],
]
  .map(
    ([x, y]) =>
      `<circle cx="${x}" cy="${y - 6}" r="11" fill="#a3222e"/><circle cx="${x - 3}" cy="${y - 10}" r="3.500" fill="#ffb9a8" opacity=".8"/><path d="M${x} ${y - 16}c2-10 8-14 14-15" stroke="#5a3a1c" stroke-width="1.500" fill="none"/>`,
  )
  .join("")}${candles.map(candle).join("")}`;
}

/** The first tomatoes in an enamel bowl, from above; drawn 500 × 500. */
export function tomatoes(): string {
  const tomato = (x: number, y: number, r: number, kind: "red" | "gold" | "dark", turn: number) => {
    const [skin, deep] = { red: ["#e2422b", "#93190f"], gold: ["#f5b02e", "#bf6a10"], dark: ["#7c3535", "#3a1518"] }[
      kind
    ];
    return `<g transform="translate(${x} ${y})"><ellipse cx="${r * 0.12}" cy="${r * 0.2}" rx="${r * 1.04}" ry="${r}" fill="#1f0f0c" opacity=".45"/><circle r="${r}" fill="${deep}"/><circle cx="${-r * 0.07}" cy="${-r * 0.09}" r="${r * 0.9}" fill="${skin}"/><circle cx="${-r * 0.2}" cy="${-r * 0.24}" r="${r * 0.62}" fill="#fff" opacity=".1"/><path d="M${-r * 0.62} ${-r * 0.3}c${r * 0.08}-${r * 0.24} ${r * 0.24}-${r * 0.36} ${r * 0.42}-${r * 0.42}" stroke="#fff" stroke-width="${r * 0.13}" stroke-linecap="round" fill="none" opacity=".75"/><g transform="translate(${r * 0.1} ${r * 0.06}) rotate(${turn})">${repeat(5, (n) => `<path transform="rotate(${n * 72})" fill="${n % 2 ? "#3f7a34" : "#2c5c28"}" d="M0 0c${r * 0.12}-${r * 0.14} ${r * 0.1}-${r * 0.36} ${r * 0.02}-${r * 0.52}-${r * 0.14} ${r * 0.14}-${r * 0.16} ${r * 0.36}-${r * 0.02} ${r * 0.52}z"/>`)}<circle r="${r * 0.08}" fill="#6d8f3e"/></g></g>`;
  };
  return `<defs>${linear("wood", ["#b58255", "#94623c"], [0, 0, 1, 1])}${blur("soft", 9)}${radial("bowl", ["#dfe5e4", "#f4f5f0", "#cdd6d8"])}</defs><path fill="url(#wood)" d="M0 0h500v500H0z"/>${repeat(5, (n) => `<path d="M0 ${n * 104 + 2}h500" stroke="#5c3a22" stroke-width="4"/><path fill="${n % 2 ? "#a5744a" : "#8a5a36"}" opacity=".3" d="M0 ${n * 104 + 4}h500v100H0z"/>${repeat(6, (line) => `<path d="M0 ${n * 104 + 16 + line * 15}c120 ${round((scatter(n * 9 + line) - 0.5) * 26)} 300 ${round((scatter(n * 9 + line + 60) - 0.5) * 26)} 500 0" stroke="#6d4528" stroke-width="1.200" fill="none" opacity=".5"/>`)}`)}
<path fill="#f2efe6" d="M300-10 520 110v260L392-10z"/><path fill="#3f6b8f" d="M332-10 520 150v18L318-10zM362-10l158 208v16L350-10z"/>
<ellipse cx="256" cy="280" rx="212" ry="204" fill="#2c180e" opacity=".5" filter="url(#soft)"/><circle cx="240" cy="258" r="200" fill="#274a72"/><circle cx="239" cy="256" r="195" fill="#fbfaf4"/><circle cx="240" cy="258" r="180" fill="url(#bowl)"/><path fill="#7d8c94" opacity=".45" d="M240 78a180 180 0 0 0-166 250 190 190 0 0 1 180-222c60-2 110 24 146 66A180 180 0 0 0 240 78z"/>
${tomato(156, 176, 58, "red", 10)}${tomato(268, 146, 52, "gold", 50)}${tomato(356, 214, 54, "red", 90)}${tomato(116, 288, 48, "dark", 20)}${tomato(224, 268, 66, "red", 64)}${tomato(334, 322, 60, "dark", 12)}${tomato(198, 378, 50, "gold", 30)}${tomato(280, 392, 34, "red", 80)}${tomato(396, 292, 26, "gold", 4)}${tomato(316, 246, 28, "gold", 44)}${tomato(148, 342, 24, "red", 22)}
<g fill="#4c8a42"><path d="M40 60c36-30 74-20 84 8-34 16-66 12-84-8z"/><path fill="#3a7034" d="M96 30c6-32 34-40 54-26-4 28-28 38-54 26z"/><path d="M40 60c30-2 60 2 84 8M96 30c18-10 36-18 54-26" stroke="#a9cc8c" stroke-width="1.500" fill="none"/></g>${tomato(438, 442, 36, "red", 36)}`;
}

/** A sunflower against the sky, close; drawn 400 × 600. */
export function sunflower(): string {
  const petals = (count: number, inner: number, outer: number, colors: string[], turn: number, seed: number) =>
    repeat(count, (n) => {
      const long = outer * (0.88 + scatter(seed + n) * 0.22);
      const wide = outer * 0.13;
      return `<path transform="rotate(${round((n * 360) / count + turn + (scatter(seed + n + 40) - 0.5) * 7)})" fill="${colors[n % colors.length]}" d="M0 ${-inner}c${wide}-${(long - inner) * 0.3} ${wide * 0.9}-${(long - inner) * 0.75} 0-${long - inner}-${wide * 0.9} ${(long - inner) * 0.25}-${wide} ${(long - inner) * 0.7} 0 ${long - inner}z"/>`;
    });
  const seeds = repeat(300, (n) => {
    const turn = n * 2.399963;
    const out = Math.sqrt(n / 300) * 76;
    return `<ellipse cx="${round(Math.cos(turn) * out)}" cy="${round(Math.sin(turn) * out)}" rx="${round(1.6 + (out / 76) * 1.7)}" ry="${round(1.2 + (out / 76) * 1.1)}" transform="rotate(${Math.round((turn * 180) / Math.PI) % 360} ${round(Math.cos(turn) * out)} ${round(Math.sin(turn) * out)})" fill="${out < 26 ? "#8a9a3a" : out > 62 ? "#c98a24" : n % 3 ? "#4a2814" : "#7a4a20"}"/>`;
  });
  return `<defs>${linear("sky", ["#3f8fcf", "#a9d2e8", "#e6edd6"])}${blur("far", 8)}${blur("soft", 3)}${radial("disc", ["#5a5a20", "#3a1f10", "#2a140a"])}</defs><path fill="url(#sky)" d="M-10-10h420v620H-10z"/><g filter="url(#far)"><path fill="#fff" opacity=".7" d="M-20 150c40-30 90-20 110 0 40-16 70 0 80 20H-20z"/><path fill="#6f9a45" d="M-20 440c140-24 300-20 440-6v190H-20z"/>${repeat(22, (n) => `<circle cx="${round(scatter(n + 7) * 400)}" cy="${round(438 + scatter(n + 70) * 60)}" r="${round(7 + scatter(n + 140) * 9)}" fill="#f0b81f"/>`)}</g>
<path d="M206 300c14 90 4 190-14 320" stroke="#55803a" stroke-width="17" fill="none"/><path d="M202 300c14 90 4 190-14 320" stroke="#86ad57" stroke-width="5" fill="none"/><path fill="#4d8238" d="M206 452c50-60 130-70 190-34-30 66-120 92-190 34z"/><path fill="#6ea04b" d="M206 452c50-60 130-70 190-34-60-6-130 2-190 34z"/><path fill="#3f7230" d="M204 520c-60-50-130-46-180-4 40 54 120 66 180 4z"/><path d="M204 520c-60-10-120-14-180-4M206 452c60-26 130-38 190-34" stroke="#a9cc7c" stroke-width="2" fill="none"/>
<g transform="translate(204 232) rotate(-8) scale(1 .96)">${petals(12, 60, 176, ["#5d8f3f", "#4a7a34"], 10, 90)}${petals(24, 60, 184, ["#d98a10", "#e79d18", "#cf7d0c"], 0, 3)}${petals(24, 60, 164, ["#fbc52a", "#f6b41c", "#ffd34a"], 7.5, 20)}<circle cx="4" cy="6" r="86" fill="#6b3a10" opacity=".45" filter="url(#soft)"/><circle r="82" fill="url(#disc)"/>${seeds}</g>
<g transform="translate(262 190) rotate(28)"><ellipse rx="17" ry="9" fill="#d9921c"/><path d="M-6-9v18M2-9v18M9-7v14" stroke="#2a160c" stroke-width="3.500"/><circle cx="-18" r="6" fill="#2a160c"/><path fill="#eef4f6" opacity=".75" d="M-4-7c-4-22 14-26 18-16 2 8-8 14-18 16zM-4 7c-4 22 14 26 18 16 2-8-8-14-18-16z"/></g>`;
}
