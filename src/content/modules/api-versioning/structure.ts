import type { Beat, SceneLayout } from "@/lib/scene-spec";
import { badge, send, stage, status, timed, wait, work, type TimedBeat } from "../beats";
import type { LearningModule } from "../types";

/**
 * API Versioning, changing an API without breaking its clients: scene layout, steps and
 * scenarios. Source of truth for the content: docs/modules/api-versioning.md (approved
 * 2026-12-01). The text lives in ./text (server only). Badges show the (illustrative) real
 * values; playback compresses time. The gateway's stations are the version work: Version
 * (read it), Transform (reshape an answer), Route (pick a deployment).
 */

const layout: SceneLayout = {
  components: [
    { id: "web", kind: "client", label: "Web app", role: "Client", position: [-11, 0, -5] },
    {
      id: "app-new",
      kind: "mobile",
      label: "Mobile app 2.0",
      role: "Client",
      position: [-9, 0, 0],
    },
    {
      id: "app-old",
      kind: "mobile",
      label: "Mobile app 1.0",
      role: "Client",
      position: [-9, 0, 5],
      labelPlacement: "below",
    },
    {
      id: "gateway",
      kind: "gateway",
      label: "API gateway",
      role: "Edge component",
      position: [-2, 0, 0],
      stages: [
        { id: "version", label: "Version" },
        { id: "transform", label: "Transform" },
        { id: "route", label: "Route" },
      ],
    },
    {
      id: "orders",
      kind: "service",
      label: "Orders",
      role: "Backend service",
      position: [5, 0, -3],
    },
    {
      id: "orders-v1",
      kind: "service",
      label: "Orders v1",
      role: "Backend service",
      // Only while two versions run side by side (steps 4 and 5, and a scenario).
      position: [5, 0, 3.5],
      labelPlacement: "below",
    },
  ],
  connections: [
    { id: "web-gateway", from: "web", to: "gateway" },
    { id: "new-gateway", from: "app-new", to: "gateway" },
    { id: "old-gateway", from: "app-old", to: "gateway" },
    { id: "gateway-orders", from: "gateway", to: "orders" },
    { id: "gateway-orders-v1", from: "gateway", to: "orders-v1" },
  ],
};

/** Travel times, one way (compressed). */
const T = { leg: 0.6, service: 0.5 } as const;

type Client = "web" | "app-new" | "app-old";
type Flow = "request" | "response" | "error";

const WIRE: Record<Client, string> = {
  web: "web-gateway",
  "app-new": "new-gateway",
  "app-old": "old-gateway",
};

/** A client's request reaches the gateway. */
const ask = (client: Client, message: string): Beat =>
  send(WIRE[client], "request", { message, duration: T.leg });

/** The gateway's answer reaches a client. */
const reply = (client: Client, message: string, flow: Flow = "response"): Beat =>
  send(WIRE[client], flow, { message, back: true, duration: T.leg });

/** The gateway calls a deployment and gets its answer. */
const call = (
  service: "orders" | "orders-v1",
  request: string,
  row: string,
  tone?: "error",
): Beat[] => [
  send(`gateway-${service}`, "request", { message: request, duration: T.service }),
  work(service, 0.35, tone ? { tone } : {}),
  send(`gateway-${service}`, "response", { message: row, back: true, duration: T.service }),
];

/** All three clients ask for the order at once and get the same answer back. */
function everyone(answer: string): Beat[] {
  const clients: Client[] = ["web", "app-new", "app-old"];
  const asks: TimedBeat[] = clients.map((client, index) => ({
    at: index * 0.15,
    beat: send(WIRE[client], "request", { message: "get-order", duration: T.leg, next: 0 }),
  }));
  const answers: TimedBeat[] = clients.map((client, index) => ({
    at: index * 0.15,
    beat: send(WIRE[client], "response", {
      message: answer,
      back: true,
      duration: T.leg,
      next: 0,
    }),
  }));
  return [
    ...timed(asks),
    wait(T.leg),
    stage("gateway", "route", 0.3),
    ...call("orders", "load-order", "order-row"),
    ...timed(answers),
    wait(T.leg),
  ];
}

// ----- Chapter 1: What breaks a client -------------------------------------------------------

function manyClients(): Beat[] {
  return [
    ...everyone("order-v1"),
    status("web", "info", badge("deployed-today")),
    status("app-old", "info", badge("old-share")),
    wait(1),
  ];
}

function addingIsSafe(): Beat[] {
  return [...everyone("order-added"), status("app-old", "info", badge("ignores-field")), wait(1)];
}

function changingBreaks(): Beat[] {
  return [
    ...everyone("order-v2"),
    status("app-new", "info", badge("price-ok")),
    status("app-old", "error", badge("price-nan")),
    wait(1.2),
  ];
}

// ----- Chapter 2: Ways to version ------------------------------------------------------------

function inTheUrl(): Beat[] {
  return [
    ask("app-old", "v1-get"),
    stage("gateway", "route", 0.3),
    ...call("orders-v1", "load-order", "v1-row"),
    reply("app-old", "order-v1"),
    ask("app-new", "v2-get"),
    stage("gateway", "route", 0.3),
    ...call("orders", "load-order", "order-row"),
    reply("app-new", "order-v2"),
    status("gateway", "info", badge("two-deployments")),
    wait(1),
  ];
}

function inAHeader(): Beat[] {
  return [
    ask("app-old", "header-get-old"),
    stage("gateway", "version", 0.3),
    stage("gateway", "route", 0.3),
    ...call("orders-v1", "load-order", "v1-row"),
    reply("app-old", "order-v1-vary"),
    ask("app-new", "header-get-new"),
    stage("gateway", "version", 0.3),
    stage("gateway", "route", 0.3),
    ...call("orders", "load-order", "order-row"),
    reply("app-new", "order-v2-vary"),
    status("gateway", "info", badge("same-url")),
    wait(1),
  ];
}

function transformAtTheEdge(): Beat[] {
  return [
    ask("app-old", "header-get-old"),
    stage("gateway", "version", 0.3),
    stage("gateway", "route", 0.3),
    ...call("orders", "load-order", "order-row"),
    stage("gateway", "transform", 0.6),
    reply("app-old", "order-transformed"),
    status("gateway", "info", badge("one-deployment")),
    status("app-old", "info", badge("price-fixed")),
    wait(1),
  ];
}

// ----- Chapter 3: Retiring a version ---------------------------------------------------------

function deprecateThenSunset(): Beat[] {
  return [
    ask("app-old", "header-get-old"),
    stage("gateway", "version", 0.3),
    stage("gateway", "route", 0.3),
    ...call("orders", "load-order", "order-row"),
    stage("gateway", "transform", 0.4),
    reply("app-old", "deprecated-response"),
    status("gateway", "warning", badge("v1-traffic")),
    wait(1.2),
  ];
}

function frontEndSide(): Beat[] {
  return [
    ask("web", "get-order"),
    stage("gateway", "route", 0.3),
    ...call("orders", "load-order", "order-row"),
    reply("web", "order-new-status"),
    status("web", "info", badge("fallback")),
    ask("app-new", "config-get"),
    work("gateway", 0.3),
    reply("app-new", "app-config"),
    status("app-new", "info", badge("min-ok")),
    wait(1),
  ];
}

// ----- Scenarios -----------------------------------------------------------------------------

function onlyV2Fixed(): Beat[] {
  return [
    status("orders", "info", badge("fix-shipped")),
    ask("app-new", "v2-total"),
    stage("gateway", "route", 0.3),
    ...call("orders", "load-order", "total-row"),
    reply("app-new", "total-right"),
    status("app-new", "info", badge("total-right")),
    ask("app-old", "v1-total"),
    stage("gateway", "route", 0.3),
    ...call("orders-v1", "load-order", "total-row-bug", "error"),
    reply("app-old", "total-wrong"),
    status("app-old", "error", badge("total-wrong")),
    status("gateway", "warning", badge("v2-only")),
    wait(1.2),
  ];
}

function noCheck(): Beat[] {
  return [
    ask("app-old", "v1-get"),
    stage("gateway", "version", 0.5, "error"),
    reply("app-old", "gone-410", "error"),
    status("app-old", "error", badge("empty-screen")),
    wait(1.2),
  ];
}

function minimumVersion(): Beat[] {
  return [
    ask("app-old", "config-get-old"),
    work("gateway", 0.3),
    reply("app-old", "app-config"),
    status("app-old", "warning", badge("please-update")),
    wait(1.2),
  ];
}

// ----- The module ----------------------------------------------------------------------------

/** The whole scene: steps that light only a few parts still keep the same camera. */
const ALL = ["web", "app-new", "app-old", "gateway", "orders", "orders-v1"];
const CURRENT = ["web", "app-new", "app-old", "gateway", "orders"];
const SIDE_BY_SIDE = ["app-new", "app-old", "gateway", "orders", "orders-v1"];
const SUNSET = { gateway: { tone: "error" as const, badge: badge("after-sunset") } };

const scene = (focus: string[], beats: Beat[]) => ({ focus, frame: ALL, beats });

export const apiVersioningModule: LearningModule = {
  id: "api-versioning",
  layout,
  chapters: [{ id: "breaking" }, { id: "strategies" }, { id: "retiring" }],
  steps: [
    { id: "clients", chapterId: "breaking", scene: scene(CURRENT, manyClients()) },
    { id: "additive", chapterId: "breaking", scene: scene(CURRENT, addingIsSafe()) },
    { id: "breaking", chapterId: "breaking", scene: scene(CURRENT, changingBreaks()) },
    { id: "url", chapterId: "strategies", scene: scene(SIDE_BY_SIDE, inTheUrl()) },
    { id: "header", chapterId: "strategies", scene: scene(SIDE_BY_SIDE, inAHeader()) },
    {
      id: "transform",
      chapterId: "strategies",
      scene: scene(["app-old", "gateway", "orders"], transformAtTheEdge()),
    },
    {
      id: "deprecate",
      chapterId: "retiring",
      scene: scene(["app-old", "gateway", "orders"], deprecateThenSunset()),
    },
    {
      id: "front-end",
      chapterId: "retiring",
      scene: scene(["web", "app-new", "gateway", "orders"], frontEndSide()),
    },
  ],
  scenarios: [
    {
      id: "fix-v2-only",
      branchesFromStepId: "url",
      steps: [{ id: "two-copies", scene: scene(SIDE_BY_SIDE, onlyV2Fixed()) }],
    },
    {
      id: "sunset-day",
      branchesFromStepId: "deprecate",
      steps: [
        {
          id: "no-check",
          scene: { ...scene(["app-old", "gateway"], noCheck()), initial: { status: SUNSET } },
        },
        {
          id: "min-version",
          scene: {
            ...scene(["app-old", "gateway"], minimumVersion()),
            initial: { status: SUNSET },
          },
        },
      ],
    },
  ],
};
