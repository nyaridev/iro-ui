// Lab page: MaskPainter as BlomboUI's Lab shows it: paint, erase, undo, invert and clear on the crop box's sample, and
// Save shows the black-and-white PNG it gives.

import { useEffect, useRef, useState } from "react";
import { CheckIcon } from "../../icons";
import { Button } from "../button/Button";
import { SAMPLE } from "../crop-box/CropBox.lab";
import { Icon } from "../icon/Icon";
import { type MaskDisplay, MaskPainter, type MaskPainterHandle } from "./MaskPainter";

export default function MaskPainterLab() {
  const painter = useRef<MaskPainterHandle>(null);
  const [painted, setPainted] = useState(false);
  const [saved, setSaved] = useState<string | null>(null);
  const [display, setDisplay] = useState<MaskDisplay>({ color: "accent", opacity: 0.55 });
  useEffect(() => () => (saved ? URL.revokeObjectURL(saved) : undefined), [saved]);
  const save = async () => {
    const blob = await painter.current?.toBlob();
    if (blob) setSaved(URL.createObjectURL(blob));
  };
  return (
    <div className="lab-row" style={{ alignItems: "flex-start", gap: 16, width: "100%", maxWidth: 768 }}>
      <MaskPainter
        painterRef={painter}
        src={SAMPLE}
        width={512}
        height={640}
        maxHeight="420px"
        onChange={setPainted}
        display={display}
        onDisplayChange={setDisplay}
        style={{ flex: "1 1 24rem", minWidth: 0 }}
      />
      <div style={{ display: "flex", flexDirection: "column", gap: 8, width: 160, flexShrink: 0 }}>
        <Button size="sm" icon={<Icon icon={CheckIcon} />} disabled={!painted} onClick={() => void save()}>
          Save
        </Button>
        <span className="lab-hint" style={{ fontSize: "var(--iro-text-xs)" }}>
          {painted ? "Painted" : "Nothing painted yet"}
        </span>
        {saved ? (
          <img
            src={saved}
            alt="The saved mask"
            style={{ width: "100%", border: "1px solid var(--iro-line)", borderRadius: "var(--iro-radius-md)" }}
          />
        ) : null}
      </div>
    </div>
  );
}
