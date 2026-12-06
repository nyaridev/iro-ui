// Lab page: Dialog with a form and footer (BlomboUI's duplicate), bare with two panes, every size, and controlled with a
// Select inside (its list must open above).

import { useState } from "react";
import { DuplicateIcon } from "../../icons";
import { Button } from "../button/Button";
import { Field } from "../field/Field";
import { Icon } from "../icon/Icon";
import { Select } from "../select/Select";
import { TextField } from "../text-field/TextField";
import { Dialog } from "./Dialog";

const SIZES = ["sm", "md", "lg"] as const;

export default function DialogLab() {
  const [open, setOpen] = useState(false);
  const [kind, setKind] = useState<string | null>("pdf");
  const [copy, setCopy] = useState(false);
  const [bare, setBare] = useState(false);

  return (
    <div className="lab-row">
      <Button onClick={() => setCopy(true)}>Open dialog</Button>
      <Dialog
        open={copy}
        onOpenChange={setCopy}
        title="Duplicate workflow"
        description="Same graph and settings under a new name. Changes only affect the copy."
        footer={
          <>
            <Button variant="ghost" onClick={() => setCopy(false)}>
              Cancel
            </Button>
            <Button variant="primary" icon={<Icon icon={DuplicateIcon} />} onClick={() => setCopy(false)}>
              Duplicate
            </Button>
          </>
        }
      >
        <Field label="Name">
          <TextField defaultValue="Portrait (copy)" autoFocus />
        </Field>
      </Dialog>
      <Button onClick={() => setBare(true)}>Open bare dialog</Button>
      <Dialog open={bare} onOpenChange={setBare} bare width={560} aria-label="Two panes">
        <div style={{ display: "grid", gridTemplateColumns: "160px minmax(0, 1fr)", height: 320 }}>
          <aside style={{ padding: 16, background: "var(--iro-surface)", borderRight: "1px solid var(--iro-line)" }}>
            Rail
          </aside>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ flex: 1, padding: 20, color: "var(--iro-fg-2)" }}>Panes fill a bare dialog.</div>
            <div
              style={{
                display: "flex",
                justifyContent: "flex-end",
                padding: "12px 20px",
                background: "var(--iro-surface)",
                borderTop: "1px solid var(--iro-line)",
              }}
            >
              <Button variant="primary" onClick={() => setBare(false)}>
                Done
              </Button>
            </div>
          </div>
        </div>
      </Dialog>
      <Dialog
        trigger={
          <Button variant="primary" data-lab-state="click">
            New project
          </Button>
        }
        title="New project"
        description="A project keeps its own files, settings and history."
        footer={
          <>
            <Button variant="ghost">Cancel</Button>
            <Button variant="primary">Create</Button>
          </>
        }
      >
        <Field label="Name">
          <TextField placeholder="My project" />
        </Field>
      </Dialog>
      {SIZES.map((size) => (
        <Dialog key={size} trigger={<Button>Size {size}</Button>} title={`A ${size} dialog`} size={size}>
          The body scrolls when it's taller than the window.
        </Dialog>
      ))}
      <Button onClick={() => setOpen(true)}>Controlled, with a Select</Button>
      <Dialog
        open={open}
        onOpenChange={setOpen}
        title="Export"
        footer={
          <Button variant="primary" onClick={() => setOpen(false)}>
            Done
          </Button>
        }
      >
        <Field label="Save as">
          <Select
            options={[
              { value: "pdf", label: "PDF" },
              { value: "docx", label: "Word document" },
            ]}
            value={kind}
            onValueChange={setKind}
          />
        </Field>
      </Dialog>
    </div>
  );
}
