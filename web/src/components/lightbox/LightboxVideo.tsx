// LightboxVideo: Lightbox's video with controls in the style's look: play, the time, a seek bar, mute and full screen, on
// a bar over the picture's foot. The bar goes away while the video plays and the pointer rests, and is always there while
// it's paused or when the keyboard is on it. A click on the picture plays and pauses.

// ── Dependencies ──────────────────────────
import {
  type CSSProperties,
  type KeyboardEvent,
  type MouseEvent,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { FullscreenExitIcon, FullscreenIcon } from "../../icons/set/arrows";
import { clock } from "../audio-player/clock";
import { Icon } from "../icon/Icon";
import { IconButton } from "../icon-button/IconButton";
import { PauseGlyph, PlayGlyph, VolumeGlyph, VolumeOffGlyph } from "../shared/glyphs";
import { Slider } from "../slider/Slider";

// ── Constants ─────────────────────────────
/** How long the pointer rests before the bar goes away, in ms. */
const REST = 2500;

// ── Types ─────────────────────────────────
interface LightboxVideoProps {
  src: string;
  poster: string;
  label: string;
  /** The size it's shown at, from its own size in pixels. */
  sizeOf: (width: number, height: number) => CSSProperties;
  /** Its size in pixels, when the app knows it; else it's read from the video. */
  width?: number;
  height?: number;
  onAuxClick: (event: MouseEvent) => void;
}

// ── Private helpers ───────────────────────
/** The seek bar's keys stay with it: Lightbox steps through the pictures with the arrows. */
function keepKeys(event: KeyboardEvent) {
  if ((event.target as Element).closest(".iro-slider")) event.stopPropagation();
}

// ── Public API ────────────────────────────
/** A looping video with its own controls. */
export function LightboxVideo({ src, poster, label, sizeOf, width, height, onAuxClick }: LightboxVideoProps) {
  const box = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [muted, setMuted] = useState(false);
  const [full, setFull] = useState(false);
  const [own, setOwn] = useState<{ width: number; height: number } | null>(null);
  const [resting, setResting] = useState(false);
  const rest = useRef(0);
  const wasResting = useRef(false);

  const wake = useCallback(() => {
    setResting(false);
    clearTimeout(rest.current);
    rest.current = window.setTimeout(() => setResting(true), REST);
  }, []);
  useEffect(() => {
    wake();
    return () => clearTimeout(rest.current);
  }, [wake]);

  useEffect(() => {
    const read = () => setFull(document.fullscreenElement !== null && document.fullscreenElement === box.current);
    document.addEventListener("fullscreenchange", read);
    return () => document.removeEventListener("fullscreenchange", read);
  }, []);

  // The browser tells the time four times a second, too few for a short clip's bar; nobody sees it while it's away.
  const hidden = playing && resting;
  useEffect(() => {
    if (!playing || hidden) return;
    let frame = requestAnimationFrame(function tick() {
      if (video.current) setTime(video.current.currentTime);
      frame = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(frame);
  }, [playing, hidden]);

  const toggle = () => {
    const node = video.current;
    if (!node) return;
    // Refused when the browser wants a click first or can't read the file: it stays paused, and says so.
    if (node.paused) node.play().catch(() => undefined);
    else node.pause();
  };
  const size = width && height ? { width, height } : own;

  return (
    // biome-ignore lint/a11y/noStaticElementInteractions: it only watches the pointer; the controls inside do the work.
    <div
      ref={box}
      className="iro-lightbox-video"
      data-resting={hidden || undefined}
      style={size && !full ? sizeOf(size.width, size.height) : undefined}
      onPointerMove={wake}
      onPointerDown={() => {
        wasResting.current = hidden;
        wake();
      }}
      onFocus={wake}
      onKeyDown={(event) => {
        wake();
        keepKeys(event);
      }}
    >
      {/* biome-ignore lint/a11y/useMediaCaption: apps' videos come without captions. */}
      <video
        ref={video}
        src={src}
        poster={poster}
        aria-label={label}
        autoPlay
        loop
        playsInline
        onAuxClick={onAuxClick}
        onClick={(event) => {
          // A finger has no hover: its first tap only brings the bar back.
          const touch = (event.nativeEvent as PointerEvent).pointerType === "touch";
          if (!(touch && wasResting.current)) toggle();
        }}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onLoadedMetadata={(event) =>
          setOwn({ width: event.currentTarget.videoWidth, height: event.currentTarget.videoHeight })
        }
        // A stream has no end to seek to.
        onDurationChange={(event) =>
          setDuration(Number.isFinite(event.currentTarget.duration) ? event.currentTarget.duration : 0)
        }
        onTimeUpdate={(event) => setTime(event.currentTarget.currentTime)}
        onVolumeChange={(event) => setMuted(event.currentTarget.muted)}
      />
      <div className="iro-lightbox-controls">
        <div className="iro-lightbox-controls-bar">
          <IconButton
            size="sm"
            icon={playing ? <PauseGlyph /> : <PlayGlyph />}
            label={playing ? "Pause" : "Play"}
            tooltip={false}
            onClick={toggle}
          />
          <span className="iro-lightbox-time">{clock(time)}</span>
          <Slider
            size="sm"
            aria-label="Seek"
            min={0}
            max={duration || 1}
            step={0.1}
            largeStep={5}
            value={Math.min(time, duration)}
            disabled={!duration}
            onValueChange={(next) => {
              if (video.current) video.current.currentTime = next;
              setTime(next);
            }}
          />
          <span className="iro-lightbox-time" data-end="">
            {clock(duration)}
          </span>
          <IconButton
            size="sm"
            icon={muted ? <VolumeOffGlyph /> : <VolumeGlyph />}
            label={muted ? "Unmute" : "Mute"}
            tooltip={false}
            onClick={() => {
              if (video.current) video.current.muted = !video.current.muted;
            }}
          />
          {document.fullscreenEnabled ? (
            <IconButton
              size="sm"
              icon={<Icon icon={full ? FullscreenExitIcon : FullscreenIcon} />}
              label={full ? "Exit full screen" : "Full screen"}
              tooltip={false}
              onClick={() => {
                // Refused in a frame that isn't allowed to: nothing changes.
                const change = full ? document.exitFullscreen() : box.current?.requestFullscreen();
                change?.catch(() => undefined);
              }}
            />
          ) : null}
        </div>
      </div>
    </div>
  );
}
