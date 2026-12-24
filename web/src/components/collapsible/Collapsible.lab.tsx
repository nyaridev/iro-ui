// Lab page: Collapsible as a stage header (icon, summary under the title, on/off switch, a slider and an inherited
// value inside), switched off, inset, on the base surface and tinted; then plain, with a summary and a switch, and inset.

import { useState } from "react";
import { FaceScanIcon, FlowIcon, GlobeIcon, ScaleUpIcon, SlidersIcon } from "../../icons";
import { Field } from "../field/Field";
import { Icon } from "../icon/Icon";
import { InheritField } from "../inherit-field/InheritField";
import { NumberField } from "../number-field/NumberField";
import { Panel } from "../panel/Panel";
import { Slider } from "../slider/Slider";
import { Collapsible } from "./Collapsible";

export default function CollapsibleLab() {
  const [stageOn, setStageOn] = useState(true);
  const [detailOn, setDetailOn] = useState(false);
  const [denoise, setDenoise] = useState(0.38);
  const [overridden, setOverridden] = useState(false);
  const [steps, setSteps] = useState<number | null>(14);
  const [enabled, setEnabled] = useState(true);
  const [minutes, setMinutes] = useState<number | null>(5);
  const body = <p style={{ margin: 0, color: "var(--iro-fg-2)" }}>Body</p>;

  return (
    <div className="lab-stack" style={{ width: "100%" }}>
      <div
        className="lab-fill"
        style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 20rem), 1fr))", gap: 16 }}
      >
        <Collapsible
          title="Hires fix"
          icon={<Icon icon={ScaleUpIcon} />}
          summary="1.5× → 1248×1824 · 4x-UltraSharp · denoise 0.38"
          enabled={stageOn}
          onEnabledChange={setStageOn}
          enabledLabel="Enable Hires fix"
          defaultOpen
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <Slider label="Denoise" value={denoise} onValueChange={setDenoise} min={0} max={1} step={0.01} />
            <InheritField label="Steps" inherited="28" overridden={overridden} onOverriddenChange={setOverridden}>
              <NumberField value={steps} onValueChange={setSteps} min={1} max={100} />
            </InheritField>
          </div>
        </Collapsible>
        <div style={{ display: "flex", flexDirection: "column", gap: 12, minWidth: 0 }}>
          <Collapsible
            title="ADetailer"
            icon={<Icon icon={FaceScanIcon} />}
            summary="2 units · Face, Hands"
            enabled={detailOn}
            onEnabledChange={setDetailOn}
            enabledLabel="Enable ADetailer"
          >
            {body}
          </Collapsible>
          <Collapsible title="Plain collapsible" icon={<Icon icon={FlowIcon} />} summary="No switch" tone="inset">
            {body}
          </Collapsible>
          <Collapsible
            title="Base tone"
            icon={<Icon icon={SlidersIcon} />}
            summary="The darker panel, so fields stand out"
            tone="base"
          >
            {body}
          </Collapsible>
          <Panel style={{ color: "var(--iro-fg-2)" }}>A panel: border, hairline highlight, large corners</Panel>
          <Panel tone="info" style={{ color: "var(--iro-fg-2)" }}>
            Panel tone="info": what came from somewhere else
          </Panel>
          <Collapsible title="Info tone" icon={<Icon icon={GlobeIcon} />} summary="About this model" tone="info">
            {body}
          </Collapsible>
        </div>
      </div>
      <div className="lab-stack" style={{ alignItems: "stretch", width: "100%", maxWidth: 480 }}>
        <Collapsible title="Advanced" defaultOpen>
          Anything that most people never need to touch.
        </Collapsible>
        <Collapsible
          title="Auto-save"
          summary={enabled ? `every ${minutes ?? "?"} min · 10 versions` : "off"}
          enabled={enabled}
          onEnabledChange={setEnabled}
          enabledLabel="Save automatically"
        >
          <Field label="Minutes" layout="left">
            <NumberField value={minutes} onValueChange={setMinutes} min={1} max={60} />
          </Field>
        </Collapsible>
        <Collapsible title="Inset section" tone="inset">
          Sits inside a card without stacking a second raised surface.
        </Collapsible>
      </div>
    </div>
  );
}
