// Lab page: EmptyState plain, with an action, and in the warning tone.

import { FolderIcon, ImagesIcon } from "../../icons";
import { Button } from "../button/Button";
import { Icon } from "../icon/Icon";
import { InfoGlyph, PlusGlyph, WarningGlyph } from "../shared/glyphs";
import { EmptyState } from "./EmptyState";

export default function EmptyStateLab() {
  return (
    <div className="lab-stack" style={{ width: "100%" }}>
      <div className="lab-fill" style={{ border: "1px solid var(--iro-line)", borderRadius: "var(--iro-radius-lg)" }}>
        <EmptyState
          icon={<Icon icon={ImagesIcon} />}
          title="Your images will appear here"
          action={<Button variant="primary">Open Generate</Button>}
        >
          Generate something, or add a folder from the sidebar.
        </EmptyState>
      </div>
      <div className="lab-fill" style={{ border: "1px solid var(--iro-line)", borderRadius: "var(--iro-radius-lg)" }}>
        <EmptyState icon={<Icon icon={FolderIcon} />} tone="warning" title="The models folder isn't there">
          Pick it again in Settings → Folders.
        </EmptyState>
      </div>
      <div className="lab-row" style={{ alignItems: "stretch" }}>
        <EmptyState icon={<InfoGlyph />} title="No files yet">
          Files you add land here, newest first.
        </EmptyState>
        <EmptyState
          icon={<PlusGlyph />}
          title="No templates"
          action={
            <Button variant="primary" icon={<PlusGlyph />}>
              New template
            </Button>
          }
        >
          Templates are starting points for new documents.
        </EmptyState>
        <EmptyState
          tone="warning"
          icon={<WarningGlyph />}
          title="Folder not found"
          action={<Button>Choose folder</Button>}
        >
          The archive folder was moved or deleted.
        </EmptyState>
      </div>
    </div>
  );
}
