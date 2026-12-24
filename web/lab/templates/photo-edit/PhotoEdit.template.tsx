// Template: a photo editor. The photo on a stage, to adjust or crop, beside the original when asked; a panel with
// ready-made looks and sliders or the crop's shape, and the day's other photos in a strip. Each photo keeps its own edit,
// with Undo and Redo. On a narrow column the photo stays in view over the panel, which shows one part at a time.

// ── Dependencies ──────────────────────────
import { type KeyboardEvent, useMemo, useState } from "react";
import {
  Button,
  CropBox,
  type CropRect,
  Icon,
  IconButton,
  ImageCompare,
  ImageStrip,
  SectionTitle,
  Segmented,
  Slider,
  Toaster,
  toast,
} from "../../../src";
import { CompareIcon, CropIcon, DownloadIcon, RedoIcon, SlidersIcon, UndoIcon } from "../../../src/icons";
import { type HarborHour, harborPhoto, type PhotoEdit } from "../harborPhoto";

// ── Constants ─────────────────────────────
/** The camera's pixels, and how many of them one unit of the drawing is. */
const SIZE = { width: 4032, height: 3024 };
const SCALE = SIZE.width / 480;

const NONE: PhotoEdit = { exposure: 0, contrast: 0, color: 0, warmth: 0, crop: { x: 0, y: 0, w: 480, h: 360 } };

const PHOTOS: { name: string; hour: HarborHour; taken: string }[] = [
  { name: "DSC_2041", hour: "dawn", taken: "6:52" },
  { name: "DSC_2067", hour: "noon", taken: "12:10" },
  { name: "DSC_2088", hour: "storm", taken: "15:34" },
  { name: "DSC_2103", hour: "dusk", taken: "17:26" },
  { name: "DSC_2119", hour: "night", taken: "21:05" },
];

type Tone = Omit<PhotoEdit, "crop">;

const LOOKS: { name: string; tone: Tone }[] = [
  { name: "Original", tone: { exposure: 0, contrast: 0, color: 0, warmth: 0 } },
  { name: "Lantern", tone: { exposure: 6, contrast: 12, color: 18, warmth: 70 } },
  { name: "Cold front", tone: { exposure: -6, contrast: 22, color: -24, warmth: -75 } },
  { name: "Postcard", tone: { exposure: 14, contrast: 18, color: 55, warmth: 15 } },
  { name: "Sea mist", tone: { exposure: 24, contrast: -38, color: -40, warmth: -10 } },
  { name: "Silver", tone: { exposure: 4, contrast: 30, color: -100, warmth: 0 } },
];

const SLIDERS: { key: keyof Tone; label: string }[] = [
  { key: "exposure", label: "Exposure" },
  { key: "contrast", label: "Contrast" },
  { key: "color", label: "Color" },
  { key: "warmth", label: "Warmth" },
];

const RATIOS = [
  { value: "free", label: "Free" },
  { value: "1", label: "1:1" },
  { value: "1.5", label: "3:2" },
  { value: "1.7778", label: "16:9" },
];

type Mode = "adjust" | "crop";

// ── Private helpers ───────────────────────
const signed = (value: number) => (value > 0 ? `+${value}` : value < 0 ? `−${-value}` : "0");

const toPixels = ({ x, y, w, h }: CropRect): CropRect => ({ x: x * SCALE, y: y * SCALE, w: w * SCALE, h: h * SCALE });
const fromPixels = ({ x, y, w, h }: CropRect): CropRect => ({ x: x / SCALE, y: y / SCALE, w: w / SCALE, h: h / SCALE });

/** The biggest crop of a shape around the middle of the one there is. */
function shaped({ x, y, w, h }: CropRect, ratio: number): CropRect {
  const width = Math.min(w, h * ratio);
  const height = width / ratio;
  return { x: x + (w - width) / 2, y: y + (h - height) / 2, w: width, h: height };
}

const sameTone = (a: Tone, b: Tone) => SLIDERS.every(({ key }) => a[key] === b[key]);

// ── Public API ────────────────────────────
/** The photo editor. */
export default function PhotoEditor() {
  const [index, setIndex] = useState(3);
  const [mode, setMode] = useState<Mode>("adjust");
  const [comparing, setComparing] = useState(false);
  /** The part of the panel a narrow column shows. */
  const [part, setPart] = useState<"looks" | "light">("looks");
  const [ratio, setRatio] = useState("free");
  /** Each photo's edits, oldest first; the last one shows. */
  const [edits, setEdits] = useState<PhotoEdit[][]>(() =>
    PHOTOS.map((_, at) => (at === 3 ? [NONE, { ...NONE, ...LOOKS[1].tone }] : [NONE])),
  );
  /** What Undo took back from each photo, the last first in line for Redo; a new change drops it. */
  const [undone, setUndone] = useState<PhotoEdit[][]>(() => PHOTOS.map(() => []));
  const photo = PHOTOS[index];
  const history = edits[index];
  const edit = history[history.length - 1];
  const shown = useMemo(() => harborPhoto(photo.hour, edit), [photo, edit]);
  const uncropped = useMemo(() => harborPhoto(photo.hour, { ...edit, crop: NONE.crop }), [photo, edit]);
  const before = useMemo(() => harborPhoto(photo.hour, { ...NONE, crop: edit.crop }), [photo, edit.crop]);
  const looks = useMemo(
    () => LOOKS.map(({ tone }) => harborPhoto(photo.hour, { ...tone, crop: NONE.crop })),
    [photo.hour],
  );

  const setSteps = (done: PhotoEdit[], back: PhotoEdit[]) => {
    setEdits(edits.map((each, at) => (at === index ? done : each)));
    setUndone(undone.map((each, at) => (at === index ? back : each)));
  };
  /** A new step to undo, or with `same` a change to the last one: a slider's drag is one step. */
  const change = (patch: Partial<PhotoEdit>, same = false) =>
    setSteps([...(same ? history.slice(0, -1) : history), { ...edit, ...patch }], []);
  const [dragging, setDragging] = useState<string | null>(null);
  const drag = (what: string, patch: Partial<PhotoEdit>) => {
    change(patch, dragging === what && history.length > 1);
    setDragging(what);
  };
  const pick = (next: number) => {
    setIndex(next);
    setDragging(null);
    setRatio("free");
  };
  const later = undone[index];
  const undo = () => {
    if (history.length === 1) return;
    setSteps(history.slice(0, -1), [...later, edit]);
    setDragging(null);
  };
  const redo = () => {
    if (later.length) setSteps([...history, later[later.length - 1]], later.slice(0, -1));
  };
  const onKey = (event: KeyboardEvent) => {
    if (!(event.ctrlKey || event.metaKey) || event.key.toLowerCase() !== "z") return;
    event.preventDefault();
    if (event.shiftKey) redo();
    else undo();
  };
  const pixels = toPixels(edit.crop);
  const pixelSize = `${Math.round(pixels.w)} × ${Math.round(pixels.h)}`;

  return (
    // biome-ignore lint/a11y/noStaticElementInteractions: Ctrl Z from anywhere inside the screen takes back a change.
    <div className="tpl-photo" onKeyDown={onKey}>
      <header className="tpl-photo-top">
        <div className="tpl-photo-title">
          <h1>{photo.name}</h1>
          <span>
            Harbor walk, {photo.taken}
            <span className="tpl-photo-size"> · {pixelSize}</span>
          </span>
        </div>
        <Segmented
          aria-label="Mode"
          size="sm"
          options={[
            { value: "adjust", label: "Adjust", icon: <Icon icon={SlidersIcon} /> },
            { value: "crop", label: "Crop", icon: <Icon icon={CropIcon} /> },
          ]}
          value={mode}
          onValueChange={(next) => {
            setMode(next);
            setComparing(false);
          }}
        />
        <div className="tpl-photo-actions">
          <IconButton
            size="sm"
            icon={<Icon icon={CompareIcon} />}
            label="Compare with the original"
            active={comparing}
            onClick={() => setComparing(!comparing)}
          />
          <IconButton
            size="sm"
            icon={<Icon icon={UndoIcon} />}
            label="Undo"
            disabled={history.length === 1}
            onClick={undo}
          />
          <IconButton
            size="sm"
            icon={<Icon icon={RedoIcon} />}
            label="Redo"
            disabled={later.length === 0}
            onClick={redo}
          />
          <Button
            size="sm"
            variant="primary"
            icon={<Icon icon={DownloadIcon} />}
            onClick={() => toast({ title: `${photo.name}.jpg exported`, description: pixelSize, tone: "success" })}
          >
            Export
          </Button>
        </div>
      </header>

      <div className="tpl-photo-body">
        <div className="tpl-photo-stage">
          {comparing ? (
            <ImageCompare
              mode="slider"
              a={{ src: before, label: "Before" }}
              b={{ src: shown, label: "After" }}
              handleLabel="Move the line between before and after"
            />
          ) : mode === "crop" ? (
            <CropBox
              src={uncropped}
              alt={photo.name}
              size={SIZE}
              value={pixels}
              onChange={(rect) => drag("crop", { crop: fromPixels(rect) })}
              ratio={ratio === "free" ? null : Number(ratio)}
            />
          ) : (
            <img src={shown} alt={photo.name} />
          )}
        </div>

        <aside key={mode} className="tpl-photo-panel tpl-turn" aria-label="Settings">
          {mode === "crop" ? (
            <>
              <SectionTitle level={2}>Shape</SectionTitle>
              <Segmented
                aria-label="Shape"
                size="sm"
                full
                options={RATIOS}
                value={ratio}
                onValueChange={(next) => {
                  setRatio(next);
                  if (next !== "free") change({ crop: shaped(edit.crop, Number(next)) });
                }}
              />
              <p>{pixelSize} pixels are kept</p>
              <Button
                size="sm"
                disabled={edit.crop.w === 480 && edit.crop.h === 360}
                onClick={() => {
                  setRatio("free");
                  change({ crop: NONE.crop });
                }}
              >
                Whole photo
              </Button>
            </>
          ) : (
            <>
              <Segmented
                className="tpl-photo-parts"
                aria-label="Settings"
                size="sm"
                full
                options={[
                  { value: "looks", label: "Looks" },
                  { value: "light", label: "Light and color" },
                ]}
                value={part}
                onValueChange={setPart}
              />
              <section data-away={part !== "looks" || undefined}>
                <SectionTitle level={2}>Looks</SectionTitle>
                <div className="tpl-photo-looks">
                  {LOOKS.map(({ name, tone }, at) => (
                    <button key={name} type="button" aria-pressed={sameTone(edit, tone)} onClick={() => change(tone)}>
                      <img src={looks[at]} alt="" />
                      {name}
                    </button>
                  ))}
                </div>
              </section>
              <section data-away={part !== "light" || undefined}>
                <SectionTitle level={2}>Light and color</SectionTitle>
                {SLIDERS.map(({ key, label }) => (
                  <Slider
                    key={key}
                    label={label}
                    min={-100}
                    max={100}
                    value={edit[key]}
                    resetValue={0}
                    marks={[0]}
                    format={signed}
                    onValueChange={(value) => drag(key, { [key]: value })}
                    onValueCommit={() => setDragging(null)}
                  />
                ))}
              </section>
            </>
          )}
        </aside>

        <ImageStrip
          count={PHOTOS.length}
          index={index}
          onIndexChange={pick}
          tile={{ width: 85, height: 64 }}
          tileLabel={(at) => `${PHOTOS[at].name}${edits[at].length > 1 ? ", edited" : ""}`}
          renderTile={(at) => <img src={harborPhoto(PHOTOS[at].hour, edits[at][edits[at].length - 1])} alt="" />}
          previousLabel="Photo before"
          nextLabel="Next photo"
        />
      </div>
      <Toaster />
    </div>
  );
}
