// Lab page: SyntaxEditor with BlomboUI's sample prompt and legend. Hover a red underline for the reason; Ctrl+Enter
// submits, and the button inserts a tag at the cursor, comma separated.

import { useRef, useState } from "react";
import { Button } from "../button/Button";
import { SyntaxText } from "../syntax-text/SyntaxText";
import { SyntaxEditor, type SyntaxEditorHandle } from "./SyntaxEditor";

const SAMPLE =
  "masterpiece, best quality, 1girl, solo, (silver hair:1.2), long hair, __outfits/fantasy__, standing in a misty forest at dawn, volumetric light, [blurry], <lora:Detailer Slider XL:0.8>, <lora:Ghibli Background Style:0.6>\nBREAK\nsoft rim light, \\(cinematic\\) depth of field";

const LEGEND: [sample: string, what: string][] = [
  ["(tag:1.2)", "weight"],
  ["<lora:name:0.8>", "LoRA"],
  ["__wildcard__", "wildcard"],
  ["BREAK", "new chunk"],
  ["\\( \\)", "literal"],
  ["<lora:broken", "error"],
  ["{a|b}", "choice"],
];

export default function SyntaxEditorLab() {
  const [prompt, setPrompt] = useState(SAMPLE);
  const [submitted, setSubmitted] = useState(0);
  const editor = useRef<SyntaxEditorHandle>(null);
  return (
    <div className="lab-stack" style={{ alignItems: "stretch", width: "100%", maxWidth: 768 }}>
      <SyntaxEditor
        label="Prompt sample"
        value={prompt}
        onChange={setPrompt}
        minRows={4}
        onSubmit={() => setSubmitted((n) => n + 1)}
        editorRef={editor}
        style={{ height: 150 }}
      />
      <div className="lab-row" style={{ gap: 16 }}>
        {LEGEND.map(([sample, what]) => (
          <span key={what} className="lab-hint" style={{ fontSize: "var(--iro-text-xs)" }}>
            <SyntaxText text={sample} style={{ fontSize: "inherit" }} /> {what}
          </span>
        ))}
      </div>
      <div className="lab-row">
        <Button size="sm" onClick={() => editor.current?.insert("film grain")}>
          Insert “film grain”
        </Button>
        <span className="lab-hint">
          Submitted {submitted} times · {prompt.length} characters
        </span>
      </div>
    </div>
  );
}
