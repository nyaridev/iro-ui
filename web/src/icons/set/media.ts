// Media icons: pictures, playback, sound and color.

// ── Dependencies ──────────────────────────
import { c, dot, icon, p, r } from "../icon";
import {
  block,
  cross,
  DISC,
  ERASER,
  ERASER_BAND,
  ERASER_PIECES,
  FRAME,
  leaning,
  plus,
  SCREEN,
  STAND,
  sync,
  up,
} from "../shapes";

// ── Constants ─────────────────────────────
const CAMERA = p(
  "M3 10a3 3 0 0 1 3-3h1.1a2 2 0 0 0 1.65-.9l.6-.9A2 2 0 0 1 11 4.3h2a2 2 0 0 1 1.65.9l.6.9a2 2 0 0 0 1.65.9H18a3 3 0 0 1 3 3v6.5a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3z",
);
const SPEAKER = p("M3 9.75a1 1 0 0 1 1-1h3l4.5-4v14.5l-4.5-4H4a1 1 0 0 1-1-1z");
// A cross, not the strike, at the lower right: a strike leaves only crumbs of these. The shape is opened 7.2 around it.
const CAMERA_FLIP =
  "M11.09 16.15L5.2 16.15A2.7 2.7 0 0 1 2.5 13.45L2.5 7.6A2.7 2.7 0 0 1 5.2 4.9L6.19 4.9A1.8 1.8 0 0 0 7.67 4.09L8.22 3.28A1.8 1.8 0 0 1 9.7 2.47L11.5 2.47A1.8 1.8 0 0 1 12.99 3.28L13.53 4.09A1.8 1.8 0 0 0 15.01 4.9L16 4.9A2.7 2.7 0 0 1 18.7 7.6L18.7 10.77";
const CAMERA_OPEN =
  "M12.54 16.15H5.2a2.7 2.7 0 0 1-2.7-2.7V7.6a2.7 2.7 0 0 1 2.7-2.7h.99a1.8 1.8 0 0 0 1.48-.81l.55-.81a1.8 1.8 0 0 1 1.48-.81h1.8a1.8 1.8 0 0 1 1.49.81l.54.81a1.8 1.8 0 0 0 1.48.81H16a2.7 2.7 0 0 1 2.7 2.7v3.97";
/** A picture moved down and opened around a badge at its upper right, where the sky is free. */
const pictureBeside = (badge: string) => ({
  body: p("M20 12.79v4.71a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3v-9a3 3 0 0 1 3-3h5"),
  split: p("M20 16.25 15.75 12l-8.5 8.5"),
  pieces: `${p("m13.6 11.32-8.71 8.71A3 3 0 0 1 3 17.5v-9a3 3 0 0 1 3-3h5a7.25 7.25 0 0 0 2.6 5.82z")}${p("m10.08 20.5 5.67-5.67 3.96 3.96A3 3 0 0 1 17 20.5z")}`,
  cut: dot(8, 10.5, 1.75),
  bold: badge,
});
/** Two triangles one after the other, each round at its corners. */
const TWO_FORWARD = p(
  "M3.5 8a1.25 1.25 0 0 1 2-1l5.94 4.4a.75.75 0 0 1 0 1.2L5.5 17a1.25 1.25 0 0 1-2-1zM12.25 8a1.25 1.25 0 0 1 2-1l5.94 4.4a.75.75 0 0 1 0 1.2L14.25 17a1.25 1.25 0 0 1-2-1z",
);
const TWO_BACK = p(
  "M20.5 8a1.25 1.25 0 0 0-2-1l-5.94 4.4a.75.75 0 0 0 0 1.2L18.5 17a1.25 1.25 0 0 0 2-1zM11.75 8a1.25 1.25 0 0 0-2-1L3.81 11.4a.75.75 0 0 0 0 1.2L9.75 17a1.25 1.25 0 0 0 2-1z",
);
/** The eraser moved down a little, with room above it. */
const beside = (markup: string) => `<g transform="translate(.5 1)">${markup}</g>`;
/** The clapperboard's top bar, open. */
const raised = (markup: string) => `<g transform="rotate(-13 3.5 10)">${markup}</g>`;
/** Two letters C, centered on a point. */
const letters = (x: number, y: number) =>
  p(`M${x - 2} ${y - 1.73}a2 2 0 1 0 0 3.46M${x + 4.5} ${y - 1.73}a2 2 0 1 0 0 3.46`);
const CAPTIONS_OPEN = "M12.21 17.5H5a3 3 0 0 1-3-3v-9a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v6.34";

// ── Public API ────────────────────────────
export const ImageIcon = /* @__PURE__ */ icon("image", {
  body: FRAME,
  split: p("m21 14-4.5-4.5-10 10"),
  pieces: `${p("M3 7.5a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v3.67l-4.5-4.5L4.3 18.87A3 3 0 0 1 3 16.5z")}${p("m9.33 19.5 7.17-7.17 4.4 4.4A3 3 0 0 1 18 19.5z")}`,
  cut: dot(8.25, 9.75, 1.75),
});
export const ImagesIcon = /* @__PURE__ */ icon("images", {
  body: r(3, 7, 14, 13.5, 3),
  split: p("m17 15.5-3.25-3.25-8.25 8.25"),
  pieces: `${p("M3 10a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v2.67l-3.25-3.25-10 10A3 3 0 0 1 3 17.5z")}${p("m8.33 20.5 5.42-5.42 2.9 2.9A3 3 0 0 1 14 20.5z")}`,
  cut: dot(7.5, 11.5, 1.75),
  bold: p("M7.5 3H17a4 4 0 0 1 4 4v9"),
});
export const CameraIcon = /* @__PURE__ */ icon("camera", { body: CAMERA, hole: c(12, 13, 3) });
export const PlayIcon = /* @__PURE__ */ icon("play", {
  body: p("M7 5.25v13.5a1.5 1.5 0 0 0 2.3 1.27l10.6-6.75a1.5 1.5 0 0 0 0-2.54L9.3 3.98A1.5 1.5 0 0 0 7 5.25z"),
});
export const PauseIcon = /* @__PURE__ */ icon("pause", { body: `${r(5.5, 4, 4.5, 16, 1.5)}${r(14, 4, 4.5, 16, 1.5)}` });
export const StopIcon = /* @__PURE__ */ icon("stop", { body: r(5, 5, 14, 14, 3) });
export const SkipBackIcon = /* @__PURE__ */ icon("skip-back", {
  body: p("M20 5.5v13a1.5 1.5 0 0 1-2.35 1.25l-9.25-6.5a1.5 1.5 0 0 1 0-2.5l9.25-6.5A1.5 1.5 0 0 1 20 5.5z"),
  bold: p("M3.75 4.5v15"),
});
export const SkipForwardIcon = /* @__PURE__ */ icon("skip-forward", {
  body: p("M4 5.5v13a1.5 1.5 0 0 0 2.35 1.25l9.25-6.5a1.5 1.5 0 0 0 0-2.5l-9.25-6.5A1.5 1.5 0 0 0 4 5.5z"),
  bold: p("M20.25 4.5v15"),
});
export const VolumeIcon = /* @__PURE__ */ icon("volume", {
  body: SPEAKER,
  bold: p("M15.25 9.25a4 4 0 0 1 0 5.5M18 5.75a9 9 0 0 1 0 12.5"),
});
export const VolumeOffIcon = /* @__PURE__ */ icon("volume-off", { body: SPEAKER, bold: cross(18.25, 12) });
export const MicIcon = /* @__PURE__ */ icon("mic", {
  body: r(8.5, 2.75, 7, 11.5, 3.5),
  bold: p("M4.5 10.75a7.5 7.5 0 0 0 15 0M12 18.25v3"),
});
export const AudioBarsIcon = /* @__PURE__ */ icon("audio-bars", {
  bold: p("M3.5 10v4M7.75 6.5v11M12 3.5v17M16.25 7.5v9M20.5 10v4"),
});
export const WaveIcon = /* @__PURE__ */ icon("wave", { bold: p("M3 12c2-5.5 4-5.5 6 0s4 5.5 6 0 4-5.5 6 0") });
/** A ring with its right half filled: contrast, or a mask shown on its own. */
export const ContrastIcon = /* @__PURE__ */ icon("contrast", {
  bold: `${DISC}<path fill="currentColor" stroke="none" d="M12 3a9 9 0 0 1 0 18z"/>`,
});
export const PaletteIcon = /* @__PURE__ */ icon("palette", {
  body: p(
    "M12 3a9 9 0 0 0 0 18c1.5 0 2.2-1.15 1.7-2.4l-.4-1a1.9 1.9 0 0 1 1.75-2.6h2.2A3.75 3.75 0 0 0 21 11.25C21 6.7 17 3 12 3z",
  ),
  cut: `${dot(7.5, 12)}${dot(9.75, 7.75)}${dot(14.5, 7.5)}`,
});
export const PixelIcon = /* @__PURE__ */ icon("pixel", {
  body: p("M7 3.5h10V7h3.5v10H17v3.5H7V17H3.5V7H7z"),
  cut: p("M9.25 10.5v3M14.75 10.5v3"),
});
export const VideoIcon = /* @__PURE__ */ icon("video", {
  body: `${r(3, 6, 12.5, 12, 3)}${p("m15.5 10.5 4.3-2.6a.8.8 0 0 1 1.2.7v6.8a.8.8 0 0 1-1.2.7l-4.3-2.6")}`,
});
export const VideoOffIcon = /* @__PURE__ */ icon("video-off", {
  body: `${r(2.5, 3.25, 11.5, 11, 3)}${p("m14 7 4-2.4a.85.85 0 0 1 1.3.75v6.8a.85.85 0 0 1-1.3.75l-4-2.4")}`,
  bold: cross(19.25, 18.75),
});
export const CameraOffIcon = /* @__PURE__ */ icon("camera-off", {
  body: p(CAMERA_OPEN),
  pieces: p(`${CAMERA_OPEN}a7.2 7.2 0 0 0-6.16 4.58z`),
  hole: c(10.6, 10.4, 2.5),
  bold: cross(19.25, 18.75),
});
export const CameraFlipIcon = /* @__PURE__ */ icon("camera-flip", {
  body: p(CAMERA_FLIP),
  pieces: p(`${CAMERA_FLIP}A7.25 7.25 0 0 0 11.09 16.15z`),
  hole: c(10.4, 10.25, 2.25),
  bold: sync(18.1, 18),
});
export const FilmIcon = /* @__PURE__ */ icon("film", {
  body: r(3.5, 3.5, 17, 17, 3),
  split: p("M8 3.5v17M16 3.5v17M3.5 9H8M3.5 15H8M16 9h4.5M16 15h4.5"),
  pieces: `${block(10, 3.5, 4, 17, [0.5, 0.5, 0.5, 0.5])}${block(3.5, 3.5, 2.5, 3.5, [2.5, 0, 0, 0])}${p("M3.5 11H6v2H3.5zM18 11h2.5v2H18z")}${block(3.5, 17, 2.5, 3.5, [0, 0, 0, 2.5])}${block(18, 3.5, 2.5, 3.5, [0, 2.5, 0, 0])}${block(18, 17, 2.5, 3.5, [0, 0, 2.5, 0])}`,
});
export const ClapperboardIcon = /* @__PURE__ */ icon("clapperboard", {
  body: `${block(3.5, 10, 17, 10.5, [0.5, 1, 3, 3])}${raised(block(3.5, 6, 17, 4, [1, 1, 1, 0.5]))}`,
  split: raised(p("M9 10l1.75-4M14.75 10l1.75-4")),
  pieces: `${block(3.5, 11.75, 17, 8.75, [0.5, 0.5, 3, 3])}${raised(p("M4.5 5.9h2.75l-1.5 2.75H3.5V6.9a1 1 0 0 1 1-1zM11.5 5.9h2.25l-1.5 2.75H10zM18 5.9h1.5a1 1 0 0 1 1 1v1.75h-4z"))}`,
});
export const MicOffIcon = /* @__PURE__ */ icon("mic-off", {
  body: p("M8.75 2.5a2.75 2.75 0 0 1 2.75 2.75v4.5a2.75 2.75 0 0 1-5.5 0v-4.5A2.75 2.75 0 0 1 8.75 2.5z"),
  bold: `${p("M2.5 9.75a6.25 6.25 0 0 0 12.5 0M8.75 16v4.5")}${cross(19, 19)}`,
});
export const MicVocalIcon = /* @__PURE__ */ icon("mic-vocal", {
  body: leaning(`${c(12, 6.25, 4.25)}${p("M9.25 9.5 10 22.25h4l.75-12.75")}`),
  pieces: leaning(`${c(12, 6.25, 4.25)}${p("m9.55 14 .45 8.25h4l.45-8.25z")}`),
});
export const HeadphonesIcon = /* @__PURE__ */ icon("headphones", {
  body: `${r(3, 13, 4.5, 7.5, 1.5)}${r(16.5, 13, 4.5, 7.5, 1.5)}`,
  bold: p("M4.25 13v-1.25a7.75 7.75 0 0 1 15.5 0V13"),
});
export const HeadsetIcon = /* @__PURE__ */ icon("headset", {
  body: `${r(3, 10.5, 4.5, 7, 1.5)}${r(16.5, 10.5, 4.5, 7, 1.5)}`,
  bold: `${p("M4.25 10.5a7.75 7.75 0 0 1 15.5 0M19.25 17.5A3.25 3.25 0 0 1 16 20.75h-3")}${dot(12.5, 20.75, 1.75)}`,
});
export const SpeakerIcon = /* @__PURE__ */ icon("speaker", {
  body: r(5, 3, 14, 18, 3),
  cut: dot(12, 7),
  hole: c(12, 14.25, 3),
});
export const MusicIcon = /* @__PURE__ */ icon("music", {
  body: `${c(6.5, 17.75, 2.75)}${c(17.25, 15.75, 2.75)}`,
  // Heads as far out as the heavier stems, here and in the other notes.
  pieces: `${c(6.5, 17.75, 3.125)}${c(17.25, 15.75, 3.125)}`,
  bold: p("M9.25 17.75V6L20 3.75v12"),
});
export const MusicNoteIcon = /* @__PURE__ */ icon("music-note", {
  body: c(9, 17.5, 3),
  pieces: c(9, 17.5, 3.375),
  bold: p("M12 17.5v-14c.25 3.25 5.25 3.25 5.25 7.75"),
});
export const PlaylistIcon = /* @__PURE__ */ icon("playlist", {
  body: c(14.5, 17, 2.5),
  pieces: c(14.5, 17, 2.875),
  bold: p("M3.5 4.5h17M3.5 10H12M3.5 15.5H8M17 17V9.5l3.75 1.25"),
});
export const DiscIcon = /* @__PURE__ */ icon("disc", {
  body: DISC,
  cut: `${dot(12, 12, 1.75)}${p("M12 6.5a5.5 5.5 0 0 1 5.5 5.5M12 17.5A5.5 5.5 0 0 1 6.5 12")}`,
});
export const RadioIcon = /* @__PURE__ */ icon("radio", {
  body: r(3, 8.5, 18, 11.5, 3),
  hole: c(8.75, 14.25, 2.5),
  cut: p("M15 12.25h2.25M15 16.25h2.25"),
  bold: p("m6.5 8.5 10.5-5"),
});
export const PodcastIcon = /* @__PURE__ */ icon("podcast", {
  bold: `${dot(12, 11.5, 1.75)}${p("M6.5 18.6a9 9 0 1 1 11 0M8.6 15.1a5 5 0 1 1 6.8 0M12 16.75V21")}`,
});
export const RecordIcon = /* @__PURE__ */ icon("record", {
  bold: `${DISC}<circle fill="currentColor" cx="12" cy="12" r="5"/>`,
});
export const FastForwardIcon = /* @__PURE__ */ icon("fast-forward", { body: TWO_FORWARD });
export const RewindIcon = /* @__PURE__ */ icon("rewind", { body: TWO_BACK });
export const EjectIcon = /* @__PURE__ */ icon("eject", {
  body: p("M11.02 4.26a1.25 1.25 0 0 1 1.96 0l6.44 8.22a1.25 1.25 0 0 1-.99 2.02H5.57a1.25 1.25 0 0 1-.99-2.02z"),
  bold: p("M4.5 19.5h15"),
});
export const PlayCircleIcon = /* @__PURE__ */ icon("play-circle", {
  body: DISC,
  cut: '<path fill="currentColor" d="M10.25 8.75v6.5L15.25 12z"/>',
});
export const PauseCircleIcon = /* @__PURE__ */ icon("pause-circle", { body: DISC, cut: p("M9.75 9v6M14.25 9v6") });
export const StopCircleIcon = /* @__PURE__ */ icon("stop-circle", {
  body: DISC,
  cut: `<g fill="currentColor">${r(9.75, 9.75, 4.5, 4.5, 0.5)}</g>`,
});
export const VolumeLowIcon = /* @__PURE__ */ icon("volume-low", {
  body: SPEAKER,
  bold: p("M15.25 9.25a4 4 0 0 1 0 5.5"),
});
export const ImagePlusIcon = /* @__PURE__ */ icon("image-plus", pictureBeside(plus(18.25, 5.75)));
export const ImageOffIcon = /* @__PURE__ */ icon("image-off", pictureBeside(cross(18.25, 5.75)));
export const ApertureIcon = /* @__PURE__ */ icon("aperture", {
  body: DISC,
  // The blades reach the rim in the line drawing only: cut that far, they leave slivers of the solid disc.
  split: p(
    "M15.94 12.69L9.31 20.59M13.37 15.76L3.21 13.97M9.43 15.06L5.9 5.38M8.06 11.31L14.69 3.41M10.63 8.24L20.79 10.03M14.57 8.94L18.1 18.62",
  ),
  cut: p(
    "M15.94 12.69L10.82 18.8M13.37 15.76L5.52 14.37M9.43 15.06L6.7 7.57M8.06 11.31L13.18 5.2M10.63 8.24L18.48 9.63M14.57 8.94L17.3 16.43",
  ),
});
export const ExposureIcon = /* @__PURE__ */ icon("exposure", {
  body: r(3.5, 3.5, 17, 17, 3),
  split: p("M4.38 19.62 19.62 4.38"),
  pieces: `${p("M3.5 17.67V6.5a3 3 0 0 1 3-3h11.17z")}${p("M20.5 6.33V17.5a3 3 0 0 1-3 3H6.33z")}`,
  cut: p("M8.5 6.75v3.5M6.75 8.5h3.5M13.75 15.5h3.5"),
});
export const CaptionsIcon = /* @__PURE__ */ icon("captions", { body: FRAME, cut: letters(12, 12) });
export const CaptionsOffIcon = /* @__PURE__ */ icon("captions-off", {
  body: p(CAPTIONS_OPEN),
  pieces: p(`${CAPTIONS_OPEN}a7.2 7.2 0 0 0-7.79 5.66z`),
  cut: letters(11, 9),
  bold: cross(19.25, 19),
});
export const PictureInPictureIcon = /* @__PURE__ */ icon("picture-in-picture", {
  body: r(12.5, 12.5, 8.5, 7, 1.5),
  bold: p("M8.5 18.5H6a3 3 0 0 1-3-3v-8a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v1"),
});
export const ScreenShareIcon = /* @__PURE__ */ icon("screen-share", { body: SCREEN, cut: up(12, 10), bold: STAND });
export const ScreenShareOffIcon = /* @__PURE__ */ icon("screen-share-off", {
  body: SCREEN,
  cut: cross(12, 10),
  bold: STAND,
});
export const CastIcon = /* @__PURE__ */ icon("cast", {
  bold: `${dot(3.25, 19.25, 1.75)}${p("M3.05 7A3 3 0 0 1 6 4.5h12a3 3 0 0 1 3 3v9a3 3 0 0 1-3 3h-2.35M3 14.5a5 5 0 0 1 5 5M3 10.75a8.75 8.75 0 0 1 8.75 8.75")}`,
});
export const ProjectorIcon = /* @__PURE__ */ icon("projector", {
  body: r(3, 8.25, 18, 10.5, 3),
  cut: `<circle fill="currentColor" cx="15" cy="13.5" r="2"/>${p("M7 13.5h1.5")}`,
  bold: p("M6.5 18.75v2.25M17.5 18.75v2.25M15 2.75v1.5M9.75 3.25l.9 1.35M20.25 3.25l-.9 1.35"),
});
export const PictureFrameIcon = /* @__PURE__ */ icon("picture-frame", {
  body: r(3.5, 7.5, 17, 13, 1.5),
  hole: r(7.5, 11.5, 9, 5, 0.5),
  bold: p("m7.75 7.5 4.25-4.5 4.25 4.5"),
});
export const PianoIcon = /* @__PURE__ */ icon("piano", {
  // The same in both drawings: filled, the white keys would stop being keys.
  bold: `${r(3.5, 4, 17, 16, 3)}<path fill="currentColor" stroke="none" d="M7.75 4h2.85v7.75a.75.75 0 0 1-.75.75H8.5a.75.75 0 0 1-.75-.75zM13.4 4h2.85v7.75a.75.75 0 0 1-.75.75h-1.35a.75.75 0 0 1-.75-.75z"/>${p("M9.17 12.5V20M14.83 12.5V20")}`,
});
export const GuitarIcon = /* @__PURE__ */ icon("guitar", {
  body: `<g transform="rotate(45 12 12) translate(0 .5)">${p("M12 7.2a3.57 3.57 0 0 1 2.4 6.2 4.75 4.75 0 1 1-4.8 0A3.57 3.57 0 0 1 12 7.2z")}</g>`,
  cut: `<g transform="rotate(45 12 12) translate(0 .5)">${dot(12, 17.25, 1.75)}</g>`,
  bold: `<g transform="rotate(45 12 12) translate(0 .5)">${p("M12 1.5v5.7")}<path fill="currentColor" d="M10.75-.25h2.5v2h-2.5z"/></g>`,
});
export const StickerIcon = /* @__PURE__ */ icon("sticker", {
  body: p("M21 12a9 9 0 1 0-9 9z"),
  split: p("M21 12h-4a5 5 0 0 0-5 5v4"),
  pieces: `${p("M20.75 10H17a7 7 0 0 0-7 7v3.78A9 9 0 1 1 20.75 10z")}${p("M14 17a3 3 0 0 1 3-3h2.15L14 19.15z")}`,
});
export const MagicEraserIcon = /* @__PURE__ */ icon("magic-eraser", {
  body: beside(ERASER),
  split: beside(ERASER_BAND),
  pieces: beside(ERASER_PIECES),
  bold: p("M4.75 3v4M2.75 5h4"),
});
