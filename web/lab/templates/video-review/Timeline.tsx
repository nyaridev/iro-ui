// The review's timeline: the cut's shots as long as they last, the notes standing on their moments and the playhead
// across. Dragging anywhere on it scrubs; while comparing, the other cut's shots lie under it at the same scale.

// ── Dependencies ──────────────────────────
import { type CSSProperties, type KeyboardEvent, memo, type PointerEvent, useRef } from "react";
import { Avatar } from "../../../src";
import { Frame } from "./Frame";
import { type Cut, changeOf, FPS, type Scene, type Shot, shotAt, timecode } from "./film";
import { firstName, type Note, PEOPLE } from "./notes";

// ── Types ─────────────────────────────────
interface TimelineProps {
  cut: Cut;
  /** The cut it's compared with, and the moment of it on screen. */
  other: { cut: Cut; time: number | null } | null;
  time: number;
  notes: Note[];
  activeId: string | null;
  onSeek: (time: number) => void;
  onPick: (note: Note) => void;
  /** On a narrow screen the pins are only marks, too close to press: the notes list goes to each. */
  narrow: boolean;
}

// ── Constants ─────────────────────────────
/** How far into a shot its picture is, where the middle doesn't show what it's about. */
const POSTERS: Partial<Record<Scene, number>> = { titles: 0.27, door: 0.78, window: 0.8 };

// ── Private helpers ───────────────────────
const share = (value: number, of: number) => `${(value / of) * 100}%`;

/** A shot's picture; it never changes, so playing doesn't draw it again. */
const Poster = memo(function Poster({ cut, shot }: { cut: Cut; shot: Shot }) {
  return <Frame cut={cut} time={shot.start + shot.seconds * (POSTERS[shot.scene] ?? 0.55)} />;
});

function Shots({ cut, against, total, time }: { cut: Cut; against: Cut | null; total: number; time: number | null }) {
  const on = time === null ? null : shotAt(cut, time);
  return (
    <div className="tpl-review-shots">
      {cut.shots.map((shot) => {
        const change = against ? changeOf(shot, against) : null;
        return (
          <div key={shot.scene} data-on={shot === on || undefined} style={{ width: share(shot.seconds, total) }}>
            <Poster cut={cut} shot={shot} />
            <span>{shot.name}</span>
            {change ? <b>{change}</b> : null}
          </div>
        );
      })}
    </div>
  );
}

// ── Public API ────────────────────────────
/** Every shot in order, with the notes and the playhead. */
export function Timeline({ cut, other, time, notes, activeId, onSeek, onPick, narrow }: TimelineProps) {
  const lane = useRef<HTMLDivElement>(null);
  const total = Math.max(cut.seconds, other?.cut.seconds ?? 0);

  const scrub = (event: PointerEvent) => {
    const box = lane.current?.getBoundingClientRect();
    if (box) onSeek(((event.clientX - box.left) / box.width) * total);
  };
  const onKey = (event: KeyboardEvent) => {
    const step = { ArrowLeft: -1 / FPS, ArrowRight: 1 / FPS, PageDown: -5, PageUp: 5 }[event.key];
    if (event.key === "Home") onSeek(0);
    else if (event.key === "End") onSeek(cut.seconds);
    else if (step) onSeek(time + (event.shiftKey ? step * FPS : step));
    else return;
    event.preventDefault();
  };

  return (
    <section className="tpl-review-timeline" aria-label="Timeline">
      <div
        ref={lane}
        className="tpl-review-lane"
        style={{ "--at": share(time, total) } as CSSProperties}
        onPointerDown={(event) => {
          // A note's own button handles its press, and the other cut only follows.
          if (event.button !== 0 || (event.target as Element).closest("button, [data-other]")) return;
          event.currentTarget.setPointerCapture(event.pointerId);
          scrub(event);
        }}
        onPointerMove={(event) => {
          if (event.currentTarget.hasPointerCapture(event.pointerId)) scrub(event);
        }}
      >
        <div className="tpl-review-ruler" aria-hidden="true">
          {Array.from({ length: Math.ceil(total / 10) }, (_, n) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: a tick is its ten seconds.
            <span key={n} style={{ left: share(n * 10, total) }}>
              {`${Math.floor(n / 6)}:${String((n * 10) % 60).padStart(2, "0")}`}
            </span>
          ))}
        </div>
        <div className="tpl-review-pins" inert={narrow}>
          {notes.map((note) => (
            <button
              key={note.id}
              type="button"
              aria-label={`${firstName(note.by)}'s note at ${timecode(note.at)}`}
              data-active={note.id === activeId || undefined}
              data-resolved={note.resolved || undefined}
              style={{ left: share(note.at, total) }}
              onClick={() => onPick(note)}
            >
              <Avatar name={PEOPLE[note.by].name} color={PEOPLE[note.by].color} size={20} />
            </button>
          ))}
        </div>
        <div
          role="slider"
          tabIndex={0}
          aria-label="Playhead"
          aria-valuemin={0}
          aria-valuemax={cut.seconds}
          aria-valuenow={Math.round(time * 100) / 100}
          aria-valuetext={`${timecode(time)}, ${shotAt(cut, time).name}`}
          className="tpl-review-strip"
          onKeyDown={onKey}
        >
          <Shots cut={cut} against={other?.cut ?? null} total={total} time={time} />
        </div>
        {other ? (
          <div className="tpl-review-strip" data-other="">
            <p>
              {other.cut.name}, {other.cut.sent}
            </p>
            <Shots cut={other.cut} against={null} total={total} time={other.time} />
            {other.time === null ? null : (
              <i
                className="tpl-review-head"
                aria-hidden="true"
                style={{ "--at": share(other.time, total) } as CSSProperties}
              />
            )}
          </div>
        ) : null}
        <i className="tpl-review-head" aria-hidden="true" />
      </div>
    </section>
  );
}
