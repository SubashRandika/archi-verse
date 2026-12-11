import type { Beat, FlowKind, SceneLayout } from "@/lib/scene-spec";
import { badge, link, send, status, wait, work } from "../beats";
import type { LearningModule } from "../types";

/**
 * In-Memory Caching, the kitchen's walk-in fridge: scene layout, steps and scenarios. Source of
 * truth for the content: docs/modules/in-memory-caching.md (approved 2026-12-10). The text lives
 * in ./text (server only). Playback compresses time.
 *
 * The two browsers on the left; the Load balancer to their right; App server 1 above and App
 * server 2 below; the Shared cache between them, a little to the right; the Products DB further
 * out. The four app-to-store wires make a dart, so none of them cross, and the cache sits closer
 * to the apps than the database. Every wire is always drawn. Unlike Application Cache, the wire
 * to the cache is a network hop. The browsers have no wire to the cache.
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
      id: "app2",
      kind: "service",
      label: "App server 2",
      role: "Shop app",
      labelPlacement: "below",
      position: [2.5, 0, 2.5],
    },
    { id: "redis", kind: "cache", label: "Shared cache", role: "Redis", position: [3.5, 0, -3.5] },
    {
      id: "db",
      kind: "database",
      label: "Products DB",
      role: "Database",
      position: [9, 0, -9],
    },
  ],
  connections: [
    { id: "kai-lb", from: "kai", to: "lb" },
    { id: "mia-lb", from: "mia", to: "lb" },
    { id: "lb-app1", from: "lb", to: "app1" },
    { id: "lb-app2", from: "lb", to: "app2" },
    { id: "app1-redis", from: "app1", to: "redis" },
    { id: "app2-redis", from: "app2", to: "redis" },
    { id: "app1-db", from: "app1", to: "db" },
    { id: "app2-db", from: "app2", to: "db" },
  ],
};

/** Travel time over one wire (compressed). */
const HOP = 0.45;
/** The cache is closer than the database: a shorter trip, but still a trip. */
const TRIP = 0.35;

/** A message over one wire; `back` against the wire's direction. */
const hop = (connection: string, message: string, flow: FlowKind = "request", back = false) =>
  send(connection, flow, {
    message,
    duration: connection.endsWith("redis") ? TRIP : HOP,
    back,
  });

/** A message that doesn't wait for the one before it to arrive (a rush of traffic). */
const rush = (connection: string, message: string, back = false, flow: FlowKind = "request") =>
  send(connection, flow, { message, duration: HOP, back, next: 0.12 });

/** A request to a cache that never answers: it goes halfway, and is gone. */
const lost = (connection: string, message: string) =>
  send(connection, "request", { message, duration: TRIP, lost: true });

type User = "kai" | "mia";
type App = "app1" | "app2";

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

/** The app asks the shared cache; `answer` comes back (a hit, or nil). */
const look = (app: App, question: string, answer: string): Beat[] => [
  hop(`${app}-redis`, question),
  work("redis", 0.2),
  hop(`${app}-redis`, answer, "response", true),
];

/** The app reads from the database. */
const query = (app: App, row = "product-row", sql = "read-product"): Beat[] => [
  hop(`${app}-db`, sql),
  work("db", 0.4),
  hop(`${app}-db`, row, "response", true),
];

/** The app stores something in the shared cache. */
const store = (app: App, message = "redis-set"): Beat[] => [
  hop(`${app}-redis`, message),
  work("redis", 0.2),
];

// ----- Chapter 1: One fridge for everyone ---------------------------------------------------------

function sharedFridge(): Beat[] {
  return [
    hop("kai-lb", "get-page"),
    work("lb", 0.3),
    status("lb", "info", badge("turns")),
    hop("lb-app1", "get-page"),
    work("app1", 0.3),
    ...look("app1", "redis-ping", "redis-pong"),
    status("app1", "info", badge("uses-shared")),
    wait(0.4),
    ...ask("mia", "app2", "get-page"),
    ...look("app2", "redis-ping", "redis-pong"),
    status("app2", "info", badge("same-cache")),
    work("redis", 0.4),
    status("redis", "info", badge("one-copy")),
    status("db", "info", badge("real-data")),
    wait(1.8),
  ];
}

function overTheWire(): Beat[] {
  return [
    ...ask("kai", "app1", "get-page"),
    hop("app1-redis", "redis-get"),
    work("redis", 0.3, { tone: "warning" }),
    status("redis", "warning", badge("miss-42")),
    hop("app1-redis", "redis-nil", "response", true),
    ...query("app1"),
    status("db", "info", badge("query-50")),
    ...store("app1"),
    status("redis", "info", badge("set-ex")),
    ...reply("kai", "app1", "ok-page"),
    wait(0.8),
    // Mia lands on the other server, and the copy is already there.
    ...ask("mia", "app2", "get-page"),
    ...look("app2", "redis-get", "redis-hit"),
    status("app2", "info", badge("hit-from-app1")),
    ...reply("mia", "app2", "ok-page"),
    status("db", "info", badge("not-asked")),
    wait(1.8),
  ];
}

function stringsInOut(): Beat[] {
  return [
    work("app1", 0.4),
    status("app1", "info", badge("stringify")),
    ...store("app1", "redis-set-json"),
    status("redis", "info", badge("bytes")),
    wait(0.6),
    ...look("app2", "redis-get", "redis-json"),
    work("app2", 0.4, { tone: "warning" }),
    status("app2", "warning", badge("date-string")),
    wait(1.8),
  ];
}

// ----- Chapter 2: Fast, but not free --------------------------------------------------------------

function tripCost(): Beat[] {
  return [
    work("app1", 0.15),
    status("app1", "info", badge("in-process")),
    ...look("app1", "redis-get", "redis-hit"),
    status("redis", "info", badge("trip")),
    ...query("app1"),
    status("db", "info", badge("db-50")),
    wait(0.8),
    // Three keys, one at a time: three trips.
    ...look("app2", "redis-get", "redis-hit"),
    ...look("app2", "redis-get-43", "redis-hit-43"),
    ...look("app2", "redis-get-44", "redis-hit-44"),
    work("app2", 0.3, { tone: "warning" }),
    status("app2", "warning", badge("three-trips")),
    wait(0.6),
    // The same three keys together: one trip.
    ...look("app2", "redis-mget", "redis-mget-reply"),
    status("redis", "info", badge("mget")),
    wait(1.8),
  ];
}

function writeDelete(): Beat[] {
  return [
    ...ask("kai", "app1", "patch-price"),
    status("app1", "info", badge("price-change")),
    hop("app1-db", "update-price"),
    work("db", 0.4),
    status("db", "info", badge("price-80")),
    hop("app1-db", "updated", "response", true),
    ...look("app1", "redis-del", "redis-del-1"),
    status("redis", "info", badge("del-42")),
    ...reply("kai", "app1", "ok-updated"),
    wait(0.6),
    // Mia lands on App server 2: a miss, and the new price.
    ...ask("mia", "app2", "get-page"),
    ...look("app2", "redis-get", "redis-nil"),
    ...query("app2", "product-row-80"),
    ...store("app2", "redis-set-80"),
    status("app2", "info", badge("loads-80")),
    ...reply("mia", "app2", "ok-page-80"),
    status("mia", "info", badge("eighty-ok")),
    wait(1.8),
  ];
}

function memoryFull(): Beat[] {
  const searches: Beat[] = [];
  for (let n = 0; n < 4; n += 1) {
    searches.push(
      rush("kai-lb", "get-search"),
      rush("lb-app1", "get-search"),
      rush("app1-redis", "redis-set-search"),
    );
  }
  return [
    work("redis", 0.3),
    status("redis", "info", badge("maxmemory")),
    wait(0.6),
    ...searches,
    status("kai", "info", badge("searches")),
    work("redis", 0.6),
    status("redis", "info", badge("lru-goes")),
    wait(0.8),
    // An evicted search is simply loaded again.
    ...ask("kai", "app1", "get-search"),
    ...look("app1", "redis-get-search", "redis-nil"),
    ...query("app1", "search-rows", "read-search"),
    status("db", "info", badge("load-again")),
    ...store("app1", "redis-set-search"),
    ...reply("kai", "app1", "ok-search"),
    wait(1.8),
  ];
}

// ----- Chapter 3: Choosing and running it ---------------------------------------------------------

function redisOrMemcached(): Beat[] {
  return [
    ...look("app1", "redis-hset", "redis-hset-reply"),
    status("app1", "info", badge("hset")),
    ...look("app2", "redis-incr", "redis-incr-reply"),
    status("app2", "info", badge("incr")),
    work("redis", 0.4),
    status("redis", "info", badge("types")),
    wait(0.6),
    // A browser only ever reaches the load balancer.
    hop("kai-lb", "get-page"),
    work("lb", 0.3),
    status("kai", "info", badge("no-reach")),
    wait(1.8),
  ];
}

function goesAway(): Beat[] {
  return [
    work("redis", 0.8, { tone: "error" }),
    status("redis", "error", badge("restarted")),
    wait(0.6),
    ...ask("kai", "app1", "get-page"),
    ...look("app1", "redis-get", "redis-nil"),
    status("app1", "warning", badge("misses")),
    ...query("app1"),
    ...ask("mia", "app2", "get-page"),
    ...look("app2", "redis-get", "redis-nil"),
    ...query("app2"),
    work("db", 0.6, { tone: "warning" }),
    status("db", "warning", badge("every-read")),
    ...store("app1"),
    ...store("app2"),
    status("redis", "info", badge("refilled")),
    ...reply("kai", "app1", "ok-page"),
    ...reply("mia", "app2", "ok-page"),
    wait(1.8),
  ];
}

// ----- Scenario: the full fridge ------------------------------------------------------------------

function noRoom(): Beat[] {
  return [
    work("redis", 0.4, { tone: "warning" }),
    status("redis", "warning", badge("noeviction")),
    wait(0.6),
    ...ask("kai", "app1", "get-search"),
    ...query("app1", "search-rows", "read-search"),
    hop("app1-redis", "redis-set-search"),
    work("redis", 0.3, { tone: "error" }),
    hop("app1-redis", "redis-oom", "error", true),
    work("app1", 0.4, { tone: "error" }),
    status("app1", "error", badge("oom")),
    ...reply("kai", "app1", "err-500", "error"),
    status("kai", "error", badge("page-failed")),
    wait(0.6),
    // Reads still work.
    ...ask("mia", "app2", "get-page"),
    ...look("app2", "redis-get", "redis-hit"),
    status("app2", "info", badge("get-works")),
    ...reply("mia", "app2", "ok-page"),
    wait(1.8),
  ];
}

function makeRoom(): Beat[] {
  return [
    work("redis", 0.4),
    status("redis", "info", badge("room-made")),
    work("app1", 0.3),
    status("app1", "info", badge("log-go-on")),
    wait(0.6),
    ...ask("kai", "app1", "get-search"),
    ...query("app1", "search-rows", "read-search"),
    ...look("app1", "redis-set-search", "redis-ok"),
    ...reply("kai", "app1", "ok-search"),
    status("kai", "info", badge("page-loads")),
    wait(1.8),
  ];
}

// ----- Scenario: the cache went down --------------------------------------------------------------

const cacheDown = (): Beat[] => [
  link("app1-redis", "broken"),
  link("app2-redis", "broken"),
  status("redis", "down", badge("not-answering")),
];

function everyoneWaits(): Beat[] {
  return [
    ...cacheDown(),
    wait(0.6),
    ...ask("kai", "app1", "get-page"),
    lost("app1-redis", "redis-get"),
    work("app1", 1.2, { tone: "warning" }),
    status("app1", "warning", badge("waits-5s")),
    ...reply("kai", "app1", "err-timeout", "error"),
    status("kai", "error", badge("timed-out")),
    ...ask("mia", "app2", "get-page"),
    lost("app2-redis", "redis-get"),
    work("app2", 1.2, { tone: "warning" }),
    ...reply("mia", "app2", "err-timeout", "error"),
    status("mia", "error", badge("timed-out")),
    status("db", "info", badge("up-not-asked")),
    wait(1.8),
  ];
}

function shortWait(): Beat[] {
  return [
    ...cacheDown(),
    work("app1", 0.3),
    status("app1", "info", badge("short-wait")),
    wait(0.6),
    ...ask("kai", "app1", "get-page"),
    lost("app1-redis", "redis-get"),
    work("app1", 0.2),
    ...query("app1"),
    ...ask("mia", "app2", "get-page"),
    lost("app2-redis", "redis-get"),
    work("app2", 0.2),
    ...query("app2"),
    work("db", 0.5, { tone: "warning" }),
    status("db", "warning", badge("serving-all")),
    ...reply("kai", "app1", "ok-page"),
    status("kai", "info", badge("slower")),
    ...reply("mia", "app2", "ok-page"),
    wait(1.8),
  ];
}

// ----- The module ----------------------------------------------------------------------------

const ALL = layout.components.map((c) => c.id);
const APPS = ["app1", "app2", "redis"];

/** The same camera in every step: all seven parts. */
const scene = (focus: string[], beats: Beat[]) => ({ focus, frame: ALL, beats });

export const inMemoryCachingModule: LearningModule = {
  id: "in-memory-caching",
  layout,
  chapters: [{ id: "one-fridge" }, { id: "not-free" }, { id: "running-it" }],
  steps: [
    { id: "shared-fridge", chapterId: "one-fridge", scene: scene(ALL, sharedFridge()) },
    { id: "over-the-wire", chapterId: "one-fridge", scene: scene(ALL, overTheWire()) },
    { id: "strings-in-out", chapterId: "one-fridge", scene: scene(APPS, stringsInOut()) },
    { id: "trip-cost", chapterId: "not-free", scene: scene([...APPS, "db"], tripCost()) },
    { id: "write-delete", chapterId: "not-free", scene: scene(ALL, writeDelete()) },
    {
      id: "memory-full",
      chapterId: "not-free",
      scene: scene(["kai", "lb", "app1", "redis", "db"], memoryFull()),
    },
    {
      id: "redis-or-memcached",
      chapterId: "running-it",
      scene: scene(["kai", "lb", ...APPS], redisOrMemcached()),
    },
    { id: "goes-away", chapterId: "running-it", scene: scene(ALL, goesAway()) },
  ],
  scenarios: [
    {
      id: "full-fridge",
      branchesFromStepId: "memory-full",
      steps: [
        { id: "no-room", scene: scene(["kai", "mia", "lb", ...APPS, "db"], noRoom()) },
        { id: "make-room", scene: scene(["kai", "lb", "app1", "redis", "db"], makeRoom()) },
      ],
    },
    {
      id: "cache-down",
      branchesFromStepId: "goes-away",
      steps: [
        { id: "everyone-waits", scene: scene(ALL, everyoneWaits()) },
        { id: "short-wait", scene: scene(ALL, shortWait()) },
      ],
    },
  ],
};
