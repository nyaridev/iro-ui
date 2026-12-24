// What's being paid for, on the packing table: the cart's own pieces in a cardboard box, or in the crate that waits at the
// studio. Gift wrap lays linen over the edge and ties a tag to it, and a paid parcel is taped shut and labelled. It's a
// picture like the product photos, so its colors are its own.

// ── Dependencies ──────────────────────────
import { useId } from "react";
import { type Cart, linesOf } from "../shop/cart";
import { potCutout, sizeOf } from "../shop/pots";
import type { Way } from "./data";

// ── Constants ─────────────────────────────
/** The box's inside, and where its front edge is. */
const LEFT = 84;
const WIDTH = 312;
const EDGE = 206;
const FLOOR = 236;
/** More than this don't fit side by side; the rest lie under them. */
const MOST = 9;
/** Crumpled paper along the front edge, from light to shaded: the same folds every time. */
const PAPER = Array.from({ length: 12 }, (_, n) => {
  const x = LEFT + 12 + n * 26.2;
  const top = EDGE - 7 - ((n * 53) % 13);
  return {
    lump: `M${x - 24} ${EDGE + 8}C${x - 22} ${top + 7} ${x - 12} ${top - 1} ${x - 3} ${top}S${x + 22} ${top + 5} ${x + 26} ${EDGE + 8}z`,
    fold: `M${x - 4} ${top + 2}L${x + 1 + ((n * 7) % 6)} ${top + 9}L${x - 3} ${EDGE + 6}`,
  };
});
const SHADES = ["#fbf5ea", "#eadfcd", "#f4ebdc", "#dfd2bd"];
/** A label's bars, as widths. */
const BARS = [2, 4, 1, 3, 1, 1, 4, 2, 1, 3, 2, 1, 1, 4, 1, 2, 3, 1];

// ── Types ─────────────────────────────────
interface ParcelProps {
  cart: Cart;
  way: Way;
  wrapped: boolean;
  /** The order's number once it's paid. */
  order?: string;
  /** What the picture shows, for screen readers. */
  label: string;
}

// ── Private helpers ───────────────────────
/** Where each piece stands: in the cart's order, closer together once they'd fill the box. */
function packed(cart: Cart) {
  const pieces = linesOf(cart)
    .flatMap(({ ware, count }) => Array.from({ length: count }, (_, n) => ({ id: `${ware.id} ${n}`, ware })))
    .slice(0, MOST)
    .map((piece) => ({ ...piece, ...sizeOf(piece.ware.shape) }));
  const wide = pieces.reduce((sum, { width }) => sum + width, 0);
  const scale = Math.max(0.46, Math.min(0.66, WIDTH / (wide + pieces.length * 14)));
  const last = (pieces.at(-1)?.width ?? 0) * scale;
  const full = wide * scale;
  const gap = pieces.length > 1 ? Math.min(14, (WIDTH - 12 - full) / (pieces.length - 1)) : 0;
  let x = LEFT + (WIDTH - full - gap * (pieces.length - 1)) / 2;
  return pieces
    .map((piece) => {
      const at = { ...piece, x: Math.min(x, LEFT + WIDTH - last), scale };
      x += piece.width * scale + gap;
      return at;
    })
    .sort((a, b) => b.height - a.height);
}

function Label({ order }: { order: string }) {
  let x = 0;
  return (
    <g className="tpl-checkout-label" transform="translate(180 224)">
      <rect width="120" height="62" rx="2" fill="#fffdf8" />
      <text x="10" y="18">
        Kiln Lane
      </text>
      <text x="10" y="38" fontSize="17">
        {order}
      </text>
      <g transform="translate(10 45)" fill="#3b2a1c">
        {BARS.map((width, n) => {
          const at = x;
          x += width + 3;
          // biome-ignore lint/suspicious/noArrayIndexKey: the bars never change
          return <rect key={n} x={at} width={width} height="10" />;
        })}
      </g>
    </g>
  );
}

/** The gift tag on its string. */
function Tag() {
  return (
    <g>
      <path d="M240 214C262 226 296 218 322 232" fill="none" stroke="#7a5a3a" strokeWidth="1.6" />
      <g transform="translate(320 226) rotate(9)">
        <path d="M0 8 10 0h48v26H10L0 17z" fill="#fbf6ec" />
        <circle cx="9" cy="13" r="2.4" fill="#a98a66" />
        <path d="M20 10h28M20 16h20" stroke="#a98a66" strokeWidth="1.6" strokeLinecap="round" />
      </g>
    </g>
  );
}

// ── Public API ────────────────────────────
/** The packing table. */
export function Parcel({ cart, way, wrapped, order, label }: ParcelProps) {
  const id = useId();
  const url = (name: string) => `url(#${id}${name})`;
  const shut = way === "ship" && order !== undefined;

  return (
    <svg className="tpl-checkout-parcel" viewBox="0 0 480 336" role="img" aria-label={label}>
      <defs>
        <linearGradient id={`${id}wall`} x2="1" y2="1">
          <stop stopColor="#efe7db" />
          <stop offset="1" stopColor="#dccfbd" />
        </linearGradient>
        <linearGradient id={`${id}card`} x2="0" y2="1">
          <stop stopColor="#d3ab78" />
          <stop offset="1" stopColor="#bd925d" />
        </linearGradient>
        <linearGradient id={`${id}linen`} x2="0" y2="1">
          <stop stopColor="#8fb7b8" />
          <stop offset="1" stopColor="#5f949b" />
        </linearGradient>
        <filter id={`${id}soft`} x="-20%" y="-150%" width="140%" height="400%">
          <feGaussianBlur stdDeviation="8" />
        </filter>
      </defs>
      <path fill={url("wall")} d="M0 0h480v336H0z" />
      <path fill="#d9ccba" d="M0 236h480v100H0z" />
      <path fill="#c3b39c" opacity=".45" d="M0 236h480v14H0z" />
      <ellipse cx="250" cy="306" rx="196" ry="13" fill="#5b4634" opacity=".34" filter={url("soft")} />

      {shut ? null : (
        <>
          {way === "ship" ? (
            <>
              <path fill="#b88d58" d="M84 168 104 126h272l20 42z" />
              <path fill="#caa06c" d="M76 206 34 176l36-34 26 26zM404 206l42-30-36-34-26 26z" />
            </>
          ) : null}
          <path fill={way === "ship" ? "#7f5b36" : "#8a6640"} d="M76 206 92 166h296l16 40v60H76z" />
          {packed(cart).map(({ id: key, ware, x, width, height, scale }) => (
            <g key={key} className="tpl-checkout-piece" style={{ transform: `translateX(${x}px)` }}>
              <image
                href={potCutout(ware.shape, ware.glaze)}
                y={FLOOR - height * scale}
                width={width * scale}
                height={height * scale}
              />
            </g>
          ))}
          {PAPER.map(({ lump, fold }, n) => (
            <g key={lump}>
              <path d={lump} fill={SHADES[(n * 3) % 4]} />
              <path d={fold} fill="none" stroke="#c9b89d" strokeWidth="1.1" />
            </g>
          ))}
        </>
      )}

      {way === "ship" ? (
        <>
          {shut ? <path fill="#dcb888" d="M76 206 100 164h280l24 42z" /> : null}
          <path fill={url("card")} d="M76 206h328l-8 98H84z" />
          <path fill="#a77d4b" opacity=".5" d="M76 206h328v3H76z" />
          {shut ? (
            <path fill="#efe0c4" opacity=".85" d="M222 164h34l6 42v44h-46v-44z" />
          ) : (
            <path fill="#dcb888" d="M76 206h328l10 22H66z" />
          )}
        </>
      ) : (
        <g>
          {[206, 240, 274].map((y) => (
            <g key={y}>
              <path fill="#c9986a" d={`M72 ${y}h336v29H72z`} />
              <path fill="#e2bd92" d={`M72 ${y}h336v3H72z`} />
              <path stroke="#a87848" strokeWidth="1.2" opacity=".6" d={`M92 ${y + 12}h140M260 ${y + 19}h120`} />
            </g>
          ))}
          <path fill="#a87848" d="M80 206h16v97H80zM384 206h16v97h-16z" />
          {[213, 250, 284].map((y) => (
            <path
              key={y}
              fill="#5f4227"
              d={`M86 ${y + 6}a2 2 0 1 0 4 0 2 2 0 1 0-4 0M390 ${y + 6}a2 2 0 1 0 4 0 2 2 0 1 0-4 0`}
            />
          ))}
        </g>
      )}

      {wrapped && !shut ? (
        <g className="tpl-checkout-linen">
          <path fill={url("linen")} d="M118 200h244l-30 40-46 8-46 34-46-34-46-8z" />
          <path
            fill="none"
            stroke="#dcebea"
            strokeOpacity=".75"
            strokeDasharray="5 5"
            d="M128 206l24 28 45 8 43 32 43-32 45-8 24-28"
          />
          <Tag />
        </g>
      ) : null}
      {wrapped && shut ? (
        <>
          <path stroke="#5f949b" strokeWidth="6" fill="none" d="M130 164 118 206l6 98M350 164l12 42-6 98" />
          <Tag />
        </>
      ) : null}
      {order ? <Label order={order} /> : null}
    </svg>
  );
}
