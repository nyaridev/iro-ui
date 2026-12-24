// One frame of the film: the shot at a moment of a cut, with that cut's grade over it. The player, the timeline's
// pictures and the comparison all draw it.

// ── Dependencies ──────────────────────────
import { useId } from "react";
import { type Cut, shotAt } from "./film";
import { SCENES } from "./scenes";

// ── Public API ────────────────────────────
/** The frame at a time; decoration unless it's named. */
export function Frame({ cut, time, label }: { cut: Cut; time: number; label?: string }) {
  const own = useId().replace(/\W/g, "");
  const shot = shotAt(cut, time);
  const s = Math.max(time - shot.start, 0);
  return (
    <svg
      className="tpl-review-frame"
      viewBox="0 0 960 432"
      preserveAspectRatio="xMidYMid slice"
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      {SCENES[shot.scene]({
        t: s / shot.seconds,
        s,
        id: (name) => `${own}-${name}`,
        paint: (name) => `url(#${own}-${name})`,
      })}
      {/* Cut 3 came before the grade: flatter, and cold in the lights. */}
      {cut.id === "cut-3" ? <path fill="#6f8fb0" opacity=".26" d="M0 0h960v432H0z" /> : null}
    </svg>
  );
}
