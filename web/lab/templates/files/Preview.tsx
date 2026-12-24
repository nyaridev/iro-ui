// Template part: what a file looks like, as a small sheet or photo; folders and unknown kinds keep their icon.

// ── Dependencies ──────────────────────────
import type { ReactNode } from "react";
import { Icon } from "../../../src";
import { type HarborHour, harborPhoto } from "../harborPhoto";
import type { Entry } from "./Details";

// ── Constants ─────────────────────────────
/** The sample's pictures by name; any other picture shows the first. */
const PHOTOS: Record<string, HarborHour> = {
  "Cover.png": "dawn",
  "Team photo.jpg": "noon",
  "Beach.jpg": "noon",
  "Harbor at night.jpg": "night",
  "Fog.png": "fog",
};

const bar = (x: number, y: number, width: number, height = 2, className?: string) => (
  <rect key={`${x}-${y}`} x={x} y={y} width={width} height={height} rx={1} className={className} />
);

/** Lines of text down a page, the widths repeating. */
const text = (from: number, count: number, widths = [40, 36, 40, 28]) =>
  Array.from({ length: count }, (_, index) =>
    bar(8, from + index * 6, widths[index % widths.length], 2, "tpl-files-faint"),
  );

/** What's on the sheet, by extension. */
const SHEETS: Record<string, ReactNode> = {
  pdf: [
    bar(8, 9, 26, 4),
    ...text(18, 3),
    ...[10, 16, 13, 22].map((height, index) => (
      <rect
        key={height}
        x={10 + index * 10}
        y={62 - height}
        width={6}
        height={height}
        className={index === 3 ? "tpl-files-lead" : "tpl-files-faint"}
      />
    )),
    bar(8, 63, 40, 1),
  ],
  csv: [0, 1, 2, 3, 4, 5, 6, 7].flatMap((row) =>
    [0, 1, 2].map((column) => bar(8 + column * 14, 10 + row * 7.5, 11, 2.5, row === 0 ? undefined : "tpl-files-faint")),
  ),
  md: [bar(8, 10, 22, 4), ...text(20, 8)],
  docx: [bar(12, 10, 32, 4), ...text(20, 8, [40, 40, 38, 24])],
  ts: [
    [8, 14],
    [12, 24],
    [12, 18],
    [16, 26],
    [16, 14],
    [12, 8],
    [8, 6],
    [8, 20],
  ].map(([x, width], index) => bar(x, 11 + index * 7, width, 2.5, index % 3 === 1 ? "tpl-files-lead" : undefined)),
};

// ── Public API ────────────────────────────
/** An item's preview, filling the box it's in. */
export function Preview({ entry }: { entry: Pick<Entry, "name" | "icon" | "folder"> }) {
  const ext = entry.folder ? "" : (entry.name.split(".").pop() ?? "").toLowerCase();
  if (ext === "png" || ext === "jpg")
    return <img className="tpl-files-photo" src={harborPhoto(PHOTOS[entry.name] ?? "dawn")} alt="" />;
  if (!SHEETS[ext]) return <Icon icon={entry.icon} size={40} />;
  return (
    <svg className="tpl-files-paper" viewBox="0 0 56 74" aria-hidden="true">
      <rect x="0.5" y="0.5" width="55" height="73" rx="3" />
      {SHEETS[ext]}
    </svg>
  );
}
