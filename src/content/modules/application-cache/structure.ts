import type { Beat, FlowKind, SceneLayout } from "@/lib/scene-spec";
import { badge, send, status, wait, work } from "../beats";
import type { LearningModule } from "../types";

/**
 * Application Cache, the cooks' own fridges: scene layout, steps and scenarios. Source of truth
 * for the content: docs/modules/application-cache.md (approved 2026-12-09). The text lives in
 * ./text (server only). Playback compresses time.
 *
 * The two browsers on the left; the Load balancer to their right; App server 1 above and App
 * server 2 below, each with its own cache further out; the Products DB on the far right. Every
 * wire is always drawn. An app server's cache is memory in the same process: the wire to it is
 * not a network hop. On a hit, a packet goes app → its cache and back, and the database stays
 * dark.
 */

const layout: SceneLayout = {
  components: [
    { id: "kai", kind: "client", label: "Kai’s browser", role: "Client", position: [-10, 0, 6] },
    {
      id: "mia",
      kind: "client",
      label: "Mia’s browser",
      role: "Client",
      labelPlacement: "below",
      position: [-6, 0, 10],
    },
    {
      id: "lb",
      kind: "gateway",
      label: "Load balancer",
      role: "Load balancer",
      position: [-4, 0, 4],
    },
    {
      id: "app1",
      kind: "service",
      label: "App server 1",
      role: "Shop app",
      position: [-2.5, 0, -2.5],
    },
    {
      id: "cache1",
      kind: "cache",
      label: "App 1 cache",
      role: "In-process",
      position: [-2.5, 0, -8.5],
    },
    {
      id: "app2",
      kind: "service",
      label: "App server 2",
      role: "Shop app",
      labelPlacement: "below",
      position: [2.5, 0, 2.5],
    },
    {
      id: "cache2",
      kind: "cache",
      label: "App 2 cache",
      role: "In-process",
      labelPlacement: "below",
      position: [8.5, 0, 2.5],
    },
    {
      id: "db",
      kind: "database",
      label: "Products DB",
      role: "Database",
      position: [5.5, 0, -5.5],
    },
  ],
  connections: [
    { id: "kai-lb", from: "kai", to: "lb" },
    { id: "mia-lb", from: "mia", to: "lb" },
    { id: "lb-app1", from: "lb", to: "app1" },
    { id: "lb-app2", from: "lb", to: "app2" },
    { id: "app1-cache1", from: "app1", to: "cache1" },
    { id: "app2-cache2", from: "app2", to: "cache2" },
    { id: "app1-db", from: "app1", to: "db" },
    { id: "app2-db", from: "app2", to: "db" },
  ],
};

/** Travel time over one wire (compressed). */
const HOP = 0.45;
/** A look into the app's own memory is quicker than a trip over the network. */
const MEMORY = 0.3;

/** A message over one wire; `back` against the wire's direction. */
const hop = (connection: string, message: string, flow: FlowKind = "request", back = false) =>
  send(connection, flow, {
    message,
    duration: connection.includes("cache") ? MEMORY : HOP,
    back,
  });

/** A message that doesn't wait for the one before it to arrive (a rush of traffic). */
const rush = (connection: string, message: string, back = false, flow: FlowKind = "request") =>
  send(connection, flow, { message, duration: HOP, back, next: 0.12 });

type User = "kai" | "mia";
type App = "app1" | "app2";

const cacheOf = (app: App) => (app === "app1" ? "cache1" : "cache2");

/** A browser's request, through the load balancer, to an app server. */
const ask = (user: User, app: App, message: string): Beat[] => [
  hop(`${user}-lb`, message),
  hop(`lb-${app}`, message),
  work(app, 0.3),
];

/** The app server's answer, back through the load balancer to the browser. */
const reply = (user: User, app: App, message: string, flow: FlowKind = "response"): Beat[] => [
  hop(`lb-${app}`, message, flow, true),
  hop(`${user}-lb`, message, flow, true),
];

/** The app looks in its own cache; `answer` comes back (a hit, or "not there"). */
const look = (app: App, question: string, answer: string, flow: FlowKind = "response"): Beat[] => [
  hop(`${app}-${cacheOf(app)}`, question),
  work(cacheOf(app), 0.2),
  hop(`${app}-${cacheOf(app)}`, answer, flow, true),
];

/** The app reads the product from the database. */
const query = (app: App, row = "product-row", sql = "read-product"): Beat[] => [
  hop(`${app}-db`, sql),
  work("db", 0.4),
  hop(`${app}-db`, row, "response", true),
];

/** The app keeps a copy in its cache. */
const keep = (app: App, message = "cache-set"): Beat[] => [
  hop(`${app}-${cacheOf(app)}`, message),
  work(cacheOf(app), 0.2),
];

// ----- Chapter 1: Inside your app -----------------------------------------------------------------

function sameWorkTwice(): Beat[] {
  return [
    hop("kai-lb", "get-page"),
    work("lb", 0.3),
    status("lb", "info", badge("turns")),
    hop("lb-app1", "get-page"),
    work("app1", 0.3),
    status("app1", "info", badge("reads-42")),
    hop("app1-db", "read-product"),
    work("db", 0.5),
    status("db", "info", badge("query-50")),
    hop("app1-db", "product-row", "response", true),
    ...reply("kai", "app1", "ok-page"),
    wait(0.6),
    // Mia asks for the same page: the other app server runs the same query.
    ...ask("mia", "app2", "get-page"),
    status("app2", "info", badge("same-query")),
    ...query("app2"),
    ...reply("mia", "app2", "ok-page"),
    status("cache1", "info", badge("not-used")),
    status("cache2", "info", badge("not-used")),
    wait(1.8),
  ];
}

function lookThenLoad(): Beat[] {
  return [
    work("lb", 0.3),
    status("lb", "info", badge("both-app1")),
    ...ask("kai", "app1", "get-page"),
    hop("app1-cache1", "cache-get"),
    work("cache1", 0.2),
    status("cache1", "info", badge("miss-42")),
    hop("app1-cache1", "cache-miss", "response", true),
    ...query("app1"),
    status("db", "info", badge("one-query")),
    ...keep("app1"),
    status("cache1", "info", badge("stored-42")),
    ...reply("kai", "app1", "ok-page"),
    wait(0.8),
    // Mia: answered from App server 1's memory.
    ...ask("mia", "app1", "get-page"),
    ...look("app1", "cache-get", "cache-hit"),
    status("cache1", "info", badge("hit-0ms")),
    ...reply("mia", "app1", "ok-page"),
    status("db", "info", badge("not-asked")),
    wait(1.8),
  ];
}

function memoization(): Beat[] {
  return [
    work("app1", 0.3),
    status("app1", "info", badge("ptax")),
    ...look("app1", "memo-lookup", "memo-miss"),
    work("app1", 0.5),
    ...keep("app1", "memo-store"),
    wait(0.4),
    ...look("app1", "memo-lookup", "memo-hit"),
    ...look("app1", "memo-lookup-15", "memo-miss"),
    work("app1", 0.5),
    ...keep("app1", "memo-store-15"),
    status("cache1", "info", badge("three-two")),
    wait(1),
    // The same fields in a new object: a different key.
    hop("app1-cache1", "memo-object"),
    work("cache1", 0.3, { tone: "warning" }),
    status("cache1", "warning", badge("new-object-miss")),
    hop("app1-cache1", "memo-miss", "response", true),
    wait(1.8),
  ];
}

// ----- Chapter 2: Keeping it right ----------------------------------------------------------------

function lifetimesLimits(): Beat[] {
  const searches: Beat[] = [];
  for (let n = 0; n < 4; n += 1) {
    searches.push(
      rush("kai-lb", "get-search"),
      rush("lb-app1", "get-search"),
      rush("app1-cache1", "cache-set-search"),
    );
  }
  const unbounded: Beat[] = [];
  for (let n = 0; n < 4; n += 1) {
    unbounded.push(
      rush("mia-lb", "get-search"),
      rush("lb-app2", "get-search"),
      rush("app2-cache2", "map-set-search"),
    );
  }
  return [
    work("cache1", 0.3),
    status("cache1", "info", badge("max-ttl")),
    wait(0.6),
    ...searches,
    status("kai", "info", badge("searches")),
    work("cache1", 0.5),
    status("cache1", "info", badge("full-least-used")),
    wait(0.8),
    // App server 2 still uses a plain Map with no limit.
    ...unbounded,
    work("cache2", 0.8, { tone: "warning" }),
    status("cache2", "warning", badge("no-limit")),
    wait(1.8),
  ];
}

function changingData(): Beat[] {
  return [
    ...ask("kai", "app1", "patch-price"),
    status("app1", "info", badge("price-change")),
    hop("app1-db", "update-price"),
    work("db", 0.4),
    status("db", "info", badge("price-80")),
    hop("app1-db", "updated", "response", true),
    ...keep("app1", "cache-delete"),
    status("cache1", "info", badge("deleted-42")),
    ...reply("kai", "app1", "ok-updated"),
    wait(0.6),
    // Kai's next look loads the new price.
    ...ask("kai", "app1", "get-page"),
    ...look("app1", "cache-get", "cache-miss"),
    ...query("app1", "product-row-80"),
    ...keep("app1"),
    ...reply("kai", "app1", "ok-page-80"),
    status("kai", "info", badge("eighty-ok")),
    wait(0.6),
    // Mia lands on App server 2, which still has the old copy.
    ...ask("mia", "app2", "get-page"),
    hop("app2-cache2", "cache-get"),
    work("cache2", 0.3, { tone: "warning" }),
    status("cache2", "warning", badge("still-100")),
    hop("app2-cache2", "cache-hit-100", "response", true),
    ...reply("mia", "app2", "ok-page-100"),
    status("mia", "warning", badge("sees-100")),
    wait(1.8),
  ];
}

function copyPerServer(): Beat[] {
  return [
    status("cache1", "info", badge("eighty-fresh")),
    work("cache2", 0.4, { tone: "warning" }),
    status("cache2", "warning", badge("until-ttl")),
    wait(1),
    // A message to every server (over pub/sub, not drawn): each deletes its own copy.
    work("app1", 0.4),
    status("app1", "info", badge("delete-both")),
    work("app2", 0.4),
    hop("app1-cache1", "cache-delete"),
    hop("app2-cache2", "cache-delete"),
    work("cache2", 0.3),
    status("cache2", "info", badge("deleted-too")),
    wait(0.6),
    // Mia now gets the new price.
    ...ask("mia", "app2", "get-page"),
    ...look("app2", "cache-get", "cache-miss"),
    ...query("app2", "product-row-80"),
    ...keep("app2"),
    ...reply("mia", "app2", "ok-page-80"),
    status("mia", "info", badge("eighty-ok")),
    wait(1.8),
  ];
}

// ----- Chapter 3: Using it well -------------------------------------------------------------------

function whatNotToCache(): Beat[] {
  return [
    ...ask("kai", "app1", "get-cart"),
    hop("app1-cache1", "set-cart-bad"),
    work("cache1", 0.3, { tone: "warning" }),
    status("cache1", "warning", badge("key-cart-bad")),
    ...reply("kai", "app1", "ok-cart-kai"),
    // Mia asks for her cart, and gets Kai's.
    ...ask("mia", "app1", "get-cart-mia"),
    hop("app1-cache1", "get-cart-bad"),
    work("cache1", 0.3, { tone: "error" }),
    hop("app1-cache1", "cart-kai", "error", true),
    ...reply("mia", "app1", "ok-cart-wrong", "error"),
    status("mia", "error", badge("kais-cart")),
    wait(1),
    // With the user in the key, each gets their own.
    ...keep("app1", "set-cart-kai"),
    status("cache1", "info", badge("key-cart-kai")),
    ...ask("mia", "app1", "get-cart-mia"),
    ...look("app1", "get-cart-mia-key", "cache-miss"),
    ...reply("mia", "app1", "ok-cart-mia"),
    status("mia", "info", badge("own-cart")),
    wait(0.6),
    // At checkout, the real price.
    ...ask("kai", "app1", "post-checkout"),
    ...query("app1", "price-80", "read-price"),
    status("db", "info", badge("checkout-db")),
    ...reply("kai", "app1", "ok-checkout"),
    wait(1.8),
  ];
}

function oneRequest(): Beat[] {
  return [
    ...ask("kai", "app1", "get-page"),
    status("app1", "info", badge("three-parts")),
    ...look("app1", "rcache-call", "cache-miss"),
    ...query("app1"),
    status("db", "info", badge("one-query")),
    ...look("app1", "rcache-call", "rcache-hit"),
    ...look("app1", "rcache-call", "rcache-hit"),
    status("cache1", "info", badge("one-lookup")),
    ...reply("kai", "app1", "ok-page"),
    wait(0.8),
    // The next request starts with an empty cache.
    ...ask("mia", "app1", "get-page"),
    work("cache1", 0.3),
    status("cache1", "info", badge("new-request")),
    ...look("app1", "rcache-call", "cache-miss"),
    ...query("app1"),
    ...reply("mia", "app1", "ok-page"),
    wait(1.8),
  ];
}

// ----- Scenarios -------------------------------------------------------------------------------

function oneChange(): Beat[] {
  return [
    ...ask("kai", "app1", "get-page-vip"),
    ...look("app1", "cache-get", "cache-ref"),
    work("app1", 0.4, { tone: "warning" }),
    status("app1", "warning", badge("vip-x08")),
    hop("app1-cache1", "mutate", "error"),
    work("cache1", 0.3, { tone: "warning" }),
    status("cache1", "warning", badge("cached-now-80")),
    ...reply("kai", "app1", "ok-page-vip"),
    wait(0.8),
    // Mia isn't a VIP, but gets the changed object.
    ...ask("mia", "app1", "get-page"),
    hop("app1-cache1", "cache-get"),
    work("cache1", 0.25, { tone: "error" }),
    hop("app1-cache1", "cache-hit-80", "error", true),
    ...reply("mia", "app1", "ok-page-80", "error"),
    status("mia", "error", badge("eighty-not-100")),
    wait(2),
  ];
}

function copiesOrFreeze(): Beat[] {
  return [
    work("cache1", 0.3),
    status("cache1", "info", badge("copy-read")),
    wait(0.6),
    ...ask("kai", "app1", "get-page-vip"),
    ...look("app1", "cache-get", "cache-copy"),
    work("app1", 0.3),
    ...reply("kai", "app1", "ok-page-vip"),
    status("kai", "info", badge("vip-80")),
    wait(0.6),
    ...ask("mia", "app1", "get-page"),
    ...look("app1", "cache-get", "cache-copy"),
    ...reply("mia", "app1", "ok-page-100"),
    status("mia", "info", badge("hundred-ok")),
    wait(1.8),
  ];
}

function fiftyLoads(): Beat[] {
  const burst: Beat[] = [];
  for (let n = 1; n <= 5; n += 1) {
    burst.push(
      rush(n % 2 === 1 ? "kai-lb" : "mia-lb", "get-page"),
      rush("lb-app1", "get-page"),
      rush("app1-cache1", "cache-get"),
      status("cache1", "warning", badge("miss-count", n * 10)),
      rush("app1-db", "read-product"),
    );
  }
  return [
    ...burst,
    work("db", 1, { tone: "warning" }),
    status("db", "warning", badge("fifty-queries")),
    hop("app1-db", "product-row", "response", true),
    ...reply("kai", "app1", "ok-page-slow"),
    status("kai", "warning", badge("slow-db")),
    wait(2),
  ];
}

function waitSameLoad(): Beat[] {
  const burst: Beat[] = [];
  for (let n = 1; n <= 4; n += 1) {
    burst.push(
      rush(n % 2 === 1 ? "kai-lb" : "mia-lb", "get-page"),
      rush("lb-app1", "get-page"),
      rush("app1-cache1", "load-shared"),
    );
  }
  return [
    work("app1", 0.3),
    status("app1", "info", badge("share-pending")),
    wait(0.6),
    ...burst,
    ...query("app1"),
    status("db", "info", badge("one-query")),
    hop("app1-cache1", "load-done"),
    status("cache1", "info", badge("one-load-fifty")),
    rush("lb-app1", "ok-page", true, "response"),
    rush("kai-lb", "ok-page", true, "response"),
    rush("mia-lb", "ok-page", true, "response"),
    wait(1.8),
  ];
}

// ----- The module ----------------------------------------------------------------------------

const ALL = layout.components.map((c) => c.id);
const APP1 = ["kai", "mia", "lb", "app1", "cache1", "db"];

/** The same camera in every step: all eight parts. */
const scene = (focus: string[], beats: Beat[]) => ({ focus, frame: ALL, beats });

export const applicationCacheModule: LearningModule = {
  id: "application-cache",
  layout,
  chapters: [{ id: "inside" }, { id: "keeping-right" }, { id: "using-well" }],
  steps: [
    {
      id: "same-work-twice",
      chapterId: "inside",
      scene: scene(["kai", "mia", "lb", "app1", "app2", "db"], sameWorkTwice()),
    },
    { id: "look-then-load", chapterId: "inside", scene: scene(APP1, lookThenLoad()) },
    { id: "memoization", chapterId: "inside", scene: scene(["app1", "cache1"], memoization()) },
    {
      id: "lifetimes-limits",
      chapterId: "keeping-right",
      scene: scene(["kai", "mia", "lb", "app1", "cache1", "app2", "cache2"], lifetimesLimits()),
    },
    { id: "changing-data", chapterId: "keeping-right", scene: scene(ALL, changingData()) },
    { id: "copy-per-server", chapterId: "keeping-right", scene: scene(ALL, copyPerServer()) },
    { id: "what-not-to-cache", chapterId: "using-well", scene: scene(APP1, whatNotToCache()) },
    { id: "one-request", chapterId: "using-well", scene: scene(APP1, oneRequest()) },
  ],
  scenarios: [
    {
      id: "shared-object",
      branchesFromStepId: "look-then-load",
      steps: [
        { id: "one-change", scene: scene(APP1, oneChange()) },
        { id: "copies-or-freeze", scene: scene(APP1, copiesOrFreeze()) },
      ],
    },
    {
      id: "many-misses",
      branchesFromStepId: "lifetimes-limits",
      steps: [
        { id: "fifty-loads", scene: scene(APP1, fiftyLoads()) },
        { id: "wait-same-load", scene: scene(APP1, waitSameLoad()) },
      ],
    },
  ],
};
