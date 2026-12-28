import { type LearningModule, modules, type ModuleStep } from "@/content/modules";
import { getModuleLabels } from "@/content/modules/text";
import {
  labelBoxes,
  labelToPlace,
  placeLabels,
  type Rect,
  type TextSize,
} from "@/engine/scene/label-layout";
import { projector } from "@/engine/scene/framing";
import { labelStates } from "@/engine/timeline/label-states";
import { type Locale, LOCALES } from "@/lib/locale";
import { DRAWING_FONT } from "@/engine/board/primitives";
import { boardLabelToPlace, boardRoute, fitBoard, toScreen } from "@/engine/board/geometry";
import { isBoard } from "@/lib/scene-spec";
import { badgeTexts } from "./module-labels";
import { boardPadding, framedParts } from "./step-frame";
import { stepFraming, stepWires } from "./step-view";
import { allSteps } from "./tracks";

/*
 * No label of any lesson may touch another label, the canvas controls or the edge of the canvas,
 * in any step, at any moment of its animation, in both languages, on the smallest supported
 * desktop (1280 × 720). The canvas and its controls were measured there, with the widest sign and
 * tools of any lesson. Texts cannot be measured here: their sizes come from a fit to all names
 * and badges in the browser.
 *
 * When a new lesson fails: move its parts a little, or shorten the badge.
 */

const CANVAS = { width: 606, height: 514 };
const RESET_VIEW: Rect = { x: 554, y: 462, width: 40, height: 40 };
const CONTROLS: Record<Locale, Rect[]> = {
  en: [
    { x: 12, y: 12, width: 297, height: 59 },
    { x: 321, y: 12, width: 273, height: 40 },
    RESET_VIEW,
  ],
  si: [
    { x: 12, y: 12, width: 231, height: 59 },
    { x: 255, y: 12, width: 340, height: 40 },
    RESET_VIEW,
  ],
};
const BADGE_MAX = 208;

/** Sinhala letters are wide, and their vowel signs narrow. */
const letterWidth = (letter: string) => {
  if (/[\p{M}\u200D]/u.test(letter)) return 3.7;
  if (/[\u0D80-\u0DFF]/.test(letter)) return 11.7;
  return letter === " " ? 5 : 6.9;
};
const textWidth = (text: string) => [...text].reduce((sum, letter) => sum + letterWidth(letter), 0);
const nameSize = (text: string): TextSize => ({ width: 14 + textWidth(text), height: 21 });
function badgeSize(text: string): TextSize {
  const width = 20 + textWidth(text);
  const lines = Math.ceil(width / BADGE_MAX);
  return { width: Math.min(width, BADGE_MAX), height: 8 + lines * 17 };
}

/** Where a step's labels and lines land on the canvas, in the lesson's visual window. */
function onCanvas(layout: LearningModule["layout"], step: ModuleStep) {
  const focused = (id: string) => step.scene.focus.includes(id);
  if (isBoard(layout)) {
    const boxes = framedParts(layout.components, step).map((part) => part.box);
    const camera = fitBoard(boxes, CANVAS, boardPadding(CANVAS));
    const used = new Set(
      step.scene.beats.flatMap((beat) => ("connection" in beat ? [beat.connection] : [])),
    );
    return {
      labels: layout.components.map((part) =>
        boardLabelToPlace(part, nameSize(part.label), focused(part.id), camera),
      ),
      wires: layout.connections
        .filter((wire) => !wire.hidden || used.has(wire.id))
        .map((wire) => boardRoute(layout, wire).map((point) => toScreen(camera, point))),
    };
  }
  const project = projector(stepFraming(layout, step, CANVAS), CANVAS);
  return {
    labels: layout.components
      .filter((component) => !component.decorative)
      .map((component) =>
        labelToPlace(component, nameSize(component.label), focused(component.id), project),
      ),
    wires: stepWires(layout, step).map((wire) => wire.map(project)),
  };
}

const touch = (a: readonly Rect[], b: readonly Rect[]) =>
  a.some((one) =>
    b.some(
      (other) =>
        Math.min(one.x + one.width, other.x + other.width) - Math.max(one.x, other.x) > 2 &&
        Math.min(one.y + one.height, other.y + other.height) - Math.max(one.y, other.y) > 2,
    ),
  );

describe.each(
  Object.values(modules).map((learningModule) => [learningModule.id, learningModule] as const),
)("labels of %s", (id, learningModule) => {
  it.each(LOCALES)("stay apart in every step (%s)", (locale) => {
    const { layout } = learningModule;
    const texts = getModuleLabels(id)![locale].badges;
    const problems = new Set<string>();

    for (const step of allSteps(learningModule)) {
      const { labels, wires } = onCanvas(layout, step);
      const states = badgeTexts(labelStates(layout, step.scene), texts).map((state) =>
        Object.fromEntries(Object.entries(state).map(([key, text]) => [key, badgeSize(text)])),
      );
      const spots = placeLabels(labels, states, { controls: CONTROLS[locale], wires }, CANVAS);

      for (const state of states) {
        const placed = labels.map((label) => ({
          label,
          boxes: labelBoxes(label, spots.get(label.id)!, state[label.id], CANVAS.width),
        }));
        placed.forEach(({ label, boxes }, index) => {
          for (const other of placed.slice(index + 1)) {
            if (touch(boxes, other.boxes)) {
              problems.add(`${step.id}: ${label.id} touches ${other.label.id}`);
            }
          }
          if (!label.focused) return;
          if (label.solid && labels.some(({ focused, body }) => focused && touch(boxes, [body]))) {
            problems.add(`${step.id}: ${label.id} covers a drawing`);
          }
          if (touch(boxes, CONTROLS[locale])) {
            problems.add(`${step.id}: ${label.id} is under a control`);
          }
          if (boxes.some(({ y, height }) => y < 0 || y + height > CANVAS.height)) {
            problems.add(`${step.id}: ${label.id} is cut off`);
          }
        });
      }
    }
    expect([...problems]).toEqual([]);
  });
});

it.each(
  Object.values(modules).flatMap(({ id, layout, ...rest }) =>
    isBoard(layout) ? [[id, layout, allSteps({ id, layout, ...rest })] as const] : [],
  ),
)("text in the drawings of %s is at least 12 px high", (_, layout, steps) => {
  for (const step of steps) {
    const boxes = framedParts(layout.components, step).map((part) => part.box);
    const { scale } = fitBoard(boxes, CANVAS, boardPadding(CANVAS));
    expect(scale * DRAWING_FONT, step.id).toBeGreaterThanOrEqual(12);
  }
});
