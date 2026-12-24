// Template: captioning a batch of photos. How the run stands, with its Stop; the picked photo, with the batch's bar on its
// top edge while it runs and the file's name and place on it; a strip of every file with its state; and beside them what
// the picked file got: its caption, to correct or copy, or why it failed, to try again. Until a file is picked the stage
// follows the running one. A photo that couldn't be read shows the missing-picture mark.

// ── Dependencies ──────────────────────────
import { useEffect, useRef, useState } from "react";
import { Button, CopyButton, Icon, ImageStrip, Notice, RunBar, Spinner, TextArea, Toaster, toast } from "../../../src";
import { motionOf } from "../../../src/effects";
import {
  CheckCircleIcon,
  ClockIcon,
  CloseCircleIcon,
  type IconData,
  ImageIcon,
  PlayIcon,
  SkipForwardIcon,
} from "../../../src/icons";
import { harborPhoto } from "../harborPhoto";
import { type BatchItem, type BatchState, ITEMS, OUTPUT } from "./data";

// ── Constants ─────────────────────────────
const STATE: Record<BatchState, { icon: IconData; label: string; tone?: string }> = {
  queued: { icon: ClockIcon, label: "Waiting" },
  running: { icon: PlayIcon, label: "Writing its caption" },
  done: { icon: CheckCircleIcon, label: "Done", tone: "success" },
  skipped: { icon: SkipForwardIcon, label: "Had a caption already" },
  error: { icon: CloseCircleIcon, label: "Failed", tone: "danger" },
};

/** How long a photo takes, in ms. */
const EACH = 4000;

// ── Private helpers ───────────────────────
/** The file the stage follows: the running one, else the last one that got anywhere. */
function followed(items: BatchItem[]): number {
  const running = items.findIndex((item) => item.state === "running");
  return running >= 0 ? running : items.reduce((last, { state }, i) => (state === "queued" ? last : i), 0);
}

/** The next waiting file starts, unless one runs already. */
function started(items: BatchItem[]): BatchItem[] {
  if (items.some(({ state }) => state === "running")) return items;
  const next = items.findIndex(({ state }) => state === "queued");
  return items.map((item, i) => (i === next ? { ...item, state: "running" } : item));
}

const isDone = ({ state }: BatchItem) => state === "done" || state === "skipped";

/** A file's photo, or the missing-picture mark when it couldn't be read. */
function Photo({ item, alt = "" }: { item: BatchItem; alt?: string }) {
  if (item.state !== "error") return <img className="tpl-batch-photo" src={harborPhoto(item.photo)} alt={alt} />;
  return (
    <span className="tpl-batch-missing">
      <Icon icon={ImageIcon} size={28} />
    </span>
  );
}

/** A finished file's caption, to correct: it's saved on leaving the box. */
function Caption({ text, onSave }: { text: string; onSave: (text: string) => void }) {
  const [draft, setDraft] = useState(text);
  return (
    <div className="tpl-batch-caption">
      <header>
        <h2>Caption</h2>
        <CopyButton text={draft} label="Copy the caption" size="sm" />
      </header>
      <TextArea
        autoGrow
        rows={4}
        aria-label="Caption"
        value={draft}
        onChange={(event) => setDraft(event.target.value)}
        onBlur={() => draft.trim() !== text && onSave(draft.trim())}
      />
    </div>
  );
}

// ── Public API ────────────────────────────
/** The batch stage with its sample. */
export default function Batch() {
  const root = useRef<HTMLDivElement>(null);
  const [items, setItems] = useState(ITEMS);
  const [picked, setPicked] = useState<number | null>(null);
  const index = picked ?? followed(items);
  const item = items[index];
  const state = STATE[item.state];
  const done = items.filter(isDone).length;
  const failed = items.findIndex((each) => each.state === "error");
  const waiting = items.filter((each) => each.state === "queued").length;
  const running = items.find((each) => each.state === "running")?.name;

  const change = (name: string, to: Partial<BatchItem>) =>
    setItems((now) => now.map((each) => (each.name === name ? { ...each, ...to } : each)));
  const stop = () =>
    setItems((now) => now.map((each) => (each.state === "running" ? { ...each, state: "queued" } : each)));

  useEffect(() => {
    // Someone who asked for less motion starts the run themselves.
    if (!["reduced", "off"].includes(motionOf(root.current))) return;
    setItems((now) => now.map((each) => (each.state === "running" ? { ...each, state: "queued" } : each)));
  }, []);
  useEffect(() => {
    if (!running) return;
    const over = window.setTimeout(
      () => setItems((now) => started(now.map((each) => (each.name === running ? { ...each, state: "done" } : each)))),
      EACH,
    );
    return () => window.clearTimeout(over);
  }, [running]);

  return (
    <div ref={root} className="tpl-batch">
      <header className="tpl-batch-top">
        <div>
          <h1>Caption photos</h1>
          <span>
            {items.length} files in <code>{OUTPUT}</code>
          </span>
        </div>
        <p>
          {done} of {items.length} done
          {failed >= 0 ? (
            <Button size="sm" variant="ghost" onClick={() => setPicked(failed)}>
              {items.filter((each) => each.state === "error").length} failed
            </Button>
          ) : null}
        </p>
        {running ? (
          <Button onClick={stop}>Stop</Button>
        ) : waiting > 0 ? (
          <Button variant="primary" onClick={() => setItems(started)}>
            Run the rest
          </Button>
        ) : null}
      </header>

      <div className="tpl-batch-body">
        <div className="tpl-batch-stage">
          <div className="tpl-batch-box">
            <Photo item={item} alt={item.name} />
            {running ? (
              <div className="tpl-batch-bars">
                <RunBar value={done / items.length} label={`${done} of ${items.length} done`} />
              </div>
            ) : null}
            <span className="tpl-batch-name">
              <Icon icon={state.icon} size={12} />
              <span className="tpl-batch-name-text">{item.name}</span>
              <span className="tpl-batch-dot">·</span>
              <span className="tpl-batch-place">
                {index + 1} / {items.length}
              </span>
            </span>
          </div>

          <ImageStrip
            count={items.length}
            index={index}
            onIndexChange={setPicked}
            keys
            previousLabel="Previous file"
            nextLabel="Next file"
            tileLabel={(i) => `${items[i].name}: ${STATE[items[i].state].label}`}
            tileTitle={(i) => `${items[i].name}: ${STATE[items[i].state].label}`}
            tileClassName={(i) => items[i].state === "queued" && "tpl-batch-queued"}
            renderTile={(i) => {
              const each = items[i];
              const mark = STATE[each.state];
              return (
                <>
                  <Photo item={each} />
                  {each.state === "running" ? (
                    <span className="tpl-batch-running">
                      <Spinner />
                    </span>
                  ) : null}
                  {each.state !== "running" && each.state !== "queued" ? (
                    <span className="tpl-batch-badge" data-tone={mark.tone}>
                      <Icon icon={mark.icon} size={11} />
                    </span>
                  ) : null}
                </>
              );
            }}
          />
        </div>

        <div key={`${item.name} ${item.state}`} className="tpl-batch-got tpl-turn">
          {isDone(item) ? (
            <Caption
              text={item.text}
              onSave={(text) => {
                change(item.name, { text });
                toast({ title: "Caption saved", tone: "success" });
              }}
            />
          ) : item.state === "error" ? (
            <>
              <Notice tone="danger">Couldn't read {item.name}. Another app had it open.</Notice>
              <Button
                onClick={() =>
                  setItems((now) => started(now.map((each) => (each === item ? { ...each, state: "queued" } : each))))
                }
              >
                Try again
              </Button>
            </>
          ) : (
            <span className="tpl-batch-state">
              <Icon icon={state.icon} size={14} />
              {state.label}
            </span>
          )}
        </div>
      </div>
      <Toaster />
    </div>
  );
}
