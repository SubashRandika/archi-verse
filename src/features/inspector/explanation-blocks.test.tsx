import { render, screen } from "@testing-library/react";
import { ExplanationBlocks } from "./explanation-blocks";

describe("ExplanationBlocks", () => {
  it("shows a list heading as written, without adding punctuation", () => {
    render(
      <ExplanationBlocks
        blocks={[
          {
            type: "list",
            items: [
              { term: "The four roles:", text: "owner, client, and two servers." },
              { term: "A service", text: "lists methods." },
              { text: "No heading." },
            ],
          },
        ]}
      />,
    );
    expect(screen.getAllByRole("listitem").map((item) => item.textContent)).toEqual([
      "The four roles: owner, client, and two servers.",
      "A service lists methods.",
      "No heading.",
    ]);
  });
});
