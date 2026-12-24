// Recordings' player: the waveform to seek with, and Play, the time and the sound under it.

// ── Dependencies ──────────────────────────
import { type RefObject, useState } from "react";
import { Icon, IconButton } from "../../../src";
import { PauseIcon, PlayIcon, VolumeIcon, VolumeOffIcon } from "../../../src/icons";
import { barsOf, clock, lengthOf, type Recording } from "./data";
import { Waveform } from "./Waveform";

// ── Types ─────────────────────────────────
interface PlayerProps {
  recording: Recording;
  src: string;
  audio: RefObject<HTMLAudioElement | null>;
  time: number;
  /** The marked lines' starts. */
  marks: number[];
  onTime: (time: number) => void;
  onSeek: (time: number) => void;
}

// ── Public API ────────────────────────────
/** One recording's sound. Give it a new `key` per recording. */
export function Player({ recording, src, audio, time, marks, onTime, onSeek }: PlayerProps) {
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  return (
    <section className="tpl-recordings-player tpl-turn" aria-label="Player">
      <audio
        ref={audio}
        src={src || undefined}
        muted={muted}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onTimeUpdate={(event) => onTime(event.currentTarget.currentTime)}
      />
      <Waveform bars={barsOf(recording)} length={lengthOf(recording)} time={time} marks={marks} onSeek={onSeek} />
      <div className="tpl-recordings-keys">
        <IconButton
          variant="primary"
          icon={<Icon icon={playing ? PauseIcon : PlayIcon} variant="fill" />}
          label={playing ? "Pause" : "Play"}
          onClick={() => (playing ? audio.current?.pause() : audio.current?.play())}
        />
        <span className="tpl-recordings-time">
          {clock(time)} <span>/ {clock(lengthOf(recording))}</span>
        </span>
        <div className="tpl-recordings-legend">
          <span data-guest>{recording.guest}</span>
          <span>Ines Ferreira, interviewer</span>
        </div>
        <IconButton
          icon={<Icon icon={muted ? VolumeOffIcon : VolumeIcon} />}
          label={muted ? "Unmute" : "Mute"}
          onClick={() => setMuted(!muted)}
        />
      </div>
    </section>
  );
}
