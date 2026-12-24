import { expect, test } from "vitest";
import { firstTyped, groupOptions, matchesAllWords } from "./options";

test("firstTyped: the key alone, whatever the field still shows", () => {
  const typed = (inputType: string, data: string | null) => ({ inputType, data }) as unknown as Event;
  expect(firstTyped("m", typed("insertText", "m"))).toBe("m");
  expect(firstTyped("Sans serifm", typed("insertText", "m"))).toBe("m");
  expect(firstTyped("mono", typed("insertFromPaste", null))).toBe("mono");
  expect(firstTyped("Sans seri", typed("deleteContentBackward", null))).toBe("");
});

test("matchesAllWords: every word, any order and case", () => {
  expect(matchesAllWords("Wan Video 2.2 T2V-A14B", "wan 2.2")).toBe(true);
  expect(matchesAllWords("Wan Video 2.2 T2V-A14B", "2.2   WAN")).toBe(true);
  expect(matchesAllWords("Wan Video 2.2 T2V-A14B", "wan 2.1")).toBe(false);
  expect(matchesAllWords("Anything", "")).toBe(true);
});

test("groupOptions: null without groups, else grouped in order of first appearance", () => {
  expect(groupOptions([{ value: "a", label: "A" }])).toBeNull();
  const groups = groupOptions([
    { value: "red", label: "Red", group: "Warm" },
    { value: "blue", label: "Blue", group: "Cool" },
    { value: "orange", label: "Orange", group: "Warm" },
  ]);
  expect(groups?.map((group) => [group.value, group.items.map((item) => item.value)])).toEqual([
    ["Warm", ["red", "orange"]],
    ["Cool", ["blue"]],
  ]);
});
