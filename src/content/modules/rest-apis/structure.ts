import type { Beat, SceneLayout } from "@/lib/scene-spec";
import { badge, send, stage, status, timed, wait, work, type TimedBeat } from "../beats";
import type { LearningModule } from "../types";

/**
 * REST APIs, designing an HTTP API around resources: scene layout, steps and scenarios. Source
 * of truth for the content: docs/modules/rest-apis.md (approved 2026-12-01). The text lives in
 * ./text (server only). Badges show the (illustrative) real values; playback compresses time.
 * Chapters 1 and 3 send every request to the Orders API; only chapter 2 and "The server
 * remembers you" use the copy behind the Load balancer.
 */

const layout: SceneLayout = {
  components: [
    {
      id: "web",
      kind: "client",
      label: "Shop web app",
      role: "Client",
      // Left of the Load balancer's label, so the balancer's badges stay clear of this wire.
      position: [-11, 0, -1],
    },
    {
      id: "staff",
      kind: "mobile",
      label: "Staff app",
      role: "Client",
      position: [-10, 0, 3.5],
      labelPlacement: "below",
    },
    {
      id: "lb",
      kind: "gateway",
      label: "Load balancer",
      role: "Edge component",
      position: [-4, 0, 0],
      stages: [{ id: "pick", label: "Pick a copy" }],
    },
    {
      id: "api",
      kind: "service",
      label: "Orders API",
      role: "Backend service",
      position: [2, 0, -3],
    },
    {
      id: "api-2",
      kind: "service",
      label: "Orders API copy",
      role: "Backend service",
      position: [2, 0, 3],
      labelPlacement: "below",
    },
    {
      id: "db",
      kind: "database",
      label: "Orders DB",
      role: "Database",
      position: [8, 0, 0],
      // Below, so its badges stay off the Orders API's wire.
      labelPlacement: "below",
    },
    {
      id: "worker",
      kind: "service",
      label: "Export worker",
      role: "Background worker",
      // Only in step 7 (long jobs); its wires stay hidden until then.
      position: [8, 0, -6],
    },
  ],
  connections: [
    { id: "web-lb", from: "web", to: "lb" },
    { id: "staff-lb", from: "staff", to: "lb" },
    { id: "lb-api", from: "lb", to: "api" },
    { id: "lb-api-2", from: "lb", to: "api-2" },
    { id: "api-db", from: "api", to: "db" },
    { id: "api-2-db", from: "api-2", to: "db" },
    { id: "api-worker", from: "api", to: "worker", hidden: true },
    { id: "worker-db", from: "worker", to: "db", hidden: true },
  ],
};

/** Travel times, one way (compressed). */
const T = { leg: 0.5, hop: 0.35, db: 0.3 } as const;

type Client = "web" | "staff";
type Copy = "api" | "api-2";
type Flow = "request" | "response" | "error";

const WIRE: Record<Client, string> = { web: "web-lb", staff: "staff-lb" };

interface Exchange {
  /** The request's message id. */
  readonly ask: string;
  /** The answer's message id. */
  readonly answer: string;
  /** Which API copy the Load balancer picks (default: the Orders API). */
  readonly copy?: Copy;
  /** A database query and its rows, if the API needs one. */
  readonly db?: readonly [query: string, rows: string];
  readonly flow?: Flow;
  /** How the API's work glows (validation trouble, a failed precondition). */
  readonly tone?: "warning" | "error";
}

/** One request from a client, through the Load balancer to an API copy, and its answer back. */
function exchange(client: Client, e: Exchange): Beat[] {
  const copy = e.copy ?? "api";
  const flow = e.flow ?? "response";
  return [
    send(WIRE[client], "request", { message: e.ask, duration: T.leg }),
    stage("lb", "pick", 0.2),
    send(`lb-${copy}`, "request", { message: e.ask, duration: T.hop }),
    work(copy, 0.3, e.tone ? { tone: e.tone } : {}),
    ...(e.db
      ? [
          send(`${copy}-db`, "request", { message: e.db[0], duration: T.db }),
          work("db", 0.2),
          send(`${copy}-db`, "response", { message: e.db[1], back: true, duration: T.db }),
        ]
      : []),
    send(`lb-${copy}`, flow, { message: e.answer, back: true, duration: T.hop }),
    send(WIRE[client], flow, { message: e.answer, back: true, duration: T.leg }),
  ];
}

/** Several packets along one wire, launched a moment apart, then a wait until the last lands. */
function together(
  connection: string,
  flow: Flow,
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

/** Calls from the web app to the Orders API that travel together. */
function webCalls(asks: readonly string[], answers: readonly string[], db?: Exchange["db"]) {
  return [
    ...together("web-lb", "request", asks, T.leg),
    stage("lb", "pick", 0.3),
    ...together("lb-api", "request", asks, T.hop),
    work("api", 0.4),
    ...(db
      ? [
          send("api-db", "request", { message: db[0], duration: T.db }),
          work("db", 0.2),
          send("api-db", "response", { message: db[1], back: true, duration: T.db }),
        ]
      : []),
    ...together("lb-api", "response", answers, T.hop, true),
    ...together("web-lb", "response", answers, T.leg, true),
  ];
}

/** Both clients read order 1042 at the same moment and get it at version "v3". */
function bothRead(): Beat[] {
  const asks: TimedBeat[] = (["web", "staff"] as const).map((client, index) => ({
    at: index * 0.2,
    beat: send(WIRE[client], "request", { message: "get-order", duration: T.leg, next: 0 }),
  }));
  const answers: TimedBeat[] = (["web", "staff"] as const).map((client, index) => ({
    at: index * 0.2,
    beat: send(WIRE[client], "response", {
      message: "order-v3",
      back: true,
      duration: T.leg,
      next: 0,
    }),
  }));
  return [
    ...timed(asks),
    wait(T.leg),
    stage("lb", "pick", 0.3),
    ...together("lb-api", "request", ["get-order", "get-order"], T.hop),
    work("api", 0.3),
    send("api-db", "request", { message: "load-order", duration: T.db }),
    send("api-db", "response", { message: "order-row", back: true, duration: T.db }),
    ...together("lb-api", "response", ["order-v3", "order-v3"], T.hop, true),
    ...timed(answers),
    wait(T.leg),
  ];
}

// ----- Chapter 1: Resources, not actions ------------------------------------------------------

function addresses(): Beat[] {
  return [
    ...webCalls(
      ["rpc-get-order", "rpc-get-items", "rpc-update-note"],
      ["rpc-ok", "rpc-ok", "rpc-ok"],
    ),
    status("api", "warning", badge("three-endpoints")),
    wait(0.8),
    ...webCalls(
      ["get-order", "get-items", "patch-note"],
      ["order-v3", "items", "note-saved"],
      ["load-order", "order-row"],
    ),
    status("api", "info", badge("one-address")),
    wait(1),
  ];
}

function sameWords(): Beat[] {
  return [
    ...exchange("staff", {
      ask: "post-order",
      answer: "created-201",
      db: ["insert-order", "inserted"],
    }),
    status("staff", "info", badge("created")),
    ...exchange("staff", { ask: "get-1043", answer: "order-1043" }),
    ...exchange("staff", {
      ask: "delete-item",
      answer: "no-content",
      db: ["delete-row", "deleted"],
    }),
    status("api", "info", badge("same-methods")),
    wait(1),
  ];
}

function representation(): Beat[] {
  return [
    send("web-lb", "request", { message: "list-shipped", duration: T.leg }),
    stage("lb", "pick", 0.25),
    send("lb-api", "request", { message: "list-shipped", duration: T.hop }),
    work("api", 0.3),
    send("api-db", "request", { message: "select-shipped", duration: T.db }),
    work("db", 0.3),
    status("db", "info", badge("full-rows")),
    send("api-db", "response", { message: "shipped-rows", back: true, duration: T.db }),
    work("api", 0.6),
    send("lb-api", "response", { message: "slim-list", back: true, duration: T.hop }),
    send("web-lb", "response", { message: "slim-list", back: true, duration: T.leg }),
    status("web", "info", badge("slim")),
    wait(1),
  ];
}

// ----- Chapter 2: Stateless and safe to change -------------------------------------------------

function standsAlone(): Beat[] {
  const call = (copy: Copy): Beat[] =>
    exchange("web", { ask: "get-with-token", answer: "order-v3", copy });
  return [
    ...call("api"),
    ...call("api-2"),
    ...call("api"),
    status("lb", "info", badge("any-copy")),
    wait(1),
  ];
}

function ifMatch(): Beat[] {
  return [
    ...bothRead(),
    ...exchange("staff", {
      ask: "patch-address-v3",
      answer: "patched-v4",
      db: ["update-v3", "updated"],
    }),
    status("staff", "info", badge("v3-v4")),
    ...exchange("web", {
      ask: "patch-note-v3",
      answer: "precondition-412",
      flow: "error",
      tone: "error",
    }),
    status("web", "error", badge("reload")),
    ...exchange("web", { ask: "get-order", answer: "order-v4" }),
    ...exchange("web", {
      ask: "patch-note-v4",
      answer: "patched-v5",
      db: ["update-v4", "updated"],
    }),
    status("web", "info", badge("saved")),
    wait(1),
  ];
}

function actionableErrors(): Beat[] {
  return [
    ...exchange("web", {
      ask: "post-invalid",
      answer: "problem-422",
      flow: "error",
      tone: "warning",
    }),
    status("api", "warning", badge("field-errors")),
    wait(0.4),
    status("web", "info", badge("shown")),
    wait(1),
  ];
}

// ----- Chapter 3: Beyond create, read, update, delete ------------------------------------------

function actionsAndJobs(): Beat[] {
  const poll = (answer: string): Beat[] => exchange("web", { ask: "get-job", answer });
  return [
    ...exchange("staff", {
      ask: "post-cancel",
      answer: "cancelled",
      db: ["cancel-row", "updated"],
    }),
    status("staff", "info", badge("cancelled")),
    ...exchange("web", { ask: "post-export", answer: "accepted-202" }),
    status("web", "info", badge("job-running")),
    send("api-worker", "request", { message: "start-job", duration: T.hop }),
    send("worker-db", "request", { message: "read-all", duration: T.db }),
    work("db", 0.4),
    send("worker-db", "response", { message: "all-rows", back: true, duration: T.db }),
    ...poll("job-running"),
    work("worker", 1),
    send("api-worker", "response", { message: "job-done", back: true, duration: T.hop }),
    ...poll("job-succeeded"),
    status("web", "info", badge("file-ready")),
    wait(1),
  ];
}

function linksAndFrontEnd(): Beat[] {
  return [
    ...exchange("web", {
      ask: "get-order",
      answer: "order-links",
      db: ["load-order", "row-shipped"],
    }),
    status("web", "info", badge("no-cancel")),
    wait(0.6),
    ...exchange("web", {
      ask: "patch-note-shipped",
      answer: "patched-shipped",
      db: ["update-shipped", "updated"],
    }),
    status("web", "info", badge("refetch")),
    ...webCalls(["get-order", "list-shipped"], ["order-links", "slim-list"]),
    wait(1),
  ];
}

// ----- Scenarios -----------------------------------------------------------------------------

function otherCopy(): Beat[] {
  return [
    ...exchange("web", { ask: "login", answer: "logged-in" }),
    status("api", "warning", badge("in-memory")),
    ...exchange("web", {
      ask: "get-my-orders",
      answer: "unauthorized-401",
      copy: "api-2",
      flow: "error",
      tone: "error",
    }),
    status("web", "error", badge("logged-out")),
    wait(1.2),
  ];
}

function stickyThenRestart(): Beat[] {
  return [
    status("lb", "warning", badge("sticky")),
    ...exchange("web", { ask: "get-my-orders", answer: "my-orders" }),
    status("api", "down", badge("restarting")),
    wait(1.2),
    status("api", null),
    ...exchange("web", {
      ask: "get-my-orders",
      answer: "unauthorized-401",
      flow: "error",
      tone: "error",
    }),
    status("web", "error", badge("session-lost")),
    wait(1.2),
  ];
}

function lastWriteWins(): Beat[] {
  return [
    ...bothRead(),
    ...exchange("staff", {
      ask: "patch-address",
      answer: "patched-v4",
      db: ["update-address", "updated"],
    }),
    status("staff", "info", badge("address-fixed")),
    wait(0.4),
    ...exchange("web", { ask: "put-old", answer: "put-ok", db: ["overwrite-row", "updated"] }),
    status("web", "info", badge("put-ok")),
    status("db", "error", badge("old-address")),
    status("staff", "warning", badge("fix-lost")),
    wait(1.4),
  ];
}

// ----- The module ----------------------------------------------------------------------------

/** The whole scene: steps that light only a few parts still keep the same camera. */
const ALL = ["web", "staff", "lb", "api", "api-2", "db", "worker"];

const scene = (focus: string[], beats: Beat[]) => ({ focus, frame: ALL, beats });

export const restApisModule: LearningModule = {
  id: "rest-apis",
  layout,
  chapters: [{ id: "resources" }, { id: "stateless" }, { id: "beyond-crud" }],
  steps: [
    {
      id: "addresses",
      chapterId: "resources",
      scene: scene(["web", "lb", "api", "db"], addresses()),
    },
    {
      id: "uniform",
      chapterId: "resources",
      scene: scene(["staff", "lb", "api", "db"], sameWords()),
    },
    {
      id: "representation",
      chapterId: "resources",
      scene: scene(["web", "lb", "api", "db"], representation()),
    },
    {
      id: "stateless",
      chapterId: "stateless",
      scene: scene(["web", "lb", "api", "api-2"], standsAlone()),
    },
    {
      id: "if-match",
      chapterId: "stateless",
      scene: scene(["web", "staff", "lb", "api", "db"], ifMatch()),
    },
    {
      id: "errors",
      chapterId: "stateless",
      scene: scene(["web", "lb", "api"], actionableErrors()),
    },
    {
      id: "long-jobs",
      chapterId: "beyond-crud",
      scene: scene(["web", "staff", "lb", "api", "worker", "db"], actionsAndJobs()),
    },
    {
      id: "links",
      chapterId: "beyond-crud",
      scene: scene(["web", "lb", "api", "db"], linksAndFrontEnd()),
    },
  ],
  scenarios: [
    {
      id: "remembers-you",
      branchesFromStepId: "stateless",
      steps: [
        { id: "other-copy", scene: scene(["web", "lb", "api", "api-2"], otherCopy()) },
        { id: "sticky", scene: scene(["web", "lb", "api", "api-2"], stickyThenRestart()) },
      ],
    },
    {
      id: "no-if-match",
      branchesFromStepId: "if-match",
      steps: [
        {
          id: "last-write",
          scene: scene(["web", "staff", "lb", "api", "db"], lastWriteWins()),
        },
      ],
    },
  ],
};
