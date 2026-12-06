// Lab page: Popover with a note, with a small form, on different sides, and controlled.

import { useState } from "react";
import { Button } from "../button/Button";
import { Field } from "../field/Field";
import { IconButton } from "../icon-button/IconButton";
import { ChevronDownGlyph, InfoGlyph } from "../shared/glyphs";
import { Switch } from "../switch/Switch";
import { TextField } from "../text-field/TextField";
import { Popover } from "./Popover";

export default function PopoverLab() {
  const [open, setOpen] = useState(false);

  return (
    <div className="lab-row">
      <Popover trigger={<Button iconEnd={<ChevronDownGlyph />}>Open popover</Button>} align="start">
        {/* 256 px wide with its padding and edge, as BlomboUI's note. */}
        <p style={{ width: 230, maxWidth: "100%", margin: 0, color: "var(--iro-fg-2)" }}>
          Popovers hold small forms and details. Esc or click outside closes them.
        </p>
      </Popover>
      <Popover trigger={<Button data-lab-state="click">Rename</Button>} title="Rename project">
        <Field label="Name">
          <TextField defaultValue="My project" />
        </Field>
        <Switch label="Keep the old name as an alias" />
      </Popover>
      <Popover trigger={<IconButton icon={<InfoGlyph />} label="About this file" />} side="right" align="start">
        report.pdf, 2.4 MB, edited yesterday.
      </Popover>
      <Popover
        trigger={<Button variant="primary">Controlled ({open ? "open" : "closed"})</Button>}
        open={open}
        onOpenChange={setOpen}
        title="Controlled"
      >
        <Button size="sm" onClick={() => setOpen(false)}>
          Close from inside
        </Button>
      </Popover>
    </div>
  );
}
