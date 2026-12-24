// Where an order is when it isn't on the road: the studio's kiln, opened, with the order's own pieces labelled among the
// others waiting for the same firing, and the doormat it was left on. Pictures like the product photos, in their own
// colors.

// ── Dependencies ──────────────────────────
import { useId } from "react";
import { type Finish, potCutout, type Shape, sizeOf } from "../shop/pots";
import type { Item } from "./data";

// ── Constants ─────────────────────────────
/** Other people's pieces on the kiln's shelves: what, where its left side is, and on which shelf. */
const OTHERS: [Shape, number, number][] = [
  ["bowl", 232, 0],
  ["tumbler", 502, 0],
  ["plate", 214, 1],
  ["vase", 510, 1],
];
/** Where the order's own pieces stand. */
const OWN: [number, number][] = [
  [382, 0],
  [336, 1],
  [424, 1],
];
/** The two kiln shelves' tops. */
const BOARDS = [186, 318];
const SCALE = 0.42;

// ── Private helpers ───────────────────────
function Pot({
  shape,
  finish,
  x,
  floor,
  scale,
}: {
  shape: Shape;
  finish: Finish;
  x: number;
  floor: number;
  scale: number;
}) {
  const { width, height } = sizeOf(shape);
  return (
    <image
      href={potCutout(shape, finish)}
      x={x}
      y={floor - height * scale}
      width={width * scale}
      height={height * scale}
    />
  );
}

function PaperTag({ x, y, text, size = 17 }: { x: number; y: number; text: string; size?: number }) {
  const width = text.length * size * 0.62 + 14;
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect width={width} height={size + 9} rx="2" fill="#fbf6ec" />
      <text className="tpl-tracking-ink" x={width / 2} y={size + 1} fontSize={size} textAnchor="middle">
        {text}
      </text>
    </g>
  );
}

// ── Public API ────────────────────────────
/** The open kiln, before the firing. */
export function KilnScene({ order, items }: { order: string; items: Item[] }) {
  const id = useId();
  const own = items.flatMap(({ shape, count }) => Array.from({ length: count }, () => shape)).slice(0, OWN.length);
  const arch = "M206 344V150C206 40 594 40 594 150V344z";

  return (
    <svg
      className="tpl-tracking-scene"
      viewBox="0 0 800 400"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label="Your pieces in bare clay on the shelves of the open kiln, among others for the same firing"
    >
      <defs>
        <pattern id={`${id}brick`} width="52" height="36" patternUnits="userSpaceOnUse">
          <path fill="#a4826a" d="M0 0h52v36H0z" />
          <path fill="#c98d6b" d="M1 1h50v16H1z" />
          <path fill="#bf8263" d="M0 19h25v16H0zM27 19h25v16H27z" />
        </pattern>
        <pattern id={`${id}inner`} width="44" height="28" patternUnits="userSpaceOnUse">
          <path fill="#c9b391" d="M0 0h44v28H0z" />
          <path fill="#dcc8a6" d="M1 1h42v12H1zM0 15h21v12H0zM23 15h21v12H23z" />
        </pattern>
        <linearGradient id={`${id}deep`} x2="0" y2="1">
          <stop stopColor="#3b2418" stopOpacity=".62" />
          <stop offset=".6" stopColor="#3b2418" stopOpacity=".26" />
          <stop offset="1" stopColor="#3b2418" stopOpacity=".4" />
        </linearGradient>
        <clipPath id={`${id}arch`}>
          <path d={arch} />
        </clipPath>
      </defs>
      <path fill="#e6dccd" d="M0 0h800v400H0z" />
      <path fill="#cfc0aa" d="M0 344h800v56H0z" />
      {/* The chimney, then the kiln's front. */}
      <path fill={`url(#${id}brick)`} d="M344-4h112v60H344z" />
      <path fill={`url(#${id}brick)`} d="M130 356V80c0-34 30-52 70-52h400c40 0 70 18 70 52v276z" />
      <path fill="none" stroke="#8a5f45" strokeWidth="16" d={arch} />
      <g clipPath={`url(#${id}arch)`}>
        <path fill={`url(#${id}inner)`} d="M200 60h400v290H200z" />
        <path fill={`url(#${id}deep)`} d="M200 60h400v290H200z" />
        {BOARDS.map((y) => (
          <g key={y}>
            <path fill="#efe2cc" d={`M206 ${y}h388v5H206z`} />
            <path fill="#b9a280" d={`M206 ${y + 5}h388v7H206z`} />
          </g>
        ))}
        <path fill="#d3bf9c" d={`M218 198h14v120h-14zM568 198h14v120h-14z`} />
        <g opacity=".62">
          {OTHERS.map(([shape, x, board]) => (
            <Pot key={`${shape} ${x}`} shape={shape} finish="bare" x={x} floor={BOARDS[board]} scale={SCALE} />
          ))}
        </g>
        {own.map((shape, n) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: two of the same piece differ only by their place
          <Pot key={n} shape={shape} finish="bare" x={OWN[n][0]} floor={BOARDS[OWN[n][1]]} scale={SCALE} />
        ))}
      </g>
      <path fill="#54322a" d="M196 344h408v12H196z" />
      <PaperTag x={390} y={188} text={order} />
      <PaperTag x={382} y={320} text={order} />
      {/* The firing plan, pinned beside it. */}
      <g transform="translate(694 128) rotate(2)">
        <path fill="#fbf6ec" d="M0 0h78v104H0z" />
        <path stroke="#c98d6b" strokeWidth="3" fill="none" strokeLinecap="round" d="M12 84 30 46 44 34 54 34 66 84" />
        <path stroke="#b9a280" strokeWidth="1.500" d="M10 88h58" />
        <text className="tpl-tracking-ink" x="39" y="20" fontSize="13" textAnchor="middle">
          Nov 20
        </text>
      </g>
    </svg>
  );
}

/** The front door, with the parcel on its mat. */
export function DoorScene({ order }: { order: string }) {
  const id = useId();
  return (
    <svg
      className="tpl-tracking-scene"
      viewBox="0 0 800 400"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label="Your parcel on the doormat of number 76"
    >
      <defs>
        <pattern id={`${id}siding`} width="800" height="24" patternUnits="userSpaceOnUse">
          <path fill="#e9dfd0" d="M0 0h800v24H0z" />
          <path fill="#cdbfaa" d="M0 21h800v3H0z" />
        </pattern>
        <linearGradient id={`${id}door`} x2="1" y2="1">
          <stop stopColor="#5a929a" />
          <stop offset="1" stopColor="#37707c" />
        </linearGradient>
        <linearGradient id={`${id}card`} x2="0" y2="1">
          <stop stopColor="#d3ab78" />
          <stop offset="1" stopColor="#bd925d" />
        </linearGradient>
        <filter id={`${id}soft`} x="-20%" y="-150%" width="140%" height="400%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
      </defs>
      <path fill={`url(#${id}siding)`} d="M0 0h800v322H0z" />
      {/* Porch boards. */}
      <path fill="#b99c7a" d="M0 322h800v78H0z" />
      <path stroke="#9c7f5e" strokeWidth="2" d="M0 340h800M0 362h800M0 388h800" />
      <path fill="#fbf6ec" d="M280-4h240v326H280z" />
      <path fill={`url(#${id}door)`} d="M298 0h204v322H298z" />
      <g fill="none" stroke="#275560" strokeOpacity=".7" strokeWidth="3">
        <path d="M322 172h70v122h-70zM408 172h70v122h-70z" />
      </g>
      <path fill="#275560" d="M322 24h156v112H322z" />
      <path fill="#f3dca8" opacity=".85" d="M328 30h69v47h-69zM403 30h69v47h-69zM328 83h69v47h-69zM403 83h69v47h-69z" />
      <circle cx="486" cy="190" r="7" fill="#d9b56c" />
      <path fill="#a9803c" d="M480 206h12v24h-12z" opacity=".5" />
      <g transform="translate(548 96)">
        <rect width="54" height="34" rx="3" fill="#275560" />
        <text x="27" y="25" fontSize="22" textAnchor="middle" fill="#fbf6ec" className="tpl-tracking-number">
          76
        </text>
      </g>
      {/* The lamp. */}
      <path fill="#54322a" d="M208 84h30v8h-30zM212 92h22l6 40h-34zM218 132h10v8h-10z" />
      <path fill="#f3dca8" d="M215 97h16l4 30h-24z" />
      {/* A pot of the studio's by the door, with an olive in it. */}
      <g fill="none" stroke="#5c6b46" strokeWidth="5" strokeLinecap="round">
        <path d="M640 250C636 200 652 170 640 112M640 214c-16-16-34-20-44-44M641 196c18-14 34-20 40-48M640 160c-12-12-20-20-24-38" />
      </g>
      <g fill="#7d8f5e">
        {[
          [596, 166, -40],
          [608, 184, -30],
          [618, 128, -60],
          [628, 150, -40],
          [640, 108, -90],
          [650, 132, -20],
          [664, 176, 30],
          [682, 146, -60],
          [676, 164, 10],
          [654, 204, 20],
          [622, 204, -10],
        ].map(([x, y, turn]) => (
          <ellipse key={`${x} ${y}`} cx={x} cy={y} rx="15" ry="6" transform={`rotate(${turn} ${x} ${y})`} />
        ))}
      </g>
      <ellipse cx="646" cy="350" rx="70" ry="9" fill="#3b2418" opacity=".3" filter={`url(#${id}soft)`} />
      <Pot shape="jug" finish="iron" x={588} floor={350} scale={0.56} />
      {/* The mat and the parcel. */}
      <path fill="#7a5f45" d="M262 334h276l22 34H240z" />
      <path stroke="#94785b" strokeWidth="2" strokeDasharray="6 5" fill="none" d="M270 340h260l14 22H256z" />
      <ellipse cx="404" cy="356" rx="104" ry="8" fill="#3b2418" opacity=".4" filter={`url(#${id}soft)`} />
      <path fill="#dcb888" d="M312 254 328 232h146l16 22z" />
      <path fill={`url(#${id}card)`} d="M312 254h178l-5 100H317z" />
      <path fill="#efe0c4" opacity=".85" d="M390 232h22l4 22v24h-30v-24z" />
      <PaperTag x={330} y={300} text={order} size={24} />
    </svg>
  );
}
