// The record itself, one side up: a band for each track as wide as it's long, from the rim in, and the groove played so
// far in a lighter shade. Its label turns while it plays.

// ── Dependencies ──────────────────────────
import type { Album } from "./data";

// ── Types ─────────────────────────────────
interface DiscProps {
  album: Album;
  /** Which side is up: 0 for A, 1 for B. */
  side: 0 | 1;
  /** Seconds into that side; null while it isn't on. */
  played: number | null;
  turning: boolean;
}

// ── Constants ─────────────────────────────
/** Where the music starts and ends, from the middle of a 600 wide drawing. */
const RIM = 284;
const RUNOUT = 128;

// ── Public API ────────────────────────────
/** A twelve-inch record, seen from above. */
export function Disc({ album, side, played, turning }: DiscProps) {
  const lengths = album.sides[side].map(([, seconds]) => seconds);
  const total = lengths.reduce((sum, seconds) => sum + seconds, 0);
  const radiusAt = (seconds: number) => RIM - (seconds / total) * (RIM - RUNOUT);
  const gaps = lengths.map((_, n) => radiusAt(lengths.slice(0, n + 1).reduce((sum, seconds) => sum + seconds, 0)));
  const needle = played === null ? RIM : radiusAt(played);
  const [paper, ink] = album.spine;
  return (
    <svg className="tpl-music-disc" viewBox="0 0 600 600" aria-hidden="true">
      <circle cx="300" cy="300" r="298" fill="#131316" />
      <g fill="none" stroke="#26262b">
        {Array.from({ length: 26 }, (_, n) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: a groove is its place on the record.
          <circle key={n} cx="300" cy="300" r={RIM - n * 6} strokeWidth={n % 3 ? 1 : 2} />
        ))}
      </g>
      {needle < RIM ? (
        <circle
          cx="300"
          cy="300"
          r={(RIM + needle) / 2}
          fill="none"
          stroke="#fff"
          strokeOpacity=".13"
          strokeWidth={RIM - needle}
        />
      ) : null}
      <g fill="none" stroke="#0a0a0c" strokeWidth="5">
        {gaps.map((radius) => (
          <circle key={radius} cx="300" cy="300" r={radius} />
        ))}
      </g>
      {/* Light on the grooves stays where the lamp is. */}
      <g fill="#fff">
        <path opacity=".1" d="M300 300 190 24a298 298 0 0 1 110-22z" />
        <path opacity=".06" d="M300 300 96 82a298 298 0 0 1 60-44z" />
        <path opacity=".08" d="M300 300l110 276a298 298 0 0 1-110 22z" />
      </g>
      <g className="tpl-music-label" data-turning={turning || undefined}>
        <circle cx="300" cy="300" r="104" fill={paper} />
        <circle cx="300" cy="300" r="94" fill="none" stroke={ink} strokeWidth="1.500" opacity=".5" />
        <g fill={ink} textAnchor="middle" fontFamily="Helvetica Neue, Arial, sans-serif">
          <text x="300" y="252" fontSize="19" fontWeight="700">
            {album.label}
          </text>
          <text x="300" y="354" fontSize="15">
            {album.catalog}
          </text>
          <text x="232" y="306" fontSize="24" fontWeight="700">
            {"AB"[side]}
          </text>
          <text x="366" y="305" fontSize="15">
            33⅓
          </text>
        </g>
        <circle cx="300" cy="300" r="9" fill="#f4f4f2" />
        <circle cx="300" cy="300" r="9" fill="none" stroke="#131316" strokeWidth="2" />
      </g>
    </svg>
  );
}
