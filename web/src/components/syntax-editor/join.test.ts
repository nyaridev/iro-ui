import { describe, expect, it } from "vitest";
import { joinAtCursor } from "./join";

describe("joinAtCursor", () => {
  it("keeps tags comma separated around the cursor", () => {
    expect(joinAtCursor("", "masterpiece", "")).toBe("masterpiece");
    expect(joinAtCursor("a cat", "best quality", "")).toBe(", best quality");
    expect(joinAtCursor("a cat,", "smile", "")).toBe(" smile");
    expect(joinAtCursor("a cat, ", "smile", "")).toBe("smile");
    expect(joinAtCursor("", "smile", " outdoors")).toBe("smile, ");
    expect(joinAtCursor("a, ", ", smile,", ", b")).toBe("smile");
    expect(joinAtCursor("a", "  ", "b")).toBe("");
  });
});
