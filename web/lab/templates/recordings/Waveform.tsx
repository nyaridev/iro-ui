// Recordings' waveform: the guest's voice in the lead color, the host's in gray, what's still to come faint, a flag on
// each marked moment and a line where it plays. It's the seek bar: press or drag it, or use the arrow keys.

// ── Dependencies ──────────────────────────
import type { KeyboardEvent, PointerEvent } from "react";
import { BARS, type Bar, clock } from "./data";

// ── Constants ─────────────────────────────
/** What an arrow key skips, in seconds. */
const STEP = 5;

// ── Types ─────────────────────────────────
/** Every time is in seconds. */
interface WaveformProps {
  bars: Bar[];
  length: number;
  time: number;
  marks: number[];
  onSeek: (time: number) => void;
}

// ── Public API ────────────────────────────
/** The recording's shape over time. */
export function Waveform({ bars, length, time, marks, onSeek }: WaveformProps) {
  const within = (to: number) => onSeek(Math.min(Math.max(to, 0), length));
  const seek = (event: PointerEvent<HTMLDivElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    within(((event.clientX - box.left) / box.width) * length);
  };
  const onKey = (event: KeyboardEvent) => {
    const to = {
      ArrowLeft: time - STEP,
      ArrowDown: time - STEP,
      ArrowRight: time + STEP,
      ArrowUp: time + STEP,
      Home: 0,
      End: length,
    }[event.key];
    if (to === undefined) return;
    event.preventDefault();
    within(to);
  };
  return (
    <div
      role="slider"
      tabIndex={0}
      aria-label="Place in the recording"
      aria-valuemin={0}
      aria-valuemax={Math.round(length)}
      aria-valuenow={Math.round(time)}
      aria-valuetext={clock(time)}
      className="tpl-recordings-wave"
      onPointerDown={(event) => {
        event.currentTarget.setPointerCapture(event.pointerId);
        seek(event);
      }}
      onPointerMove={(event) => {
        if (event.currentTarget.hasPointerCapture(event.pointerId)) seek(event);
      }}
      onKeyDown={onKey}
    >
      <svg viewBox={`0 0 ${BARS * 4} 100`} preserveAspectRatio="none" aria-hidden="true">
        {bars.map(({ height, guest }, index) => (
          <rect
            // biome-ignore lint/suspicious/noArrayIndexKey: a bar is its place in time.
            key={index}
            x={index * 4 + 0.75}
            y={50 - height * 46}
            width={2.5}
            height={height * 92}
            data-guest={guest || undefined}
            data-played={index / BARS < time / length || undefined}
          />
        ))}
      </svg>
      {marks.map((at) => (
        <i key={at} style={{ left: `${(at / length) * 100}%` }} />
      ))}
      <b style={{ left: `${(time / length) * 100}%` }} />
    </div>
  );
}
