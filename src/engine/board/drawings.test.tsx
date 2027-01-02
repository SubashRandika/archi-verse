import { render } from "@testing-library/react";
import { BOARD_DRAWINGS, type BoardDrawing } from "@/lib/scene-spec";
import { BoardDrawingContent, loadDrawings } from "./drawings";
import type { DrawingSet } from "./primitives";

const luminance = (hex: string) => {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const value = parseInt(hex.slice(i, i + 2), 16) / 255;
    return value <= 0.03928 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!;
};
const contrast = (a: string, b: string) => {
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (light! + 0.05) / (dark! + 0.05);
};
/** Texts that are hard to read, but not marked as such (or marked, although they're fine). */
const weakTexts = (container: HTMLElement) =>
  [...container.querySelectorAll("text")]
    .filter(
      (text) =>
        contrast(text.getAttribute("fill")!, text.dataset.on!) < 4.5 !== "weak" in text.dataset,
    )
    .map((text) => `${text.textContent}: ${text.getAttribute("fill")} on ${text.dataset.on}`);

const drawings = Object.keys(BOARD_DRAWINGS) as BoardDrawing[];

// The drawings load on demand. Once loaded, they render at once, as on a board.
const sets: DrawingSet = Object.assign({}, ...(await Promise.all(loadDrawings(drawings))));

it("finds every drawing in the file it is looked for", () => {
  expect(Object.keys(sets).sort()).toEqual([...drawings].sort());
});

describe.each(["dark", "light"] as const)("board drawings (%s)", (theme) => {
  it.each(drawings.flatMap((drawing) => BOARD_DRAWINGS[drawing].map((look) => [drawing, look])))(
    "%s, %s: is drawn, with readable text",
    (drawing, look) => {
      const { container } = render(
        <svg>
          <BoardDrawingContent
            drawing={drawing as BoardDrawing}
            look={look as never}
            theme={theme}
          />
        </svg>,
      );
      expect(container.querySelector("svg")!.childElementCount).toBeGreaterThan(0);
      expect(weakTexts(container)).toEqual([]);
    },
  );
});

it("has readable text under the lens", () => {
  const shows = {
    page: "color.brand",
    visit: "behaviour",
    pool: "water",
    "zoo-page": "card",
    "penguins-page": "card__title",
    "fish-page": "title_17",
    "ticket-page": "button .k7",
    "sticker-page": "bg-blue-600",
    "sign-page": "section.house",
  };
  expect(drawings.filter((drawing) => sets[drawing]!.Xray).sort()).toEqual(
    Object.keys(shows).sort(),
  );
  for (const [drawing, text] of Object.entries(shows)) {
    const Xray = sets[drawing as keyof typeof shows]!.Xray!;
    const { container } = render(
      <svg>
        <Xray look="blue" />
      </svg>,
    );
    expect(container).toHaveTextContent(text);
    expect(weakTexts(container)).toEqual([]);
  }
});

it("rests on a complete look, never on an empty one", () => {
  for (const drawing of drawings) expect(BOARD_DRAWINGS[drawing][0]).not.toBe("empty");
});
