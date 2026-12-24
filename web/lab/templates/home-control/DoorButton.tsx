// Porchlight's front door button: locks at once, asks before it unlocks.

// ── Dependencies ──────────────────────────
import { AlertDialog, Button, Icon } from "../../../src";
import { LockIcon, UnlockIcon } from "../../../src/icons";
import type { Room } from "./data";

// ── Types ─────────────────────────────────
interface DoorButtonProps {
  door: NonNullable<Room["door"]>;
  onChange: (door: NonNullable<Room["door"]>) => void;
}

// ── Public API ────────────────────────────
/** Locks or unlocks the front door. */
export function DoorButton({ door, onChange }: DoorButtonProps) {
  if (door === "unlocked")
    return (
      <Button size="sm" icon={<Icon icon={LockIcon} />} onClick={() => onChange("locked")}>
        Lock
      </Button>
    );
  return (
    <AlertDialog
      title="Unlock the front door?"
      description="It stays unlocked until someone locks it."
      confirmLabel="Unlock"
      onConfirm={() => onChange("unlocked")}
      trigger={
        <Button size="sm" icon={<Icon icon={UnlockIcon} />} data-lab-state="click">
          Unlock
        </Button>
      }
    />
  );
}
