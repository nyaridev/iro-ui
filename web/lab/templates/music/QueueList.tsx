// The music player's queue: what's on, then what's next. A row is dragged by its grip, or moved with ↑ and ↓ while the
// grip has the focus; a press plays it at once.

// ── Dependencies ──────────────────────────
import { type KeyboardEvent, type PointerEvent, useRef, useState } from "react";
import { Button, Icon, IconButton, toast } from "../../../src";
import { CloseIcon, GripIcon } from "../../../src/icons";
import { coverOf } from "./covers";
import { clock, duration, TRACKS } from "./data";
import type { PlayerAction, PlayerState } from "./player";

// ── Types ─────────────────────────────────
interface Drag {
  key: number;
  from: number;
  to: number;
  /** Where the pointer went down, and how far it is from there. */
  start: number;
  by: number;
  /** A row's height. */
  row: number;
}

// ── Public API ────────────────────────────
/** What plays and what's next. */
export function QueueList({ player, send }: { player: PlayerState; send: (action: PlayerAction) => void }) {
  const { current, upcoming, playing } = player;
  const [drag, setDrag] = useState<Drag | null>(null);
  const [said, setSaid] = useState("");
  const list = useRef<HTMLOListElement>(null);
  const on = TRACKS.get(current.track);
  const left = upcoming.reduce((sum, { track }) => sum + (TRACKS.get(track)?.seconds ?? 0), 0);

  const lift = (event: PointerEvent<HTMLElement>, key: number, at: number) => {
    if (event.button !== 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    const row = list.current?.children[at].getBoundingClientRect().height ?? 0;
    setDrag({ key, from: at, to: at, start: event.clientY, by: 0, row });
  };
  const carry = (event: PointerEvent) => {
    if (!drag) return;
    const by = event.clientY - drag.start;
    const to = Math.min(Math.max(drag.from + Math.round(by / drag.row), 0), upcoming.length - 1);
    setDrag({ ...drag, by, to });
  };
  const drop = () => {
    if (drag && drag.to !== drag.from) send({ type: "move", key: drag.key, to: drag.to });
    setDrag(null);
  };
  const nudge = (event: KeyboardEvent, key: number, at: number, title: string) => {
    const to = event.key === "ArrowUp" ? at - 1 : event.key === "ArrowDown" ? at + 1 : -1;
    if (to < 0 || to >= upcoming.length) return;
    event.preventDefault();
    send({ type: "move", key, to });
    setSaid(`${title} is now ${to + 1} of ${upcoming.length}`);
  };
  const clear = () => {
    send({ type: "clear" });
    toast({
      title: "Queue cleared",
      action: { label: "Undo", onClick: () => send({ type: "restore", entries: upcoming }) },
    });
  };
  /** How far a row sits from its place while another is carried past it. */
  const shift = (key: number, at: number) => {
    if (!drag) return undefined;
    if (key === drag.key) return `translateY(${drag.by}px)`;
    if (at > drag.from && at <= drag.to) return `translateY(${-drag.row}px)`;
    if (at < drag.from && at >= drag.to) return `translateY(${drag.row}px)`;
    return undefined;
  };

  return (
    <div className="tpl-music-queue">
      {on ? (
        <section aria-label={playing ? "Now playing" : "Paused"}>
          <h3>{playing ? "Now playing" : "Paused"}</h3>
          <div className="tpl-music-row">
            <img src={coverOf(on.album.id)} alt="" />
            <span className="tpl-music-lines">
              <strong>{on.title}</strong>
              <span>{on.album.artist}</span>
            </span>
            <span className="tpl-music-time">{clock(on.seconds)}</span>
          </div>
        </section>
      ) : null}
      <section aria-label="Next">
        <div className="tpl-music-next">
          <h3>Next</h3>
          {upcoming.length ? (
            <>
              <span>
                {upcoming.length} {upcoming.length === 1 ? "track" : "tracks"}, {duration(left)}
              </span>
              <Button size="sm" variant="ghost" onClick={clear}>
                Clear
              </Button>
            </>
          ) : null}
        </div>
        {upcoming.length ? (
          <ol ref={list} data-dragging={drag ? true : undefined}>
            {upcoming.map(({ key, track }, at) => {
              const item = TRACKS.get(track);
              if (!item) return null;
              return (
                <li
                  key={key}
                  className="tpl-music-row"
                  data-carried={drag?.key === key || undefined}
                  style={{ transform: shift(key, at) }}
                >
                  <button
                    type="button"
                    className="tpl-music-grip"
                    aria-label={`Move ${item.title}, ${at + 1} of ${upcoming.length}`}
                    title="Drag, or press ↑ and ↓"
                    onPointerDown={(event) => lift(event, key, at)}
                    onPointerMove={carry}
                    onPointerUp={drop}
                    onPointerCancel={() => setDrag(null)}
                    onKeyDown={(event) => nudge(event, key, at, item.title)}
                  >
                    <Icon icon={GripIcon} size={14} />
                  </button>
                  <img src={coverOf(item.album.id)} alt="" />
                  <button
                    type="button"
                    className="tpl-music-lines"
                    aria-label={`Play now: ${item.title}, ${item.album.artist}`}
                    onClick={() => send({ type: "jump", key })}
                  >
                    <strong>{item.title}</strong> <span>{item.album.artist}</span>
                  </button>
                  <IconButton
                    size="xs"
                    icon={<Icon icon={CloseIcon} />}
                    label={`Take ${item.title} out of the queue`}
                    tooltip={false}
                    onClick={() => send({ type: "remove", key })}
                  />
                </li>
              );
            })}
          </ol>
        ) : (
          <p>
            {player.repeat === "off"
              ? "Nothing after this. Add a track or a whole record"
              : "The queue starts over after this"}
          </p>
        )}
      </section>
      <span className="tpl-music-sr" aria-live="polite">
        {said}
      </span>
    </div>
  );
}
