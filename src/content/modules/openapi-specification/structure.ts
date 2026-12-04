import type { Beat, SceneLayout } from "@/lib/scene-spec";
import { badge, send, signal, stage, status, timed, wait, work, type TimedBeat } from "../beats";
import type { LearningModule } from "../types";

/**
 * OpenAPI Specification, one description of an HTTP API and the tools built from it: scene
 * layout, steps and scenarios. Source of truth for the content:
 * docs/modules/openapi-specification.md (approved 2026-12-04). The text lives in ./text
 * (server only). Badges show the (illustrative) real values; playback compresses time.
 * Dashed wires are "built from, or checked against, the description": they're always drawn and
 * dim with the parts a step doesn't use; a pulse runs along one when a step uses it.
 */

const layout: SceneLayout = {
  components: [
    {
      id: "spec",
      kind: "document",
      label: "openapi.yaml",
      role: "API description",
      position: [1, 0, -6],
    },
    { id: "web", kind: "client", label: "Shop web app", role: "Client", position: [-11, 0, 0] },
    {
      id: "docs",
      kind: "widget",
      label: "API docs",
      role: "Documentation",
      // Back and to the left, so the badges above openapi.yaml stay clear of it.
      position: [-6.5, 0, -9.5],
    },
    {
      id: "mock",
      kind: "service",
      label: "Mock server",
      role: "Mock",
      position: [-9, 0, 5],
      labelPlacement: "below",
    },
    {
      id: "gateway",
      kind: "gateway",
      label: "API gateway",
      role: "Edge component",
      position: [-3, 0, 0],
      stages: [
        { id: "validate", label: "Validate" },
        { id: "route", label: "Route" },
      ],
    },
    {
      id: "orders",
      kind: "service",
      label: "Orders API",
      role: "Backend service",
      position: [5, 0, 0],
    },
    { id: "ci", kind: "service", label: "CI checks", role: "Build pipeline", position: [8, 0, -5] },
  ],
  connections: [
    // Requests.
    { id: "web-gateway", from: "web", to: "gateway" },
    { id: "gateway-orders", from: "gateway", to: "orders" },
    { id: "web-mock", from: "web", to: "mock", hidden: true },
    { id: "ci-orders", from: "ci", to: "orders", hidden: true },
    // The docs page's "Try it" button (step 3 only).
    { id: "docs-gateway", from: "docs", to: "gateway", hidden: true },
    // Built from, or checked against, the description.
    { id: "spec-docs", from: "spec", to: "docs", style: "dashed" },
    // Along the back row, then down: clear of the API gateway and its label.
    { id: "spec-web", from: "spec", to: "web", style: "dashed", via: [[-11, 0, -6]] },
    {
      id: "spec-mock",
      from: "spec",
      to: "mock",
      style: "dashed",
      via: [
        [-7, 0, -6],
        [-7, 0, 5],
      ],
    },
    { id: "spec-gateway", from: "spec", to: "gateway", style: "dashed" },
    { id: "spec-orders", from: "spec", to: "orders", style: "dashed" },
    { id: "spec-ci", from: "spec", to: "ci", style: "dashed" },
  ],
};

/** Travel times, one way (compressed). */
const T = { leg: 0.5, hop: 0.4, built: 0.6 } as const;

type Flow = "response" | "error";

interface Exchange {
  /** The request's message id. */
  readonly ask: string;
  /** The answer's message id. */
  readonly answer: string;
  /** Where the request starts (default: the Shop web app). */
  readonly from?: "web" | "docs";
}

/** A request through the API gateway (Validate, Route) to the Orders API, and its answer. */
function exchange({ ask, answer, from = "web" }: Exchange): Beat[] {
  const wire = `${from}-gateway`;
  return [
    send(wire, "request", { message: ask, duration: T.leg }),
    stage("gateway", "validate", 0.2),
    stage("gateway", "route", 0.2),
    send("gateway-orders", "request", { message: ask, duration: T.hop }),
    work("orders", 0.3),
    send("gateway-orders", "response", { message: answer, back: true, duration: T.hop }),
    send(wire, "response", { message: answer, back: true, duration: T.leg }),
  ];
}

/** The Shop web app asks the Mock server, which answers from the description's examples. */
function askMock(ask: string, answer: string): Beat[] {
  return [
    send("web-mock", "request", { message: ask, duration: T.leg }),
    work("mock", 0.3),
    send("web-mock", "response", { message: answer, back: true, duration: T.leg }),
  ];
}

/** Several packets along one wire, launched a moment apart, then a wait until the last lands. */
function together(
  connection: string,
  flow: "request" | Flow,
  messages: readonly string[],
  duration: number,
  back = false,
): Beat[] {
  const events: TimedBeat[] = messages.map((message, index) => ({
    at: index * 0.2,
    beat: send(connection, flow, { message, duration, back, next: 0 }),
  }));
  return [...timed(events), wait(duration)];
}

// ----- Chapter 1: One description ---------------------------------------------------------------

function oneFile(): Beat[] {
  return [
    work("spec", 0.8),
    status("spec", "info", badge("described")),
    ...exchange({ ask: "get-order", answer: "order-1042" }),
    status("orders", "info", badge("as-described")),
    wait(1),
  ];
}

function schemas(): Beat[] {
  const calls: readonly (readonly [ask: string, answer: string])[] = [
    ["get-order", "order-1042"],
    ["patch-note", "order-patched"],
    ["list-orders", "order-list"],
  ];
  return [
    work("spec", 0.8),
    ...calls.flatMap(([ask, answer], index) => [
      ...exchange({ ask, answer }),
      status("spec", "info", badge("used", index + 1)),
    ]),
    wait(1),
  ];
}

function docs(): Beat[] {
  return [
    signal("spec-docs", T.built),
    work("docs", 0.5),
    status("docs", "info", badge("rendered")),
    wait(0.4),
    ...exchange({ ask: "try-it", answer: "order-1042", from: "docs" }),
    wait(1),
  ];
}

// ----- Chapter 2: One file, many tools ----------------------------------------------------------

function typedClient(): Beat[] {
  return [
    signal("spec-web", T.built),
    work("web", 0.4),
    status("web", "info", badge("types", 18)),
    ...exchange({ ask: "get-order", answer: "order-1042" }),
    wait(0.6),
    work("spec", 0.5, { tone: "warning" }),
    status("spec", "warning", badge("renamed")),
    signal("spec-web", T.built),
    work("web", 0.6, { tone: "error" }),
    status("web", "error", badge("build-fails")),
    wait(1.2),
  ];
}

function mock(): Beat[] {
  return [
    status("orders", "down", badge("not-built")),
    signal("spec-mock", T.built),
    work("mock", 0.4),
    ...askMock("mock-get", "mock-order"),
    status("web", "info", badge("against-mock")),
    wait(1),
  ];
}

function validation(): Beat[] {
  return [
    signal("spec-gateway", T.built),
    send("web-gateway", "request", { message: "patch-lost", duration: T.leg }),
    stage("gateway", "validate", 0.6, "error"),
    status("gateway", "error", badge("rejected")),
    send("web-gateway", "error", { message: "invalid-422", back: true, duration: T.leg }),
    wait(0.6),
    ...exchange({ ask: "patch-shipped", answer: "order-shipped" }),
    status("web", "info", badge("valid-passed")),
    wait(1),
  ];
}

// ----- Chapter 3: Keeping it true ---------------------------------------------------------------

function designOrCode(): Beat[] {
  return [
    // Design-first: the file is reviewed and linted before any code.
    work("spec", 0.8),
    status("spec", "info", badge("reviewed")),
    signal("spec-ci", T.built),
    work("ci", 0.6),
    status("ci", "info", badge("lint-ok")),
    wait(0.8),
    // Code-first: the other way round, the file is generated from the code.
    work("orders", 0.6),
    send("spec-orders", "request", { message: "generated-spec", back: true, duration: T.built }),
    work("spec", 0.4),
    status("spec", "info", badge("generated")),
    wait(1),
  ];
}

function contractChecks(): Beat[] {
  return [
    signal("spec-ci", T.built),
    work("ci", 0.4),
    ...together("ci-orders", "request", ["contract-get", "contract-odd", "contract-bad"], T.hop),
    work("orders", 0.4),
    ...together(
      "ci-orders",
      "response",
      ["order-1042", "not-found-404", "invalid-status-422"],
      T.hop,
      true,
    ),
    work("ci", 0.4),
    status("ci", "info", badge("contract-ok", 120)),
    wait(0.8),
    // A pull request removes a field from the description.
    work("spec", 0.5, { tone: "warning" }),
    status("spec", "warning", badge("pr-note")),
    signal("spec-ci", T.built),
    work("ci", 0.6, { tone: "error" }),
    status("ci", "error", badge("breaking")),
    wait(1.2),
  ];
}

// ----- Scenarios -------------------------------------------------------------------------------

function firstRealOrder(): Beat[] {
  return [
    status("mock", "info", badge("example-note")),
    ...askMock("mock-get", "mock-order"),
    wait(0.4),
    ...exchange({ ask: "get-1043", answer: "order-1043" }),
    work("web", 0.6, { tone: "error" }),
    status("web", "error", badge("crash")),
    wait(1.2),
  ];
}

function codeChanged(): Beat[] {
  return [
    work("orders", 0.6),
    status("orders", "warning", badge("returns-grand")),
    status("docs", "info", badge("docs-total")),
    ...exchange({ ask: "get-order", answer: "order-grand" }),
    work("web", 0.6, { tone: "error" }),
    status("web", "error", badge("nan")),
    wait(1.2),
  ];
}

function contractCatches(): Beat[] {
  return [
    status("orders", "warning", badge("returns-grand")),
    signal("spec-ci", T.built),
    work("ci", 0.4),
    send("ci-orders", "request", { message: "contract-get", duration: T.hop }),
    work("orders", 0.3),
    send("ci-orders", "error", { message: "order-grand", back: true, duration: T.hop }),
    work("ci", 0.6, { tone: "error" }),
    status("ci", "error", badge("blocked")),
    wait(1.2),
  ];
}

// ----- The module ----------------------------------------------------------------------------

/** The whole scene: steps that light only a few parts still keep the same camera. */
const ALL = ["spec", "web", "docs", "mock", "gateway", "orders", "ci"];

const scene = (focus: string[], beats: Beat[]) => ({ focus, frame: ALL, beats });

export const openapiSpecificationModule: LearningModule = {
  id: "openapi-specification",
  layout,
  chapters: [{ id: "description" }, { id: "tools" }, { id: "keeping-true" }],
  steps: [
    {
      id: "one-file",
      chapterId: "description",
      scene: scene(["spec", "web", "gateway", "orders"], oneFile()),
    },
    {
      id: "schemas",
      chapterId: "description",
      scene: scene(["spec", "web", "gateway", "orders"], schemas()),
    },
    {
      id: "docs",
      chapterId: "description",
      scene: scene(["spec", "docs", "gateway", "orders"], docs()),
    },
    {
      id: "typed-client",
      chapterId: "tools",
      scene: scene(["spec", "web", "gateway", "orders"], typedClient()),
    },
    {
      id: "mock",
      chapterId: "tools",
      scene: scene(["spec", "web", "mock", "orders"], mock()),
    },
    {
      id: "validation",
      chapterId: "tools",
      scene: scene(["spec", "web", "gateway", "orders"], validation()),
    },
    {
      id: "design-or-code",
      chapterId: "keeping-true",
      scene: scene(["spec", "ci", "orders"], designOrCode()),
    },
    {
      id: "contract-ci",
      chapterId: "keeping-true",
      scene: scene(["spec", "ci", "orders"], contractChecks()),
    },
  ],
  scenarios: [
    {
      id: "happy-path",
      branchesFromStepId: "mock",
      steps: [
        {
          id: "first-real-order",
          scene: scene(["web", "mock", "gateway", "orders"], firstRealOrder()),
        },
      ],
    },
    {
      id: "drift",
      branchesFromStepId: "design-or-code",
      steps: [
        {
          id: "code-changed",
          scene: scene(["spec", "docs", "web", "gateway", "orders"], codeChanged()),
        },
        {
          id: "contract-catches",
          scene: scene(["spec", "ci", "orders"], contractCatches()),
        },
      ],
    },
  ],
};
