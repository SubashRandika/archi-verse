import { readFileSync } from "node:fs";
import { cn } from "./utils";

describe("cn", () => {
  it("joins conditional class names and drops falsy values", () => {
    const hidden = false;
    expect(cn("a", hidden && "b", undefined, "c")).toBe("a c");
  });

  it("resolves conflicting Tailwind utilities in favour of the last one", () => {
    expect(cn("px-2 text-sm", "px-4")).toBe("text-sm px-4");
  });

  it("knows every text size of the theme, so a colour never removes it", () => {
    const css = readFileSync("src/app/globals.css", "utf8");
    const sizes = [...css.matchAll(/--text-([a-z]+):/g)].map((match) => match[1]);
    expect(sizes).toContain("label");
    for (const size of sizes) {
      expect(cn(`text-${size} text-paper`)).toBe(`text-${size} text-paper`);
      expect(cn("text-sm", `text-${size}`)).toBe(`text-${size}`);
    }
  });
});
