// The gallery's photos by trip and day: each day a run of rows whose photos share a height and keep their own shapes. A
// photo opens on a press, or joins the pick while something is picked; its corners hold the pick and the heart.

// ── Dependencies ──────────────────────────
import type { CSSProperties } from "react";
import { Button, Checkbox, Icon, IconButton } from "../../../src";
import { HeartIcon } from "../../../src/icons";
import { count, dayName, type Photo, pictureOf, span } from "./photos";

// ── Types ─────────────────────────────────
interface PhotoRowsProps {
  photos: Photo[];
  picked: ReadonlySet<string>;
  favorites: ReadonlySet<string>;
  onOpen: (id: string) => void;
  onPick: (ids: string[], on: boolean) => void;
  onFavorite: (id: string) => void;
}

// ── Private helpers ───────────────────────
/** Photos in runs that share something, in the order they come. */
function runs(photos: Photo[], by: "trip" | "date"): Photo[][] {
  const found = new Map<string, Photo[]>();
  for (const photo of photos) found.set(photo[by], [...(found.get(photo[by]) ?? []), photo]);
  return [...found.values()];
}

// ── Public API ────────────────────────────
/** Every photo, under its trip and its day. */
export function PhotoRows({ photos, picked, favorites, onOpen, onPick, onFavorite }: PhotoRowsProps) {
  return runs(photos, "trip").map((trip) => {
    const days = runs(trip, "date");
    return (
      <section key={trip[0].trip} className="tpl-gallery-trip" aria-label={trip[0].trip}>
        <header>
          <h2>{trip[0].trip}</h2>
          <span>
            {span(days.map(([{ date }]) => date))} · {count(trip.length)}
          </span>
        </header>
        <div className="tpl-gallery-days">
          {days.map((day) => {
            const [{ date, place }] = day;
            const all = day.every(({ id }) => picked.has(id));
            const wide = day.reduce((sum, { ratio }) => sum + ratio, 0);
            return (
              <section
                key={date}
                className="tpl-gallery-day"
                data-date={date}
                aria-label={dayName(date)}
                style={{ "--wide": wide } as CSSProperties}
              >
                <div className="tpl-gallery-day-head">
                  <h3>
                    {dayName(date)} <span>{place}</span>
                  </h3>
                  <Button
                    size="sm"
                    variant="ghost"
                    className="tpl-gallery-all"
                    data-on={picked.size > 0 || undefined}
                    onClick={() =>
                      onPick(
                        day.map(({ id }) => id),
                        !all,
                      )
                    }
                  >
                    {all ? "Deselect" : "Select"}
                    <span className="tpl-gallery-sr"> {dayName(date)}</span>
                  </Button>
                </div>
                <ul className="tpl-gallery-row">
                  {day.map(({ id, about, ratio }) => (
                    <li
                      key={id}
                      data-picked={picked.has(id) || undefined}
                      style={{ "--ratio": ratio } as CSSProperties}
                    >
                      <button
                        type="button"
                        className="tpl-gallery-photo"
                        aria-label={picked.size ? `Select ${about}` : `Open ${about}`}
                        aria-pressed={picked.size ? picked.has(id) : undefined}
                        onClick={() => (picked.size ? onPick([id], !picked.has(id)) : onOpen(id))}
                      >
                        <img src={pictureOf(id)} alt="" loading="lazy" decoding="async" />
                      </button>
                      <span className="tpl-gallery-check" data-on={picked.size > 0 || undefined}>
                        <Checkbox
                          aria-label={`Select ${about}`}
                          checked={picked.has(id)}
                          onCheckedChange={(on) => onPick([id], on)}
                        />
                      </span>
                      <IconButton
                        size="sm"
                        variant="overlay"
                        className="tpl-gallery-heart"
                        data-on={favorites.has(id) || undefined}
                        icon={<Icon icon={HeartIcon} variant={favorites.has(id) ? "fill" : "normal"} />}
                        label={favorites.has(id) ? `Take ${about} out of favorites` : `Add ${about} to favorites`}
                        tooltip={false}
                        active={favorites.has(id)}
                        onClick={() => onFavorite(id)}
                      />
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>
      </section>
    );
  });
}
