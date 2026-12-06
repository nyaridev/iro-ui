import { describe, expect, it } from "vitest";
import { artStyle, hashString, rng } from "./art";

describe("placeholder art", () => {
  it("hashes and draws numbers as BlomboUI does", () => {
    expect(hashString("")).toBe(2166136261);
    expect(hashString("lab-a")).toBe(441072270);
    const r = rng("lab-a");
    expect([r(), r(), r()]).toEqual([0.9042560600209981, 0.4240757245570421, 0.09534423355944455]);
  });

  it("gives a seed the same picture every time, and another seed another", () => {
    expect(artStyle("lab-a")).toEqual(artStyle("lab-a"));
    expect(artStyle("lab-a").backgroundImage).not.toBe(artStyle("lab-b").backgroundImage);
    // BlomboUI draws the angle before the spots: its "lab-a" leans 153°.
    expect(artStyle("lab-a").backgroundImage).toContain("linear-gradient(153deg, hsl(160 45% 12%), hsl(50 40% 18%))");
  });

  it("layers grain, four spots and the base", () => {
    const image = String(artStyle("veil-a").backgroundImage);
    expect(image.startsWith('url("data:image/svg+xml')).toBe(true);
    expect(image.match(/radial-gradient\(/g)).toHaveLength(4);
    expect(image.match(/linear-gradient\(/g)).toHaveLength(1);
  });
});
