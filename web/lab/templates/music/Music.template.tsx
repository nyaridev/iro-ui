// Template: Runout, a player for a shelf of records. The shelf as sleeves or spines, a record's page with its disc and
// its two sides, a queue to reorder beside them, and a bar that plays on whichever page is open. Nothing sounds: a timer
// keeps the time while it plays. On a narrow column the queue moves into a sheet, and the bar keeps what's on and Play: a
// press on it opens the rest.

// ── Dependencies ──────────────────────────
import { useLayoutEffect, useRef, useState } from "react";
import {
  Button,
  EmptyState,
  Icon,
  IconButton,
  Segmented,
  Select,
  Sheet,
  TextField,
  Toaster,
  toast,
} from "../../../src";
import { ColumnsIcon, DiscIcon, GridIcon, PlaylistIcon, SearchIcon } from "../../../src/icons";
import { AlbumPage } from "./AlbumPage";
import { ALBUMS, type Album, duration, lengthOf, TRACKS, type Track, tracksOf } from "./data";
import { PlayerBar } from "./PlayerBar";
import { usePlayer } from "./player";
import { QueueList } from "./QueueList";
import { Shelf } from "./Shelf";

// ── Types ─────────────────────────────────
type Order = "added" | "artist" | "title" | "year";

// ── Constants ─────────────────────────────
const ORDERS: { value: Order; label: string }[] = [
  { value: "added", label: "Newest on the shelf" },
  { value: "artist", label: "Artist" },
  { value: "title", label: "Title" },
  { value: "year", label: "Year" },
];

/** Names are filed without their article, as on any shelf. */
const filed = (name: string) => name.replace(/^The /, "");

const SORTS: Record<Order, (a: Album, b: Album) => number> = {
  added: (a, b) => b.added.localeCompare(a.added),
  artist: (a, b) => filed(a.artist).localeCompare(filed(b.artist)),
  title: (a, b) => filed(a.title).localeCompare(filed(b.title)),
  year: (a, b) => a.year - b.year,
};

/** Where it was left: into the third track of a record, with two from another after it. */
const LEFT = [
  ...tracksOf(ALBUMS.find(({ id }) => id === "motorway") ?? ALBUMS[0]),
  ...tracksOf(ALBUMS.find(({ id }) => id === "hothouse") ?? ALBUMS[0]).slice(4, 6),
].map(({ id }) => id);

// ── Public API ────────────────────────────
/** The record player. */
export default function Music() {
  const [player, send] = usePlayer(LEFT, 2, 137);
  const [openId, setOpenId] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [order, setOrder] = useState<Order>("added");
  const [spines, setSpines] = useState(false);
  const [queueOpen, setQueueOpen] = useState(true);
  const page = useRef<HTMLDivElement>(null);
  /** Where the shelf was scrolled to when a record was opened. */
  const shelfAt = useRef(0);

  const track = TRACKS.get(player.current.track) ?? tracksOf(ALBUMS[0])[0];
  const open = ALBUMS.find(({ id }) => id === openId);
  const needle = query.trim().toLowerCase();
  const albums = ALBUMS.filter(({ title, artist, sides }) =>
    [title, artist, ...sides.flat().map(([name]) => name)].some((text) => text.toLowerCase().includes(needle)),
  ).sort(SORTS[order]);

  const show = (album: Album | null) => {
    if (!open && page.current) shelfAt.current = page.current.scrollTop;
    setOpenId(album?.id ?? null);
  };
  // A record opens at its top; the shelf is where it was left.
  useLayoutEffect(() => {
    if (page.current) page.current.scrollTop = openId ? 0 : shelfAt.current;
  }, [openId]);
  const hitOn = ({ title, artist, ...album }: Album) =>
    needle && ![title, artist].some((text) => text.toLowerCase().includes(needle))
      ? tracksOf({ title, artist, ...album }).find((each) => each.title.toLowerCase().includes(needle))
      : undefined;
  const play = (album: Album, at = 0) => send({ type: "play", tracks: tracksOf(album).map(({ id }) => id), at });
  const add = (tracks: Track[], next: boolean) => {
    send({ type: "add", tracks: tracks.map(({ id }) => id), next });
    toast({
      title: next
        ? `${tracks[0].title} plays next`
        : `${tracks.length === 1 ? tracks[0].title : tracks[0].album.title} is in the queue`,
      tone: "success",
    });
  };

  return (
    <div className="tpl-music">
      <div className="tpl-music-app" data-queue={queueOpen || undefined}>
        <div ref={page} className="tpl-music-page">
          {open ? (
            <AlbumPage
              album={open}
              current={track.album === open ? track : null}
              time={player.time}
              playing={player.playing}
              onBack={() => show(null)}
              onPlay={(at) => play(open, at)}
              onToggle={() => send({ type: "toggle" })}
              onAdd={add}
            />
          ) : (
            <>
              <header className="tpl-music-head">
                <span className="tpl-music-brand">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 7.500a4.500 4.500 0 1 0 4.500 4.500c0-3.600-2.400-6.400-6-7.200" />
                  </svg>
                  Runout
                </span>
                <TextField
                  size="sm"
                  type="search"
                  aria-label="Search records and tracks"
                  placeholder="Record, artist or track"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  onClear={() => setQuery("")}
                  start={<Icon icon={SearchIcon} />}
                />
              </header>
              <div className="tpl-music-tools">
                <div>
                  <h1>Records</h1>
                  <p aria-live="polite">
                    {needle
                      ? `${albums.length} of ${ALBUMS.length}`
                      : `${ALBUMS.length} records, ${duration(ALBUMS.reduce((sum, album) => sum + lengthOf(album), 0))}`}
                  </p>
                </div>
                <Select
                  size="sm"
                  aria-label="Order"
                  options={ORDERS}
                  value={order}
                  onValueChange={(next) => next && setOrder(next)}
                />
                <Segmented
                  size="sm"
                  aria-label="Show records as"
                  value={spines ? "spines" : "sleeves"}
                  onValueChange={(next) => setSpines(next === "spines")}
                  options={[
                    { value: "sleeves", title: "Sleeves", icon: <Icon icon={GridIcon} /> },
                    { value: "spines", title: "Spines", icon: <Icon icon={ColumnsIcon} /> },
                  ]}
                />
              </div>
              {albums.length ? (
                <Shelf
                  albums={albums}
                  spines={spines}
                  on={{ album: track.album, playing: player.playing }}
                  onOpen={show}
                  onPlay={(album) => (album === track.album ? send({ type: "toggle" }) : play(album))}
                  hitOn={hitOn}
                  onPlayTrack={({ album, id }) =>
                    play(
                      album,
                      tracksOf(album).findIndex((each) => each.id === id),
                    )
                  }
                />
              ) : (
                <EmptyState
                  icon={<Icon icon={DiscIcon} />}
                  title={`Nothing on the shelf matches “${query.trim()}”`}
                  action={<Button onClick={() => setQuery("")}>Clear the search</Button>}
                />
              )}
            </>
          )}
        </div>

        {queueOpen ? (
          <aside className="tpl-music-side" aria-label="Queue">
            <h2>Queue</h2>
            <QueueList player={player} send={send} />
          </aside>
        ) : null}

        <PlayerBar
          player={player}
          send={send}
          onOpenAlbum={() => show(track.album)}
          queue={
            <>
              <IconButton
                className="tpl-music-dock"
                icon={<Icon icon={PlaylistIcon} />}
                label={queueOpen ? "Hide the queue" : "Show the queue"}
                active={queueOpen}
                onClick={() => setQueueOpen(!queueOpen)}
              />
              <Sheet
                title="Queue"
                trigger={
                  <IconButton
                    className="tpl-music-pull"
                    icon={<Icon icon={PlaylistIcon} />}
                    label="Queue"
                    data-lab-state="click"
                  />
                }
              >
                <QueueList player={player} send={send} />
              </Sheet>
            </>
          }
        />
      </div>
      <Toaster />
    </div>
  );
}
