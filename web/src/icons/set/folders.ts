// Folders and storage icons: folders, inboxes, archives and databases.

// ── Dependencies ──────────────────────────
import { c, dot, e, type IconParts, icon, p, r } from "../icon";
import {
  alert,
  BADGE_ARROW,
  BADGE_CLOCK,
  BADGE_GEAR,
  BADGE_HANDLE,
  BADGE_HANDS,
  BADGE_LENS,
  BADGE_LOCK,
  BADGE_PENCIL,
  BADGE_SHACKLE,
  BADGE_TEETH,
  block,
  CLOUD,
  check,
  cross,
  down,
  FRAME,
  heart,
  minus,
  person,
  plus,
  star,
  sync,
  up,
} from "../shapes";

// ── Constants ─────────────────────────────
const FOLDER = p(
  "M3 7.5a3 3 0 0 1 3-3h2.9a2 2 0 0 1 1.5.7l1 1.15a2 2 0 0 0 1.5.65H18a3 3 0 0 1 3 3v6.5a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3z",
);
/** The folder moved up and opened around a badge at its lower right. */
const FOLDER_OPEN =
  "M7.63 18.25H6a3 3 0 0 1-3-3v-9a3 3 0 0 1 3-3h2.9a2 2 0 0 1 1.5.7l1 1.15a2 2 0 0 0 1.5.65H18a3 3 0 0 1 3 3v.65";
/** A folder with a badge beside it. */
const folderBeside = (badge: string, rest: IconParts = {}): IconParts => ({
  body: `${p(FOLDER_OPEN)}${badge}`,
  pieces: `${p(`${FOLDER_OPEN}A8.75 8.75 0 0 0 7.63 18.25z`)}${badge}`,
  ...rest,
});
const BOX = p(
  "M3.5 8.75 5.6 4.9A2.75 2.75 0 0 1 8 3.5h8a2.75 2.75 0 0 1 2.4 1.4l2.1 3.85v8.75a3 3 0 0 1-3 3h-11a3 3 0 0 1-3-3z",
);
const LID = r(3, 4, 18, 5, 1.5);
const CRATE = p("M4.5 9v8.5a3 3 0 0 0 3 3h9a3 3 0 0 0 3-3V9");
const ARCHIVE_PIECES = `${block(3, 4, 18, 3, [1.5, 1.5, 0.5, 0.5])}${block(4.5, 11, 15, 9.5, [0.5, 0.5, 3, 3])}`;
/** A database moved left, with a badge at its lower right, centered on (17.75, 18): opened 7.25 around it. */
const databaseBeside = (badge: string): IconParts => ({
  body: `${e(11, 5.5, 8, 2.5)}${p("M3 5.5v13C3 19.88 6.58 21 11 21M19 10.86V5.5")}`,
  split: p("M3 12c0 1.38 3.58 2.5 8 2.5"),
  pieces: `${e(11, 5, 8, 2)}${p("M11.71 13.99 11 14c-4.42 0-8-.9-8-2V9c0 1.1 3.58 2 8 2s8-.9 8-2v1.86a7.25 7.25 0 0 0-7.29 3.13z")}${p("M11 21c-4.42 0-8-.9-8-2v-3c0 1.06 3.31 1.93 7.5 2a7.25 7.25 0 0 0 .65 3z")}`,
  bold: badge,
});
/** A cloud moved up and opened 7.25 around a badge centered on (17.5, 16.5). */
const CLOUD_OPEN = "M18.16 9.28A5.9 5.9 0 0 0 6.5 9.2a4.45 4.45 0 0 0 .75 8.8h3.16";
const cloudBeside = (badge: string): IconParts => ({
  body: p(CLOUD_OPEN),
  pieces: p(`${CLOUD_OPEN}a7.25 7.25 0 0 1 7.75-8.72z`),
  bold: badge,
});
/** A parcel moved up and left, with a badge at its lower right, centered on (18.25, 18.5): opened 7.25 around it. */
const packageBeside = (badge: string, rest: IconParts = {}): IconParts => ({
  body: `${p("M11.07 19.5H5.5a3 3 0 0 1-3-3V7.75L4.6 3.9A2.75 2.75 0 0 1 7 2.5h8a2.75 2.75 0 0 1 2.4 1.4l2.1 3.85v3.61")}${badge}`,
  split: `<g transform="translate(-1 -1)">${TAPE}</g>`,
  // No tape in the solid drawing: with a badge beside it, there's no room for it.
  pieces: `${p("M7 2.5h2v3.25H3.6l1-1.85A2.75 2.75 0 0 1 7 2.5zM15 2.5h-2v3.25h5.4l-1-1.85A2.75 2.75 0 0 0 15 2.5z")}${p("M11.07 19.5H5.5a3 3 0 0 1-3-3v-6.25a.5.5 0 0 1 .5-.5h16a.5.5 0 0 1 .5.5v1.11a7.25 7.25 0 0 0-8.43 8.14z")}${badge}`,
  ...rest,
});
/** A strip of tape hanging over the box's edge: it sets the package apart from the box. */
const TAPE = p("M3.5 8.75H9M15 8.75h5.5M9 3.5v8.25l3-1.5 3 1.5V3.5");
/** The package's two flaps and its tape, for the solid drawing. */
const PACKAGE_TOP = p(
  "M8 3.5v3.25H4.6l1-1.85A2.75 2.75 0 0 1 8 3.5zM16 3.5v3.25h3.4l-1-1.85A2.75 2.75 0 0 0 16 3.5zM11 3.5h2v6.2l-1-.5-1 .5z",
);

// ── Public API ────────────────────────────
export const FolderIcon = /* @__PURE__ */ icon("folder", { body: FOLDER });
export const FolderOpenIcon = /* @__PURE__ */ icon("folder-open", {
  // The back is part of the body, unfilled, and shares the flap's corner: as a bold line it would stick out there.
  body: `${p(
    "M3.9 18.6l2.2-6.1A2 2 0 0 1 8 11.25h11.5a1.75 1.75 0 0 1 1.6 2.4l-1.95 4.7a2 2 0 0 1-1.85 1.15H6a3 3 0 0 1-2.1-.9z",
  )}<path fill="none" d="M3.9 18.6a3 3 0 0 1-.9-2.1v-9a3 3 0 0 1 3-3h2.9a2 2 0 0 1 1.5.7l1 1.15a2 2 0 0 0 1.5.65H16a3 3 0 0 1 3 3v1"/>`,
});
export const FolderPlusIcon = /* @__PURE__ */ icon("folder-plus", { body: FOLDER, cut: plus(12, 13.25) });
export const FolderMoveIcon = /* @__PURE__ */ icon("folder-move", {
  body: FOLDER,
  cut: p("M8.75 13.25h6.5M12.5 10.5l2.75 2.75L12.5 16"),
});
export const FoldersIcon = /* @__PURE__ */ icon("folders", {
  body: p(
    "M3 11a2.5 2.5 0 0 1 2.5-2.5h2.1a2 2 0 0 1 1.5.7l.6.7a2 2 0 0 0 1.5.6h3.3A2.5 2.5 0 0 1 17 13v5a2.5 2.5 0 0 1-2.5 2.5h-9A2.5 2.5 0 0 1 3 18z",
  ),
  bold: p("M7.4 4.5a2.5 2.5 0 0 1 2.1-1h2.1a2 2 0 0 1 1.5.7l.6.7a2 2 0 0 0 1.5.6h3.3A2.5 2.5 0 0 1 21 8v6.5"),
});
export const InboxIcon = /* @__PURE__ */ icon("inbox", {
  body: FRAME,
  split: p("M3 13h4.5L9 15.75h6L16.5 13H21"),
  pieces: `${p("M3 7.5a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3V11h-5.69l-1.5 2.75h-3.62L8.69 11H3z")}${p("M3 15h3.31l1.5 2.75h8.38L17.69 15H21v1.5a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3z")}`,
});
export const ArchiveIcon = /* @__PURE__ */ icon("archive", {
  body: `${LID}${CRATE}`,
  pieces: ARCHIVE_PIECES,
  cut: p("M10 14h4"),
});
export const DatabaseIcon = /* @__PURE__ */ icon("database", {
  body: `${e(12, 5.5, 8, 2.5)}${p("M4 5.5v13C4 19.88 7.58 21 12 21s8-1.12 8-2.5v-13")}`,
  split: p("M4 12c0 1.38 3.58 2.5 8 2.5s8-1.12 8-2.5"),
  pieces: `${e(12, 5, 8, 2)}${p("M4 9c0 1.1 3.58 2 8 2s8-.9 8-2v3c0 1.1-3.58 2-8 2s-8-.9-8-2z")}${p("M4 16c0 1.1 3.58 2 8 2s8-.9 8-2v3c0 1.1-3.58 2-8 2s-8-.9-8-2z")}`,
});
export const ArchiveRestoreIcon = /* @__PURE__ */ icon("archive-restore", {
  body: `${LID}${CRATE}`,
  pieces: ARCHIVE_PIECES,
  cut: p("M12 17.25v-4.5M9.5 15.25l2.5-2.5 2.5 2.5"),
});
export const FolderMinusIcon = /* @__PURE__ */ icon("folder-minus", { body: FOLDER, cut: minus(12, 13.25) });
export const FolderCheckIcon = /* @__PURE__ */ icon("folder-check", { body: FOLDER, cut: check(12, 13.5) });
export const FolderCloseIcon = /* @__PURE__ */ icon("folder-close", { body: FOLDER, cut: cross(12, 13.25) });
export const FolderDownloadIcon = /* @__PURE__ */ icon("folder-download", { body: FOLDER, cut: down(12, 13.25) });
export const FolderUploadIcon = /* @__PURE__ */ icon("folder-upload", { body: FOLDER, cut: up(12, 13.25) });
export const FolderStarIcon = /* @__PURE__ */ icon("folder-star", { body: FOLDER, cut: star(12, 13.5) });
export const FolderHeartIcon = /* @__PURE__ */ icon("folder-heart", { body: FOLDER, cut: heart(12, 13.25) });
export const FolderUserIcon = /* @__PURE__ */ icon("folder-user", { body: FOLDER, cut: person(12, 13.25) });
export const FolderCodeIcon = /* @__PURE__ */ icon("folder-code", {
  body: FOLDER,
  cut: p("m10 11-2.25 2.25L10 15.5M14 11l2.25 2.25L14 15.5"),
});
export const FolderSearchIcon = /* @__PURE__ */ icon("folder-search", folderBeside(BADGE_LENS, { bold: BADGE_HANDLE }));
export const FolderEditIcon = /* @__PURE__ */ icon("folder-edit", folderBeside(BADGE_PENCIL));
export const FolderLockIcon = /* @__PURE__ */ icon("folder-lock", folderBeside(BADGE_LOCK, { bold: BADGE_SHACKLE }));
export const FolderClockIcon = /* @__PURE__ */ icon("folder-clock", folderBeside(BADGE_CLOCK, { cut: BADGE_HANDS }));
export const FolderLinkIcon = /* @__PURE__ */ icon("folder-link", folderBeside("", { bold: BADGE_ARROW }));
export const FolderSyncIcon = /* @__PURE__ */ icon("folder-sync", folderBeside("", { bold: sync(16, 17.25) }));
export const FolderSettingsIcon = /* @__PURE__ */ icon(
  "folder-settings",
  folderBeside(BADGE_GEAR, { bold: BADGE_TEETH }),
);
export const FolderImageIcon = /* @__PURE__ */ icon("folder-image", {
  body: FOLDER,
  split: p("m21 16.75-5-5-7.75 7.75"),
  pieces: `${p("M3 7.5a3 3 0 0 1 3-3h2.9a2 2 0 0 1 1.5.7l1 1.15a2 2 0 0 0 1.5.65H18a3 3 0 0 1 3 3v3.92l-5-5L5.47 19.45A3 3 0 0 1 3 16.5z")}${p("M11.08 19.5 16 14.58l4.08 4.08A3 3 0 0 1 18 19.5z")}`,
  cut: dot(8, 11.5, 1.75),
});
export const FolderTreeIcon = /* @__PURE__ */ icon("folder-tree", {
  body: `${p("M11 5.25a1.75 1.75 0 0 1 1.75-1.75h1.4a1.5 1.5 0 0 1 1.1.5l.45.5a1.5 1.5 0 0 0 1.1.5h1.95a1.75 1.75 0 0 1 1.75 1.75V8.5a1.75 1.75 0 0 1-1.75 1.75h-6A1.75 1.75 0 0 1 11 8.5z")}${p("M11 15.5a1.75 1.75 0 0 1 1.75-1.75h1.4a1.5 1.5 0 0 1 1.1.5l.45.5a1.5 1.5 0 0 0 1.1.5h1.95a1.75 1.75 0 0 1 1.75 1.75v2a1.75 1.75 0 0 1-1.75 1.75h-6A1.75 1.75 0 0 1 11 18.75z")}`,
  bold: p("M4 3.5v10.75a3 3 0 0 0 3 3h4M4 7h7"),
});
export const DatabasePlusIcon = /* @__PURE__ */ icon("database-plus", databaseBeside(plus(17.75, 18)));
export const DatabaseCheckIcon = /* @__PURE__ */ icon("database-check", databaseBeside(check(17.75, 18)));
export const DatabaseSyncIcon = /* @__PURE__ */ icon("database-sync", databaseBeside(sync(17.75, 18)));
export const DatabaseOffIcon = /* @__PURE__ */ icon("database-off", databaseBeside(cross(17.75, 18)));
export const CloudUploadIcon = /* @__PURE__ */ icon("cloud-upload", { body: CLOUD, cut: up(12, 12.75) });
export const CloudDownloadIcon = /* @__PURE__ */ icon("cloud-download", { body: CLOUD, cut: down(12, 12.75) });
export const CloudCheckIcon = /* @__PURE__ */ icon("cloud-check", { body: CLOUD, cut: p("m9.25 12.75 2 2 3.5-3.5") });
export const CloudAlertIcon = /* @__PURE__ */ icon("cloud-alert", { body: CLOUD, cut: alert(12, 12) });
export const CloudSyncIcon = /* @__PURE__ */ icon("cloud-sync", cloudBeside(sync(17.5, 16.5)));
export const CloudOffIcon = /* @__PURE__ */ icon("cloud-off", cloudBeside(cross(17.5, 16.5)));
export const BoxIcon = /* @__PURE__ */ icon("box", {
  body: BOX,
  split: p("M3.5 8.75h17M12 3.5v5.25"),
  pieces: `${p("M8 3.5h2v3.25H4.6l1-1.85A2.75 2.75 0 0 1 8 3.5zM16 3.5h-2v3.25h5.4l-1-1.85A2.75 2.75 0 0 0 16 3.5z")}${block(3.5, 10.75, 17, 9.75, [0.5, 0.5, 3, 3])}`,
});
export const BoxOpenIcon = /* @__PURE__ */ icon("box-open", {
  body: `${p("M5 9.5v7.25a3 3 0 0 0 3 3h8a3 3 0 0 0 3-3V9.5")}${p("M12 9.5H5L2.5 4.25h7zM12 9.5h7l2.5-5.25h-7z")}`,
  pieces: `${p("M4 7.5 2.5 4.25h6.45L10.5 7.5zM20 7.5l1.5-3.25h-6.45L13.5 7.5z")}${block(5, 11.5, 14, 8.25, [0.5, 0.5, 3, 3])}`,
});
export const PackageIcon = /* @__PURE__ */ icon("package", {
  body: BOX,
  split: TAPE,
  pieces: `${PACKAGE_TOP}${p("M4 10.75h4v2.1a1 1 0 0 0 1.45.9L12 12.5l2.55 1.25a1 1 0 0 0 1.45-.9v-2.1h4a.5.5 0 0 1 .5.5v6.25a3 3 0 0 1-3 3h-11a3 3 0 0 1-3-3v-6.25a.5.5 0 0 1 .5-.5z")}`,
});
export const PackagePlusIcon = /* @__PURE__ */ icon("package-plus", packageBeside("", { bold: plus(18.25, 18.5) }));
export const PackageCheckIcon = /* @__PURE__ */ icon("package-check", packageBeside("", { bold: check(18.25, 18.5) }));
export const PackageSearchIcon = /* @__PURE__ */ icon(
  "package-search",
  packageBeside(c(17.75, 18, 3.25), { bold: p("m20.05 20.3 1.7 1.7") }),
);
export const FileCabinetIcon = /* @__PURE__ */ icon("file-cabinet", {
  body: r(5, 3, 14, 18, 3),
  split: p("M5 12h14"),
  pieces: `${block(5, 3, 14, 7, [3, 3, 0.5, 0.5])}${block(5, 14, 14, 7, [0.5, 0.5, 3, 3])}`,
  cut: p("M10.5 7.25h3M10.5 16.75h3"),
});
export const HardDriveIcon = /* @__PURE__ */ icon("hard-drive", {
  body: p("M3 11.5 5.6 6A2.75 2.75 0 0 1 8.1 4.5h7.8A2.75 2.75 0 0 1 18.4 6L21 11.5v5a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3z"),
  split: p("M3 11.5h18"),
  pieces: `${p("M3.95 9.5 5.6 6A2.75 2.75 0 0 1 8.1 4.5h7.8A2.75 2.75 0 0 1 18.4 6l1.65 3.5z")}${block(3, 13.5, 18, 6, [0.5, 0.5, 3, 3])}`,
  cut: `${dot(13.5, 16)}${dot(17, 16)}`,
});
export const UsbDriveIcon = /* @__PURE__ */ icon("usb-drive", {
  // Leaning, so it isn't taken for a padlock.
  body: `<g transform="rotate(45 12 12)">${r(7.5, 8.5, 9, 13, 3)}</g>`,
  cut: `<g transform="rotate(45 12 12)">${dot(12, 17.25, 1.75)}</g>`,
  bold: `<g transform="rotate(45 12 12)">${p("M8.75 8.5V3.75A1.25 1.25 0 0 1 10 2.5h4a1.25 1.25 0 0 1 1.25 1.25V8.5")}</g>`,
});
export const SdCardIcon = /* @__PURE__ */ icon("sd-card", {
  body: p(
    "M11.25 3H16a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3V9.25a2 2 0 0 1 .6-1.4l4.25-4.25a2 2 0 0 1 1.4-.6z",
  ),
  cut: p("M11.25 7.25v3M15 7.25v3"),
});
