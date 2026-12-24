// Lab page: CopyButton next to a value, at every size.

import { CopyButton } from "./CopyButton";

const HASH = "8c7f2a91d4e3";

export default function CopyButtonLab() {
  return (
    <div className="lab-row">
      <CopyButton text="284119032" label="Copy seed" size="xs" />
      <CopyButton text="hello" label="Copy (sm)" />
      <code style={{ fontFamily: "var(--iro-font-mono)" }}>{HASH}</code>
      <CopyButton text={HASH} label="Copy the hash" />
      <CopyButton text={HASH} label="Copy the hash (medium)" size="md" />
    </div>
  );
}
