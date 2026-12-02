// Lab page: a Tour over three parts of this page; the last step has no target and sits in the middle.

import { useState } from "react";
import { PlayIcon } from "../../icons";
import { Button } from "../button/Button";
import { Icon } from "../icon/Icon";
import { Tour, type TourStep } from "./Tour";

const STEPS: TourStep[] = [
  { target: '[data-tour="start"]', title: "Start here", text: "This button starts the tour again any time." },
  {
    target: '[data-tour="editor"]',
    title: "Write something",
    text: "Start with a title; you can change it any time.",
  },
  {
    target: '[data-tour="publish"]',
    title: "Publish",
    text: "Share it. Readers see it right away.",
    placement: "right",
  },
  { target: '[data-tour="nowhere"]', title: "That's it", text: "Steps without a target show here, in the middle." },
];

export default function TourLab() {
  const [open, setOpen] = useState(false);
  const [result, setResult] = useState("not taken yet");
  const [sample, setSample] = useState(false);

  return (
    <div className="lab-stack">
      <div className="lab-row">
        <Button
          icon={<Icon icon={PlayIcon} />}
          onClick={() => setSample(true)}
          data-tour="lab-tour"
          data-lab-state="click"
        >
          Start a sample tour
        </Button>
        <span data-tour="lab-tour-2" style={{ color: "var(--iro-fg-3)", fontSize: "var(--iro-text-xs)" }}>
          Highlights a part of the page with a card next to it.
        </span>
        <Tour
          open={sample}
          onClose={() => setSample(false)}
          steps={[
            {
              target: "[data-tour=lab-tour]",
              title: "This button",
              text: "Each step highlights one part and says what it does.",
            },
            {
              target: "[data-tour=lab-tour-2]",
              title: "And this text",
              text: "Arrow keys move, Escape skips, Done finishes.",
            },
          ]}
        />
      </div>
      <span data-tour="start">
        <Button onClick={() => setOpen(true)} data-lab-state="click">
          Take the tour
        </Button>
      </span>
      <div data-tour="editor" className="lab-card" style={{ maxWidth: 320 }}>
        Quarterly plan: goals, owners and dates
      </div>
      <span data-tour="publish">
        <Button variant="primary">Publish</Button>
      </span>
      <p className="lab-hint">Tour: {result}. → or Enter go on, ← goes back, Escape skips.</p>
      <Tour
        steps={STEPS}
        open={open}
        onClose={(finished) => {
          setOpen(false);
          setResult(finished ? "finished" : "skipped");
        }}
      />
    </div>
  );
}
