import type { SceneComponent } from "@/lib/scene-spec";
import {
  DEFAULT_SPOTS,
  labelCorner,
  type LabelToPlace,
  placeLabels,
  type Rect,
} from "./label-layout";

const view = { width: 400, height: 300 };
const NAME = { width: 80, height: 20 };

/** A 40 × 40 part with its centre at (x, y). */
function label(
  id: string,
  x: number,
  y: number,
  preferred: SceneComponent["labelPlacement"] = "above",
): LabelToPlace {
  return {
    id,
    preferred,
    anchors: { above: [x, y - 20], below: [x, y + 20], left: [x - 20, y], right: [x + 20, y] },
    body: { x: x - 12, y: y - 20, width: 24, height: 40 },
    focused: true,
    name: NAME,
  };
}

/** Where a label ends up, with a badge of `badge` over its name. */
function rect(
  placed: ReturnType<typeof placeLabels>,
  item: LabelToPlace,
  badge = { width: 0, height: 0 },
): Rect {
  const spot = placed.get(item.id)!;
  const size = {
    width: Math.max(NAME.width, badge.width),
    height: NAME.height + (badge.height ? badge.height + 4 : 0),
  };
  const [x, y] = labelCorner(spot, item.anchors[spot.anchor], size, view.width);
  return { x, y, ...size };
}
const touch = (a: Rect, b: Rect) =>
  a.x < b.x + b.width - 2 &&
  b.x < a.x + a.width - 2 &&
  a.y < b.y + b.height - 2 &&
  b.y < a.y + a.height - 2;

describe("placeLabels", () => {
  it("keeps the preferred side when nothing is in the way", () => {
    const placed = placeLabels(
      [label("a", 100, 150), label("b", 300, 150, "below")],
      [{}],
      {},
      view,
    );
    expect(placed.get("a")).toBe(DEFAULT_SPOTS.above);
    expect(placed.get("b")).toBe(DEFAULT_SPOTS.below);
  });

  it("separates labels that would touch", () => {
    const [a, b] = [label("a", 180, 150), label("b", 230, 150)];
    const placed = placeLabels([a, b], [{}], {}, view);
    expect(touch(rect(placed, a), rect(placed, b))).toBe(false);
  });

  it("makes room for a badge that shows later in the step", () => {
    const badge = { width: 150, height: 25 };
    // The names are clear of each other; only the badge of `a` would cover the name of `b`.
    const [a, b] = [label("a", 200, 200), label("b", 260, 140, "below")];
    const placed = placeLabels([a, b], [{}, { a: badge }], {}, view);
    expect(touch(rect(placed, a, badge), rect(placed, b))).toBe(false);
  });

  it("stays clear of the canvas controls and inside the view", () => {
    const sign = { x: 0, y: 0, width: 200, height: 60 };
    const [a, b] = [label("a", 60, 75), label("b", 200, 280, "below")];
    const placed = placeLabels([a, b], [{}], { controls: [sign] }, view);
    expect(touch(rect(placed, a), sign)).toBe(false);
    const { y, height } = rect(placed, b);
    expect(y + height).toBeLessThanOrEqual(view.height);
  });

  it("moves a name off a wire", () => {
    const wires = [[[100, 150] as const, [100, 0] as const]];
    const a = label("a", 100, 150);
    expect(placeLabels([a], [{}], { wires }, view).get("a")).toBe(DEFAULT_SPOTS.below);
  });

  it("keeps a name closest to its own part", () => {
    // Above `a`, the name would touch nothing but stand right under `b`.
    const [a, b] = [label("a", 200, 200), label("b", 200, 133)];
    const placed = placeLabels([a, { ...b, name: { width: 0, height: 0 } }], [{}], {}, view);
    expect(placed.get("a")).toBe(DEFAULT_SPOTS.below);
  });

  it("lets a wire cross a name rather than a label", () => {
    // Every spot of `a` but the crossed one is taken by a control.
    const wires = [[[200, 150] as const, [200, 0] as const]];
    const controls = [
      { x: 0, y: 131, width: 400, height: 169 },
      { x: 0, y: 0, width: 158, height: 300 },
      { x: 242, y: 0, width: 158, height: 300 },
    ];
    const placed = placeLabels([label("a", 200, 150)], [{}], { wires, controls }, view);
    expect(placed.get("a")).toBe(DEFAULT_SPOTS.above);
  });
});

describe("labelCorner", () => {
  const { above } = DEFAULT_SPOTS;

  it("moves a label sideways at the edge of the view", () => {
    expect(labelCorner(above, [10, 100], NAME, view.width)).toEqual([4, 74]);
    expect(labelCorner(above, [395, 100], NAME, view.width)).toEqual([316, 74]);
  });

  it("lets it leave together with its part", () => {
    expect(labelCorner(above, [-30, 100], NAME, view.width)).toEqual([-70, 74]);
  });
});
