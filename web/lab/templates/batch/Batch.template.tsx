// Template: a batch run's stage, as BlomboUI's Batch view lays it out. The picked file in a square box, with the
// batch's bar on its top edge while it runs and the file's name and place on it; a strip of every file with its state;
// and tiles for what the picked file got (its caption, what was saved, why it failed). Until a file is picked the stage
// follows the running one. The sample's pictures don't exist, so each shows the missing-picture mark, as in BlomboUI.

// ── Dependencies ──────────────────────────
import { type ReactNode, useState } from "react";
import { CopyButton, Icon, ImageStrip, Notice, RunBar, Spinner } from "../../../src";
import {
  CheckCircleIcon,
  ClockIcon,
  CloseCircleIcon,
  type IconData,
  ImageIcon,
  PlayIcon,
  SkipForwardIcon,
  StopIcon,
} from "../../../src/icons";
import { type BatchItem, type BatchState, ITEMS, OUTPUT } from "./data";

// ── Constants ─────────────────────────────
const STATE: Record<BatchState, { icon: IconData; label: string; tone?: string }> = {
  queued: { icon: ClockIcon, label: "Waiting" },
  running: { icon: PlayIcon, label: "Running", tone: "accent" },
  done: { icon: CheckCircleIcon, label: "Done", tone: "success" },
  skipped: { icon: SkipForwardIcon, label: "Already done" },
  error: { icon: CloseCircleIcon, label: "Failed", tone: "danger" },
  cancelled: { icon: StopIcon, label: "Stopped" },
};

// ── Private helpers ───────────────────────
/** The file the stage follows: the running one, else the last one that got anywhere. */
function followed(items: BatchItem[]): number {
  const running = items.findIndex((item) => item.state === "running");
  if (running >= 0) return running;
  for (let i = items.length - 1; i > 0; i--) if (items[i].state !== "queued") return i;
  return 0;
}

/** A file's picture: here always the missing-picture mark, since the sample's files don't exist. */
function Missing({ size }: { size: number }) {
  return (
    <span className="tpl-batch-missing">
      <Icon icon={ImageIcon} size={size} />
    </span>
  );
}

/** A labelled box of what the picked file got. */
function Tile({
  label,
  wide,
  raised,
  children,
}: {
  label: string;
  wide?: boolean;
  raised?: boolean;
  children: ReactNode;
}) {
  return (
    <div className="tpl-batch-tile" data-wide={wide || undefined} data-raised={raised || undefined}>
      <span className="tpl-batch-tile-label">{label}</span>
      <span className="tpl-batch-tile-value">{children}</span>
    </div>
  );
}

// ── Public API ────────────────────────────
/** The batch stage with BlomboUI's sample. */
export default function Batch() {
  const [picked, setPicked] = useState<number | null>(null);
  const index = picked ?? followed(ITEMS);
  const item = ITEMS[index];
  const state = STATE[item.state];
  const queued = ITEMS.filter((each) => each.state === "queued").length;
  const finished = ITEMS.length - queued - (ITEMS.some((each) => each.state === "running") ? 1 : 0);
  const caption = item.outputs.find((name) => name.endsWith(".txt"));

  return (
    <div className="tpl-batch">
      <div className="tpl-batch-box">
        <Missing size={28} />
        <div className="tpl-batch-bars">
          <RunBar
            value={finished / ITEMS.length}
            label={`${Math.min(finished + 1, ITEMS.length)} of ${ITEMS.length}`}
          />
        </div>
        <span className="tpl-batch-name">
          <Icon icon={state.icon} size={12} />
          <span className="tpl-batch-name-text">{item.name}</span>
          <span className="tpl-batch-dot">·</span>
          <span className="tpl-batch-place">
            {index + 1} / {ITEMS.length}
          </span>
        </span>
      </div>

      <ImageStrip
        count={ITEMS.length}
        index={index}
        onIndexChange={setPicked}
        keys
        previousLabel="Previous file"
        nextLabel="Next file"
        tileLabel={(i) => `${ITEMS[i].name}: ${STATE[ITEMS[i].state].label}`}
        tileTitle={(i) => `${ITEMS[i].name} · ${STATE[ITEMS[i].state].label}`}
        tileClassName={(i) => ITEMS[i].state === "queued" && "tpl-batch-queued"}
        renderTile={(i) => {
          const each = ITEMS[i];
          const mark = STATE[each.state];
          return (
            <>
              {/* Under the spinner a real thumbnail would show; the missing mark would only blur into its cover. */}
              {each.state === "running" ? (
                <span className="tpl-batch-running">
                  <Spinner />
                </span>
              ) : (
                <Missing size={28} />
              )}
              {each.state !== "running" && each.state !== "done" && each.state !== "queued" ? (
                <span className="tpl-batch-badge" data-tone={mark.tone}>
                  <Icon icon={mark.icon} size={11} />
                </span>
              ) : null}
            </>
          );
        }}
      />

      <div className="tpl-batch-tiles">
        {item.error ? (
          <Notice tone="danger" className="tpl-batch-wide">
            {item.error}
          </Notice>
        ) : null}
        {item.text !== null ? (
          <Tile label={caption ? `Caption · ${caption}` : "Caption"} wide raised>
            <span className="tpl-batch-caption">
              <span className="tpl-batch-mono">{item.text || "(empty)"}</span>
              {item.text ? <CopyButton text={item.text} label="Copy the caption" size="xs" /> : null}
            </span>
          </Tile>
        ) : null}
        <Tile label="File">
          <span className="tpl-batch-mono">{item.name}</span>
        </Tile>
        <Tile label={item.outputs.length ? "Saved as" : "State"}>
          {item.outputs.length ? (
            <span className="tpl-batch-mono">{item.outputs.join(", ")}</span>
          ) : (
            <span className="tpl-batch-state" data-tone={state.tone}>
              <Icon icon={state.icon} size={13} />
              {state.label}
            </span>
          )}
        </Tile>
        <Tile label="Output folder" wide>
          <span className="tpl-batch-mono">{OUTPUT}</span>
        </Tile>
      </div>
    </div>
  );
}
