import { describe, expect, it } from "vitest";
import { escapeMarkdown, escapeProse } from "./markdown.mjs";

describe("escapeMarkdown", () => {
  it("keeps tags visible instead of letting Markdown swallow them", () => {
    expect(escapeMarkdown("It isn’t only about <script>:")).toBe("It isn’t only about \\<script>:");
    expect(escapeMarkdown("</script> <!-- x -->")).toBe("\\</script> \\<!-- x -->");
  });

  it("keeps entities as they were written", () => {
    expect(escapeMarkdown("< becomes &lt;, & becomes &amp;")).toBe(
      "< becomes \\&lt;, & becomes \\&amp;",
    );
  });

  it("keeps asterisks, which would turn into emphasis", () => {
    expect(escapeMarkdown("* is fine for public data:")).toBe("\\* is fine for public data:");
  });

  it("keeps underscores at the edge of a word, backticks and backslashes", () => {
    expect(escapeMarkdown("- and _, safe")).toBe("- and \\_, safe");
    expect(escapeMarkdown("a `b` \\ c")).toBe("a \\`b\\` \\\\ c");
  });

  it("leaves ordinary text alone", () => {
    const text = "field_number << 3, a < b, R&D, 5 > 3, “price: 25 ✓” (step 6).";
    expect(escapeMarkdown(text)).toBe(text);
  });
});

describe("escapeProse", () => {
  it("escapes every text, but not the lines of a code block", () => {
    expect(
      escapeProse({
        title: "<b>",
        body: [
          { type: "paragraph", text: "a <b>" },
          { type: "code", language: "text", caption: "The <b> tag", lines: ["<b>&amp;</b>"] },
        ],
      }),
    ).toEqual({
      title: "\\<b>",
      body: [
        { type: "paragraph", text: "a \\<b>" },
        { type: "code", language: "text", caption: "The \\<b> tag", lines: ["<b>&amp;</b>"] },
      ],
    });
  });
});
