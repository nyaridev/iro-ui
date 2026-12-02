// Lab page: Tabs in every look: an app header (nav with icons and a menu chevron), folder tabs joined to their panel,
// line tabs with a badge and with checkboxes, stage chips (a menu, checkboxes, a problem), then the plain looks.

import { useState } from "react";
import {
  ActivityIcon,
  CompareIcon,
  CubeIcon,
  FigureIcon,
  ImageIcon,
  ImagesIcon,
  LayersIcon,
  PencilIcon,
  ScaleUpIcon,
  ShuffleIcon,
  SlidersIcon,
  SparkleIcon,
  TypeIcon,
} from "../../icons";
import { Badge } from "../badge/Badge";
import { Icon } from "../icon/Icon";
import { InfoGlyph, PlusGlyph } from "../shared/glyphs";
import { Tabs } from "./Tabs";

type Start = "txt2img" | "img2img" | "inpaint";
const STARTS: [Start, string, typeof TypeIcon][] = [
  ["txt2img", "Text to image", TypeIcon],
  ["img2img", "Image to image", ImageIcon],
  ["inpaint", "Inpaint", PencilIcon],
];

export default function TabsLab() {
  const [panel, setPanel] = useState<"overview" | "activity" | "settings">("overview");
  const [page, setPage] = useState<"home" | "projects" | "files">("home");
  const [filter, setFilter] = useState<"all" | "unread" | "flagged">("all");
  const [on, setOn] = useState({ unread: true, flagged: false });
  const [workspace, setWorkspace] = useState<"editor" | "preview" | "history">("editor");
  const [app, setApp] = useState<"generate" | "gallery" | "models" | "wildcards">("generate");
  const [line, setLine] = useState<"generation" | "checkpoints" | "loras">("generation");
  const [pass, setPass] = useState<"first" | "controlnet" | "hires">("first");
  const [start, setStart] = useState<Start>("inpaint");
  const [passOn, setPassOn] = useState({ controlnet: false, hires: true });
  const lineTabs = [
    { value: "generation" as const, label: "Generation", icon: <Icon icon={SlidersIcon} /> },
    { value: "checkpoints" as const, label: "Checkpoints", icon: <Icon icon={CubeIcon} /> },
    { value: "loras" as const, label: "LoRAs", icon: <Icon icon={LayersIcon} /> },
  ];

  return (
    <div className="lab-stack" style={{ maxWidth: 560 }}>
      <Tabs
        aria-label="App"
        variant="nav"
        value={app}
        onValueChange={setApp}
        tabs={[
          {
            value: "generate",
            label: "Generate",
            icon: <Icon icon={SparkleIcon} />,
            menuLabel: "Generate or Compare",
            menu: [
              { label: "Generate", icon: <Icon icon={SparkleIcon} />, onSelect: () => setApp("generate") },
              { label: "Compare", icon: <Icon icon={CompareIcon} />, onSelect: () => {} },
            ],
          },
          { value: "gallery", label: "Gallery", icon: <Icon icon={ImagesIcon} /> },
          { value: "models", label: "Models", icon: <Icon icon={CubeIcon} /> },
          { value: "wildcards", label: "Wildcards", icon: <Icon icon={ShuffleIcon} /> },
        ]}
      />
      <Tabs
        aria-label="Workspace panels"
        variant="folder"
        value={line}
        onValueChange={setLine}
        tabs={lineTabs.map((tab) => ({ ...tab, content: <p>{tab.label} settings.</p> }))}
      />
      <Tabs
        aria-label="Panels"
        variant="line"
        value={line}
        onValueChange={setLine}
        tabs={lineTabs.map((tab) => (tab.value === "loras" ? { ...tab, badge: <Badge>1032</Badge> } : tab))}
      />
      <Tabs
        aria-label="Passes"
        variant="chip"
        value={pass}
        onValueChange={setPass}
        tabs={[
          {
            value: "first",
            label: "First pass",
            icon: <Icon icon={ActivityIcon} />,
            badge:
              start === "txt2img" ? undefined : <Badge tone="accent">{STARTS.find(([id]) => id === start)?.[1]}</Badge>,
            menuLabel: "First pass: what it starts from",
            menu: STARTS.map(([id, label, icon]) => ({
              label,
              icon: <Icon icon={icon} />,
              checked: start === id,
              onSelect: () => setStart(id),
            })),
          },
          {
            value: "controlnet",
            label: "ControlNet",
            icon: <Icon icon={FigureIcon} />,
            checked: passOn.controlnet,
            onCheckedChange: (checked) => setPassOn({ ...passOn, controlnet: checked }),
          },
          {
            value: "hires",
            label: "Hires fix",
            icon: <Icon icon={ScaleUpIcon} />,
            checked: passOn.hires,
            onCheckedChange: (checked) => setPassOn({ ...passOn, hires: checked }),
            problem: passOn.hires ? "Hires fix: pick an upscaler." : undefined,
          },
        ]}
      />
      <Tabs
        aria-label="Passes, as line tabs"
        variant="line"
        value={pass}
        onValueChange={setPass}
        tabs={[
          { value: "first", label: "First pass" },
          {
            value: "controlnet",
            label: "ControlNet",
            checked: passOn.controlnet,
            onCheckedChange: (checked) => setPassOn({ ...passOn, controlnet: checked }),
          },
          {
            value: "hires",
            label: "Hires fix",
            checked: passOn.hires,
            onCheckedChange: (checked) => setPassOn({ ...passOn, hires: checked }),
          },
        ]}
      />
      <Tabs
        aria-label="Project"
        value={panel}
        onValueChange={setPanel}
        tabs={[
          { value: "overview", label: "Overview", content: <p>Summary, owner and dates go here.</p> },
          { value: "activity", label: "Activity", content: <p>Recent changes, newest first.</p> },
          { value: "settings", label: "Settings", disabled: true, content: <p>Not ready yet.</p> },
        ]}
      />
      {(["pill", "nav"] as const).map((variant) => (
        <Tabs
          key={variant}
          aria-label={`Section (${variant})`}
          variant={variant}
          value={page}
          onValueChange={setPage}
          tabs={[
            {
              value: "home",
              label: "Home",
              icon: <InfoGlyph />,
              menu: [
                { label: "Home", onSelect: () => setPage("home") },
                { label: "Archive", onSelect: () => setPage("home") },
              ],
              menuLabel: "Home views",
            },
            { value: "projects", label: "Projects", icon: <PlusGlyph /> },
            { value: "files", label: "Files" },
          ]}
        />
      ))}
      <p className="lab-hint">
        pill (a switcher in a header) and nav (site navigation). Section: {page}; the chevron on Home opens its menu.
      </p>
      <Tabs
        aria-label="Filters"
        variant="chip"
        value={filter}
        onValueChange={setFilter}
        tabs={[
          { value: "all", label: "All", badge: <Badge tone="accent">3</Badge> },
          {
            value: "unread",
            label: "Unread",
            checked: on.unread,
            onCheckedChange: (checked) => setOn({ ...on, unread: checked }),
          },
          {
            value: "flagged",
            label: "Flagged",
            checked: on.flagged,
            onCheckedChange: (checked) => setOn({ ...on, flagged: checked }),
          },
        ]}
      />
      <Tabs
        aria-label="Workspace"
        variant="folder"
        value={workspace}
        onValueChange={setWorkspace}
        tabs={[
          { value: "editor", label: "Editor", content: <p>The text editor.</p> },
          { value: "preview", label: "Preview", content: <p>How it looks once published.</p> },
          { value: "history", label: "History", content: <p>Earlier versions.</p> },
        ]}
      />
    </div>
  );
}
