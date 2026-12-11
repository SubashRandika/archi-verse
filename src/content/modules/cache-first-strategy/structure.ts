import type { Beat, FlowKind, SceneLayout } from "@/lib/scene-spec";
import { badge, link, send, status, wait, work } from "../beats";
import type { LearningModule } from "../types";

/**
 * Cache-First Strategy, the cupboard: scene layout, steps and scenarios. Source of truth for the
 * content: docs/modules/cache-first-strategy.md (approved 2026-12-11). The text lives in ./text
 * (server only). Playback compresses time.
 *
 * Kai's page, the service worker, the HTTP cache and the Shop server run left to right along the
 * middle; shop-v1 is above and shop-v2 below, between the worker and the HTTP cache. A request to
 * the Shop server passes through the HTTP cache, as it really does. The wire to shop-v2 appears
 * only when a step uses it.
 */

const layout: SceneLayout = {
  components: [
    {
      id: "page",
      kind: "client",
      label: "Kai’s page",
      role: "Client",
      labelPlacement: "below",
      position: [-9, 0, 9],
    },
    {
      id: "worker",
      kind: "gateway",
      label: "Service worker",
      role: "In the browser",
      position: [-4, 0, 4],
    },
    {
      id: "cache-v1",
      kind: "cache",
      label: "shop-v1",
      role: "Cache Storage",
      position: [-5.5, 0, -6.5],
    },
    {
      id: "cache-v2",
      kind: "cache",
      label: "shop-v2",
      role: "Cache Storage",
      labelPlacement: "below",
      position: [6.5, 0, 5.5],
    },
    {
      id: "http",
      kind: "cache",
      label: "HTTP cache",
      role: "In the browser",
      position: [3.75, 0, -3.75],
    },
    {
      id: "server",
      kind: "service",
      label: "Shop server",
      role: "Origin server",
      position: [8.25, 0, -8.25],
    },
  ],
  connections: [
    { id: "page-worker", from: "page", to: "worker" },
    { id: "worker-v1", from: "worker", to: "cache-v1" },
    { id: "worker-v2", from: "worker", to: "cache-v2", hidden: true },
    { id: "worker-http", from: "worker", to: "http" },
    { id: "http-server", from: "http", to: "server" },
  ],
};

/** Travel time over one wire (compressed). */
const HOP = 0.45;

/** A message over one wire; `back` against the wire's direction. */
const hop = (connection: string, message: string, flow: FlowKind = "request", back = false) =>
  send(connection, flow, { message, duration: HOP, back });

/** A message that doesn't wait for the one before it to arrive. */
const rush = (connection: string, message: string, back = false, flow: FlowKind = "request") =>
  send(connection, flow, { message, duration: HOP, back, next: 0.12 });

/** Kai's page asks for something, and the service worker takes the request. */
const ask = (message: string): Beat[] => [hop("page-worker", message), work("worker", 0.3)];

/** The service worker answers Kai's page. */
const give = (message: string, flow: FlowKind = "response") =>
  hop("page-worker", message, flow, true);

/** The service worker looks in a cache; `answer` comes back. */
const look = (question: string, answer: string, cache: "v1" | "v2" = "v1"): Beat[] => [
  hop(`worker-${cache}`, question),
  work(`cache-${cache}`, 0.2),
  hop(`worker-${cache}`, answer, "response", true),
];

/** The service worker asks the Shop server, through the HTTP cache. */
const askShop = (message: string): Beat[] => [
  hop("worker-http", message),
  hop("http-server", message),
  work("server", 0.3),
];

/** The Shop server's answer comes back, through the HTTP cache. */
const fromShop = (message: string, flow: FlowKind = "response"): Beat[] => [
  hop("http-server", message, flow, true),
  hop("worker-http", message, flow, true),
];

/** The service worker keeps a copy. */
const keep = (message: string, cache: "v1" | "v2" = "v1"): Beat[] => [
  hop(`worker-${cache}`, message),
  work(`cache-${cache}`, 0.2),
];

// ----- Chapter 1: Look here first -----------------------------------------------------------------

function checkCupboard(): Beat[] {
  return [
    work("page", 0.4),
    status("page", "info", badge("needs-app")),
    wait(0.5),
    ...ask("get-app"),
    status("worker", "info", badge("cache-first")),
    wait(0.4),
    ...look("match-app", "hit"),
    status("cache-v1", "info", badge("hit")),
    give("ok-app"),
    status("page", "info", badge("two-ms")),
    wait(1),
    status("server", "info", badge("not-asked")),
    wait(1.8),
  ];
}

function firstTime(): Beat[] {
  return [
    work("page", 0.4),
    status("page", "info", badge("needs-kettle")),
    wait(0.4),
    ...ask("get-kettle"),
    ...look("match-kettle", "none"),
    status("cache-v1", "warning", badge("miss")),
    wait(1),
    ...askShop("get-kettle"),
    status("server", "info", badge("asked-once")),
    ...fromShop("ok-kettle"),
    work("worker", 0.4),
    status("worker", "info", badge("one-each")),
    rush("worker-v1", "put-kettle"),
    give("ok-kettle"),
    work("cache-v1", 0.3),
    status("cache-v1", "info", badge("kept")),
    wait(1),
    // Next time, it's there.
    ...ask("get-kettle"),
    ...look("match-kettle", "hit"),
    give("ok-kettle"),
    wait(1.8),
  ];
}

function sameName(): Beat[] {
  return [
    work("server", 0.5),
    status("server", "info", badge("style-changed")),
    wait(0.8),
    ...ask("get-style"),
    ...look("match-style", "hit-old"),
    work("cache-v1", 0.4, { tone: "error" }),
    status("cache-v1", "error", badge("old-forever")),
    give("ok-style-old"),
    wait(2),
    // A hash in the name: a new version is a new name.
    status("cache-v1", null),
    work("server", 0.5),
    status("server", "info", badge("style-hash")),
    wait(0.8),
    ...ask("get-style-hash"),
    ...look("match-style-hash", "none"),
    status("cache-v1", "info", badge("new-name")),
    ...askShop("get-style-hash"),
    ...fromShop("ok-style-new"),
    rush("worker-v1", "put-style-hash"),
    give("ok-style-new"),
    status("page", "info", badge("new-look")),
    wait(1.8),
  ];
}

// ----- Chapter 2: Getting it right ----------------------------------------------------------------

function whatToKeep(): Beat[] {
  return [
    ...ask("get-kettle"),
    ...askShop("get-kettle"),
    ...fromShop("ok-kettle"),
    status("worker", "info", badge("keep-200")),
    wait(0.6),
    ...keep("put-kettle"),
    give("ok-kettle"),
    wait(1.2),
    // An error: Kai gets it, but the cache doesn't.
    ...ask("get-logo"),
    ...askShop("get-logo"),
    ...fromShop("err-500", "error"),
    status("worker", "warning", badge("skip-500")),
    wait(0.6),
    give("err-500", "error"),
    wait(1.2),
    // Kai's own account.
    ...ask("get-me"),
    ...askShop("get-me"),
    ...fromShop("ok-me"),
    status("worker", "warning", badge("skip-me")),
    wait(0.6),
    give("ok-me"),
    wait(0.8),
    work("cache-v1", 0.3),
    status("cache-v1", "info", badge("good-only")),
    wait(1.8),
  ];
}

function newVersion(): Beat[] {
  return [
    work("server", 0.5),
    status("server", "info", badge("v2-out")),
    wait(0.6),
    // The new worker fills a new cache…
    ...askShop("get-files"),
    ...fromShop("ok-files"),
    ...keep("put-files", "v2"),
    status("cache-v2", "info", badge("filling")),
    wait(0.4),
    // …while the old one still serves Kai.
    ...ask("get-app"),
    ...look("match-app", "hit"),
    status("cache-v1", "info", badge("in-use")),
    give("ok-app"),
    ...keep("put-files", "v2"),
    wait(1.2),
    work("worker", 0.6),
    status("worker", "info", badge("takes-over")),
    wait(0.6),
    hop("worker-v1", "delete-v1"),
    work("cache-v1", 0.4),
    status("cache-v1", "info", badge("deleted")),
    wait(0.6),
    ...ask("get-app-new"),
    ...look("match-app-new", "hit", "v2"),
    status("cache-v2", "info", badge("now-in-use")),
    give("ok-app-new"),
    wait(1.8),
  ];
}

/** Pictures arriving one after another, each one kept. */
const pictures = (count: number): Beat[] => {
  const beats: Beat[] = [];
  for (let n = 0; n < count; n += 1) {
    beats.push(
      rush("http-server", "ok-pic", true, "response"),
      rush("worker-http", "ok-pic", true, "response"),
      rush("worker-v1", "put-pic"),
      rush("page-worker", "ok-pic", true, "response"),
    );
  }
  return beats;
};

function fillsUp(): Beat[] {
  return [
    ...pictures(4),
    work("cache-v1", 0.4, { tone: "warning" }),
    status("cache-v1", "warning", badge("rising")),
    wait(1),
    ...pictures(3),
    work("cache-v1", 0.6, { tone: "error" }),
    status("cache-v1", "error", badge("full")),
    wait(2),
    // A limit: the pictures nobody has asked for lately go.
    work("worker", 0.4),
    status("worker", "info", badge("limit")),
    wait(0.6),
    hop("worker-v1", "delete-old"),
    work("cache-v1", 0.6),
    status("cache-v1", "info", badge("sixty")),
    wait(1.8),
  ];
}

// ----- Chapter 3: In a real app -------------------------------------------------------------------

function noShop(): Beat[] {
  return [
    wait(0.4),
    link("http-server", "broken"),
    work("server", 0.4, { tone: "error" }),
    status("server", "error", badge("unreachable")),
    wait(0.8),
    // What's in the cache still works.
    ...ask("get-app"),
    ...look("match-app", "hit"),
    status("cache-v1", "info", badge("app-hit")),
    give("ok-app"),
    wait(1),
    // What isn't can't be fetched.
    ...ask("get-mug"),
    ...look("match-mug", "none"),
    status("cache-v1", "warning", badge("mug-miss")),
    wait(0.6),
    hop("worker-http", "get-mug"),
    send("http-server", "request", { message: "get-mug", duration: 0.6, lost: true }),
    hop("worker-http", "failed", "error", true),
    wait(0.6),
    status("worker", "info", badge("stand-in")),
    ...look("match-blank", "hit"),
    give("ok-blank"),
    status("page", "info", badge("blank")),
    wait(1.8),
  ];
}

function whichFirst(): Beat[] {
  return [
    // Cache first.
    ...ask("get-app"),
    ...look("match-app", "hit"),
    status("cache-v1", "info", badge("from-cache")),
    give("ok-app"),
    wait(1.2),
    // Network first.
    ...ask("get-page"),
    ...askShop("get-page"),
    status("server", "info", badge("from-server")),
    ...fromShop("ok-page"),
    give("ok-page"),
    wait(1.2),
    // The HTTP cache, which needs no service worker.
    hop("page-worker", "get-font"),
    hop("worker-http", "get-font"),
    work("http", 0.4),
    status("http", "info", badge("year")),
    hop("worker-http", "ok-font", "response", true),
    give("ok-font"),
    wait(1.8),
  ];
}

// ----- Scenario: the error that stayed ------------------------------------------------------------

function oneBadMoment(): Beat[] {
  return [
    ...ask("get-logo"),
    ...look("match-logo", "none"),
    ...askShop("get-logo"),
    work("server", 0.4, { tone: "error" }),
    status("server", "error", badge("oops")),
    ...fromShop("err-500", "error"),
    ...keep("put-500"),
    status("cache-v1", "error", badge("error-kept")),
    give("err-500", "error"),
    wait(1.4),
    work("server", 0.4),
    status("server", "info", badge("fixed")),
    wait(1),
    // Kai never finds out.
    ...ask("get-logo"),
    ...look("match-logo", "hit-500"),
    give("err-500", "error"),
    work("page", 0.4, { tone: "error" }),
    status("page", "error", badge("no-logo")),
    wait(2),
  ];
}

function checkFirst(): Beat[] {
  return [
    ...ask("get-logo"),
    ...look("match-logo", "none"),
    ...askShop("get-logo"),
    ...fromShop("err-500", "error"),
    status("worker", "info", badge("not-kept")),
    wait(0.6),
    give("err-500", "error"),
    wait(1.2),
    // Next time, the shop is asked again.
    ...ask("get-logo"),
    ...look("match-logo", "none"),
    ...askShop("get-logo"),
    status("server", "info", badge("again-200")),
    ...fromShop("ok-logo"),
    ...keep("put-logo"),
    status("cache-v1", "info", badge("logo-kept")),
    give("ok-logo"),
    status("page", "info", badge("logo-back")),
    wait(1.8),
  ];
}

// ----- Scenario: half old, half new ---------------------------------------------------------------

function twoFiles(): Beat[] {
  return [
    work("server", 0.5),
    status("server", "info", badge("new-design")),
    wait(0.8),
    ...ask("get-style"),
    ...look("match-style", "hit-old"),
    status("cache-v1", "warning", badge("style-old")),
    give("ok-style-old"),
    wait(1),
    ...ask("get-checkout"),
    ...look("match-checkout", "none"),
    ...askShop("get-checkout"),
    ...fromShop("ok-checkout"),
    status("worker", "info", badge("checkout-new")),
    give("ok-checkout"),
    wait(0.6),
    work("page", 0.5, { tone: "error" }),
    status("page", "error", badge("broken")),
    wait(2),
  ];
}

function oneSet(): Beat[] {
  return [
    status("cache-v1", "info", badge("old-set")),
    wait(0.8),
    ...askShop("get-files"),
    ...fromShop("ok-files"),
    ...keep("put-files", "v2"),
    work("cache-v2", 0.4),
    status("cache-v2", "info", badge("new-set")),
    wait(1),
    work("worker", 0.5),
    status("worker", "info", badge("one-set")),
    wait(0.6),
    ...ask("get-style-hash"),
    ...look("match-style-hash", "hit", "v2"),
    give("ok-style-new"),
    ...ask("get-checkout-hash"),
    ...look("match-checkout-hash", "hit", "v2"),
    give("ok-checkout"),
    status("page", "info", badge("matches")),
    wait(1.8),
  ];
}

// ----- The module ----------------------------------------------------------------------------

const ALL = layout.components.map((c) => c.id);
const ONE_CACHE = ALL.filter((id) => id !== "cache-v2");

/** The same camera in every step: all six parts. */
const scene = (focus: string[], beats: Beat[]) => ({ focus, frame: ALL, beats });

export const cacheFirstStrategyModule: LearningModule = {
  id: "cache-first-strategy",
  layout,
  chapters: [{ id: "look-first" }, { id: "getting-right" }, { id: "real-app" }],
  steps: [
    { id: "check-cupboard", chapterId: "look-first", scene: scene(ONE_CACHE, checkCupboard()) },
    { id: "first-time", chapterId: "look-first", scene: scene(ONE_CACHE, firstTime()) },
    { id: "same-name", chapterId: "look-first", scene: scene(ONE_CACHE, sameName()) },
    { id: "what-to-keep", chapterId: "getting-right", scene: scene(ONE_CACHE, whatToKeep()) },
    { id: "new-version", chapterId: "getting-right", scene: scene(ALL, newVersion()) },
    { id: "fills-up", chapterId: "getting-right", scene: scene(ONE_CACHE, fillsUp()) },
    { id: "no-shop", chapterId: "real-app", scene: scene(ONE_CACHE, noShop()) },
    { id: "which-first", chapterId: "real-app", scene: scene(ONE_CACHE, whichFirst()) },
  ],
  scenarios: [
    {
      id: "error-stayed",
      branchesFromStepId: "what-to-keep",
      steps: [
        { id: "one-bad-moment", scene: scene(ONE_CACHE, oneBadMoment()) },
        { id: "check-first", scene: scene(ONE_CACHE, checkFirst()) },
      ],
    },
    {
      id: "half-half",
      branchesFromStepId: "new-version",
      steps: [
        { id: "two-files", scene: scene(ONE_CACHE, twoFiles()) },
        { id: "one-set", scene: scene(ALL, oneSet()) },
      ],
    },
  ],
};
