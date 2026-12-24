// ImageCompareDialog: two pictures in a dialog with the three ways to compare them (flip first: the eye catches a
// difference in place) and a line on how the picked way works.

// ── Dependencies ──────────────────────────
import { type ReactElement, useState } from "react";
import { Dialog } from "../dialog/Dialog";
import { Segmented } from "../segmented/Segmented";
import { ImageCompare, type ImageCompareMode, type ImageCompareSide } from "./ImageCompare";

// ── Constants ─────────────────────────────
const MODES: Array<{ value: ImageCompareMode; label: string }> = [
  { value: "flip", label: "Flip" },
  { value: "slider", label: "Slider" },
  { value: "side", label: "Side by side" },
];

const HINTS: Record<ImageCompareMode, string> = {
  flip: "Click the image (or press Space) to switch between them and see what changes.",
  slider: "Drag the line, or move it with ← →.",
  side: "A on the left, B on the right.",
};

// ── Types ─────────────────────────────────
export interface ImageCompareDialogProps {
  a: ImageCompareSide;
  b: ImageCompareSide;
  /** The element that opens it; leave it out and control `open` instead. */
  trigger?: ReactElement;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  title?: string;
}

// ── Public API ────────────────────────────
/** Two pictures to compare, in a dialog with a choice of how. */
export function ImageCompareDialog({
  a,
  b,
  trigger,
  open,
  onOpenChange,
  title = "Compare two images",
}: ImageCompareDialogProps) {
  const [mode, setMode] = useState<ImageCompareMode>("flip");
  return (
    <Dialog trigger={trigger} open={open} onOpenChange={onOpenChange} title={title} width={1200}>
      <div className="iro-image-compare-dialog">
        <Segmented size="sm" aria-label="How to compare" options={MODES} value={mode} onValueChange={setMode} />
        <ImageCompare mode={mode} a={a} b={b} className="iro-image-compare-dialog-box" />
        <p className="iro-image-compare-hint">{HINTS[mode]}</p>
      </div>
    </Dialog>
  );
}
