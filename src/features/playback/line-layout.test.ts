import { modules } from "@/content/modules";
import { BRANCH_ROW, LINE_START, layoutLine, stopX, TITLE_GAP } from "./line-layout";

const branch = (id: string, from: number, stepCount = 2) => ({
  id,
  from,
  stepCount,
  title: "The day everything was a bit slow",
});

describe("layoutLine", () => {
  it("puts later branches nearer the line, so none cross", () => {
    const { branches } = layoutLine(800, 8, [branch("early", 1), branch("late", 6)]);
    expect(branches.map((b) => b.id)).toEqual(["late", "early"]);
    expect(branches[1]!.y - branches[0]!.y).toBe(BRANCH_ROW);
  });

  it("falls back to the simple form when stops would be too close", () => {
    expect(layoutLine(576, 8, [branch("last", 7)]).narrow).toBe(false);
    expect(layoutLine(390, 8, [branch("last", 7)]).narrow).toBe(true);
  });

  it("draws every lesson with its branches inside the smallest desktop size", () => {
    // 1280 px wide with both panels open leaves about 570 px.
    const width = 570;
    for (const learningModule of Object.values(modules)) {
      const count = learningModule.steps.length;
      const layout = layoutLine(
        width,
        count,
        learningModule.scenarios.map((scenario) =>
          branch(
            scenario.id,
            learningModule.steps.findIndex((step) => step.id === scenario.branchesFromStepId),
            scenario.steps.length,
          ),
        ),
      );
      expect(layout.narrow, learningModule.id).toBe(false);
      expect(stopX(layout.unit, count - 1)).toBeLessThanOrEqual(width - LINE_START);
      for (const b of layout.branches) {
        const title = stopX(layout.unit, b.from + b.stepCount) + TITLE_GAP;
        expect(width - title, learningModule.id).toBeGreaterThanOrEqual(179);
      }
    }
  });
});
