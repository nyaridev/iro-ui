// The Lab's sidebar: every component page and template has a section, and one that hasn't still shows.

import { globSync } from "node:fs";
import { basename, dirname } from "node:path";
import { describe, expect, it } from "vitest";
import { GROUPS, sectionsOf, TEMPLATE_GROUPS } from "../lab/shell/groups";

const components = globSync("src/components/**/*.lab.tsx").map((path) => basename(path, ".lab.tsx"));
const templates = globSync("lab/templates/*/*.template.tsx").map((path) => basename(dirname(path)));

describe("the Lab's sidebar", () => {
  it("lists every component page and template once, and nothing else", () => {
    expect(Object.values(GROUPS).flat().sort()).toEqual(components.sort());
    expect(Object.values(TEMPLATE_GROUPS).flat().sort()).toEqual(templates.sort());
  });

  it("sorts a section by label, leaves out empty ones and puts the rest under Other", () => {
    const pages = [
      { id: "b", label: "Boats" },
      { id: "a", label: "Zebra" },
      { id: "new", label: "New" },
    ];
    expect(sectionsOf({ Animals: ["a", "b"], Empty: ["gone"] }, pages)).toEqual([
      { name: "Animals", items: [pages[0], pages[1]] },
      { name: "Other", items: [pages[2]] },
    ]);
  });
});
