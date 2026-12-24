// The changelog's previews, one per big change: two releases of a site under one handle, a build before and after it learned
// to skip, a live log, and comments pinned to a page.

// ── Dependencies ──────────────────────────
import { type CSSProperties, useState } from "react";
import { Avatar, Button, Icon, ImageCompare, Terminal, type TerminalLine } from "../../../src";
import { CheckIcon } from "../../../src/icons";
import type { Change } from "./data";
import { ferryPage } from "./ferryPage";

// ── Constants ─────────────────────────────
const LIVE = { src: ferryPage("winter"), label: "#212, live now" };
const BEFORE = { src: ferryPage("summer"), label: "#209, put back" };

/** Seconds per step of the same project's build. */
const BUILDS = [
  { name: "Before", steps: [14, 38, 21, 9] },
  { name: "Now", steps: [2, 17, 9, 9] },
];
const STEPS = ["Install", "Build", "Test", "Deploy"];
const LONGEST = 82;

const LOG: TerminalLine[] = [
  { text: "harbor logs --live", kind: "command" },
  // At most 32 characters, which is what a phone fits.
  "14:02:11 fra1 200 /today    18ms",
  "14:02:11 iad1 200 /         22ms",
  "14:02:12 fra1 304 /islands   4ms",
  { text: "14:02:13 sin1 500 /tickets 212ms", kind: "error" },
  { text: "TypeError: price is undefined", kind: "error" },
  "14:02:14 fra1 200 /today    17ms",
  "14:02:16 iad1 200 /tickets  25ms",
];

const COMMENTS = [
  {
    id: 1,
    x: 22,
    y: 57,
    by: "Maya Chen",
    text: "Can this say how much it costs? People ask at the desk all day.",
    reply: { by: "Leo Park", text: "From € 9. It's in the next push" },
  },
  {
    id: 2,
    x: 49,
    y: 72,
    by: "Sara Novak",
    text: "Start the list at the next sailing, not at eight in the morning.",
    reply: null,
  },
];

// ── Private helpers ───────────────────────
function Compare() {
  return (
    <ImageCompare
      mode="slider"
      a={LIVE}
      b={BEFORE}
      handleLabel="Where the releases meet"
      className="tpl-changelog-page"
    />
  );
}

/** One build over the other, on one scale of seconds. */
function Builds() {
  return (
    <ul className="tpl-changelog-builds">
      {BUILDS.map(({ name, steps }) => {
        const total = steps.reduce((sum, seconds) => sum + seconds, 0);
        return (
          <li key={name}>
            <p>
              <span>{name}</span>
              <strong>{total} s</strong>
            </p>
            <div style={{ width: `${(total / LONGEST) * 100}%` }}>
              {steps.map((seconds, index) => (
                <i key={STEPS[index]} style={{ flexGrow: seconds } as CSSProperties} />
              ))}
            </div>
            <p className="tpl-changelog-steps">{STEPS.map((step, index) => `${step} ${steps[index]} s`).join(", ")}</p>
          </li>
        );
      })}
    </ul>
  );
}

function Logs() {
  return <Terminal title="tern-ferries" lines={LOG} running />;
}

/** The page with its pins; the picked one's comment stands under it, to settle or open again. */
function Comments() {
  const [picked, setPicked] = useState(1);
  const [settled, setSettled] = useState<number[]>([]);
  const comment = COMMENTS.find(({ id }) => id === picked) ?? COMMENTS[0];
  const done = settled.includes(comment.id);

  return (
    <div className="tpl-changelog-comments">
      <div className="tpl-changelog-page">
        <img src={ferryPage("summer")} alt="A branch's page with two comments pinned to it" />
        {COMMENTS.map(({ id, x, y, by }) => (
          <button
            key={id}
            type="button"
            style={{ left: `${x}%`, top: `${y}%` }}
            aria-pressed={id === picked}
            aria-label={`Comment ${id}, by ${by}`}
            data-settled={settled.includes(id) || undefined}
            onClick={() => setPicked(id)}
          >
            {settled.includes(id) ? <Icon icon={CheckIcon} size={14} /> : id}
          </button>
        ))}
      </div>
      <div className="tpl-changelog-thread">
        <Avatar name={comment.by} size={24} />
        <p>
          <strong>{comment.by}</strong> {comment.text}
        </p>
        {comment.reply && (
          <>
            <Avatar name={comment.reply.by} size={24} />
            <p>
              <strong>{comment.reply.by}</strong> {comment.reply.text}
            </p>
          </>
        )}
        <Button
          size="sm"
          onClick={() => setSettled(done ? settled.filter((id) => id !== comment.id) : [...settled, comment.id])}
        >
          {done ? "Open again" : "Resolve"}
        </Button>
      </div>
    </div>
  );
}

// ── Public API ────────────────────────────
/** What a big change looks like. */
export function Preview({ shows }: { shows: NonNullable<Change["shows"]> }) {
  if (shows === "compare") return <Compare />;
  if (shows === "builds") return <Builds />;
  if (shows === "logs") return <Logs />;
  return <Comments />;
}
