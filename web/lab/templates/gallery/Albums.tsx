// The gallery's albums: each one its first three photos laid like prints on a table, its name and how many it holds.

// ── Dependencies ──────────────────────────
import { Icon } from "../../../src";
import { ImagesIcon } from "../../../src/icons";
import { type Album, count, PHOTOS, pictureOf, span } from "./photos";

// ── Public API ────────────────────────────
/** The albums as covers; a press opens one. */
export function Albums({ albums, onOpen }: { albums: Album[]; onOpen: (id: string) => void }) {
  return (
    <ul className="tpl-gallery-albums">
      {albums.map(({ id, name, photos }) => (
        <li key={id}>
          <button type="button" onClick={() => onOpen(id)}>
            <span className="tpl-gallery-cover" data-count={Math.min(photos.length, 3)}>
              {photos.length ? (
                photos.slice(0, 3).map((photo) => <img key={photo} src={pictureOf(photo)} alt="" />)
              ) : (
                <Icon icon={ImagesIcon} size={24} />
              )}
            </span>
            <strong>{name}</strong>
            <span className="tpl-gallery-meta">
              {photos.length
                ? `${count(photos.length)} · ${span(PHOTOS.filter((photo) => photos.includes(photo.id)).map(({ date }) => date))}`
                : "Empty"}
            </span>
          </button>
        </li>
      ))}
    </ul>
  );
}
