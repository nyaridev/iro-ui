// Lab page: BlomboUI's grouped MultiSelect with a row that clears every pick, then MultiSelect flat and grouped, empty
// and with picks.

import { useState } from "react";
import { Field } from "../field/Field";
import type { SelectOption } from "../select/options";
import { MultiSelect } from "./MultiSelect";

const LANGUAGES: SelectOption<string>[] = [
  { value: "en", label: "English", group: "Europe" },
  { value: "fr", label: "French", group: "Europe" },
  { value: "de", label: "German", group: "Europe" },
  { value: "ja", label: "Japanese", group: "Asia" },
];

const KINDS: SelectOption<string>[] = [
  { value: "documents", label: "Documents" },
  { value: "images", label: "Images" },
  { value: "videos", label: "Videos" },
];

const TYPES: SelectOption<string>[] = [
  { value: "png", label: "PNG", group: "Images" },
  { value: "jpeg", label: "JPEG", group: "Images" },
  { value: "pdf", label: "PDF", group: "Documents" },
  { value: "txt", label: "Plain text", group: "Documents" },
];

export default function MultiSelectLab() {
  const [languages, setLanguages] = useState(["en", "ja"]);
  const [kinds, setKinds] = useState<string[]>([]);
  const [types, setTypes] = useState(["jpeg", "png"]);

  return (
    <div className="lab-stack" style={{ maxWidth: 360 }}>
      <Field label="Multi-select (with a clear row)" data-lab-state="click">
        <MultiSelect options={TYPES} value={types} onValueChange={setTypes} clearLabel="All file types" />
      </Field>
      <Field label="Languages">
        <MultiSelect options={LANGUAGES} value={languages} onValueChange={setLanguages} />
      </Field>
      <Field label="Types">
        <MultiSelect options={KINDS} value={kinds} onValueChange={setKinds} placeholder="Any type" />
      </Field>
      <MultiSelect options={KINDS} value={["images"]} onValueChange={() => {}} disabled aria-label="Disabled" />
    </div>
  );
}
