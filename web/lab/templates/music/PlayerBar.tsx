// The music player's bar: what's on, the transport with its seek bar, the volume and the way to the queue. It stays put
// while the pages above it change. On a narrow column it keeps what's on, Play and a line for the time; a press on what's
// on opens the rest in a sheet.

// ── Dependencies ──────────────────────────
import { type CSSProperties, type ReactNode, useState } from "react";
import { Button, Drawer, Icon, IconButton, Slider } from "../../../src";
import {
  PauseIcon,
  PlayIcon,
  RepeatIcon,
  RepeatOnceIcon,
  ShuffleIcon,
  SkipBackIcon,
  SkipForwardIcon,
  VolumeIcon,
  VolumeLowIcon,
  VolumeOffIcon,
} from "../../../src/icons";
import { coverOf } from "./covers";
import { clock, TRACKS } from "./data";
import type { PlayerAction, PlayerState, Repeat } from "./player";

// ── Types ─────────────────────────────────
interface PlayerBarProps {
  player: PlayerState;
  send: (action: PlayerAction) => void;
  onOpenAlbum: () => void;
  /** The buttons that show the queue. */
  queue: ReactNode;
}

// ── Constants ─────────────────────────────
const REPEATS: Record<Repeat, string> = {
  off: "Repeat is off",
  all: "Repeats the queue",
  one: "Repeats this track",
};

// ── Public API ────────────────────────────
/** What's playing and everything that steers it. */
export function PlayerBar({ player, send, onOpenAlbum, queue }: PlayerBarProps) {
  const { current, time, playing, shuffle, repeat, volume, muted } = player;
  const [open, setOpen] = useState(false);
  const track = TRACKS.get(current.track);
  if (!track) return null;
  const { album, title, seconds } = track;
  const level = muted ? 0 : volume;
  const loudness = <Icon icon={level === 0 ? VolumeOffIcon : level < 50 ? VolumeLowIcon : VolumeIcon} />;
  const lines = (
    <span className="tpl-music-lines">
      <strong>{title}</strong>
      <span>{album.artist}</span>
    </span>
  );
  const loud = (
    <div className="tpl-music-volume">
      <IconButton icon={loudness} label={muted ? "Unmute" : "Mute"} onClick={() => send({ type: "mute" })} />
      <Slider
        size="sm"
        aria-label="Volume"
        value={level}
        onValueChange={(next) => send({ type: "volume", volume: next })}
      />
    </div>
  );
  const transport = (
    <div className="tpl-music-transport">
      <IconButton
        icon={<Icon icon={ShuffleIcon} />}
        label={shuffle ? "Shuffle is on" : "Shuffle"}
        active={shuffle}
        onClick={() => send({ type: "shuffle" })}
      />
      <IconButton
        icon={<Icon icon={SkipBackIcon} variant="fill" />}
        label="Previous"
        onClick={() => send({ type: "previous" })}
      />
      <IconButton
        variant="primary"
        size="lg"
        icon={<Icon icon={playing ? PauseIcon : PlayIcon} variant="fill" />}
        label={playing ? "Pause" : "Play"}
        onClick={() => send({ type: "toggle" })}
      />
      <IconButton
        icon={<Icon icon={SkipForwardIcon} variant="fill" />}
        label="Next"
        onClick={() => send({ type: "next" })}
      />
      <IconButton
        icon={<Icon icon={repeat === "one" ? RepeatOnceIcon : RepeatIcon} />}
        label={REPEATS[repeat]}
        active={repeat !== "off"}
        onClick={() => send({ type: "repeat" })}
      />
    </div>
  );
  const seek = (
    <div className="tpl-music-seek">
      <span className="tpl-music-time">{clock(time)}</span>
      <Slider
        size="sm"
        aria-label={`Place in ${title}`}
        max={seconds}
        largeStep={15}
        value={Math.floor(time)}
        onValueChange={(next) => send({ type: "seek", time: next })}
      />
      <span className="tpl-music-time">{clock(seconds)}</span>
    </div>
  );

  return (
    <section className="tpl-music-bar" aria-label="Player">
      <span
        className="tpl-music-line tpl-music-narrow"
        aria-hidden="true"
        style={{ "--at": time / seconds } as CSSProperties}
      />
      <div className="tpl-music-on">
        <button type="button" className="tpl-music-wide" aria-label={`Open ${album.title}`} onClick={onOpenAlbum}>
          <img src={coverOf(album.id)} alt="" />
        </button>
        <span className="tpl-music-wide tpl-music-lines">
          <strong>{title}</strong>
          <span>{album.artist}</span>
        </span>
        <Drawer
          title={playing ? "Now playing" : "Paused"}
          open={open}
          onOpenChange={setOpen}
          trigger={
            <button type="button" className="tpl-music-narrow" data-lab-state="click">
              <img src={coverOf(album.id)} alt="" />
              {lines}
            </button>
          }
        >
          <div className="tpl-music-now">
            <img src={coverOf(album.id)} alt={`Sleeve of ${album.title}`} />
            {lines}
            {seek}
            {transport}
            {loud}
            <Button
              variant="ghost"
              onClick={() => {
                setOpen(false);
                onOpenAlbum();
              }}
            >
              Open the record
            </Button>
          </div>
        </Drawer>
      </div>

      {transport}
      {seek}

      <div className="tpl-music-extra">
        {loud}
        <IconButton
          className="tpl-music-narrow"
          icon={<Icon icon={playing ? PauseIcon : PlayIcon} variant="fill" />}
          label={playing ? "Pause" : "Play"}
          onClick={() => send({ type: "toggle" })}
        />
        {queue}
      </div>
    </section>
  );
}
