// The music player's shelf: every record as its sleeve, or as the spine you'd see pulled up to a shelf, as thick as the
// record is long. Either opens the record.

// ── Dependencies ──────────────────────────
import type { CSSProperties } from "react";
import { Icon, IconButton } from "../../../src";
import { PauseIcon, PlayIcon } from "../../../src/icons";
import { coverOf } from "./covers";
import { type Album, lengthOf, type Track } from "./data";

// ── Types ─────────────────────────────────
interface ShelfProps {
  albums: Album[];
  /** The record that's on, and whether it plays. */
  on: { album: Album; playing: boolean };
  spines: boolean;
  onOpen: (album: Album) => void;
  /** Plays a record from its start, or pauses the one that's on. */
  onPlay: (album: Album) => void;
  /** The track a search found on a record whose own name doesn't match. */
  hitOn: (album: Album) => Track | undefined;
  onPlayTrack: (track: Track) => void;
}

// ── Public API ────────────────────────────
/** The records, as sleeves or spines. */
export function Shelf({ albums, on, spines, onOpen, onPlay, hitOn, onPlayTrack }: ShelfProps) {
  if (spines)
    return (
      <ul className="tpl-music-spines tpl-turn">
        {albums.map((album) => (
          <li key={album.id} data-on={album === on.album || undefined}>
            <button
              type="button"
              aria-label={`${album.title}, ${album.artist}`}
              style={
                {
                  "--paper": album.spine[0],
                  "--ink": album.spine[1],
                  "--thick": lengthOf(album) / 60,
                } as CSSProperties
              }
              onClick={() => onOpen(album)}
            >
              <strong>{album.title}</strong>
              <span>{album.artist}</span>
              <span>{album.catalog}</span>
            </button>
          </li>
        ))}
      </ul>
    );
  return (
    <ul className="tpl-music-sleeves tpl-turn">
      {albums.map((album) => {
        const playing = album === on.album && on.playing;
        const hit = hitOn(album);
        return (
          <li key={album.id}>
            <div className="tpl-music-front">
              <button type="button" aria-label={`Open ${album.title} by ${album.artist}`} onClick={() => onOpen(album)}>
                <img src={coverOf(album.id)} alt="" />
              </button>
              <IconButton
                variant="overlay"
                data-on={playing || undefined}
                icon={<Icon icon={playing ? PauseIcon : PlayIcon} variant="fill" />}
                label={`${playing ? "Pause" : "Play"} ${album.title}`}
                tooltip={false}
                onClick={() => onPlay(album)}
              />
            </div>
            <strong>{album.title}</strong>
            <span>
              {album.artist}, {album.year}
            </span>
            {hit ? (
              <button
                type="button"
                className="tpl-music-hit"
                aria-label={`Play ${hit.title}`}
                onClick={() => onPlayTrack(hit)}
              >
                {hit.title}, side {hit.place[0]}
              </button>
            ) : null}
          </li>
        );
      })}
    </ul>
  );
}
