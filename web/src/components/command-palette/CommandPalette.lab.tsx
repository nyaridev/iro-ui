// Lab page: a button (or Ctrl K) opens the CommandPalette over pages, files and actions; the pick shows below. A second
// one holds BlomboUI's sample: places, actions with keys, a workflow with a hint, a settings page.

import { useEffect, useState } from "react";
import { FlowIcon, HomeIcon, ImagesIcon, KeyboardIcon, RefreshIcon, TrayOutIcon } from "../../icons";
import { Button } from "../button/Button";
import { Icon } from "../icon/Icon";
import { Kbd } from "../kbd/Kbd";
import { InfoGlyph, PlusGlyph } from "../shared/glyphs";
import { CommandPalette, type PaletteItem } from "./CommandPalette";

const ITEMS: PaletteItem[] = [
  { id: "home", label: "Home", group: "Pages", keys: ["G"] },
  { id: "files", label: "Files", group: "Pages", keys: ["F"] },
  { id: "projects", label: "Projects", group: "Pages", hint: "Recent and shared" },
  { id: "settings", label: "Settings", group: "Pages", keywords: "preferences options", keys: ["Ctrl", ","] },
  { id: "report", label: "annual-report.pdf", group: "Files", icon: <InfoGlyph />, hint: "Document" },
  { id: "budget", label: "budget.xlsx", group: "Files", icon: <InfoGlyph />, hint: "Spreadsheet" },
  { id: "photo", label: "team-photo.jpg", group: "Files", icon: <InfoGlyph />, hint: "Image" },
  { id: "new", label: "New project", group: "Actions", icon: <PlusGlyph />, keys: ["Ctrl", "N"] },
  { id: "theme", label: "Switch theme", group: "Actions", keywords: "dark light" },
];

const SAMPLE: PaletteItem[] = [
  { id: "g", label: "Go to Generate", group: "Go to", icon: <Icon icon={HomeIcon} />, keys: ["Ctrl 1"] },
  { id: "y", label: "Go to Gallery", group: "Go to", icon: <Icon icon={ImagesIcon} />, keys: ["Ctrl 2"] },
  { id: "u", label: "Unload models from memory", group: "Actions", icon: <Icon icon={TrayOutIcon} /> },
  { id: "r", label: "Rescan model folders", group: "Actions", icon: <Icon icon={RefreshIcon} />, keys: ["R"] },
  { id: "w", label: "Portrait", group: "Workflows", icon: <Icon icon={FlowIcon} />, hint: "SDXL" },
  { id: "s", label: "Settings → Shortcuts", group: "Settings", icon: <Icon icon={KeyboardIcon} /> },
];

export default function CommandPaletteLab() {
  const [open, setOpen] = useState(false);
  const [sample, setSample] = useState(false);
  const [picked, setPicked] = useState<string | null>(null);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      // The Lab can show this page in several columns: the first palette takes the shortcut.
      if (event.defaultPrevented) return;
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="lab-stack">
      <Button onClick={() => setOpen(true)} data-lab-state="click">
        Open the palette <Kbd>Ctrl K</Kbd>
      </Button>
      <Button onClick={() => setSample(true)}>Open palette</Button>
      <p className="lab-hint">Picked: {picked ?? "nothing yet"}. Try typing "set" or "budget sheet".</p>
      <CommandPalette open={open} onOpenChange={setOpen} items={ITEMS} onPick={(item) => setPicked(item.label)} />
      <CommandPalette open={sample} onOpenChange={setSample} items={SAMPLE} onPick={(item) => setPicked(item.label)} />
    </div>
  );
}
