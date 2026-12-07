import { leadInList, list } from "./text-blocks";
import type { ExplanationBlock } from "./types";

const terms = (block: ExplanationBlock) =>
  block.type === "list" ? block.items.map((item) => item.term) : [];

describe("list", () => {
  it("ends a heading with a colon", () => {
    expect(terms(list(["Safe methods", "GET and HEAD."]))).toEqual(["Safe methods:"]);
  });

  it("keeps a heading that already ends in punctuation", () => {
    expect(terms(list(["data:", "the message"], ["Why?", "it’s simpler"]))).toEqual([
      "data:",
      "Why?",
    ]);
  });

  it("keeps items without a heading", () => {
    expect(list("Just text.")).toEqual({ type: "list", items: [{ text: "Just text." }] });
  });
});

describe("leadInList", () => {
  it("keeps headings as they are, because they run into their sentence", () => {
    expect(terms(leadInList(["A service", "lists methods."], ["Requirements:", "HTTPS."]))).toEqual(
      ["A service", "Requirements:"],
    );
  });
});
