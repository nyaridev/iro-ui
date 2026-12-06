// Lab page: BlomboUI's three boxes (height, width, both; double-click fits the text), then grips on a panel's right
// edge, its left edge and its corner; double-click goes back to the default size.

import { useRef } from "react";
import type { ResizeAxis } from "./ResizeGrip";
import { ResizeGrip } from "./ResizeGrip";

const TEXT: Record<ResizeAxis, string> = {
  y: "Height only: the grip sits bottom center.",
  x: "Width only: the grip sits on the right edge.",
  both: "Both ways: the grip sits in the corner.",
};

/** A field-like box with a grip, fitting its text on a double-click. */
function GripBox({ axis }: { axis: ResizeAxis }) {
  const box = useRef<HTMLDivElement>(null);
  const text = useRef<HTMLDivElement>(null);
  return (
    <div
      ref={box}
      className="lab-card"
      style={{ position: "relative", width: 176, maxWidth: "100%", height: 80, padding: 0, overflow: "hidden" }}
    >
      <div ref={text} style={{ width: "max-content", maxWidth: 320, padding: 10, fontSize: "var(--iro-text-xs)" }}>
        {TEXT[axis]}
        <br />
        Double-click it to fit this text, or back to the default size.
      </div>
      <ResizeGrip
        target={box}
        axis={axis}
        label="Box size"
        fitSize={() => ({
          width: (text.current?.offsetWidth ?? 0) + 2,
          height: (text.current?.offsetHeight ?? 0) + 2,
        })}
      />
    </div>
  );
}

export default function ResizeGripLab() {
  const wide = useRef<HTMLDivElement>(null);
  const left = useRef<HTMLDivElement>(null);
  const both = useRef<HTMLDivElement>(null);

  return (
    <div className="lab-stack">
      <div className="lab-row" style={{ alignItems: "flex-start" }}>
        <GripBox axis="y" />
        <GripBox axis="x" />
        <GripBox axis="both" />
      </div>
      <div className="lab-row" style={{ alignItems: "flex-start" }}>
        <div ref={wide} className="lab-card" style={{ position: "relative", width: 220 }}>
          Drag the right edge
          <ResizeGrip target={wide} axis="x" label="Panel width" />
        </div>
        <div ref={left} className="lab-card" style={{ position: "relative", width: 220, marginLeft: "auto" }}>
          Drag the left edge
          <ResizeGrip target={left} axis="x" side="start" label="Side panel width" />
        </div>
        <div ref={both} className="lab-card" style={{ position: "relative", width: 220, height: 120 }}>
          Drag the corner; double-click it to reset
          <ResizeGrip target={both} axis="both" label="Panel size" />
        </div>
      </div>
    </div>
  );
}
