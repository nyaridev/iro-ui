// Lab page: Field on top and as a settings row (the style's label column, or one set with `labelWidth`), with a hint,
// an error, an action beside the label, and disabled.

import { useState } from "react";
import { Button } from "../button/Button";
import { NumberField } from "../number-field/NumberField";
import { TextArea } from "../text-area/TextArea";
import { TextField } from "../text-field/TextField";
import { Field } from "./Field";

export default function FieldLab() {
  const [name, setName] = useState("");

  return (
    <div className="lab-stack" style={{ maxWidth: 560 }}>
      <Field
        label="Project name"
        hint="Shown on the project card."
        error={name.trim() ? undefined : "A name is needed."}
      >
        <TextField value={name} onChange={(event) => setName(event.target.value)} placeholder="My project" />
      </Field>
      <Field label="Notes" hint="Only you see these.">
        <TextArea placeholder="Anything to remember…" />
      </Field>
      <Field label="Rows per page" layout="left" hint="How many rows a table shows.">
        <NumberField defaultValue={25} min={5} max={100} />
      </Field>
      <Field label="Export folder" layout="left">
        <TextField defaultValue="Documents/Exports" />
      </Field>
      <Field label="Settings row" layout="left" labelWidth={120}>
        <TextField placeholder="Left-aligned label layout" />
      </Field>
      <Field
        label="Output folder"
        action={
          <Button variant="ghost" size="sm">
            Reset
          </Button>
        }
      >
        <TextField defaultValue="Documents/Exports" />
      </Field>
      <Field label="Locked" layout="left" disabled hint="Disabled fields dim their label.">
        <TextField defaultValue="Can't change this" disabled />
      </Field>
    </div>
  );
}
