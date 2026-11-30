import type { Beat, SceneLayout } from "@/lib/scene-spec";
import { badge, burst, link, send, stage, status, wait, work } from "../beats";
import type { LearningModule } from "../types";

/**
 * Server-Sent Events, a stream that only flows one way: scene layout, steps and scenarios.
 * Source of truth for the content: docs/modules/server-sent-events.md (approved 2026-11-30).
 * The text lives in ./text (server only). Badges show the (illustrative) real values; playback
 * compresses time. An open stream is a `link(…, "open")` on both legs (Shopper to proxy, proxy
 * to Order updates); a dropped one is "broken".
 */

const layout: SceneLayout = {
  components: [
    { id: "shopper", kind: "client", label: "Shopper", role: "Client", position: [-8, 0, -1] },
    {
      id: "proxy",
      kind: "gateway",
      label: "Reverse proxy",
      role: "Edge component",
      position: [-2.5, 0, -1],
      stages: [
        { id: "buffer", label: "Buffer" },
        { id: "forward", label: "Forward" },
      ],
    },
    {
      id: "updates",
      kind: "service",
      label: "Order updates",
      role: "Backend service",
      position: [3.5, 0, -1],
    },
    {
      id: "log",
      kind: "cache",
      label: "Event log",
      role: "Recent events",
      position: [3.5, 0, -6.5],
    },
    {
      id: "assistant",
      kind: "service",
      label: "Help assistant",
      role: "Backend service",
      // Behind the proxy, used in step 8 only.
      position: [-2.5, 0, -7],
    },
    {
      id: "courier",
      kind: "mobile",
      label: "Courier",
      role: "Client",
      position: [8.5, 0, 3],
      labelPlacement: "below",
    },
  ],
  connections: [
    { id: "shopper-proxy", from: "shopper", to: "proxy" },
    { id: "proxy-updates", from: "proxy", to: "updates" },
    { id: "updates-log", from: "updates", to: "log", style: "dashed" },
    { id: "courier-updates", from: "courier", to: "updates" },
    { id: "proxy-assistant", from: "proxy", to: "assistant", hidden: true },
  ],
};

/** Travel times, one way (compressed). */
const T = { leg: 0.6, courier: 0.6, log: 0.45 } as const;

/** Both legs of the stream. */
const STREAM = ["shopper-proxy", "proxy-updates"] as const;
const OPEN = { "shopper-proxy": "open", "proxy-updates": "open" } as const;
const BROKEN = { "shopper-proxy": "broken", "proxy-updates": "broken" } as const;

const linkStream = (state: "open" | "broken" | null): Beat[] =>
  STREAM.map((connection) => link(connection, state));

/** A request from the Shopper to Order updates, through the proxy. */
const up = (message: string): Beat[] => [
  send("shopper-proxy", "request", { message, duration: T.leg }),
  send("proxy-updates", "request", { message, duration: T.leg }),
];

/** An event pushed from Order updates down the stream to the Shopper. */
const push = (message: string): Beat[] => [
  send("proxy-updates", "response", { message, back: true, duration: T.leg }),
  send("shopper-proxy", "response", { message, back: true, duration: T.leg }),
];

/** The Courier's ordinary request and its answer, then the event is stored in the log. */
const courierTaps = (post: string, logged: string, id: number): Beat[] => [
  send("courier-updates", "request", { message: post, duration: T.courier }),
  send("courier-updates", "response", { message: "courier-ok", back: true, duration: T.courier }),
  send("updates-log", "request", { message: logged, duration: T.log }),
  status("log", "info", badge("stored", id)),
];

/** The browser opens (or reopens) the stream. */
const open = (request: string, answer: string): Beat[] => [
  ...up(request),
  send("proxy-updates", "response", { message: answer, back: true, duration: T.leg }),
  link("proxy-updates", "open"),
  send("shopper-proxy", "response", { message: answer, back: true, duration: T.leg }),
  link("shopper-proxy", "open"),
];

// ----- Chapter 1: A stream over HTTP -------------------------------------------------------------

function openStream(): Beat[] {
  return [
    ...open("open", "opened"),
    status("updates", "info", badge("streams", 1)),
    ...push("packed"),
    status("shopper", "info", badge("status-packed")),
    wait(1),
  ];
}

function eventFormat(): Beat[] {
  return [
    status("shopper", "info", badge("status-packed")),
    ...courierTaps("post-shipped", "log-42", 42),
    ...push("shipped"),
    status("shopper", "info", badge("status-shipped")),
    wait(0.4),
    ...push("eta"),
    status("shopper", "info", badge("eta")),
    wait(1),
  ];
}

// ----- Chapter 2: Staying connected --------------------------------------------------------------

function reconnect(): Beat[] {
  return [
    status("shopper", "info", badge("status-shipped")),
    status("updates", "warning", badge("deploying")),
    send("proxy-updates", "error", { message: "stream-ends", back: true, duration: T.leg }),
    send("shopper-proxy", "error", { message: "stream-ends", back: true, duration: T.leg }),
    ...linkStream("broken"),
    status("shopper", "warning", badge("reconnecting", 5)),
    wait(1.6),
    status("updates", null),
    ...linkStream(null),
    ...open("reconnect", "reopened"),
    status("shopper", "info", badge("open-again")),
    wait(1),
  ];
}

function resume(): Beat[] {
  return [
    status("shopper", "warning", badge("reconnecting", 5)),
    ...courierTaps("post-out", "log-43", 43),
    wait(0.4),
    ...linkStream(null),
    ...open("reconnect", "reopened"),
    send("updates-log", "request", { message: "read-log", duration: T.log }),
    send("updates-log", "response", { message: "log-after-42", back: true, duration: T.log }),
    ...push("replay-43"),
    status("shopper", "info", badge("caught-up")),
    wait(1),
  ];
}

function heartbeat(): Beat[] {
  const ping = (): Beat[] => [
    ...push("ping"),
    work("proxy", 0.3, { stage: "forward" }),
    status("proxy", "info", badge("idle-reset")),
  ];
  return [
    status("shopper", "info", badge("status-out")),
    status("updates", "info", badge("ping-every")),
    wait(0.8),
    ...ping(),
    wait(1),
    ...ping(),
    wait(0.6),
    ...courierTaps("post-delivered", "log-44", 44),
    ...push("delivered"),
    status("shopper", "info", badge("status-delivered")),
    wait(0.4),
    ...linkStream(null),
    status("shopper", "info", badge("closed")),
    wait(1),
  ];
}

// ----- Chapter 3: In practice --------------------------------------------------------------------

function throughProxy(): Beat[] {
  return [
    status("shopper", "info", badge("status-packed")),
    ...courierTaps("post-shipped", "log-42", 42),
    send("proxy-updates", "response", {
      message: "shipped-unbuffered",
      back: true,
      duration: T.leg,
    }),
    stage("proxy", "forward", 0.4),
    send("shopper-proxy", "response", { message: "shipped", back: true, duration: T.leg }),
    status("proxy", "info", badge("straight-through")),
    status("shopper", "info", badge("status-shipped")),
    wait(1),
  ];
}

const TABS = 7;
const CONNECTIONS = 6;

function manyTabs(): Beat[] {
  return [
    ...burst({
      connection: "shopper-proxy",
      count: CONNECTIONS,
      every: 0.25,
      travel: T.leg,
      message: "tab-open",
      onArrive: (index) => status("shopper", "info", badge("tabs", index + 1)),
    }),
    link("shopper-proxy", "open"),
    send("shopper-proxy", "request", { message: "tab-waiting", stay: true, duration: 1.6 }),
    status("shopper", "warning", badge("tabs-waiting")),
    wait(0.6),
    send("shopper-proxy", "request", { message: "http2", duration: T.leg }),
    status("shopper", "info", badge("http2", TABS)),
    wait(1),
  ];
}

const PIECES = 8;
const WORDS_PER_PIECE = 3;

function frontEnd(): Beat[] {
  return [
    status("shopper", "info", badge("status-out")),
    send("shopper-proxy", "request", { message: "ask", duration: T.leg }),
    send("proxy-assistant", "request", { message: "ask", duration: T.leg }),
    work("assistant", 0.6),
    ...burst({
      connection: "proxy-assistant",
      flow: "response",
      back: true,
      count: PIECES,
      every: 0.18,
      travel: T.leg,
      message: "piece",
    }),
    ...burst({
      connection: "shopper-proxy",
      flow: "response",
      back: true,
      count: PIECES,
      every: 0.18,
      travel: T.leg,
      message: "piece",
      onArrive: (index) =>
        status("shopper", "info", badge("pieces", (index + 1) * WORDS_PER_PIECE)),
    }),
    send("shopper-proxy", "response", { message: "answer-done", back: true, duration: T.leg }),
    status("shopper", "info", badge("answer-done")),
    wait(0.4),
    ...push("eta-today"),
    status("shopper", "info", badge("status-out")),
    wait(1),
  ];
}

// ----- Scenarios ---------------------------------------------------------------------------------

function missedUpdate(): Beat[] {
  return [
    status("shopper", "warning", badge("reconnecting", 5)),
    ...courierTaps("post-out", "log-43", 43),
    wait(0.4),
    ...linkStream(null),
    ...open("reconnect-no-id", "reopened"),
    status("updates", "warning", badge("no-id")),
    wait(0.6),
    status("shopper", "error", badge("missed")),
    wait(1.4),
  ];
}

function arrivesLate(): Beat[] {
  const held = (message: string, count: number): Beat[] => [
    send("proxy-updates", "response", { message, back: true, duration: T.leg }),
    work("proxy", 0.4, { stage: "buffer" }),
    status("proxy", "warning", badge("buffered", count)),
  ];
  return [
    status("shopper", "info", badge("status-packed")),
    ...courierTaps("post-shipped", "log-42", 42),
    ...held("shipped-buffered", 1),
    status("shopper", "warning", badge("nothing-yet")),
    ...courierTaps("post-out", "log-43", 43),
    ...held("out-buffered", 2),
    wait(1.4),
    ...burst({
      connection: "shopper-proxy",
      flow: "response",
      back: true,
      count: 2,
      every: 0.12,
      travel: T.leg,
      message: "late-pair",
    }),
    status("proxy", null),
    status("shopper", "warning", badge("late", 2)),
    wait(1.2),
  ];
}

// ----- The module --------------------------------------------------------------------------------

const STREAM_PARTS = ["shopper", "proxy", "updates"];
const WITH_COURIER = ["shopper", "proxy", "updates", "log", "courier"];
/** The whole scene: steps that light only a few parts still keep the same camera. */
const ALL = ["shopper", "proxy", "updates", "log", "assistant", "courier"];

export const serverSentEventsModule: LearningModule = {
  id: "server-sent-events",
  layout,
  chapters: [{ id: "stream" }, { id: "connected" }, { id: "in-practice" }],
  steps: [
    {
      id: "open-stream",
      chapterId: "stream",
      scene: { focus: STREAM_PARTS, frame: ALL, beats: openStream() },
    },
    {
      id: "event-format",
      chapterId: "stream",
      scene: { focus: WITH_COURIER, initial: { links: OPEN }, beats: eventFormat() },
    },
    {
      id: "reconnect",
      chapterId: "connected",
      scene: { focus: STREAM_PARTS, frame: ALL, initial: { links: OPEN }, beats: reconnect() },
    },
    {
      id: "resume",
      chapterId: "connected",
      scene: { focus: WITH_COURIER, initial: { links: BROKEN }, beats: resume() },
    },
    {
      id: "heartbeat",
      chapterId: "connected",
      scene: { focus: WITH_COURIER, initial: { links: OPEN }, beats: heartbeat() },
    },
    {
      id: "proxies",
      chapterId: "in-practice",
      scene: { focus: WITH_COURIER, initial: { links: OPEN }, beats: throughProxy() },
    },
    {
      id: "many-tabs",
      chapterId: "in-practice",
      scene: { focus: ["shopper", "proxy"], frame: ALL, beats: manyTabs() },
    },
    {
      id: "front-end",
      chapterId: "in-practice",
      scene: {
        focus: ["shopper", "proxy", "updates", "assistant"],
        frame: ALL,
        initial: { links: OPEN },
        beats: frontEnd(),
      },
    },
  ],
  scenarios: [
    {
      id: "no-ids",
      branchesFromStepId: "resume",
      steps: [
        {
          id: "missed-update",
          scene: { focus: WITH_COURIER, initial: { links: BROKEN }, beats: missedUpdate() },
        },
      ],
    },
    {
      id: "buffering",
      branchesFromStepId: "proxies",
      steps: [
        {
          id: "arrives-late",
          scene: { focus: WITH_COURIER, initial: { links: OPEN }, beats: arrivesLate() },
        },
      ],
    },
  ],
};
