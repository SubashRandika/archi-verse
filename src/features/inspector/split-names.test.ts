import { splitNames } from "./split-names";

const names = ["CDN", "Orders service", "Orders service #1", "Browser"];

describe("splitNames", () => {
  it("finds exact names, the longest one first", () => {
    expect(splitNames("The Orders service #1 answers the Browser.", names)).toEqual([
      "The ",
      "Orders service #1",
      " answers the ",
      "Browser",
      ".",
    ]);
  });

  it("leaves other cases, longer words and hyphenated words alone", () => {
    for (const text of ["the orders service", "Browsers cache", "CDN-Cache-Control: max-age=60"]) {
      expect(splitNames(text, names)).toEqual([text]);
    }
  });

  it("finds names in Sinhala text and before a possessive", () => {
    expect(splitNames("Browser එක", names)).toEqual(["Browser", " එක"]);
    expect(splitNames("Browser’s copy", names)).toEqual(["Browser", "’s copy"]);
  });

  it("handles a scene without names", () => {
    expect(splitNames("Text.", [])).toEqual(["Text."]);
  });
});
