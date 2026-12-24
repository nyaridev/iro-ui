// Prompt Corner's toast for what can be taken back, in Calendar and Notes.

import { toast } from "../../../src";

/** Says what was done, with an Undo button. */
export function undoToast(title: string, description: string | undefined, undo: () => void) {
  toast({ title, description, action: { label: "Undo", onClick: undo } });
}
