// Template: Biscuit tin, a family's photo library. Photos by trip and day in rows that keep each one's shape, a time
// scale of the year to jump by, favorites, albums and what's hidden, and a search by place or subject. A photo opens in
// the lightbox; picking some brings up a bar to put them in an album, favorite or hide them.

// ── Dependencies ──────────────────────────
import { type FormEvent, type ReactNode, useId, useRef, useState } from "react";
import {
  Button,
  Dialog,
  EmptyState,
  Field,
  FloatingBar,
  Icon,
  IconButton,
  Lightbox,
  Menu,
  type MenuEntry,
  Segmented,
  Tabs,
  TextField,
  Toaster,
  toast,
} from "../../../src";
import {
  ArrowLeftIcon,
  CloseIcon,
  EyeIcon,
  EyeOffIcon,
  FolderPlusIcon,
  GridDenseIcon,
  GridIcon,
  HeartIcon,
  type IconData,
  ImagesIcon,
  MoreHorizontalIcon,
  PencilIcon,
  PlusIcon,
  SearchIcon,
  TrashIcon,
} from "../../../src/icons";
import { pace } from "../glide";
import { Albums } from "./Albums";
import { PhotoRows } from "./PhotoRows";
import { ALBUMS, type Album, count, FAVORITES, fullDate, HIDDEN, matches, PHOTOS, pictureOf, span } from "./photos";
import { TimeScale } from "./TimeScale";

// ── Types ─────────────────────────────────
type View = "photos" | "favorites" | "albums" | "hidden";

// ── Constants ─────────────────────────────
const TITLES: Record<View, string> = {
  photos: "Photos",
  favorites: "Favorites",
  albums: "Albums",
  hidden: "Hidden",
};

/** What each view says while there's nothing in it. */
const EMPTY: Record<View, { icon: IconData; title: string; text: string }> = {
  photos: { icon: ImagesIcon, title: "Every photo is hidden", text: "Bring some back from Hidden" },
  favorites: { icon: HeartIcon, title: "No favorites yet", text: "Press the heart on a photo to keep it here" },
  albums: { icon: ImagesIcon, title: "This album is empty", text: "Select photos and add them to it" },
  hidden: { icon: EyeOffIcon, title: "Nothing is hidden", text: "Hidden photos leave every other view and wait here" },
};

// ── Private helpers ───────────────────────
/** A set with some ids put in or taken out. */
function changed(set: ReadonlySet<string>, ids: string[], on: boolean): Set<string> {
  const next = new Set(set);
  for (const id of ids) on ? next.add(id) : next.delete(id);
  return next;
}

/** The brand's mark: a round tin with its lid ajar. */
const Tin = () => (
  <svg className="tpl-gallery-mark" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M4 11.500v5.500c0 1.900 3.600 3.500 8 3.500s8-1.600 8-3.500v-5.500" />
    <ellipse cx="12" cy="11.500" rx="8" ry="3.500" />
    <path d="M5 6.800c2-2.400 8-4 12.500-3.200" />
  </svg>
);

// ── Public API ────────────────────────────
/** The photo library. */
export default function Gallery() {
  const [view, setView] = useState<View>("photos");
  const [albumId, setAlbumId] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [large, setLarge] = useState(true);
  const [favorites, setFavorites] = useState<ReadonlySet<string>>(() => new Set(FAVORITES));
  const [hidden, setHidden] = useState<ReadonlySet<string>>(() => new Set(HIDDEN));
  const [albums, setAlbums] = useState<Album[]>(ALBUMS);
  const [picked, setPicked] = useState<ReadonlySet<string>>(() => new Set());
  const [viewing, setViewing] = useState(false);
  /** The photo in the lightbox, by its place: when one leaves the view, the next takes over. */
  const [shown, setShown] = useState(0);
  const [naming, setNaming] = useState<"new" | "rename" | null>(null);
  const [name, setName] = useState("");
  const [current, setCurrent] = useState<string | null>(PHOTOS[0].date);
  const scroller = useRef<HTMLDivElement>(null);
  /** While a jump glides, its day stays marked instead of every one on the way; it ends once the scrolling does. */
  const jumping = useRef<number | undefined>(undefined);
  const jumped = () => {
    window.clearTimeout(jumping.current);
    jumping.current = window.setTimeout(() => {
      jumping.current = undefined;
    }, 150);
  };
  const form = useId();
  const made = useRef(ALBUMS.length);

  const album = albums.find(({ id }) => id === albumId);
  const words = query
    .toLowerCase()
    .split(/[\s,]+/)
    .filter(Boolean);
  const searching = words.length > 0;
  const covers = view === "albums" && !album && !searching;

  const photos = PHOTOS.filter((photo) => {
    if (hidden.has(photo.id) !== (view === "hidden" && !searching)) return false;
    if (searching) return matches(photo, words);
    if (view === "favorites") return favorites.has(photo.id);
    return album ? album.photos.includes(photo.id) : true;
  });
  const dates = photos.map(({ date }) => date);
  const days = [...new Set(dates)].map((date) => ({ date, count: dates.filter((each) => each === date).length }));
  const chosen = PHOTOS.filter(({ id }) => picked.has(id)).map(({ id }) => id);

  // ── What moves the page
  const show = (next: View, inside: string | null = null) => {
    setView(next);
    setAlbumId(inside);
    setQuery("");
    setPicked(new Set());
    setCurrent(null);
    if (scroller.current) scroller.current.scrollTop = 0;
  };
  const sections = () => Array.from(scroller.current?.querySelectorAll<HTMLElement>("[data-date]") ?? []);
  const follow = () => {
    const box = scroller.current;
    if (!box) return;
    if (jumping.current) return jumped();
    const top = box.getBoundingClientRect().top + box.clientHeight * 0.3;
    const passed = sections().filter((section) => section.getBoundingClientRect().top <= top);
    const end = box.scrollTop + box.clientHeight >= box.scrollHeight - 2;
    setCurrent((end ? sections().at(-1) : passed.at(-1))?.dataset.date ?? null);
  };
  const jump = (date: string) => {
    const box = scroller.current;
    const section = sections().find((each) => each.dataset.date === date);
    if (!box || !section) return;
    // A trip's first day brings the trip's heading with it.
    const target = section.previousElementSibling ? section : (section.closest(".tpl-gallery-trip") ?? section);
    jumped();
    box.scrollBy({
      top: target.getBoundingClientRect().top - box.getBoundingClientRect().top - 12,
      behavior: pace(box),
    });
    setCurrent(date);
  };

  // ── What changes the photos
  const favorite = (ids: string[], on: boolean) => {
    setFavorites(changed(favorites, ids, on));
    // There they leave the page.
    if (on || view !== "favorites" || searching) return;
    toast({
      title: `${count(ids.length)} taken out of favorites`,
      action: { label: "Undo", onClick: () => setFavorites((now) => changed(now, ids, true)) },
    });
  };
  const hide = (ids: string[], on: boolean) => {
    setHidden(changed(hidden, ids, on));
    setPicked(new Set());
    toast({
      title: on ? `${count(ids.length)} hidden` : `${count(ids.length)} back in the library`,
      tone: "success",
      // Only these photos go back: others may have been hidden since.
      action: { label: "Undo", onClick: () => setHidden((now) => changed(now, ids, !on)) },
    });
  };
  const addTo = (target: Album) => {
    const fresh = chosen.filter((id) => !target.photos.includes(id));
    setAlbums(albums.map((each) => (each.id === target.id ? { ...each, photos: [...each.photos, ...fresh] } : each)));
    setPicked(new Set());
    const already = chosen.length - fresh.length;
    toast({
      title: fresh.length ? `${count(fresh.length)} added to ${target.name}` : `Already in ${target.name}`,
      description: fresh.length && already ? `${count(already)} already there` : undefined,
      tone: "success",
      action: { label: "Open", onClick: () => show("albums", target.id) },
    });
  };
  const takeOut = () => {
    if (!album) return;
    const putBack = (each: Album) => ({ ...each, photos: [...new Set([...album.photos, ...each.photos])] });
    setAlbums(
      albums.map((each) => (each === album ? { ...each, photos: each.photos.filter((id) => !picked.has(id)) } : each)),
    );
    setPicked(new Set());
    toast({
      title: `${count(chosen.length)} taken out of ${album.name}`,
      action: {
        label: "Undo",
        onClick: () => setAlbums((now) => now.map((each) => (each.id === album.id ? putBack(each) : each))),
      },
    });
  };
  const create = (event: FormEvent) => {
    event.preventDefault();
    const title = name.trim();
    if (!title) return;
    setNaming(null);
    if (naming === "rename") {
      setAlbums(albums.map((each) => (each === album ? { ...each, name: title } : each)));
      return;
    }
    made.current += 1;
    const id = `album-${made.current}`;
    setAlbums([...albums, { id, name: title, photos: chosen }]);
    show("albums", id);
  };
  const startNaming = (what: "new" | "rename") => {
    setName(what === "rename" ? (album?.name ?? "") : "");
    setNaming(what);
  };
  const removeAlbum = (gone: Album) => {
    const at = albums.indexOf(gone);
    setAlbums(albums.filter((each) => each !== gone));
    show("albums");
    toast({
      title: `${gone.name} deleted`,
      description: "Its photos stay in the library",
      action: { label: "Undo", onClick: () => setAlbums((now) => [...now.slice(0, at), gone, ...now.slice(at)]) },
    });
  };

  const albumItems: MenuEntry[] = [
    ...albums.map((each) => ({
      label: each.name,
      icon: <Icon icon={ImagesIcon} />,
      hint: String(each.photos.length),
      onSelect: () => addTo(each),
    })),
    "separator",
    { label: "New album…", icon: <Icon icon={PlusIcon} />, onSelect: () => startNaming("new") },
  ];
  const slides = photos.map(({ id, about, place, date, time }) => ({
    src: pictureOf(id),
    alt: about,
    caption: `${about} · ${place}, ${fullDate(date)}, ${time}`,
  }));
  const allFavorite = chosen.length > 0 && chosen.every((id) => favorites.has(id));

  const heading = searching ? `Results for “${query.trim()}”` : (album?.name ?? TITLES[view]);
  const under = covers
    ? `${albums.length} ${albums.length === 1 ? "album" : "albums"}`
    : photos.length
      ? `${count(photos.length)}, ${span(dates)}`
      : count(0);

  let body: ReactNode;
  if (covers) body = <Albums albums={albums} onOpen={(id) => show("albums", id)} />;
  else if (photos.length)
    body = (
      <PhotoRows
        photos={photos}
        picked={picked}
        favorites={favorites}
        onOpen={(id) => {
          setShown(photos.findIndex((photo) => photo.id === id));
          setViewing(true);
        }}
        onPick={(ids, on) => setPicked(changed(picked, ids, on))}
        onFavorite={(id) => favorite([id], !favorites.has(id))}
      />
    );
  else if (searching)
    body = (
      <EmptyState
        icon={<Icon icon={SearchIcon} />}
        title="No photos found"
        action={<Button onClick={() => setQuery("")}>Clear the search</Button>}
      >
        Try a place, like Lisbon, or something on the photo, like rain
      </EmptyState>
    );
  else
    body = (
      <EmptyState icon={<Icon icon={EMPTY[view].icon} />} title={EMPTY[view].title}>
        {EMPTY[view].text}
      </EmptyState>
    );

  return (
    <div className="tpl-gallery">
      <div className="tpl-gallery-app">
        <header className="tpl-gallery-top">
          <span className="tpl-gallery-brand">
            <Tin />
            Biscuit tin
          </span>
          <div className="tpl-gallery-views">
            <Tabs
              variant="nav"
              aria-label="Library"
              tabs={(Object.keys(TITLES) as View[]).map((value) => ({ value, label: TITLES[value] }))}
              value={view}
              onValueChange={(next) => show(next)}
            />
          </div>
          <TextField
            size="sm"
            type="search"
            aria-label="Search by place or subject"
            placeholder="Place or subject"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setPicked(new Set());
            }}
            onClear={() => setQuery("")}
            start={<Icon icon={SearchIcon} />}
          />
        </header>

        <div className="tpl-gallery-body" data-bare={covers || !photos.length || undefined}>
          <div ref={scroller} className="tpl-gallery-scroll" onScroll={follow}>
            <div className="tpl-gallery-head">
              {album && !searching ? (
                <IconButton
                  icon={<Icon icon={ArrowLeftIcon} />}
                  label="All albums"
                  onClick={() => show("albums")}
                  className="tpl-gallery-back"
                />
              ) : null}
              <div>
                <h1>{heading}</h1>
                <p aria-live="polite">{under}</p>
              </div>
              {album && !searching ? (
                <Menu
                  align="end"
                  items={[
                    { label: "Rename", icon: <Icon icon={PencilIcon} />, onSelect: () => startNaming("rename") },
                    "separator",
                    {
                      label: "Delete album",
                      icon: <Icon icon={TrashIcon} />,
                      danger: true,
                      onSelect: () => removeAlbum(album),
                    },
                  ]}
                  trigger={
                    <IconButton
                      size="sm"
                      icon={<Icon icon={MoreHorizontalIcon} />}
                      label={`Actions for ${album.name}`}
                    />
                  }
                />
              ) : null}
              {covers ? (
                <Button
                  size="sm"
                  icon={<Icon icon={PlusIcon} />}
                  onClick={() => startNaming("new")}
                  data-lab-state="click"
                >
                  New album
                </Button>
              ) : (
                <Segmented
                  size="sm"
                  aria-label="Photo size"
                  value={large ? "large" : "small"}
                  onValueChange={(next) => setLarge(next === "large")}
                  options={[
                    { value: "large", title: "Large photos", icon: <Icon icon={GridIcon} /> },
                    { value: "small", title: "Small photos", icon: <Icon icon={GridDenseIcon} /> },
                  ]}
                />
              )}
            </div>
            <div
              key={`${view} ${albumId}`}
              className="tpl-gallery-photos tpl-turn"
              data-size={large ? undefined : "small"}
            >
              {body}
            </div>
            {picked.size ? (
              <div className="tpl-gallery-picked">
                <FloatingBar inline role="region" aria-label="Selected photos">
                  <strong>
                    {picked.size} <span>selected</span>
                  </strong>
                  <Menu
                    side="top"
                    items={albumItems}
                    trigger={
                      <Button size="sm" variant="primary" icon={<Icon icon={FolderPlusIcon} />} data-lab-state="click">
                        Add to album
                      </Button>
                    }
                  />
                  <IconButton
                    size="sm"
                    icon={<Icon icon={HeartIcon} variant={allFavorite ? "fill" : "normal"} />}
                    label={allFavorite ? "Take out of favorites" : "Add to favorites"}
                    active={allFavorite}
                    onClick={() => favorite(chosen, !allFavorite)}
                  />
                  <IconButton
                    size="sm"
                    icon={<Icon icon={view === "hidden" ? EyeIcon : EyeOffIcon} />}
                    label={view === "hidden" ? "Bring back" : "Hide"}
                    onClick={() => hide(chosen, view !== "hidden")}
                  />
                  {album ? (
                    <IconButton
                      size="sm"
                      icon={<Icon icon={TrashIcon} />}
                      label="Take out of this album"
                      onClick={takeOut}
                    />
                  ) : null}
                  <IconButton
                    size="sm"
                    icon={<Icon icon={CloseIcon} />}
                    label="Deselect all"
                    onClick={() => setPicked(new Set())}
                  />
                </FloatingBar>
              </div>
            ) : null}
          </div>
          {covers || !photos.length ? null : <TimeScale days={days} current={current ?? dates[0]} onJump={jump} />}
        </div>
      </div>

      <Lightbox
        images={slides}
        open={viewing && photos.length > 0}
        onOpenChange={setViewing}
        index={shown}
        onIndexChange={setShown}
        actions={(index) => {
          const { id } = photos[index];
          return (
            <IconButton
              variant="overlay"
              icon={<Icon icon={HeartIcon} variant={favorites.has(id) ? "fill" : "normal"} />}
              label={favorites.has(id) ? "Take out of favorites" : "Add to favorites"}
              active={favorites.has(id)}
              onClick={() => favorite([id], !favorites.has(id))}
            />
          );
        }}
      />
      <Dialog
        size="sm"
        title={naming === "rename" ? "Rename album" : "New album"}
        description={
          naming === "rename" ? undefined : chosen.length ? `Starts with ${count(chosen.length)}` : "Starts empty"
        }
        open={naming !== null}
        onOpenChange={(open) => open || setNaming(null)}
        footer={
          <>
            <Button onClick={() => setNaming(null)}>Cancel</Button>
            <Button type="submit" form={form} variant="primary" disabled={!name.trim()}>
              {naming === "rename" ? "Rename" : "Create"}
            </Button>
          </>
        }
      >
        <form id={form} onSubmit={create}>
          <Field label="Name">
            <TextField value={name} onChange={(event) => setName(event.target.value)} maxLength={40} />
          </Field>
        </form>
      </Dialog>
      <Toaster />
    </div>
  );
}
