import type { SceneLayout, StepScene } from "@/lib/scene-spec";
import { labelStates } from "./label-states";

const layout: SceneLayout = {
  components: [
    { id: "a", kind: "client", label: "A", role: "Client", position: [0, 0, 0] },
    {
      id: "b",
      kind: "gateway",
      label: "B",
      role: "Gateway",
      position: [4, 0, 0],
      stages: [{ id: "auth", label: "Authentication" }],
    },
  ],
  connections: [{ id: "a-b", from: "a", to: "b" }],
};
const states = (beats: StepScene["beats"], initial?: StepScene["initial"]) =>
  labelStates(layout, { focus: ["a", "b"], beats, initial });

describe("labelStates", () => {
  it("lists what each moment of a step shows", () => {
    expect(
      states(
        [
          { type: "process", component: "b", stage: "auth" },
          { type: "status", component: "b", status: { tone: "error", badge: { id: "401" } } },
          { type: "wait", duration: 1 },
          { type: "status", component: "a", status: null },
        ],
        { status: { a: { tone: "info", badge: { id: "hello" } } } },
      ),
    ).toEqual([
      { a: { id: "hello" } },
      { a: { id: "hello" }, b: "Authentication" },
      { a: { id: "hello" }, b: { id: "401" } },
      { b: { id: "401" } },
    ]);
  });

  it("skips what is replaced at the same instant", () => {
    const list = states([
      { type: "status", component: "a", status: { tone: "info", badge: { id: "never seen" } } },
      { type: "packet", connection: "a-b", flow: "request", next: 0 },
      { type: "status", component: "a", status: { tone: "info", badge: { id: "seen" } } },
      { type: "wait", duration: 1 },
    ]);
    expect(list).not.toContainEqual({ a: { id: "never seen" } });
    expect(list).toContainEqual({ a: { id: "seen" } });
  });
});
