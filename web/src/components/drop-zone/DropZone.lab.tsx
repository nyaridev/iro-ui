// Lab page: DropZone full, compact, busy, as an icon only and taking several files; then the same in other words.

import { useState } from "react";
import { FileInfoIcon, ImageIcon } from "../../icons";
import { Icon } from "../icon/Icon";
import { DropZone } from "./DropZone";

export default function DropZoneLab() {
  const [files, setFiles] = useState<string[]>([]);
  const take = (picked: File[]) => setFiles(picked.map((file) => file.name));

  return (
    <div className="lab-stack" style={{ maxWidth: 420 }}>
      <DropZone
        title="Drop a file here, or click to pick one"
        hint="PNG, WebP, JPEG · .safetensors"
        icon={<Icon icon={FileInfoIcon} />}
        onFiles={take}
      />
      <DropZone compact title="Compact" onFiles={take} />
      <DropZone compact disabled title="Busy" onFiles={take} />
      <DropZone iconOnly title="Icon only (an image well): the title is its label" onFiles={take} />
      <DropZone
        compact
        multiple
        icon={<Icon icon={ImageIcon} />}
        title="Multiple: drop images here"
        hint="onFiles gets every file (the batch runner)"
        onFiles={take}
      />
      <DropZone title="Drop an image" hint="PNG, JPG or WebP, up to 20 MB" accept="image/*" onFiles={take} />
      <DropZone compact multiple title="Add files" hint="Drop several, or click to pick" onFiles={take} />
      <DropZone compact disabled title="Reading the last files…" onFiles={take} />
      <p className="lab-hint">Last: {files.length ? files.join(", ") : "nothing yet"}</p>
    </div>
  );
}
