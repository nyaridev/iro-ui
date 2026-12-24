// The Lab's columns: each keeps an id of its own, so changing one never changes another, and keeps the theme and accent
// picked when its style changes.

import { expect, test } from "vitest";
import { looksFrom, nextLook, withPick, withStyle } from "../lab/shell/looks";

const start = (query: string) => looksFrom(new URLSearchParams(query))[0];
const shown = ({ style, theme, accent }: ReturnType<typeof start>) => `${style} ${theme} ${accent}`;

test("a new column gets an id no column has, also after one in the middle is removed", () => {
  const three = looksFrom(new URLSearchParams("style=clean,clean,clean"));
  const left = three.filter((_, index) => index !== 1);
  const ids = [...left, nextLook(left)].map(({ id }) => id);
  expect(new Set(ids).size).toBe(3);
});

test("a new column is as light or dark as the last one", () => {
  const added = (query: string) => shown(nextLook(looksFrom(new URLSearchParams(query))));
  expect(added("style=cobalt&theme=dark")).toBe("clean dark graphite");
  expect(added("style=cobalt&theme=midnight")).toBe("clean dark graphite");
  expect(added("style=cobalt&theme=light")).toBe("clean light graphite");
  expect(added("style=clean&theme=oled")).toBe("cobalt dark blue");
  expect(added("style=clean&theme=light")).toBe("cobalt light blue");
});

test("another style keeps the theme and accent it has too", () => {
  expect(shown(withStyle(start("style=clean&theme=dark&accent=green"), "cobalt"))).toBe("cobalt dark green");
  expect(shown(withStyle(start("style=clean&theme=light&accent=pink"), "cobalt"))).toBe("cobalt light pink");
});

test("a style without them gets the closest: as light or dark, the nearest color", () => {
  expect(shown(withStyle(start("style=clean&theme=oled&accent=purple"), "cobalt"))).toBe("cobalt dark purple");
  expect(shown(withStyle(start("style=cobalt&theme=moss&accent=cyan"), "clean"))).toBe("clean dark blue");
  expect(shown(withStyle(start("style=clean&theme=dark&accent=graphite"), "cobalt"))).toBe("cobalt dark blue");
});

test("passing through a style loses nothing, until something else is picked", () => {
  const cobalt = withStyle(start("style=clean&theme=oled&accent=red"), "cobalt");
  expect(shown(withStyle(cobalt, "clean"))).toBe("clean oled red");
  expect(shown(withStyle(withPick(cobalt, { theme: "light" }), "clean"))).toBe("clean light red");
});
