// Where a toast shows: in the app's one list, or in the list of the root at work once the Lab says which that is.

import { expect, it, vi } from "vitest";

vi.mock("@base-ui/react/toast", () => ({
  Toast: { createToastManager: () => ({ add: vi.fn(), close: vi.fn() }) },
}));

const { closeToast, scopeToasts, toastsNow, toastsOf } = await import("./scope");
const [left, right] = [{}, {}] as Element[];

it("keeps one list for an app, and one for each root once they're told apart", () => {
  const app = toastsNow();
  expect(toastsOf(left ?? null)).toBe(app);

  let root = left ?? null;
  scopeToasts(() => root);
  const first = toastsNow();
  root = right ?? null;
  expect(first).not.toBe(app);
  expect(toastsNow()).not.toBe(first);
  expect(toastsOf(left ?? null)).toBe(first);

  closeToast("one");
  for (const list of [app, first, toastsNow()]) expect(list.close).toHaveBeenCalledWith("one");
});
