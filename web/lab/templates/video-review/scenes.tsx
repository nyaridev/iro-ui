// The film's shots, drawn 960 × 432. Each is a picture of a moment, `t` (0 at the shot's first frame, 1 at its last) and
// `s` (the seconds into it), so scrubbing moves the light, the people and the camera. Their colors are the film's own.

// ── Dependencies ──────────────────────────
import type { ReactNode } from "react";
import { round, scatter } from "../gallery/draw";
import type { Scene } from "./film";

// ── Types ─────────────────────────────────
interface Moment {
  t: number;
  s: number;
  /** A gradient's own id in this frame. */
  id: (name: string) => string;
  /** The same as a paint: `url(#…)`. */
  paint: (name: string) => string;
}

// ── Private helpers ───────────────────────
const times = (count: number, draw: (n: number) => ReactNode) => Array.from({ length: count }, (_, n) => draw(n));
const between = (from: number, to: number, at: number) => from + (to - from) * Math.min(Math.max(at, 0), 1);
/** Slow at both ends. */
const eased = (at: number) => {
  const x = Math.min(Math.max(at, 0), 1);
  return x * x * (3 - 2 * x);
};

function Fade({ id, stops, line = [0, 0, 0, 1] }: { id: string; stops: [string, number, number?][]; line?: number[] }) {
  return (
    <linearGradient id={id} x1={line[0]} y1={line[1]} x2={line[2]} y2={line[3]}>
      {stops.map(([color, at, opacity]) => (
        <stop key={at} offset={at} stopColor={color} stopOpacity={opacity} />
      ))}
    </linearGradient>
  );
}

function Glow({ id, color, strength = 0.7 }: { id: string; color: string; strength?: number }) {
  return (
    <radialGradient id={id}>
      <stop stopColor={color} stopOpacity={strength} />
      <stop offset="1" stopColor={color} stopOpacity="0" />
    </radialGradient>
  );
}

function Loaf({ x, y, size = 1, dark = false }: { x: number; y: number; size?: number; dark?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`}>
      <path fill={dark ? "#7a3f1a" : "#a55a24"} d="M-46 0c-6-34 18-46 46-46S52-34 46 0c-8 8-84 8-92 0z" />
      <path fill={dark ? "#a4602b" : "#d08a42"} d="M-40-10c0-24 18-32 40-32s40 8 40 32c-18-12-60-12-80 0z" />
      <path
        d="M-22-36l8 24M-2-40l6 26M18-36l4 22"
        stroke={dark ? "#d79a5c" : "#f2cf94"}
        strokeWidth="5"
        strokeLinecap="round"
      />
    </g>
  );
}

// ── Shots ─────────────────────────────────
/** A bakery's window comes on in a dark street, and someone crosses behind it. */
function street({ t, s, id, paint }: Moment) {
  // A tube light: it catches, drops, then stays.
  const lit = s < 2 ? 0 : s < 2.2 ? 0.7 : s < 2.5 ? 0.15 : 1;
  const zoom = 1 + eased(t) * 0.2;
  const walker = between(300, 610, (s - 3.4) / 5);
  return (
    <>
      <defs>
        <Fade
          id={id("sky")}
          stops={[
            ["#0d1730", 0],
            ["#27406a", 1],
          ]}
        />
        <Fade
          id={id("road")}
          stops={[
            ["#1b2947", 0],
            ["#0a1020", 1],
          ]}
        />
        <Fade
          id={id("room")}
          stops={[
            ["#ffe2a0", 0],
            ["#f3a94e", 1],
          ]}
        />
        <Fade
          id={id("wet")}
          stops={[
            ["#f6b45c", 0, 0.55],
            ["#f6b45c", 1, 0],
          ]}
        />
        <Glow id={id("spill")} color="#ffc56e" />
      </defs>
      <g transform={`translate(${470 * (1 - zoom)} ${250 * (1 - zoom)}) scale(${zoom})`}>
        <path fill={paint("sky")} d="M-20-20h1000v340H-20z" />
        <path fill="#1a2a4a" d="M-20 320V70h90l30-30 40 30h70v250zM960 320V40H810l-30 40h-60v240z" />
        <path fill="#121e38" d="M-20 320V130h160v190zM980 320V110H840v210z" />
        <path fill="#22355a" d="M250 326V62h430v264z" />
        <path fill="#16233f" d="M238 62h454v-14H238zM250 176h430v12H250z" />
        {times(5, (n) => (
          <g key={n}>
            <path fill="#0f1a31" d={`M${282 + n * 80} 88h44v68h-44z`} />
            <path fill="#2f4872" d={`M${276 + n * 80} 156h56v6h-56z`} />
          </g>
        ))}
        <circle cx="430" cy="258" r="250" fill={paint("spill")} opacity={lit * 0.7} />
        <path fill="#0a1326" d="M284 200h270v112H284zM580 200h62v126h-62z" />
        <g opacity={lit}>
          <path fill={paint("room")} d="M290 206h258v100H290zM586 206h50v66h-50z" />
          <path stroke="#8a4a1e" strokeWidth="4" d="M290 240h258M290 272h258" />
          {times(13, (n) => (
            <Loaf key={n} x={306 + n * 19} y={n % 2 ? 239 : 271} size={0.2} />
          ))}
          <g transform={`translate(${walker} 306)`} fill="#5a2f1b">
            <path d="M-20 0c0-46 6-58 20-58S20-46 20 0z" />
            <circle cy="-68" r="12" />
            <path fill="#f7ead2" d="M-13-74c-6-16 32-16 26 0z" />
          </g>
          <path fill={paint("wet")} d="M290 330h258l40 110H250z" />
        </g>
        <path stroke="#0f1a31" strokeWidth="6" d="M284 200h270v112H284zM374 200v112M464 200v112" fill="none" />
        <path fill="#7f2f2a" d="M270 176h300l14 26H256z" />
        <path
          fill="#e9d5b0"
          opacity=".85"
          d="M310 176h30l4 26h-34zM380 176h30v26h-32zM440 176h30l4 26h-32zM510 176h30l8 26h-32z"
        />
        <path fill={paint("road")} d="M-20 320h1000v130H-20z" opacity={1 - lit * 0.35} />
        <path fill="#2c3f63" d="M-20 318h1000v8H-20z" />
        <g stroke="#4a6490" strokeWidth="2" opacity=".5">
          {times(44, (n) => (
            <path
              key={n}
              d={`M${round(scatter(n + 5) * 960)} ${round(336 + scatter(n + 60) * 96)}h${round(10 + scatter(n + 90) * 26)}`}
            />
          ))}
        </g>
      </g>
      <g stroke="#b9cdf0" strokeWidth="1.500" opacity=".35">
        {times(60, (n) => {
          const y = ((scatter(n + 30) + s * 1.4) % 1) * 480 - 30;
          return <path key={n} d={`M${round(scatter(n + 200) * 980 - y * 0.08)} ${round(y)}l-3 22`} />;
        })}
      </g>
    </>
  );
}

/** Two hands press and turn the dough, seen from above. */
function hands({ s, id, paint }: Moment) {
  const press = (Math.sin(s * 2.6) + 1) / 2;
  const reach = press * 34;
  const hand = (side: 1 | -1) => (
    <g transform={`translate(${480 + side * (112 - press * 16)} ${268 - reach}) scale(${side} 1) rotate(-14)`}>
      <path fill="#f0ece4" d="M6 110l98-6 60 160H10z" />
      <path fill="#d9d3c8" d="M4 108l100-8 8 26-104 8z" />
      <path fill="#b97a55" d="M18 112C6 70-2 40-8 12c-4-20 6-34 26-34 30-2 58 6 66 34 6 28 8 62 14 94z" />
      {times(4, (n) => (
        <rect
          key={n}
          x={-12 + n * 19}
          y={-74 + Math.abs(n - 1.4) * 11}
          width="19"
          height="72"
          rx="9.500"
          fill={n % 2 ? "#b97a55" : "#c28660"}
        />
      ))}
      <path fill="#a96c49" d="M-6 40c-26-12-44-30-48-48-2-12 12-16 20-6 12 16 26 26 42 32z" />
      <path d="M-4-12v24M15-16v26M34-14v24" stroke="#98593a" strokeWidth="2" opacity=".6" />
    </g>
  );
  return (
    <>
      <defs>
        <Fade
          id={id("table")}
          stops={[
            ["#4a3022", 0],
            ["#2c1a12", 1],
          ]}
          line={[0, 0, 1, 1]}
        />
        <Glow id={id("lamp")} color="#ffe2b0" strength={0.4} />
        <Fade
          id={id("dough")}
          stops={[
            ["#fbeed2", 0],
            ["#d9bb8c", 1],
          ]}
        />
      </defs>
      <path fill={paint("table")} d="M0 0h960v432H0z" />
      {times(5, (n) => (
        <path key={n} d={`M0 ${n * 92 + 40}h960`} stroke="#1f120c" strokeWidth="4" opacity=".7" />
      ))}
      <ellipse cx="470" cy="180" rx="430" ry="250" fill={paint("lamp")} />
      <g fill="#f7efe0">
        <path
          opacity=".5"
          d="M210 120c80-80 330-110 470-40 110 60 110 220 10 280-140 70-380 60-470-20-70-70-70-160-10-220z"
        />
        {times(120, (n) => (
          <circle
            key={n}
            cx={round(480 + Math.cos(n * 2.4) * (200 + scatter(n) * 200))}
            cy={round(214 + Math.sin(n * 2.4) * (110 + scatter(n + 50) * 110))}
            r={round(1 + scatter(n + 90) * 4)}
            opacity={round(0.3 + scatter(n + 130) * 0.6)}
          />
        ))}
      </g>
      <g transform={`translate(480 190) scale(${round(1 + press * 0.13)} ${round(1.04 - press * 0.12)})`}>
        <ellipse cx="6" cy="16" rx="158" ry="98" fill="#2a170e" opacity=".45" />
        <path fill={paint("dough")} d="M-152 6c-6-64 60-100 146-98S158-54 154 8 86 98 0 98-148 66-152 6z" />
        <path
          d={`M-96 ${-30 + press * 14}c50 30 140 30 190-6M-70 ${36 + press * 8}c40 20 100 18 140-4`}
          fill="none"
          stroke="#c6a26e"
          strokeWidth="6"
          strokeLinecap="round"
          opacity=".7"
        />
      </g>
      {hand(-1)}
      {hand(1)}
    </>
  );
}

/** Loaves go into the oven on a long peel. */
function oven({ t, s, id, paint }: Moment) {
  const slide = eased(t * 1.5) * 414 - eased((t - 0.72) * 4) * 414;
  const left = t > 0.72;
  const flicker = 0.86 + Math.sin(s * 9) * 0.05 + Math.sin(s * 23) * 0.04;
  const loaves = (dark: boolean) => times(3, (n) => <Loaf key={n} x={n * 74} y={0} size={0.72} dark={dark} />);
  return (
    <>
      <defs>
        <Glow id={id("fire")} color="#ff9a3a" strength={0.85} />
        <Fade
          id={id("mouth")}
          stops={[
            ["#3a0f06", 0],
            ["#d2571a", 0.6],
            ["#ffc25a", 1],
          ]}
        />
        <clipPath id={id("arch")}>
          <path d="M150 312V186c0-150 330-150 330 0v126z" />
        </clipPath>
      </defs>
      <path fill="#1a0f0c" d="M0 0h960v432H0z" />
      <g>
        {times(98, (n) => {
          const [row, at] = [Math.floor(n / 14), n % 14];
          return (
            <rect
              key={n}
              x={at * 72 - (row % 2) * 36}
              y={row * 54 - 8}
              width="68"
              height="50"
              rx="3"
              fill={["#38201a", "#42271e", "#2f1a15"][Math.floor(scatter(n) * 3)]}
            />
          );
        })}
      </g>
      <circle cx="315" cy="240" r="400" fill={paint("fire")} opacity={flicker * 0.55} />
      <path fill="#5a3426" d="M116 330V186c0-196 398-196 398 0v144z" />
      <path
        d="M133 330V186c0-172 364-172 364 0v144"
        fill="none"
        stroke="#7d4a34"
        strokeWidth="30"
        strokeDasharray="34 5"
      />
      <g clipPath={paint("arch")}>
        <path fill={paint("mouth")} d="M150 0h340v330H150z" opacity={flicker} />
        {times(9, (n) => {
          const tall = 54 + scatter(n + 4) * 62 + Math.sin(s * (6 + n * 0.7) + n * 2) * 14;
          const sway = Math.sin(s * 4 + n) * 8;
          return (
            <path
              key={n}
              fill={n % 2 ? "#ffd066" : "#ff9a35"}
              opacity="0.8"
              d={`M${148 + n * 38} 316c-14-${round(tall * 0.5)} 14-${round(tall * 0.6)} ${round(18 + sway)}-${round(tall)} 10 ${round(tall * 0.4)} 32 ${round(tall * 0.5)} 18 ${round(tall)}z`}
            />
          );
        })}
        <g transform="translate(206 268)" opacity=".85">
          {loaves(true)}
        </g>
        {left ? <g transform="translate(206 306)">{loaves(false)}</g> : null}
      </g>
      <path fill="#2a1712" d="M100 312h430v26H100z" />
      <g transform={`translate(${620 - slide} 306)`}>
        <path fill="#c08a52" d="M-50-2h270c8 0 14 3 14 7l520 4v10l-520 4c0 5-6 7-14 7H-50c-8-8-8-24 0-32z" />
        {left ? null : loaves(false)}
      </g>
      <g transform={`translate(${860 - slide * 0.32} 0)`}>
        <path fill="#120a0a" d="M-40 432c-10-120-2-230 40-270 40-20 110-10 130 60l20 210z" />
        <circle cx="22" cy="116" r="40" fill="#120a0a" />
        <path fill="#d9c7a8" opacity=".9" d="M-16 100c-14-54 90-66 78-4-20-14-58-10-78 4z" />
        <path d={`M0 210c-50 20-90 60-120 104`} stroke="#120a0a" strokeWidth="38" strokeLinecap="round" fill="none" />
        <path
          d="M-38 300c-4-60 6-110 34-138"
          stroke="#ff9d45"
          strokeWidth="5"
          fill="none"
          opacity={flicker * 0.8}
          strokeLinecap="round"
        />
        <path
          d="M-17 128c-6-14-2-30 6-40"
          stroke="#ffb867"
          strokeWidth="4"
          fill="none"
          opacity={flicker}
          strokeLinecap="round"
        />
      </g>
    </>
  );
}

/** Along the shelves of the cooling rack. */
function rack({ t, s, id, paint }: Moment) {
  const pan = -eased(t) * 220;
  return (
    <>
      <defs>
        <Fade
          id={id("wall")}
          stops={[
            ["#3b4a4c", 0],
            ["#6d6a58", 1],
          ]}
          line={[0, 0, 1, 0]}
        />
        <Glow id={id("sun")} color="#ffd79a" strength={0.55} />
        <filter id={id("soft")} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="9" />
        </filter>
      </defs>
      <path fill={paint("wall")} d="M0 0h960v432H0z" />
      <circle cx="820" cy="80" r="420" fill={paint("sun")} />
      <g transform={`translate(${pan * 0.4} 0)`} opacity=".55" filter={paint("soft")}>
        {times(12, (n) => (
          <Loaf key={n} x={40 + n * 110} y={n % 2 ? 110 : 300} size={0.8} dark />
        ))}
      </g>
      <g transform={`translate(${pan} 0)`}>
        {[128, 262, 398].map((y, row) => (
          <g key={y}>
            <path d={`M-20 ${y + 4}h1240`} stroke="#c9d0cc" strokeWidth="6" />
            <path d={`M-20 ${y + 14}h1240`} stroke="#2c3a3c" strokeWidth="3" opacity=".6" />
            {times(9, (n) => (
              <Loaf
                key={n}
                x={60 + n * 136 + (row % 2) * 40}
                y={y}
                size={1.12 + scatter(n + row * 9) * 0.14}
                dark={scatter(n * 3 + row) > 0.66}
              />
            ))}
          </g>
        ))}
        {[20, 620, 1180].map((x) => (
          <path key={x} d={`M${x}-10v460`} stroke="#dfe4df" strokeWidth="12" />
        ))}
      </g>
      <g fill="none" stroke="#fff" strokeWidth="16" strokeLinecap="round" opacity=".2" filter={paint("soft")}>
        {times(7, (n) => {
          const up = (scatter(n) + s * 0.16) % 1;
          return (
            <path
              key={n}
              opacity={Math.sin(up * Math.PI)}
              d={`M${120 + n * 130 + pan * 0.7} ${round(360 - up * 260)}c-24-30 24-50 0-84s18-44 4-70`}
            />
          );
        })}
      </g>
    </>
  );
}

/** The courier rides through the waking town. */
function bicycle({ t, s, id, paint }: Moment) {
  const far = -s * 26;
  const near = -s * 118;
  const turn = s * 210;
  const pedal = (s * 105 * Math.PI) / 180;
  const wheel = (x: number) => (
    <g transform={`translate(${x} 0) rotate(${round(turn)})`}>
      <circle r="47" fill="none" stroke="#1d1a26" strokeWidth="6" />
      {times(9, (n) => (
        <path key={n} d="M0 0V-45" stroke="#1d1a26" strokeWidth="1.500" transform={`rotate(${n * 40})`} />
      ))}
      <circle r="6" fill="#1d1a26" />
    </g>
  );
  const foot = (at: number) => [Math.cos(at) * 17, 18 + Math.sin(at) * 17];
  const leg = (at: number, color: string) => {
    const [x, y] = foot(at);
    const knee = [x / 2 + 26, y / 2 - 44];
    return (
      <path
        d={`M-22-84L${round(knee[0])} ${round(knee[1])}L${round(x)} ${round(y)}h12`}
        fill="none"
        stroke={color}
        strokeWidth="13"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    );
  };
  return (
    <>
      <defs>
        <Fade
          id={id("sky")}
          stops={[
            ["#4b5590", 0],
            ["#c17d95", 0.55],
            ["#ffc490", 1],
          ]}
        />
        <Glow id={id("lamp")} color="#ffe2a0" />
      </defs>
      <path fill={paint("sky")} d="M0 0h960v432H0z" />
      <circle cx="730" cy={between(330, 262, t)} r="36" fill="#fff0cf" />
      <g transform={`translate(${round(far % 480)} 0)`} fill="#8d6484">
        {times(16, (n) => {
          const x = n * 96;
          const tall = 70 + scatter((n % 5) + 2) * 90;
          return <path key={n} d={`M${x} 330v${-tall}l46-26 46 26v${tall}z`} />;
        })}
      </g>
      <g transform={`translate(${round((near * 0.5) % 640)} 0)`}>
        {times(12, (n) => {
          const kind = n % 4;
          const x = n * 160;
          const tall = [190, 150, 220, 170][kind];
          return (
            <g key={n}>
              <path fill={["#5b4570", "#6d4d70", "#4f3f69", "#64486c"][kind]} d={`M${x} 350v${-tall}h156v${tall}z`} />
              <path fill="#3d3158" d={`M${x - 6} ${350 - tall}l24-34h120l24 34z`} />
              {times(6, (hole) => (
                <path
                  key={hole}
                  fill={scatter(kind * 6 + hole) > 0.7 ? "#ffcf87" : "#3d3158"}
                  d={`M${x + 20 + (hole % 3) * 44} ${368 - tall + Math.floor(hole / 3) * 56}h24v34h-24z`}
                />
              ))}
            </g>
          );
        })}
      </g>
      <path fill="#3a3148" d="M0 346h960v90H0z" />
      <path fill="#5a4a60" d="M0 346h960v12H0z" />
      <g transform={`translate(${round(near % 160)} 0)`} stroke="#6f5c72" strokeWidth="4">
        {times(9, (n) => (
          <path key={n} d={`M${n * 160} 414h76`} />
        ))}
      </g>
      <g transform={`translate(${round(420 + Math.sin(s * 1.3) * 5)} 336)`}>
        <ellipse cx="66" cy="52" rx="140" ry="8" fill="#1d1a26" opacity=".45" />
        <g transform="translate(50 -12)">{leg(pedal + Math.PI, "#2b3558")}</g>
        {wheel(0)}
        {wheel(136)}
        <path
          d="M0 0l38-60h72l26 60M38-60l24 72h-62M110-60l-48 72M34-74h-20M110-60l-8-34h18"
          fill="none"
          stroke="#d2452f"
          strokeWidth="7"
          strokeLinejoin="round"
          strokeLinecap="round"
          transform="translate(0 -4)"
        />
        <g transform="translate(50 -12)">
          {leg(pedal, "#38456e")}
          <path fill="#e8e0d0" d="M-34-86c-2-40 22-78 52-88l18 18-26 74z" />
          <path d="M20-156l40 58" stroke="#e8e0d0" strokeWidth="14" strokeLinecap="round" />
          <path d="M58-100l10 6" stroke="#b9805e" strokeWidth="11" strokeLinecap="round" />
          <circle cx="34" cy="-186" r="19" fill="#b9805e" />
          <path fill="#2a2438" d="M14-190c0-30 44-30 42-4l12 4-14 4c-12-6-28-8-40-4z" />
          <path
            fill="#c9402f"
            d={`M12-170c12 8 24 8 34 0l2 10c-14 8-26 6-38 0zM12-164c-22 ${round(-4 + Math.sin(s * 8) * 5)}-40 4-58 ${round(-6 + Math.sin(s * 8 + 1) * 6)}l2 12c20 6 38 0 56 2z`}
          />
        </g>
        <g transform="translate(150 -66)">
          <path fill="#8a5a30" d="M-32-4h64l-8 40h-48z" />
          <path d="M-30 8h60M-27 20h54" stroke="#6d4322" strokeWidth="3" />
          <g transform="rotate(-62 -8 -6)">
            <rect x="-14" y="-18" width="64" height="15" rx="7" fill="#c98744" />
          </g>
          <g transform="rotate(-80 6 -6)">
            <rect x="-6" y="-14" width="66" height="15" rx="7" fill="#d99a54" />
          </g>
        </g>
      </g>
      <g transform={`translate(${round(near % 1180) + 1080} 0)`}>
        <circle cx="0" cy="112" r="110" fill={paint("lamp")} opacity={between(0.9, 0.35, t)} />
        <path stroke="#221c30" strokeWidth="10" d="M0 432V130" />
        <path fill="#221c30" d="M-18 128l8-34h20l8 34z" />
        <path fill="#ffe9b4" d="M-12 122l6-24H6l6 24z" />
      </g>
    </>
  );
}

/** Down a stairwell from the top floor, the courier climbing round it. */
function stairs({ t, id, paint }: Moment) {
  const steps = 66;
  const at = (n: number, r: number): [number, number] => {
    const depth = 1 - n / (steps * 1.25);
    const angle = (n * 20 * Math.PI) / 180 - 1.6;
    return [
      round(480 + 26 * (1 - depth) + Math.cos(angle) * r * depth),
      round(216 + Math.sin(angle) * r * depth * 0.96),
    ];
  };
  const climber = between(48, 14, eased(t));
  const [x, y] = at(climber, 214);
  const size = 1 - climber / (steps * 1.25);
  return (
    <>
      <defs>
        <Glow id={id("floor")} color="#ffd894" strength={0.95} />
        <Fade
          id={id("wall")}
          stops={[
            ["#c3b49a", 0],
            ["#8e8478", 1],
          ]}
          line={[0, 0, 1, 1]}
        />
      </defs>
      <path fill={paint("wall")} d="M0 0h960v432H0z" />
      <circle cx="480" cy="216" r="330" fill="#6f665f" />
      {times(steps, (n) => {
        const i = steps - 1 - n;
        const shade = 0.25 + 0.75 * (1 - i / steps);
        const light = Math.round((i % 2 ? 214 : 190) * shade);
        const [a, b, c, d] = [at(i, 290), at(i + 1, 290), at(i + 1, 118), at(i, 118)];
        return (
          <path
            key={i}
            fill={`rgb(${light} ${Math.round(light * 0.9)} ${Math.round(light * 0.76)})`}
            stroke="#3b322d"
            strokeWidth={round(1.6 * shade)}
            d={`M${a.join(" ")}L${b.join(" ")}L${c.join(" ")}L${d.join(" ")}z`}
          />
        );
      })}
      <circle cx="502" cy="216" r="74" fill={paint("floor")} />
      <path
        fill="none"
        stroke="#3d1f16"
        strokeWidth="7"
        strokeLinecap="round"
        d={`M${times(steps, (n) => at(n, 122).join(" ")).join("L")}`}
      />
      <g transform={`translate(${x} ${y}) scale(${round(size * 1.15)})`}>
        <ellipse cx="7" cy="8" rx="22" ry="17" fill="#1d1512" opacity=".45" />
        <ellipse rx="19" ry="13" fill="#e8e0d0" />
        <circle r="10" fill="#2a2438" />
        <path fill="#c9402f" d="M-14-6c8-8 20-8 28 0l-4 5c-6-5-14-5-20 0z" />
        <rect x="8" y="-20" width="11" height="34" rx="5" fill="#d99a54" transform="rotate(24 12 0)" />
      </g>
    </>
  );
}

/** A flat's door opens on the bag that hangs from it. */
function door({ t, s, id, paint }: Moment) {
  const open = eased((t - 0.38) * 2.6);
  const edge = between(610, 440, open);
  const lean = open * 26;
  const feet = eased((t - 0.62) * 4);
  return (
    <>
      <defs>
        <Fade
          id={id("hall")}
          stops={[
            ["#4d5a58", 0],
            ["#36413f", 1],
          ]}
        />
        <Fade
          id={id("inside")}
          stops={[
            ["#ffe3ab", 0],
            ["#f4b86c", 1],
          ]}
        />
        <Fade
          id={id("beam")}
          stops={[
            ["#ffd894", 0, 0.75],
            ["#ffd894", 1, 0],
          ]}
        />
        <clipPath id={id("doorway")}>
          <path d="M350-10h260v354H350z" />
        </clipPath>
      </defs>
      <path fill={paint("hall")} d="M0 0h960v432H0z" />
      <path fill="#2b3432" d="M0 226h960v8H0z" opacity=".6" />
      <path fill="#5f4a3a" d="M0 344h960v90H0z" />
      <g stroke="#48372b" strokeWidth="3">
        {times(9, (n) => (
          <path key={n} d={`M${n * 130 - 40} 344l${(n - 4) * 34} 90`} />
        ))}
      </g>
      <path fill="#20201e" d="M336-10h288v356H336z" />
      <path fill={paint("inside")} d="M350-10h260v354H350z" />
      <path fill="#d99a58" d="M350 300h260v44H350z" />
      <path fill="#b9764a" d="M470 96h66v84h-66z" />
      <path fill="#fbeccb" d="M476 102h54v72h-54z" />
      <g clipPath={paint("doorway")}>
        <g transform={`translate(${round((1 - feet) * 130)} 0)`}>
          <path fill="#7b8fb5" d="M512-20h70v320h-28l-6-160-8 160h-28z" />
          <path
            fill="#c9566b"
            d="M504 296h40c4 10 2 18-2 22h-46c-2-12 2-18 8-22zM554 296h36c8 4 12 12 8 22h-46c-2-8-2-16 2-22z"
          />
        </g>
      </g>
      <path fill={paint("beam")} opacity={open} d={`M${edge} 344h${610 - edge}l130 90H${edge - 60}z`} />
      <path fill="#2f5a4c" d={`M350-10H${edge}V${344 + lean}L350 344z`} />
      <path
        fill="#26493e"
        d={`M372 30H${round(edge - 24)}v104H372zM372 160H${round(edge - 24)}v${round(154 + lean * 0.7)}L372 314z`}
      />
      <circle cx={edge - 16} cy={round(190 + lean * 0.5)} r="8" fill="#d9b45a" />
      <g
        transform={`translate(${round(between(500, 420, open))} ${round(150 + lean * 0.4)}) rotate(${round(Math.sin(s * 3) * open * 5)}) scale(${round(between(1, 0.86, open))} 1)`}
      >
        <path d="M-20 24c0-30 40-30 40 0" fill="none" stroke="#a9834f" strokeWidth="5" />
        <path fill="#d8b078" d="M-42 20h84l8 128h-100z" />
        <path fill="#c2975d" d="M16 20h26l8 128H22z" />
        <rect x="-26" y="-34" width="17" height="66" rx="8" fill="#c98744" transform="rotate(-9)" />
        <rect x="-2" y="-46" width="17" height="76" rx="8" fill="#d99a54" transform="rotate(5)" />
        <path fill="#d8b078" d="M-42 20h84l3 26h-90z" />
      </g>
      <path fill="#7d3a33" d="M330 372h300l24 34H306z" />
      <path fill="#96504a" d="M342 378h276l12 18H330z" />
      <path fill="#1d2422" opacity=".34" d="M640-10h330v356H640z" />
      <path fill="#c9b27a" d="M690 120h30v44h-30z" />
      <circle cx="705" cy="142" r="8" fill="#7d6a40" />
    </>
  );
}

/** Breakfast as the sun comes over the roofs and across the table. */
function breakfast({ t, s, id, paint }: Moment) {
  const rise = eased(t);
  return (
    <>
      <defs>
        <Fade
          id={id("sky")}
          stops={[
            ["#7f9cc4", 0],
            ["#f3b98e", 0.7],
            ["#ffe0a8", 1],
          ]}
        />
        <Glow id={id("sun")} color="#fff0c4" strength={0.95} />
        <Fade
          id={id("beam")}
          stops={[
            ["#ffe6b0", 0, 0.65],
            ["#ffe6b0", 1, 0],
          ]}
        />
        <clipPath id={id("pane")}>
          <path d="M250 24h460v230H250z" />
        </clipPath>
        <filter id={id("soft")} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="5" />
        </filter>
      </defs>
      <path fill={rise > 0.5 ? "#6f5a50" : "#62544f"} d="M0 0h960v432H0z" />
      <g clipPath={paint("pane")}>
        <path fill={paint("sky")} d="M250 0h460v260H250z" />
        <circle cx="560" cy={between(250, 118, rise)} r="180" fill={paint("sun")} />
        <circle cx="560" cy={between(250, 118, rise)} r="24" fill="#fffbe8" />
        <path fill="#8a6274" d="M250 260v-66l40-24 40 24h30v-34l44-26 44 26v34h50l36-22 36 22h40v-24l50-28 50 28v90z" />
        <path fill="#6a4a60" d="M250 260v-30h90l30-18 30 18h120l34-20 34 20h122v30z" />
      </g>
      <path stroke="#efe6d8" strokeWidth="14" fill="none" d="M250 24h460v230H250zM480 24v230M250 130h460" />
      <path fill="#e8dccb" d="M226 254h508v18H226z" />
      <path
        fill="#e7d3c2"
        d={`M150 0h110c10 90-${round(10 + Math.sin(s) * 6)} 180-60 262H140zM810 0H700c-10 90 ${round(12 + Math.sin(s + 1) * 6)} 180 60 262h60z`}
      />
      <path
        d="M190 0c4 90-8 170-26 260M224 0c4 80-12 170-34 260M770 0c-4 90 8 170 26 260M736 0c-4 80 12 170 34 260"
        stroke="#cbb3a2"
        strokeWidth="4"
        fill="none"
      />
      <path fill="#8d5f42" d="M0 316h960v120H0z" />
      <path fill="#a87650" d="M0 306h960v16H0z" />
      <path fill={paint("beam")} opacity={rise} d="M300 306h390l150 126H180z" />
      <g>
        <ellipse cx="420" cy="388" rx="170" ry="14" fill="#3a2218" opacity=".45" />
        <path fill="#c99a68" d="M266 360h300l14 22H252z" />
        <path fill="#a87a4c" d="M252 382h328v8H252z" />
        <Loaf x={360} y={362} size={1.7} />
        {[0, 1, 2].map((n) => (
          <g key={n} transform={`translate(${464 + n * 26} 360) skewX(-14)`}>
            <path fill="#a55a24" d="M-26 0c-6-44 6-62 26-62S32-44 26 0z" />
            <path fill="#f4dfb2" d="M-20-3c-4-36 4-50 20-50S24-39 20-3z" />
            <circle cx="-6" cy="-24" r="3" fill="#dcbf86" />
            <circle cx="7" cy="-36" r="2.500" fill="#dcbf86" />
          </g>
        ))}
      </g>
      <g transform="translate(690 330)">
        <ellipse cx="4" cy="58" rx="66" ry="9" fill="#3a2218" opacity=".4" />
        <path fill="#e9eef0" d="M-52 50h104c-6 10-18 12-52 12s-46-2-52-12z" />
        <path fill="#3f6b8f" d="M-34 0h68c0 34-8 52-34 52S-34 34-34 0z" />
        <path d="M33 10c24-4 24 26-4 26" fill="none" stroke="#3f6b8f" strokeWidth="8" />
        <ellipse rx="34" ry="8" fill="#5b321d" />
        <g fill="none" stroke="#fff" strokeWidth="8" strokeLinecap="round" opacity=".35" filter={paint("soft")}>
          <path d={`M-8-10c${round(-14 + Math.sin(s * 1.6) * 6)}-24 16-34 0-62s10-30 2-48`} />
          <path d={`M12-10c${round(-10 + Math.cos(s * 1.4) * 6)}-20 14-30 2-52`} />
        </g>
      </g>
      <g transform="translate(196 340)">
        <path fill="#dfe5e6" d="M-46 32h92l-8 14h-76z" />
        <path fill="#f6d778" d="M-30 6h52l8 8v20h-52l-8-6z" />
        <path fill="#e6bd52" d="M22 6l8 8v20l-8-6z" />
      </g>
      <path fill="#ffdc9c" opacity={rise * 0.16} d="M0 0h960v432H0z" />
    </>
  );
}

/** The title, then who made it. */
function titles({ s }: Moment) {
  const shown = (from: number, to: number) => eased((s - from) / 1.2) * (1 - eased((s - to) / 0.8));
  const line = (y: number, size: number, text: string, opacity: number) => (
    <text key={text} x="480" y={y} fontSize={size} textAnchor="middle" fill="#f3e8d4" opacity={round(opacity)}>
      {text}
    </text>
  );
  const credits = [
    ["The baker", "Ilse Hartog"],
    ["The courier", "Nadia Lindman"],
    ["Edited by", "Tobias Lindqvist"],
    ["Sound", "Jonas Weck"],
    ["Color", "Aiko Brandt"],
  ];
  return (
    <>
      <path fill="#0c0a0a" d="M0 0h960v432H0z" />
      <g fontFamily="Georgia, Times New Roman, serif">
        {line(214, 64, "First Batch", shown(0.6, 5))}
        {line(260, 22, "a film by Maren Oduya", shown(1.8, 5))}
        <g fontSize="22" fill="#f3e8d4" opacity={round(shown(6, 20))}>
          {credits.map(([role, name], n) => (
            <g key={role}>
              <text x="470" y={150 + n * 38} textAnchor="end" opacity=".65">
                {role}
              </text>
              <text x="490" y={150 + n * 38}>
                {name}
              </text>
            </g>
          ))}
        </g>
      </g>
    </>
  );
}

// ── Public API ────────────────────────────
/** How each shot is drawn. */
export const SCENES: Record<Scene, (moment: Moment) => ReactNode> = {
  street,
  hands,
  oven,
  rack,
  bicycle,
  stairs,
  door,
  window: breakfast,
  titles,
};
