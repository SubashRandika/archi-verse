import type { BoardConnection, BoardLayout, BoardPart } from "@/lib/scene-spec";
import {
  boardRoute,
  fitBoard,
  keepInView,
  pointAlong,
  SCALE_RANGE,
  toBoard,
  toScreen,
  zoomAt,
} from "./geometry";

const part = (id: string, x: number, y: number): BoardPart => ({
  id,
  kind: "service",
  drawing: "kit",
  label: id,
  role: "Part",
  box: { x, y, width: 100, height: 100 },
});
const layout = (connection: BoardConnection): BoardLayout => ({
  view: "board",
  components: [part("a", 0, 0), part("b", 200, 0), part("c", 200, 300)],
  connections: [connection],
});
const route = (connection: BoardConnection) => boardRoute(layout(connection), connection);

describe("boardRoute", () => {
  it("runs from edge to edge", () => {
    expect(route({ id: "a-b", from: "a", to: "b" })).toEqual([
      [100, 50],
      [200, 50],
    ]);
  });

  it("keeps the corners between the parts", () => {
    expect(
      route({
        id: "a-c",
        from: "a",
        to: "c",
        via: [
          [150, 50],
          [150, 350],
        ],
      }),
    ).toEqual([
      [100, 50],
      [150, 50],
      [150, 350],
      [200, 350],
    ]);
  });

  it("drops a corner that lies inside a part", () => {
    expect(route({ id: "a-c", from: "a", to: "c", via: [[250, 50]] })).toEqual([
      [100, 50],
      [250, 50],
      [250, 300],
    ]);
    expect(
      route({
        id: "a-b",
        from: "a",
        to: "b",
        via: [
          [50, 80],
          [250, 80],
        ],
      }),
    ).toEqual([
      [100, 80],
      [200, 80],
    ]);
  });

  it("refuses an unknown part", () => {
    expect(() => route({ id: "a-x", from: "a", to: "x" })).toThrow('unknown part "x"');
  });
});

describe("pointAlong", () => {
  it("measures along a bent line", () => {
    const bent = [
      [0, 0],
      [10, 0],
      [10, 30],
    ] as const;
    expect(pointAlong(bent, 0)).toEqual([0, 0]);
    expect(pointAlong(bent, 0.5)).toEqual([10, 10]);
    expect(pointAlong(bent, 1)).toEqual([10, 30]);
    expect(pointAlong(bent, 7)).toEqual([10, 30]);
  });
});

describe("the camera", () => {
  const view = { width: 600, height: 500 };
  const padding = { top: 100, right: 50, bottom: 40, left: 50 };

  it("fits the boxes in the middle of the padded area", () => {
    const camera = fitBoard([{ x: 100, y: 50, width: 1000, height: 200 }], view, padding);
    expect(camera.scale).toBe(0.5);
    expect(toScreen(camera, [100, 50])).toEqual([50, 100 + (360 - 100) / 2]);
    expect(toScreen(camera, [1100, 250])).toEqual([550, 100 + (360 + 100) / 2]);
  });

  it("does not blow up a single small part", () => {
    expect(fitBoard([{ x: 0, y: 0, width: 10, height: 10 }], view, padding).scale).toBe(
      SCALE_RANGE[1],
    );
  });

  it("zooms around the pointer, within limits", () => {
    const camera = { x: 20, y: 30, scale: 0.5 };
    const before = toBoard(camera, [200, 200]);
    const after = toBoard(zoomAt(camera, [200, 200], 1.5), [200, 200]);
    expect(after[0]).toBeCloseTo(before[0]);
    expect(after[1]).toBeCloseTo(before[1]);
    expect(zoomAt(camera, [0, 0], 100).scale).toBe(SCALE_RANGE[1]);
    expect(zoomAt(camera, [0, 0], 0.001).scale).toBe(SCALE_RANGE[0]);
  });

  it("never loses the board", () => {
    const content = { x: 0, y: 0, width: 100, height: 100 };
    const far = keepInView({ x: 9000, y: -9000, scale: 1 }, content, view);
    expect(far).toEqual({ x: 520, y: -20, scale: 1 });
  });
});
