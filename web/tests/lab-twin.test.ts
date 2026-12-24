// The Lab's columns follow each other: what's done to an element in one is done to its twin in the others.

import { expect, test } from "vitest";
import { twinOf } from "../lab/shell/twin";

/** As much of an element as `twinOf` reads: vitest runs without a DOM. */
function box(tagName: string, className: string, ...children: Element[]): Element {
  const node = { tagName, children, parentElement: null, getAttribute: () => className };
  for (const child of children) Object.assign(child, { parentElement: node });
  return node as unknown as Element;
}

test("an element's twin is the one of its kind at the same place, whatever its state's classes", () => {
  const [save, cancel] = [box("BUTTON", "iro-button"), box("BUTTON", "iro-button")];
  const [twinSave, twinCancel] = [box("BUTTON", "iro-button is-busy"), box("BUTTON", "iro-button")];
  const from = box("DIV", "lab-column", box("DIV", "row", save, cancel));
  const to = box("DIV", "lab-column", box("DIV", "row open", twinSave, twinCancel));
  expect(twinOf(save, from, to)).toBe(twinSave);
  expect(twinOf(cancel, from, to)).toBe(twinCancel);
  expect(twinOf(from, from, to)).toBe(to);
});

test("something only one column draws doesn't shift the rest", () => {
  const [save, twin] = [box("BUTTON", "iro-button"), box("BUTTON", "iro-button")];
  const from = box("DIV", "lab-column", box("SPAN", "lips"), save);
  const to = box("DIV", "lab-column", twin);
  expect(twinOf(save, from, to)).toBe(twin);
});

test("an element the other column doesn't show, or from elsewhere, has no twin", () => {
  const row = box("DIV", "row");
  const from = box("DIV", "lab-column", row);
  const to = box("DIV", "lab-column");
  expect(twinOf(row, from, to)).toBeNull();
  expect(twinOf(box("DIV", "row"), from, to)).toBeNull();
});
