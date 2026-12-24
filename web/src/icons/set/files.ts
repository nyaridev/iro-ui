// Files icons: documents, attachments, the clipboard and books.

// ── Dependencies ──────────────────────────
import { dot, type IconParts, icon, p, r } from "../icon";
import {
  alert,
  BADGE_ARROW,
  BADGE_CLOCK,
  BADGE_HANDLE,
  BADGE_HANDS,
  BADGE_LENS,
  BADGE_LOCK,
  BADGE_PENCIL,
  BADGE_SHACKLE,
  block,
  check,
  cross,
  down,
  heart,
  minus,
  person,
  plus,
  up,
} from "../shapes";

// ── Constants ─────────────────────────────
const FILE = p("M13.5 3H8a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3h8a3 3 0 0 0 3-3V8.5z");
const FOLD = p("M13.5 3v4a1.5 1.5 0 0 0 1.5 1.5h4");
/** The page and its folded corner, for the solid drawing. */
const PAGE = `${p("M8 3h4v5a2 2 0 0 0 2 2h5v8a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3z")}${p("m15.25 4.75 2 2h-2z")}`;
/** A page with something on it. */
const page = (cut: string): IconParts => ({ body: FILE, split: FOLD, pieces: PAGE, cut });
/** The page moved left and opened around a badge at its lower right. */
const FILE_OPEN = "M17.5 8.25 12 2.75H6.5a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3h1.97";
/** A page with a badge beside it. */
const pageBeside = (badge: string, rest: IconParts = {}): IconParts => ({
  body: `${p(FILE_OPEN)}${badge}`,
  split: p("M12 2.75v4a1.5 1.5 0 0 0 1.5 1.5h4"),
  pieces: `${p("M6.5 2.75h4v7.4a8.75 8.75 0 0 0-2.03 10.6H6.5a3 3 0 0 1-3-3v-12a3 3 0 0 1 3-3zM13.75 4.5l2 2h-2z")}${badge}`,
  ...rest,
});
const BOARD = `${p("M8 4.75a3 3 0 0 0-3 3V18a3 3 0 0 0 3 3h8a3 3 0 0 0 3-3V7.75a3 3 0 0 0-3-3")}${r(8, 2.5, 8, 4.5, 1.5)}`;
const BOARD_PIECES = `${p("M6 4.75V7.5A1.5 1.5 0 0 0 7.5 9h9A1.5 1.5 0 0 0 18 7.5V4.75a1 1 0 0 1 1 1V18a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3V5.75a1 1 0 0 1 1-1z")}${r(9.5, 2.5, 5, 3, 1.5)}`;
/** A clipboard with something on it. */
const board = (cut: string): IconParts => ({ body: BOARD, pieces: BOARD_PIECES, cut });
/** A square sticky note, its lower right corner folded up. */
const NOTE = p("M6.5 3.5h11a3 3 0 0 1 3 3V14L14 20.5H6.5a3 3 0 0 1-3-3v-11a3 3 0 0 1 3-3z");
const NOTE_FOLD = p("M20.5 14H17a3 3 0 0 0-3 3v3.5");
const NOTE_PIECES = `${p("M6.5 3.5h11a3 3 0 0 1 3 3V12H17a5 5 0 0 0-5 5v3.5H6.5a3 3 0 0 1-3-3v-11a3 3 0 0 1 3-3z")}${p("M16 17a1 1 0 0 1 1-1h1.25L16 18.25z")}`;
// The pages' edge is part of the body, unfilled: as a bold line it would stick out past the cover.
const BOOK = `${p("M5 18.25V6a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v10H7.25A2.25 2.25 0 0 0 5 18.25z")}<path fill="none" d="M5 18.25A2.75 2.75 0 0 0 7.75 21h9.75a1.5 1.5 0 0 0 1.5-1.5V16"/>`;
const LEANING_BOOK = `<g transform="rotate(-10 18.6 12.25)">${r(16.6, 4.2, 4, 16.1, 1.5)}</g>`;

// ── Public API ────────────────────────────
export const FileIcon = /* @__PURE__ */ icon("file", { body: FILE, split: FOLD, pieces: PAGE });
export const FileTextIcon = /* @__PURE__ */ icon("file-text", {
  body: FILE,
  split: FOLD,
  pieces: PAGE,
  cut: p("M9 13h6M9 16.75h3.5"),
});
export const FilePlusIcon = /* @__PURE__ */ icon("file-plus", {
  body: FILE,
  split: FOLD,
  pieces: PAGE,
  cut: plus(12, 14.25),
});
export const FileInfoIcon = /* @__PURE__ */ icon("file-info", {
  body: FILE,
  split: FOLD,
  pieces: PAGE,
  cut: `${p("M12 15v2.5")}${dot(12, 11.25)}`,
});
export const FileCodeIcon = /* @__PURE__ */ icon("file-code", {
  body: FILE,
  split: FOLD,
  pieces: PAGE,
  cut: p("m10.25 12.25-2 2 2 2M13.75 12.25l2 2-2 2"),
});
export const ClipboardIcon = /* @__PURE__ */ icon("clipboard", { body: BOARD, pieces: BOARD_PIECES });
export const PaperclipIcon = /* @__PURE__ */ icon("paperclip", {
  bold: `<g transform="rotate(45 12 12) translate(.75 0)">${p("M10 8v6.25a2 2 0 0 0 4 0V6.5a4 4 0 0 0-8 0V15a6 6 0 0 0 12 0V8")}</g>`,
});
export const BookIcon = /* @__PURE__ */ icon("book", { body: BOOK, cut: p("M9.5 7.5h5") });
export const FileMinusIcon = /* @__PURE__ */ icon("file-minus", page(minus(12, 14.25)));
export const FileCloseIcon = /* @__PURE__ */ icon("file-close", page(cross(12, 14.5)));
export const FileCheckIcon = /* @__PURE__ */ icon("file-check", page(check(12, 14.5)));
export const FileDownloadIcon = /* @__PURE__ */ icon("file-download", page(down(12, 14.5)));
export const FileUploadIcon = /* @__PURE__ */ icon("file-upload", page(up(12, 14.5)));
export const FileAlertIcon = /* @__PURE__ */ icon("file-alert", page(alert(12, 14.25)));
export const FileQuestionIcon = /* @__PURE__ */ icon(
  "file-question",
  page(`${p("M9.53 12.05a1.9 1.9 0 0 1 3.62.8c0 1.1-1.9 1.05-1.9 1.95")}${dot(11.25, 18)}`),
);
export const FileUserIcon = /* @__PURE__ */ icon("file-user", page(person(12, 14.5)));
export const FileHeartIcon = /* @__PURE__ */ icon("file-heart", page(heart(12, 14.75)));
export const FileTerminalIcon = /* @__PURE__ */ icon(
  "file-terminal",
  page(p("m8.5 12.25 2.25 2.25-2.25 2.25M13.25 16.75h2.25")),
);
export const FileChartIcon = /* @__PURE__ */ icon("file-chart", page(p("M8.5 17v-1.75M12 17v-4.75M15.5 17v-3.25")));
export const FileAudioIcon = /* @__PURE__ */ icon(
  "file-audio",
  page(`${p("M13.25 16.25V11.5l2.25 1.25")}${dot(12.65, 16.5, 1.75)}`),
);
export const FileVideoIcon = /* @__PURE__ */ icon(
  "file-video",
  page(`<path fill="currentColor" d="M10.5 12v5l4.25-2.5z"/>`),
);
export const FileTableIcon = /* @__PURE__ */ icon("file-table", page(p("M8.5 13H10M14 13h1.5M8.5 17H10M14 17h1.5")));
export const FileImageIcon = /* @__PURE__ */ icon("file-image", {
  body: FILE,
  split: `${FOLD}${p("m5 17.75 4.25-4.25 7.4 7.4")}`,
  pieces: `${p("M8 3h4v5a2 2 0 0 0 2 2h5v8a3 3 0 0 1-.61 1.81l-9.14-9.14L5 14.92V6a3 3 0 0 1 3-3zM15.25 4.75l2 2h-2z")}${p("M9.25 16.33 13.92 21H8a3 3 0 0 1-2.32-1.1z")}`,
  cut: dot(15.5, 13.25),
});
export const FileClockIcon = /* @__PURE__ */ icon("file-clock", pageBeside(BADGE_CLOCK, { cut: BADGE_HANDS }));
export const FileSearchIcon = /* @__PURE__ */ icon("file-search", pageBeside(BADGE_LENS, { bold: BADGE_HANDLE }));
export const FileEditIcon = /* @__PURE__ */ icon("file-edit", pageBeside(BADGE_PENCIL));
export const FileLockIcon = /* @__PURE__ */ icon("file-lock", pageBeside(BADGE_LOCK, { bold: BADGE_SHACKLE }));
export const FileLinkIcon = /* @__PURE__ */ icon("file-link", pageBeside("", { bold: BADGE_ARROW }));
export const FilesIcon = /* @__PURE__ */ icon("files", {
  body: p("M9.5 7H6a3 3 0 0 0-3 3v8a3 3 0 0 0 3 3h6a3 3 0 0 0 3-3v-5.5z"),
  split: p("M9.5 7v4a1.5 1.5 0 0 0 1.5 1.5h4"),
  pieces: p("M6 7h2v5a2 2 0 0 0 2 2h5v4a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3v-8a3 3 0 0 1 3-3zM11.25 8.75l2 2h-2z"),
  bold: p("M8 3h6.1a3 3 0 0 1 2.12.88l2.9 2.9A3 3 0 0 1 20 8.9V16"),
});
export const ClipboardPlusIcon = /* @__PURE__ */ icon("clipboard-plus", board(plus(12, 14.25)));
export const ClipboardCloseIcon = /* @__PURE__ */ icon("clipboard-close", board(cross(12, 14.25)));
export const ClipboardCheckIcon = /* @__PURE__ */ icon("clipboard-check", board(check(12, 14.5)));
export const ClipboardListIcon = /* @__PURE__ */ icon(
  "clipboard-list",
  board(`${dot(8.75, 12)}${dot(8.75, 16.25)}${p("M12.25 12h3M12.25 16.25h3")}`),
);
export const ClipboardPasteIcon = /* @__PURE__ */ icon("clipboard-paste", board(down(12, 14.25)));
export const NoteIcon = /* @__PURE__ */ icon("note", { body: NOTE, split: NOTE_FOLD, pieces: NOTE_PIECES });
export const NoteTextIcon = /* @__PURE__ */ icon("note-text", {
  body: NOTE,
  split: NOTE_FOLD,
  pieces: NOTE_PIECES,
  cut: p("M8 8h8M8 12h3"),
});
export const NotebookIcon = /* @__PURE__ */ icon("notebook", {
  body: r(6, 3, 14, 18, 3),
  cut: p("M12 7.5h4"),
  bold: p("M4 7.5h4M4 12h4M4 16.5h4"),
});
export const ReceiptIcon = /* @__PURE__ */ icon("receipt", {
  body: p("M5 6a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v15l-2.35-2-2.3 2L12 19l-2.35 2-2.3-2L5 21z"),
  cut: p("M9 8h6M9 12h6"),
});
export const NewspaperIcon = /* @__PURE__ */ icon("newspaper", {
  body: `${p("M7 6a1.5 1.5 0 0 1 1.5-1.5h11A1.5 1.5 0 0 1 21 6v10.5a3 3 0 0 1-3 3H5A2 2 0 0 0 7 17.5z")}<path fill="none" d="M7 9H4.5A1.5 1.5 0 0 0 3 10.5v7a2 2 0 0 0 2 2"/>`,
  cut: p("M11 8.5h6M11 12h6M11 15.5h3"),
});
export const ScrollIcon = /* @__PURE__ */ icon("scroll", {
  body: `${p("M5.75 3.5A2.25 2.25 0 0 1 8 5.75v12.5a2.25 2.25 0 0 0 4.5 0V16H18V6.5a3 3 0 0 0-3-3z")}<path fill="none" d="M5.75 3.5A2.25 2.25 0 0 0 3.5 5.75V7A1.5 1.5 0 0 0 5 8.5h3M10.25 20.5h8.25A2.5 2.5 0 0 0 21 18v-.5a1.5 1.5 0 0 0-1.5-1.5H18"/>`,
  cut: p("M12 8h2.25M12 11.75h2.25"),
});
export const BookMarkedIcon = /* @__PURE__ */ icon("book-marked", {
  body: BOOK,
  cut: `<path fill="currentColor" d="M10.25 7v5L12 10.75 13.75 12V7z"/>`,
});
export const BookOpenIcon = /* @__PURE__ */ icon("book-open", {
  body: p(
    "M12 7.25a13.5 13.5 0 0 0-7.75-3A1.25 1.25 0 0 0 3 5.5v10.75a1.25 1.25 0 0 0 1.25 1.25A13.5 13.5 0 0 1 12 20.25a13.5 13.5 0 0 1 7.75-2.75A1.25 1.25 0 0 0 21 16.25V5.5a1.25 1.25 0 0 0-1.25-1.25A13.5 13.5 0 0 0 12 7.25z",
  ),
  split: p("M12 7.25v13"),
  pieces: p(
    "M10 5.95a13.5 13.5 0 0 0-5.75-1.7A1.25 1.25 0 0 0 3 5.5v10.75a1.25 1.25 0 0 0 1.25 1.25A13.5 13.5 0 0 1 10 19zM14 5.95a13.5 13.5 0 0 1 5.75-1.7A1.25 1.25 0 0 1 21 5.5v10.75a1.25 1.25 0 0 1-1.25 1.25A13.5 13.5 0 0 0 14 19z",
  ),
});
export const BooksIcon = /* @__PURE__ */ icon("books", {
  body: `${r(3, 4, 9, 16.5, 1.5)}${LEANING_BOOK}`,
  split: p("M7.5 4v16.5"),
  pieces: `${block(3, 4, 2.5, 16.5, [1.25, 0.5, 0.5, 1.25])}${block(9.5, 4, 2.5, 16.5, [0.5, 1.25, 1.25, 0.5])}${LEANING_BOOK}`,
});
