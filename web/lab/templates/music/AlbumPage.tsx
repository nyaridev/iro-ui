// A record's page in the music player: the sleeve with the disc half out of it, who made it and when, and its two sides
// of tracks. A track plays from there on, or goes into the queue.

// ── Dependencies ──────────────────────────
import { Button, Icon, IconButton, Menu } from "../../../src";
import { ArrowLeftIcon, ListPlusIcon, MoreHorizontalIcon, PauseIcon, PlayIcon, PlaylistIcon } from "../../../src/icons";
import { coverOf } from "./covers";
import { Disc } from "./Disc";
import { type Album, clock, duration, lengthOf, type Track, tracksOf } from "./data";

// ── Types ─────────────────────────────────
interface AlbumPageProps {
  album: Album;
  /** The track that's on, if it's one of this record's. */
  current: Track | null;
  time: number;
  playing: boolean;
  onBack: () => void;
  /** Plays the record from a track on. */
  onPlay: (at: number) => void;
  onToggle: () => void;
  onAdd: (tracks: Track[], next: boolean) => void;
}

// ── Public API ────────────────────────────
/** One record: sleeve, disc and tracks. */
export function AlbumPage({ album, current, time, playing, onBack, onPlay, onToggle, onAdd }: AlbumPageProps) {
  const tracks = tracksOf(album);
  const side = current?.place.startsWith("B") ? 1 : 0;
  const before = tracks
    .slice(0, current ? tracks.findIndex(({ id }) => id === current.id) : 0)
    .filter(({ place }) => place.startsWith("AB"[side]))
    .reduce((sum, { seconds }) => sum + seconds, 0);

  return (
    <article className="tpl-music-album tpl-turn">
      <Button size="sm" variant="ghost" icon={<Icon icon={ArrowLeftIcon} />} onClick={onBack}>
        All records
      </Button>
      <header>
        <div className="tpl-music-record">
          <Disc
            album={album}
            side={side}
            played={current ? before + time : null}
            turning={Boolean(current) && playing}
          />
          <img src={coverOf(album.id)} alt={`Sleeve of ${album.title}`} />
        </div>
        <div className="tpl-music-about">
          <h1>{album.title}</h1>
          <p>{album.artist}</p>
          <dl>
            <div>
              <dt>Released</dt>
              <dd>{album.year}</dd>
            </div>
            <div>
              <dt>Label</dt>
              <dd>
                {album.label}, {album.catalog}
              </dd>
            </div>
            <div>
              <dt>Length</dt>
              <dd>{duration(lengthOf(album))}</dd>
            </div>
          </dl>
          <div className="tpl-music-actions">
            <Button
              variant="primary"
              icon={<Icon icon={current && playing ? PauseIcon : PlayIcon} variant="fill" />}
              onClick={() => (current ? onToggle() : onPlay(0))}
            >
              {current ? (playing ? "Pause" : "Resume") : "Play"}
            </Button>
            <Button icon={<Icon icon={ListPlusIcon} />} onClick={() => onAdd(tracks, false)}>
              Add to queue
            </Button>
          </div>
        </div>
      </header>

      <div className="tpl-music-sides">
        {album.sides.map((list, at) => {
          const letter = "AB"[at];
          return (
            <section key={letter} aria-label={`Side ${letter}`}>
              <h2>
                Side {letter}
                <span>{clock(list.reduce((sum, [, seconds]) => sum + seconds, 0))}</span>
              </h2>
              <ol>
                {tracks.map((track, n) =>
                  track.place.startsWith(letter) ? (
                    <li key={track.id} data-on={track.id === current?.id || undefined}>
                      <button
                        type="button"
                        aria-current={track.id === current?.id ? "true" : undefined}
                        onClick={() => (track.id === current?.id ? onToggle() : onPlay(n))}
                      >
                        <span className="tpl-music-place">
                          {track.id === current?.id ? (
                            <Icon
                              icon={playing ? PauseIcon : PlayIcon}
                              variant="fill"
                              size={14}
                              label={playing ? "Pause" : "Resume"}
                            />
                          ) : (
                            track.place
                          )}
                        </span>
                        <span className="tpl-music-name">{track.title}</span>
                        <span className="tpl-music-time">{clock(track.seconds)}</span>
                      </button>
                      <Menu
                        align="end"
                        items={[
                          {
                            label: "Play next",
                            icon: <Icon icon={ListPlusIcon} />,
                            onSelect: () => onAdd([track], true),
                          },
                          {
                            label: "Add to queue",
                            icon: <Icon icon={PlaylistIcon} />,
                            onSelect: () => onAdd([track], false),
                          },
                        ]}
                        trigger={
                          <IconButton
                            size="sm"
                            icon={<Icon icon={MoreHorizontalIcon} />}
                            label={`More for ${track.title}`}
                            tooltip={false}
                            data-lab-state={n ? undefined : "click"}
                          />
                        }
                      />
                    </li>
                  ) : null,
                )}
              </ol>
            </section>
          );
        })}
      </div>
    </article>
  );
}
