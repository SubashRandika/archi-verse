import type { Beat, FlowKind, SceneLayout } from "@/lib/scene-spec";
import { badge, link, send, status, wait, work } from "../beats";
import type { LearningModule } from "../types";

/**
 * Network-First Strategy, fresh bread: scene layout, steps and scenarios. Source of truth for the
 * content: docs/modules/network-first-strategy.md (approved 2026-12-11). The text lives in ./text
 * (server only). Playback compresses time.
 *
 * The layout is the same as Cache-First Strategy's: Kai's page, the service worker, the HTTP cache
 * and the Shop server run left to right along the middle; shop-pages is above and shop-files
 * below, between the worker and the HTTP cache. A request to the Shop server passes through the
 * HTTP cache, as it really does. The wire to shop-files appears only when a step uses it.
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
      id: "pages",
      kind: "cache",
      label: "shop-pages",
      role: "Cache Storage",
      position: [-5.5, 0, -6.5],
    },
    {
      id: "files",
      kind: "cache",
      label: "shop-files",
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
    { id: "worker-pages", from: "worker", to: "pages" },
    { id: "worker-files", from: "worker", to: "files", hidden: true },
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
const rush = (connection: string, message: string) =>
  send(connection, "request", { message, duration: HOP, next: 0.12 });

/** Kai's page asks for something, and the service worker takes the request. */
const ask = (message: string): Beat[] => [hop("page-worker", message), work("worker", 0.3)];

/** The service worker answers Kai's page. */
const give = (message: string, flow: FlowKind = "response") =>
  hop("page-worker", message, flow, true);

/** The service worker looks in a cache; `answer` comes back. */
const look = (cache: "pages" | "files", question: string, answer: string): Beat[] => [
  hop(`worker-${cache}`, question),
  work(cache, 0.2),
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
const keep = (cache: "pages" | "files", message: string): Beat[] => [
  hop(`worker-${cache}`, message),
  work(cache, 0.2),
];

/** The network goes. */
const signalLost = (): Beat[] => [
  link("http-server", "broken"),
  work("server", 0.4, { tone: "error" }),
  status("server", "error", badge("unreachable")),
  wait(0.8),
];

/** The service worker asks the Shop server, and can't reach it. */
const failToAsk = (message: string): Beat[] => [
  hop("worker-http", message),
  send("http-server", "request", { message, duration: 0.6, lost: true }),
  hop("worker-http", "failed", "error", true),
];

/** The same beats with faster packets, for the scenarios: they have more trips to show. */
const quick = (beats: Beat[]): Beat[] =>
  beats.map((beat) =>
    beat.type === "packet" && beat.duration ? { ...beat, duration: beat.duration * 0.65 } : beat,
  );

// ----- Chapter 1: Ask the shop first --------------------------------------------------------------

function fresh(): Beat[] {
  return [
    work("page", 0.4),
    status("page", "info", badge("needs-deals")),
    wait(0.5),
    ...ask("get-deals"),
    status("worker", "info", badge("network-first")),
    wait(0.4),
    ...askShop("get-deals"),
    status("server", "info", badge("here-deals")),
    ...fromShop("ok-deals"),
    rush("worker-pages", "put-deals"),
    give("ok-deals"),
    work("pages", 0.3),
    status("pages", "info", badge("copy-kept")),
    status("page", "info", badge("got-deals")),
    wait(1.8),
  ];
}

function shopShut(): Beat[] {
  return [
    wait(0.4),
    ...signalLost(),
    ...ask("get-deals"),
    ...failToAsk("get-deals"),
    ...look("pages", "match-deals", "hit-deals"),
    status("pages", "info", badge("deals-hit")),
    give("ok-deals-copy"),
    status("page", "info", badge("saved")),
    wait(1.8),
    // A page that was never opened before.
    status("page", null),
    ...ask("get-returns"),
    ...failToAsk("get-returns"),
    ...look("pages", "match-returns", "none"),
    status("pages", "warning", badge("returns-miss")),
    wait(0.6),
    ...look("files", "match-offline", "hit"),
    status("files", "info", badge("offline-hit")),
    give("ok-offline"),
    status("page", "info", badge("sorry")),
    wait(1.8),
  ];
}

/** All the way to the Shop server and back, without stopping to look. */
const roundTrip = (): Beat[] => [
  send("page-worker", "request", { message: "get-deals", duration: 0.3 }),
  send("worker-http", "request", { message: "get-deals", duration: 0.3 }),
  send("http-server", "request", { message: "get-deals", duration: 0.3 }),
  work("server", 0.3),
  send("http-server", "response", { message: "ok-deals", duration: 0.3, back: true }),
  send("worker-http", "response", { message: "ok-deals", duration: 0.3, back: true }),
  send("page-worker", "response", { message: "ok-deals", duration: 0.3, back: true }),
];

function price(): Beat[] {
  return [
    wait(0.3),
    ...roundTrip(),
    status("pages", "warning", badge("unused")),
    wait(0.3),
    ...roundTrip(),
    wait(0.3),
    ...roundTrip(),
    status("server", "info", badge("asked-every")),
    status("page", "warning", badge("wait-300")),
    wait(1.4),
    // A file that goes cache-first.
    ...ask("get-app"),
    ...look("files", "match-app", "hit"),
    status("files", "info", badge("app-quick")),
    give("ok-app"),
    wait(1.8),
  ];
}

// ----- Chapter 2: Getting it right ----------------------------------------------------------------

function slow(): Beat[] {
  return [
    ...ask("get-deals"),
    hop("worker-http", "get-deals"),
    // The request creeps along, and nothing has failed.
    send("http-server", "request", { message: "get-deals", duration: 3.2, next: 0.6 }),
    status("server", "warning", badge("no-answer")),
    wait(0.8),
    status("page", "warning", badge("waiting")),
    wait(1.2),
    status("worker", "info", badge("limit")),
    wait(0.8),
    ...look("pages", "match-deals", "hit-deals"),
    give("ok-deals-copy"),
    status("page", "info", badge("saved")),
    wait(1),
    // The answer does come, in the end.
    work("server", 0.3),
    status("server", null),
    send("http-server", "response", { message: "ok-deals-new", duration: 1.2, back: true }),
    hop("worker-http", "ok-deals-new", "response", true),
    ...keep("pages", "put-deals"),
    status("pages", "info", badge("late-kept")),
    wait(1.8),
  ];
}

function badAnswer(): Beat[] {
  return [
    ...ask("get-deals"),
    ...askShop("get-deals"),
    work("server", 0.4, { tone: "error" }),
    status("server", "error", badge("broke")),
    ...fromShop("err-500", "error"),
    ...keep("pages", "put-500"),
    work("pages", 0.4, { tone: "error" }),
    status("pages", "error", badge("copy-lost")),
    give("err-500", "error"),
    status("page", "error", badge("error-page")),
    wait(2.2),
    // The same again, done properly.
    status("pages", null),
    status("page", null),
    wait(0.8),
    ...ask("get-deals"),
    ...askShop("get-deals"),
    ...fromShop("err-500", "error"),
    status("worker", "info", badge("use-copy")),
    wait(0.6),
    ...look("pages", "match-deals", "hit-deals"),
    status("pages", "info", badge("untouched")),
    give("ok-deals-copy"),
    status("page", "info", badge("saved")),
    wait(1.8),
  ];
}

function nearlyFresh(): Beat[] {
  return [
    work("server", 0.5),
    status("server", "info", badge("new-out")),
    wait(0.8),
    ...ask("get-deals"),
    hop("worker-http", "get-deals"),
    work("http", 0.4, { tone: "warning" }),
    status("http", "warning", badge("still-good")),
    wait(0.6),
    hop("worker-http", "ok-deals-old", "response", true),
    give("ok-deals-old"),
    status("page", "warning", badge("old-deals")),
    wait(2.2),
    // Next time, the answer is checked.
    status("page", null),
    status("http", null),
    ...ask("get-deals"),
    status("worker", "info", badge("check-first")),
    wait(0.6),
    hop("worker-http", "get-deals-check"),
    status("http", "info", badge("checking")),
    hop("http-server", "get-deals-check"),
    work("server", 0.3),
    ...fromShop("ok-deals-new"),
    give("ok-deals-new"),
    status("page", "info", badge("new-deals")),
    wait(1.8),
  ];
}

// ----- Chapter 3: In a real app -------------------------------------------------------------------

function howOld(): Beat[] {
  return [
    ...signalLost(),
    ...ask("get-deals"),
    ...failToAsk("get-deals"),
    ...look("pages", "match-deals", "hit-deals"),
    status("pages", "info", badge("saved-nine")),
    give("ok-deals-copy"),
    status("page", "warning", badge("from-nine")),
    wait(2),
    // The signal comes back, and the page asks again by itself.
    link("http-server", null),
    work("server", 0.4),
    status("server", "info", badge("back")),
    wait(0.8),
    ...ask("get-deals"),
    ...askShop("get-deals"),
    ...fromShop("ok-deals-new"),
    status("pages", null),
    rush("worker-pages", "put-deals"),
    give("ok-deals-new"),
    work("pages", 0.2),
    status("page", "info", badge("updated")),
    wait(1.8),
  ];
}

function whichRequests(): Beat[] {
  return [
    // Network first.
    ...ask("get-deals"),
    ...askShop("get-deals"),
    status("server", "info", badge("deals-here")),
    ...fromShop("ok-deals"),
    give("ok-deals"),
    wait(1.2),
    // Cache first.
    ...ask("get-app"),
    ...look("files", "match-app", "hit"),
    status("files", "info", badge("app-here")),
    give("ok-app"),
    wait(1.2),
    // Network only.
    ...ask("post-pay"),
    ...askShop("post-pay"),
    ...fromShop("ok-pay"),
    status("worker", "info", badge("pay-never")),
    give("ok-pay"),
    wait(1.8),
  ];
}

// ----- Scenario: the page without its code --------------------------------------------------------

function newPage(): Beat[] {
  return quick([
    work("server", 0.4),
    status("server", "info", badge("new-version")),
    wait(0.5),
    ...ask("get-deals"),
    ...askShop("get-deals"),
    ...fromShop("ok-page-new"),
    rush("worker-pages", "put-page-new"),
    give("ok-page-new"),
    status("pages", "info", badge("page-kept")),
    wait(0.6),
    // Its code isn't on the list.
    ...ask("get-app-new"),
    ...look("files", "match-app-new", "none"),
    status("files", "warning", badge("only-old")),
    ...askShop("get-app-new"),
    ...fromShop("ok-app-new"),
    status("worker", "warning", badge("app-not-kept")),
    give("ok-app-new"),
    wait(1.4),
    ...signalLost(),
    ...ask("get-deals"),
    ...failToAsk("get-deals"),
    ...look("pages", "match-deals", "hit"),
    give("ok-page-new"),
    ...ask("get-app-new"),
    ...failToAsk("get-app-new"),
    give("failed", "error"),
    work("page", 0.4, { tone: "error" }),
    status("page", "error", badge("no-code")),
    wait(2),
  ]);
}

function keepTogether(): Beat[] {
  return quick([
    ...ask("get-app-new"),
    ...look("files", "match-app-new", "none"),
    ...askShop("get-app-new"),
    ...fromShop("ok-app-new"),
    status("worker", "info", badge("keep-app")),
    wait(0.5),
    ...keep("files", "put-app-new"),
    status("files", "info", badge("app-kept")),
    give("ok-app-new"),
    wait(1),
    ...signalLost(),
    ...ask("get-deals"),
    ...failToAsk("get-deals"),
    ...look("pages", "match-deals", "hit"),
    give("ok-page-new"),
    ...ask("get-app-new"),
    ...look("files", "match-app-new", "hit"),
    give("ok-app-new"),
    status("page", "info", badge("page-code")),
    wait(1.8),
  ]);
}

// ----- Scenario: someone else's orders ------------------------------------------------------------

function miaSitsDown(): Beat[] {
  return quick([
    ...ask("get-orders"),
    ...askShop("get-orders"),
    ...fromShop("ok-orders"),
    rush("worker-pages", "put-orders"),
    give("ok-orders"),
    work("pages", 0.2),
    status("pages", "warning", badge("orders-kept")),
    wait(0.8),
    status("page", "info", badge("signs-out")),
    ...ask("post-logout"),
    ...askShop("post-logout"),
    ...fromShop("ok-logout"),
    give("ok-logout"),
    wait(1),
    ...signalLost(),
    // Mia borrows the laptop.
    status("page", null),
    ...ask("get-orders"),
    ...failToAsk("get-orders"),
    ...look("pages", "match-orders", "hit-orders"),
    give("ok-orders"),
    work("page", 0.4, { tone: "error" }),
    status("page", "error", badge("mia-sees")),
    wait(2),
  ]);
}

function clearUp(): Beat[] {
  return quick([
    status("page", "info", badge("signs-out")),
    wait(0.5),
    ...ask("post-logout"),
    status("worker", "info", badge("clear")),
    wait(0.4),
    hop("worker-pages", "delete-orders"),
    work("pages", 0.4),
    status("pages", "info", badge("orders-gone")),
    ...askShop("post-logout"),
    ...fromShop("ok-logout"),
    give("ok-logout"),
    wait(0.8),
    ...signalLost(),
    // Mia borrows the laptop.
    status("page", null),
    ...ask("get-orders"),
    ...failToAsk("get-orders"),
    ...look("pages", "match-orders", "none"),
    ...look("files", "match-offline", "hit"),
    status("files", "info", badge("offline-hit")),
    give("ok-offline"),
    status("page", "info", badge("sorry")),
    wait(1.8),
  ]);
}

// ----- The module ----------------------------------------------------------------------------

const ALL = layout.components.map((c) => c.id);
const NO_FILES = ALL.filter((id) => id !== "files");

/** The same camera in every step: all six parts. */
const scene = (focus: string[], beats: Beat[]) => ({ focus, frame: ALL, beats });

export const networkFirstStrategyModule: LearningModule = {
  id: "network-first-strategy",
  layout,
  chapters: [{ id: "ask-first" }, { id: "getting-right" }, { id: "real-app" }],
  steps: [
    { id: "fresh", chapterId: "ask-first", scene: scene(NO_FILES, fresh()) },
    { id: "shop-shut", chapterId: "ask-first", scene: scene(ALL, shopShut()) },
    { id: "price", chapterId: "ask-first", scene: scene(ALL, price()) },
    { id: "slow", chapterId: "getting-right", scene: scene(NO_FILES, slow()) },
    { id: "bad-answer", chapterId: "getting-right", scene: scene(NO_FILES, badAnswer()) },
    { id: "nearly-fresh", chapterId: "getting-right", scene: scene(NO_FILES, nearlyFresh()) },
    { id: "how-old", chapterId: "real-app", scene: scene(NO_FILES, howOld()) },
    { id: "which-requests", chapterId: "real-app", scene: scene(ALL, whichRequests()) },
  ],
  scenarios: [
    {
      id: "no-code",
      branchesFromStepId: "shop-shut",
      steps: [
        { id: "new-page", scene: scene(ALL, newPage()) },
        { id: "keep-together", scene: scene(ALL, keepTogether()) },
      ],
    },
    {
      id: "someone-elses",
      branchesFromStepId: "how-old",
      steps: [
        { id: "mia-sits-down", scene: scene(NO_FILES, miaSitsDown()) },
        { id: "clear-up", scene: scene(ALL, clearUp()) },
      ],
    },
  ],
};
