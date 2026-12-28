/*
 * Where each label goes, so that labels do not cover each other, other parts or the controls on
 * the canvas. Pure geometry in CSS pixels: the caller projects the anchors and measures the text.
 *
 * Positions are chosen once per step for every badge the step will show, so a label never jumps
 * while the step plays.
 */
import type { LabelPlacement, SceneComponent, Vec3 } from "@/lib/scene-spec";
import { labelAnchor, shapeBounds } from "../primitives/shapes";

export interface Rect {
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
}
export interface TextSize {
  readonly width: number;
  readonly height: number;
}
type Point = readonly [x: number, y: number];

export interface LabelSpot {
  /** The point of the part the label hangs on. */
  readonly anchor: LabelPlacement;
  /** The label box relative to that point: a fraction of its own size, then pixels. */
  readonly x: number;
  readonly y: number;
  readonly dx: number;
  readonly dy: number;
}

const spot = (anchor: LabelPlacement, x: number, y: number, dx: number, dy: number): LabelSpot => ({
  anchor,
  x,
  y,
  dx,
  dy,
});

/** The usual spot for each placement. */
export const DEFAULT_SPOTS: Readonly<Record<LabelPlacement, LabelSpot>> = {
  above: spot("above", -0.5, -1, 0, -6),
  below: spot("below", -0.5, 0, 0, 6),
  right: spot("right", 0, -0.5, 8, 0),
  left: spot("left", -1, -0.5, -8, 0),
};

/** Every spot, the simplest first: the four sides, then the corners, then further away. */
const SPOTS: readonly LabelSpot[] = [
  DEFAULT_SPOTS.above,
  DEFAULT_SPOTS.below,
  DEFAULT_SPOTS.right,
  DEFAULT_SPOTS.left,
  spot("above", -0.85, -1, 0, -6),
  spot("above", -0.15, -1, 0, -6),
  spot("below", -0.85, 0, 0, 6),
  spot("below", -0.15, 0, 0, 6),
  spot("right", 0, -1, 4, 0),
  spot("right", 0, 0, 4, 0),
  spot("left", -1, -1, -4, 0),
  spot("left", -1, 0, -4, 0),
  spot("above", -0.5, -1, 0, -28),
  spot("below", -0.5, 0, 0, 28),
];

/** Space between a badge and the name under it (`gap-1` in labels.tsx). */
const GAP = 4;
/** Boxes closer than this read as one. */
const CLEARANCE = 2;
const EDGE = 4;

export interface LabelToPlace {
  readonly id: string;
  readonly preferred: LabelPlacement;
  /** Screen position of the anchor of each placement. */
  readonly anchors: Readonly<Record<LabelPlacement, Point>>;
  /** Screen area of the part itself, which other labels should not cover. */
  readonly body: Rect;
  /** The label stays off its own part, too (a drawing on a board has something to show). */
  readonly solid?: boolean;
  /** The step is about this part: keeping its label clear matters most. */
  readonly focused: boolean;
  readonly name: TextSize;
}

/** Describes a component's label, given how world points land on screen. */
export function labelToPlace(
  component: SceneComponent,
  name: TextSize,
  focused: boolean,
  project: (point: Vec3) => Point,
): LabelToPlace {
  const anchor = (placement: LabelPlacement) => project(labelAnchor(component, placement));
  const anchors = {
    above: anchor("above"),
    below: anchor("below"),
    right: anchor("right"),
    left: anchor("left"),
  };
  // The middle of the shape: its corners in the isometric view are empty.
  const width = anchors.right[0] - anchors.left[0];
  const { max } = shapeBounds(component.kind);
  const top = project([component.position[0], max[1], component.position[2]])[1];
  const bottom = project([component.position[0], 0, component.position[2]])[1];
  return {
    id: component.id,
    preferred: component.labelPlacement ?? "above",
    anchors,
    body: { x: anchors.left[0] + width * 0.2, y: top, width: width * 0.6, height: bottom - top },
    focused,
    name,
  };
}

/**
 * The top left corner of a label of `size` at a spot. A label moves sideways so its text is not
 * cut off at the edge of the view; if its part has left the view, the label leaves with it.
 */
export function labelCorner(
  at: LabelSpot,
  [anchorX, anchorY]: Point,
  size: TextSize,
  viewWidth: number,
): Point {
  const left = anchorX + at.x * size.width + at.dx;
  const top = anchorY + at.y * size.height + at.dy;
  const stays = anchorX >= 0 && anchorX <= viewWidth && size.width + 2 * EDGE <= viewWidth;
  return [stays ? Math.min(Math.max(left, EDGE), viewWidth - size.width - EDGE) : left, top];
}

/** The boxes of a label's texts at a spot: its badge (if any) and its name. */
export function labelBoxes(
  label: LabelToPlace,
  at: LabelSpot,
  badge: TextSize | undefined,
  viewWidth: number,
): Rect[] {
  const width = Math.max(label.name.width, badge?.width ?? 0);
  const height = label.name.height + (badge ? badge.height + GAP : 0);
  const [left, top] = labelCorner(at, label.anchors[at.anchor], { width, height }, viewWidth);
  const box = (size: TextSize, y: number): Rect => {
    const free = width - size.width;
    const x = left + (at.anchor === "right" ? 0 : at.anchor === "left" ? free : free / 2);
    return { x, y, ...size };
  };
  const name = box(label.name, top + height - label.name.height);
  return badge ? [box(badge, top), name] : [name];
}

const overlaps = (a: Rect, b: Rect) =>
  a.x < b.x + b.width - CLEARANCE &&
  b.x < a.x + a.width - CLEARANCE &&
  a.y < b.y + b.height - CLEARANCE &&
  b.y < a.y + a.height - CLEARANCE;
const anyOverlap = (a: readonly Rect[], b: readonly Rect[]) =>
  a.some((box) => b.some((other) => overlaps(box, other)));

/** Whether the line between two points passes through a box. */
function crosses([ax, ay]: Point, [bx, by]: Point, { x, y, width, height }: Rect): boolean {
  if (Math.max(ax, bx) < x || Math.min(ax, bx) > x + width) return false;
  if (Math.max(ay, by) < y || Math.min(ay, by) > y + height) return false;
  // It does unless all corners are on the same side of the line.
  const side = (cx: number, cy: number) => (bx - ax) * (cy - ay) - (by - ay) * (cx - ax);
  const sides = [side(x, y), side(x + width, y), side(x, y + height), side(x + width, y + height)];
  return Math.min(...sides) <= 0 && Math.max(...sides) >= 0;
}

/** The space between two boxes. */
const distance = (a: Rect, b: Rect) =>
  Math.hypot(
    Math.max(0, a.x - b.x - b.width, b.x - a.x - a.width),
    Math.max(0, a.y - b.y - b.height, b.y - a.y - a.height),
  );

/** What labels stay away from, besides each other and the parts. */
export interface Obstacles {
  /** Areas labels must stay out of, e.g. the concept sign. */
  readonly controls?: readonly Rect[];
  /** Lines that make a name harder to read when they run through it. */
  readonly wires?: readonly (readonly Point[])[];
}

/** Costs of one overlap. */
const COST = { labels: 9, controls: 9, cutOff: 12, part: 3, dimmed: 1 };
/**
 * Costs of a name that is clear but harder to read: a wire runs through it, or it is closer to
 * another part than to its own. Averaged over the step, so they decide between clear spots but
 * never pay for an overlap. Both outweigh a less usual spot (at most 0.13 below).
 */
const BLEMISH = { wire: 0.3, closer: 0.15 };
/** The empty space inside a name's box. */
const NAME_INSET = 4;

/**
 * Chooses a spot for every label. `states` lists the badge sizes shown at each moment of the
 * step, by label id. Improves the best spot of each label alone, two labels at a time: exact
 * enough for the ten or so labels of a scene, and fast.
 */
export function placeLabels(
  labels: readonly LabelToPlace[],
  states: readonly Readonly<Record<string, TextSize>>[],
  { controls = [], wires = [] }: Obstacles,
  view: TextSize,
): Map<string, LabelSpot> {
  const spots = labels.map((label) => [
    DEFAULT_SPOTS[label.preferred],
    ...SPOTS.filter((candidate) => candidate !== DEFAULT_SPOTS[label.preferred]),
  ]);
  const all = states.map((state) =>
    labels.map((label, i) =>
      spots[i]!.map((at) => labelBoxes(label, at, state[label.id], view.width)),
    ),
  );
  const outside = ({ x, y, width, height }: Rect) =>
    x < 0 || y < 0 || x + width > view.width || y + height > view.height;

  /** How much harder to read the name (its last box) is at a spot. */
  const blemish = (label: LabelToPlace, own: readonly Rect[]) => {
    const name = own.at(-1)!;
    const { x, y, width, height } = name;
    const text = {
      x: x + NAME_INSET,
      y: y + NAME_INSET,
      width: width - 2 * NAME_INSET,
      height: height - 2 * NAME_INSET,
    };
    const crossed = wires.some((wire) =>
      wire.some((point, i) => i > 0 && crosses(wire[i - 1]!, point, text)),
    );
    const gap = distance(name, label.body);
    const closer = labels.some(
      (other) => other !== label && distance(name, other.body) < gap - CLEARANCE,
    );
    return (crossed ? BLEMISH.wire : 0) + (closer ? BLEMISH.closer : 0);
  };

  // The cost of each spot alone, and of each pair of spots of two labels.
  const alone = labels.map((label, i) =>
    spots[i]!.map((_, p) => {
      let cost = p * 0.01;
      for (const state of all) {
        const own = state[i]![p]!;
        cost += blemish(label, own) / all.length;
        if (anyOverlap(own, controls)) cost += label.focused ? COST.controls : COST.dimmed;
        if (own.some(outside)) cost += label.focused ? COST.cutOff : COST.dimmed;
        for (const other of labels) {
          if ((other === label && !label.solid) || !anyOverlap(own, [other.body])) continue;
          cost += label.focused && other.focused ? COST.part : COST.dimmed;
        }
      }
      return cost;
    }),
  );
  const together = labels.map((a, i) =>
    labels.map((b, j) =>
      i >= j
        ? []
        : spots[i]!.map((_, p) =>
            spots[j]!.map((_, q) => {
              const cost = a.focused || b.focused ? COST.labels : COST.dimmed;
              return all.filter((state) => anyOverlap(state[i]![p]!, state[j]![q]!)).length * cost;
            }),
          ),
    ),
  );
  const pair = (i: number, p: number, j: number, q: number) =>
    i < j ? together[i]![j]![p]![q]! : together[j]![i]![q]![p]!;

  // Start with the best spot of each label alone.
  const chosen = alone.map((costs) => costs.indexOf(Math.min(...costs)));
  /** What label `i` costs at spot `p`, given the others (except `skip`). */
  const costOf = (i: number, p: number, skip = -1) =>
    chosen.reduce(
      (sum, q, j) => (j === i || j === skip ? sum : sum + pair(i, p, j, q)),
      alone[i]![p]!,
    );
  for (let improved = true; improved;) {
    improved = false;
    for (let i = 0; i < labels.length; i++) {
      for (let j = i + 1; j < labels.length; j++) {
        let best = costOf(i, chosen[i]!, j) + costOf(j, chosen[j]!);
        const inOrder = [
          spots[i]!.map((_, p) => costOf(i, p, j)),
          spots[j]!.map((_, q) => costOf(j, q, i)),
        ];
        let next: [number, number] | undefined;
        inOrder[0]!.forEach((first, p) =>
          inOrder[1]!.forEach((second, q) => {
            const cost = first + second + pair(i, p, j, q);
            if (cost < best - 1e-9) {
              best = cost;
              next = [p, q];
            }
          }),
        );
        if (!next) continue;
        [chosen[i], chosen[j]] = next;
        improved = true;
      }
    }
  }
  return new Map(labels.map((label, i) => [label.id, spots[i]![chosen[i]!]!]));
}
