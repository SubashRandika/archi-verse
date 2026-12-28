/*
 * Where things are on a 2D board. Pure geometry: board units in, CSS pixels out.
 */
import type {
  BoardBox,
  BoardConnection,
  BoardLayout,
  BoardPart,
  LabelPlacement,
  Point2,
} from "@/lib/scene-spec";
import type { Padding } from "../scene/framing";
import type { LabelToPlace, TextSize } from "../scene/label-layout";

/** What is visible: a board point lands on the screen at `point * scale + (x, y)`. */
export interface BoardCamera {
  readonly x: number;
  readonly y: number;
  readonly scale: number;
}

/** Pixels per board unit: steps with few parts do not fill the canvas, a phone shows it all. */
export const SCALE_RANGE = [0.25, 1.6] as const;
/** How much of the board always stays in view while it is moved. */
const KEEP_IN_VIEW = 80;

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max);
const middle = ({ x, y, width, height }: BoardBox): Point2 => [x + width / 2, y + height / 2];
const inside = ([x, y]: Point2, box: BoardBox) =>
  x >= box.x && x <= box.x + box.width && y >= box.y && y <= box.y + box.height;

/** Where the line from a point inside a box to a point outside it leaves the box. */
function leaves(box: BoardBox, [ax, ay]: Point2, [bx, by]: Point2): Point2 {
  const share = (from: number, to: number, min: number, max: number) =>
    to > from ? (max - from) / (to - from) : to < from ? (min - from) / (to - from) : Infinity;
  const t = Math.min(
    share(ax, bx, box.x, box.x + box.width),
    share(ay, by, box.y, box.y + box.height),
  );
  return [ax + (bx - ax) * t, ay + (by - ay) * t];
}

/** The route without the part of it that lies inside the box it starts in. */
function trimStart(points: readonly Point2[], box: BoardBox): Point2[] {
  const first = points.findIndex((point) => !inside(point, box));
  if (first < 1) return [...points];
  return [leaves(box, points[first - 1]!, points[first]!), ...points.slice(first)];
}

/** The line of a connection, from the edge of one part to the edge of the other. */
export function boardRoute(
  { components }: BoardLayout,
  { id, from, to, via = [] }: BoardConnection,
): Point2[] {
  const box = (part: string) => {
    const found = components.find((component) => component.id === part);
    if (!found) throw new Error(`Connection "${id}" refers to unknown part "${part}".`);
    return found.box;
  };
  const whole = [middle(box(from)), ...via, middle(box(to))];
  const start = trimStart(whole, box(from));
  return trimStart(start.reverse(), box(to)).reverse();
}

/** The point a share `t` (0 to 1) of the way along a line. */
export function pointAlong(points: readonly Point2[], t: number): Point2 {
  const lengths = points
    .slice(1)
    .map(([x, y], i) => Math.hypot(x - points[i]![0], y - points[i]![1]));
  let rest = clamp(t, 0, 1) * lengths.reduce((sum, length) => sum + length, 0);
  for (const [i, length] of lengths.entries()) {
    const [ax, ay] = points[i]!;
    const [bx, by] = points[i + 1]!;
    if (length > 0 && rest <= length) {
      return [ax + ((bx - ax) * rest) / length, ay + ((by - ay) * rest) / length];
    }
    rest -= length;
  }
  return points.at(-1)!;
}

/** The box around all boxes. */
export function around(boxes: readonly BoardBox[]): BoardBox {
  const x = Math.min(...boxes.map((box) => box.x));
  const y = Math.min(...boxes.map((box) => box.y));
  return {
    x,
    y,
    width: Math.max(...boxes.map((box) => box.x + box.width)) - x,
    height: Math.max(...boxes.map((box) => box.y + box.height)) - y,
  };
}

/** Shows the boxes as large as they fit inside the padding, in its middle. */
export function fitBoard(
  boxes: readonly BoardBox[],
  view: TextSize,
  padding: Padding,
): BoardCamera {
  const content = around(boxes);
  const free = {
    width: Math.max(view.width - padding.left - padding.right, 1),
    height: Math.max(view.height - padding.top - padding.bottom, 1),
  };
  const scale = clamp(
    Math.min(free.width / content.width, free.height / content.height),
    ...SCALE_RANGE,
  );
  return {
    x: padding.left + (free.width - content.width * scale) / 2 - content.x * scale,
    y: padding.top + (free.height - content.height * scale) / 2 - content.y * scale,
    scale,
  };
}

/** Zooms so that what is under `point` (on the screen) stays there. */
export function zoomAt(camera: BoardCamera, [px, py]: Point2, factor: number): BoardCamera {
  const scale = clamp(camera.scale * factor, ...SCALE_RANGE);
  const change = scale / camera.scale;
  return { x: px - (px - camera.x) * change, y: py - (py - camera.y) * change, scale };
}

/** Keeps some of the board in view. */
export function keepInView(camera: BoardCamera, content: BoardBox, view: TextSize): BoardCamera {
  const { scale } = camera;
  return {
    x: clamp(
      camera.x,
      KEEP_IN_VIEW - (content.x + content.width) * scale,
      view.width - KEEP_IN_VIEW - content.x * scale,
    ),
    y: clamp(
      camera.y,
      KEEP_IN_VIEW - (content.y + content.height) * scale,
      view.height - KEEP_IN_VIEW - content.y * scale,
    ),
    scale,
  };
}

export const toScreen = ({ x, y, scale }: BoardCamera, point: Point2): Point2 => [
  point[0] * scale + x,
  point[1] * scale + y,
];
export const toBoard = ({ x, y, scale }: BoardCamera, point: Point2): Point2 => [
  (point[0] - x) / scale,
  (point[1] - y) / scale,
];

/** The point of a part its label hangs on, on the screen. */
export function labelPoint(box: BoardBox, side: LabelPlacement, camera: BoardCamera): Point2 {
  const [x, y] = middle(box);
  const points: Record<LabelPlacement, Point2> = {
    above: [x, box.y],
    below: [x, box.y + box.height],
    right: [box.x + box.width, y],
    left: [box.x, y],
  };
  return toScreen(camera, points[side]);
}

/** Describes a part's label for `placeLabels`. */
export function boardLabelToPlace(
  part: BoardPart,
  name: TextSize,
  focused: boolean,
  camera: BoardCamera,
): LabelToPlace {
  const [x, y] = toScreen(camera, [part.box.x, part.box.y]);
  return {
    id: part.id,
    preferred: part.labelPlacement ?? "above",
    anchors: {
      above: labelPoint(part.box, "above", camera),
      below: labelPoint(part.box, "below", camera),
      right: labelPoint(part.box, "right", camera),
      left: labelPoint(part.box, "left", camera),
    },
    body: { x, y, width: part.box.width * camera.scale, height: part.box.height * camera.scale },
    solid: true,
    focused,
    name,
  };
}
