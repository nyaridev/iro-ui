// Lab page: SyntaxText with BlomboUI's legend of the prompt syntax and its read-only sample. Hover an error for the reason.

import { SyntaxText } from "./SyntaxText";

const LEGEND: [sample: string, what: string][] = [
  ["(tag:1.2)", "weight"],
  ["<lora:name:0.8>", "LoRA"],
  ["__wildcard__", "wildcard"],
  ["BREAK", "new chunk"],
  ["\\( \\)", "literal"],
  ["<lora:broken", "error"],
  ["{a|b}", "choice"],
];

const SAMPLE = "(golden hour:1.3), ((fog)), [people], {red|blue}, __animal__, <lora:detail:0.6> BREAK \\(note\\)";

export default function SyntaxTextLab() {
  return (
    <div className="lab-stack">
      <div className="lab-row" style={{ gap: 16 }}>
        {LEGEND.map(([sample, what]) => (
          <span key={what} className="lab-hint" style={{ fontSize: "var(--iro-text-xs)" }}>
            <SyntaxText text={sample} style={{ fontSize: "inherit" }} /> {what}
          </span>
        ))}
      </div>
      <SyntaxText text={SAMPLE} />
    </div>
  );
}
