/*
 * Geometry of the lesson map: where the stops, branches and scenario titles go for a given
 * width. Pure, so it is unit-testable.
 */

/** Distance from the left edge to the first stop. */
export const LINE_START = 24;
/** Height of the main line; the chapter names sit above it. */
export const LINE_TOP = 42;
/** Distance between the main line and its branches. Leaves room for a title of two lines. */
export const BRANCH_ROW = 36;
/** From the last stop of a branch to its title. */
export const TITLE_GAP = 18;
/** Titles longer than this wrap to a second line. */
const TITLE_WIDTH = 180;
/** Stops closer than this are hard to hit: the map falls back to its simple form. */
const MIN_UNIT = 34;

export interface BranchInput {
  readonly id: string;
  /** Index of the main step it leaves from. */
  readonly from: number;
  readonly stepCount: number;
  readonly title: string;
}

export interface BranchLayout extends BranchInput {
  readonly y: number;
}

export interface LineLayout {
  /** Distance between stops. */
  readonly unit: number;
  readonly height: number;
  readonly branches: readonly BranchLayout[];
  /** Too narrow for branches: one line, with the scenarios as buttons below it. */
  readonly narrow: boolean;
}

export const stopX = (unit: number, index: number) => LINE_START + index * unit;

export function layoutLine(
  width: number,
  stepCount: number,
  inputs: readonly BranchInput[],
): LineLayout {
  // The last stop needs its own half width; a branch also needs its title.
  const lineUnit = (width - 2 * LINE_START) / Math.max(stepCount - 1, 1);
  const unit = Math.min(
    lineUnit,
    ...inputs.map((branch) => {
      // About 8.5 px per character, in either language.
      const title = Math.min(branch.title.length * 8.5 + 12, TITLE_WIDTH);
      return (width - LINE_START - TITLE_GAP - title) / (branch.from + branch.stepCount);
    }),
  );
  // Later branches sit nearer the main line, so no branch crosses another.
  const branches = [...inputs]
    .sort((a, b) => b.from - a.from)
    .map((branch, row) => ({ ...branch, y: LINE_TOP + BRANCH_ROW * (row + 1) }));
  return {
    unit,
    branches,
    height: LINE_TOP + BRANCH_ROW * inputs.length + 22,
    narrow: unit < MIN_UNIT,
  };
}
