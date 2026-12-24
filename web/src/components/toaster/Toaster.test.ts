// A toast's action: it runs what the app gave it and closes its own toast, so Undo can't be pressed twice.

import { beforeEach, describe, expect, it, vi } from "vitest";

const manager = vi.hoisted(() => ({ add: vi.fn(() => "said"), close: vi.fn() }));
vi.mock("@base-ui/react/toast", () => ({ Toast: { createToastManager: () => manager } }));

const { toast } = await import("./Toaster");
/** What the last toast was made with. */
const made = () => (manager.add.mock.lastCall as unknown as [{ actionProps?: { onClick: () => void } }])[0];

beforeEach(() => vi.clearAllMocks());

describe("a toast's action", () => {
  it("runs once pressed and closes that toast", () => {
    const undo = vi.fn();
    expect(toast({ title: "File deleted", action: { label: "Undo", onClick: undo } })).toBe("said");
    expect(manager.close).not.toHaveBeenCalled();
    made().actionProps?.onClick();
    expect(undo).toHaveBeenCalledOnce();
    expect(manager.close).toHaveBeenCalledExactlyOnceWith("said");
  });

  it("isn't there without one", () => {
    toast({ title: "Saved" });
    expect(made().actionProps).toBeUndefined();
  });
});
