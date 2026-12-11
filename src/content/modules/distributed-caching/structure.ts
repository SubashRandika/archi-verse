import type { Beat, FlowKind, SceneLayout } from "@/lib/scene-spec";
import { badge, link, send, status, wait, work } from "../beats";
import type { LearningModule } from "../types";

/**
 * Distributed Caching, a row of walk-in fridges: scene layout, steps and scenarios. Source of
 * truth for the content: docs/modules/distributed-caching.md (approved 2026-12-11). The text
 * lives in ./text (server only). Playback compresses time.
 *
 * Kai's browser on the left; the App server to its right, with the Products DB below it; the four
 * caches in an arc, A at the top and D at the bottom; Cache C's replica on the far right. Every
 * wire is always drawn and none of them cross. One app server stands for all of them: they all do
 * the same sum on a key, so they all pick the same cache. The keys land where Redis really puts
 * them: product:42 on Cache C, product:43 on B (on D after step 5), product:44 on A.
 */

const layout: SceneLayout = {
  components: [
    { id: "kai", kind: "client", label: "Kai’s browser", role: "Client", position: [-8, 0, 8] },
    { id: "app", kind: "service", label: "App server", role: "Shop app", position: [-3, 0, 3] },
    { id: "cache-a", kind: "cache", label: "Cache A", role: "Redis", position: [-5.5, 0, -9.5] },
    { id: "cache-b", kind: "cache", label: "Cache B", role: "Redis", position: [1.5, 0, -6.5] },
    {
      id: "cache-c",
      kind: "cache",
      label: "Cache C",
      role: "Redis",
      labelPlacement: "below",
      position: [6.5, 0, -1.5],
    },
    {
      id: "cache-d",
      kind: "cache",
      label: "Cache D",
      role: "Redis",
      labelPlacement: "below",
      position: [9.5, 0, 5.5],
    },
    { id: "replica", kind: "cache", label: "Cache C replica", role: "Redis", position: [9, 0, -9] },
    {
      id: "db",
      kind: "database",
      label: "Products DB",
      role: "Database",
      labelPlacement: "below",
      position: [4, 0, 10],
    },
  ],
  connections: [
    { id: "kai-app", from: "kai", to: "app" },
    { id: "app-cache-a", from: "app", to: "cache-a" },
    { id: "app-cache-b", from: "app", to: "cache-b" },
    { id: "app-cache-c", from: "app", to: "cache-c" },
    { id: "app-cache-d", from: "app", to: "cache-d" },
    { id: "app-replica", from: "app", to: "replica" },
    { id: "cache-c-replica", from: "cache-c", to: "replica" },
    { id: "app-db", from: "app", to: "db" },
  ],
};

/** Travel time over one wire (compressed). */
const HOP = 0.45;

type Cache = "cache-a" | "cache-b" | "cache-c" | "cache-d" | "replica";

/** A message over one wire; `back` against the wire's direction. */
const hop = (connection: string, message: string, flow: FlowKind = "request", back = false) =>
  send(connection, flow, { message, duration: HOP, back });

/** A message that doesn't wait for the one before it to arrive. */
const rush = (connection: string, message: string, back = false, flow: FlowKind = "request") =>
  send(connection, flow, { message, duration: HOP, back, next: 0.12 });

/** Kai's request reaches the app server. */
const ask = (message: string): Beat[] => [hop("kai-app", message), work("app", 0.3)];

/** The app server's answer reaches Kai. */
const reply = (message: string, flow: FlowKind = "response"): Beat[] => [
  hop("kai-app", message, flow, true),
];

/** The app server asks one cache server; `answer` comes back. */
const look = (cache: Cache, question: string, answer: string): Beat[] => [
  hop(`app-${cache}`, question),
  work(cache, 0.2),
  hop(`app-${cache}`, answer, "response", true),
];

/** The app server reads from the database. */
const query = (sql = "read-42", row = "row-42"): Beat[] => [
  hop("app-db", sql),
  work("db", 0.4),
  hop("app-db", row, "response", true),
];

/** Cache C dies: nothing reaches it any more. `hasReplica` also breaks the wire to its replica. */
const stopC = (shown: string, hasReplica: boolean): Beat[] => [
  work("cache-c", 0.5, { tone: "error" }),
  link("app-cache-c", "broken"),
  ...(hasReplica ? [link("cache-c-replica", "broken")] : []),
  status("cache-c", "down", badge(shown)),
];

// ----- Chapter 1: Splitting the fridge ------------------------------------------------------------

function notEnough(): Beat[] {
  const crowd: Beat[] = [];
  for (let n = 0; n < 5; n += 1) {
    crowd.push(rush("kai-app", "get-kettle"), rush("app-cache-a", "get-42"));
  }
  return [
    ...crowd,
    work("cache-a", 0.8, { tone: "warning" }),
    status("cache-a", "warning", badge("full-busy")),
    wait(1.4),
    // Two more servers: the keys are shared out.
    work("cache-a", 0.4),
    status("cache-a", "info", badge("third-a")),
    work("cache-b", 0.4),
    status("cache-b", "info", badge("third-b")),
    work("cache-c", 0.4),
    status("cache-c", "info", badge("third-c")),
    rush("app-cache-a", "get-44"),
    rush("app-cache-b", "get-43"),
    hop("app-cache-c", "get-42"),
    wait(1.8),
  ];
}

function whichOne(): Beat[] {
  return [
    ...ask("get-kettle"),
    status("app", "info", badge("hash-c")),
    wait(0.6),
    ...look("cache-c", "get-42", "hit-42"),
    status("cache-c", "info", badge("kettle-hit")),
    ...reply("ok-kettle"),
    wait(0.8),
    // Another key, another server: the same sum, a different answer.
    ...ask("get-toaster"),
    status("app", null),
    ...look("cache-a", "get-44", "hit-44"),
    status("cache-a", "info", badge("toaster-hit")),
    ...reply("ok-toaster"),
    wait(1.8),
  ];
}

function addingOne(): Beat[] {
  return [
    work("cache-d", 0.5),
    status("cache-d", "info", badge("new-empty")),
    wait(0.6),
    // hash % 4: most keys now point at a server that doesn't have them.
    work("app", 0.4, { tone: "warning" }),
    status("app", "warning", badge("mod-4")),
    ...look("cache-d", "get-42", "nil"),
    ...query(),
    ...look("cache-b", "get-44", "nil"),
    ...query("read-44", "row-44"),
    work("db", 0.6, { tone: "warning" }),
    status("db", "warning", badge("flood")),
    wait(1.4),
    // Consistent hashing: only a quarter moves.
    work("app", 0.4),
    status("app", "info", badge("better")),
    status("db", null),
    rush("app-cache-d", "set-key"),
    rush("app-cache-d", "set-key"),
    hop("app-cache-d", "set-key"),
    status("cache-d", "info", badge("takes")),
    wait(1.8),
  ];
}

// ----- Chapter 2: How Redis Cluster does it -------------------------------------------------------

function slots(): Beat[] {
  return [
    work("cache-a", 0.3),
    status("cache-a", "info", badge("slots-a")),
    work("cache-b", 0.3),
    status("cache-b", "info", badge("slots-b")),
    work("cache-c", 0.3),
    status("cache-c", "info", badge("slots-c")),
    wait(0.6),
    ...ask("get-kettle"),
    status("app", "info", badge("slot-42")),
    wait(0.8),
    ...look("cache-c", "get-42", "hit-42"),
    ...reply("ok-kettle"),
    wait(1.8),
  ];
}

function wrongOne(): Beat[] {
  return [
    work("cache-b", 0.4),
    work("cache-d", 0.4),
    status("cache-d", "info", badge("slot-moved")),
    wait(0.8),
    // The app server's map is old: it asks Cache B.
    ...ask("get-mug"),
    hop("app-cache-b", "get-43"),
    work("cache-b", 0.4, { tone: "warning" }),
    status("cache-b", "warning", badge("moved")),
    hop("app-cache-b", "moved-43", "response", true),
    work("app", 0.4),
    status("app", "info", badge("map")),
    wait(0.6),
    ...look("cache-d", "get-43", "hit-43"),
    status("cache-d", "info", badge("mug-hit")),
    ...reply("ok-mug"),
    wait(1.8),
  ];
}

function together(): Beat[] {
  return [
    ...ask("get-three"),
    status("app", "info", badge("mget")),
    // An MGET goes to the server of its first key.
    hop("app-cache-c", "mget-three"),
    work("cache-c", 0.4, { tone: "error" }),
    status("cache-c", "error", badge("crossslot")),
    hop("app-cache-c", "crossslot", "error", true),
    wait(1.4),
    // One GET each, side by side.
    work("app", 0.3),
    status("app", "info", badge("three-gets")),
    status("cache-c", null),
    rush("app-cache-c", "get-42"),
    rush("app-cache-d", "get-43"),
    hop("app-cache-a", "get-44"),
    work("cache-c", 0.2),
    rush("app-cache-c", "hit-42", true, "response"),
    rush("app-cache-d", "hit-43", true, "response"),
    hop("app-cache-a", "hit-44", "response", true),
    ...reply("ok-three"),
    wait(0.8),
    // Keys with the same tag share a slot.
    ...look("cache-d", "mget-tag", "hit-tag"),
    status("cache-d", "info", badge("tag")),
    wait(1.8),
  ];
}

// ----- Chapter 3: When a fridge breaks ------------------------------------------------------------

function spareCopy(): Beat[] {
  return [
    hop("cache-c-replica", "copy-42"),
    work("replica", 0.4),
    status("replica", "info", badge("copies")),
    wait(0.8),
    ...stopC("stopped", true),
    wait(0.8),
    work("cache-b", 0.3),
    work("cache-a", 0.3),
    status("cache-a", "info", badge("agreed")),
    wait(0.6),
    work("replica", 0.5),
    status("replica", "info", badge("in-charge")),
    wait(0.6),
    ...ask("get-kettle"),
    ...look("replica", "get-42", "hit-42"),
    ...reply("ok-kettle"),
    wait(1.8),
  ];
}

function stillLose(): Beat[] {
  return [
    ...ask("patch-price"),
    hop("app-db", "update-price"),
    work("db", 0.4),
    status("db", "info", badge("price-80")),
    hop("app-db", "updated", "response", true),
    hop("app-cache-c", "del-42"),
    work("cache-c", 0.2),
    status("cache-c", "info", badge("del-ok")),
    hop("app-cache-c", "del-1", "response", true),
    ...reply("ok-updated"),
    wait(0.8),
    // Cache C dies before it can tell its replica.
    ...stopC("stopped", true),
    wait(0.6),
    work("replica", 0.5, { tone: "warning" }),
    status("replica", "warning", badge("old-100")),
    ...ask("get-kettle"),
    ...look("replica", "get-42", "hit-42"),
    ...reply("ok-kettle"),
    status("kai", "warning", badge("until-ttl")),
    wait(1.8),
  ];
}

// ----- Scenario: the hot key ----------------------------------------------------------------------

function oneKeyRush(): Beat[] {
  const crowd: Beat[] = [];
  for (let n = 0; n < 7; n += 1) {
    crowd.push(rush("kai-app", "get-kettle"), rush("app-cache-c", "get-42"));
  }
  return [
    status("kai", "info", badge("on-tv")),
    wait(0.6),
    ...crowd,
    work("cache-c", 0.8, { tone: "error" }),
    status("cache-c", "error", badge("all-42")),
    status("cache-a", "info", badge("idle")),
    status("cache-b", "info", badge("idle")),
    status("cache-d", "info", badge("idle-too")),
    wait(2),
  ];
}

function shareRush(): Beat[] {
  const crowd: Beat[] = [];
  for (let n = 0; n < 5; n += 1) {
    crowd.push(rush("kai-app", "get-kettle"), rush("kai-app", "ok-kettle", true, "response"));
  }
  return [
    ...look("cache-c", "get-42", "hit-42"),
    work("app", 0.4),
    status("app", "info", badge("own-copy")),
    wait(0.4),
    // Answered from the app server's own memory: no trip to the caches.
    ...crowd,
    wait(0.5),
    work("cache-c", 0.2),
    status("cache-c", "info", badge("calm")),
    wait(0.6),
    ...look("replica", "get-42", "hit-42"),
    status("replica", "info", badge("reads-too")),
    wait(1.8),
  ];
}

// ----- Scenario: no spare fridge ------------------------------------------------------------------

function allStop(): Beat[] {
  return [
    ...stopC("stopped-none", false),
    wait(0.8),
    // Cache A still has the Toaster, but refuses.
    ...ask("get-toaster"),
    hop("app-cache-a", "get-44"),
    work("cache-a", 0.4, { tone: "error" }),
    status("cache-a", "error", badge("down-a")),
    hop("app-cache-a", "clusterdown", "error", true),
    hop("app-cache-b", "get-50"),
    work("cache-b", 0.4, { tone: "error" }),
    status("cache-b", "error", badge("down-b")),
    hop("app-cache-b", "clusterdown", "error", true),
    ...reply("err-500", "error"),
    status("kai", "error", badge("failed")),
    wait(2),
  ];
}

function keepGoing(): Beat[] {
  return [
    ...stopC("stopped", false),
    wait(0.6),
    ...ask("get-toaster"),
    ...look("cache-a", "get-44", "hit-44"),
    status("cache-a", "info", badge("answering")),
    ...look("cache-b", "get-50", "hit-50"),
    status("cache-b", "info", badge("here-too")),
    ...reply("ok-toaster"),
    wait(0.6),
    // The Kettle was on Cache C: the error counts as a miss.
    ...ask("get-kettle"),
    send("app-cache-c", "request", { message: "get-42", duration: HOP, lost: true }),
    ...query(),
    work("db", 0.4, { tone: "warning" }),
    status("db", "warning", badge("third-reads")),
    ...reply("ok-kettle"),
    status("kai", "info", badge("loads")),
    wait(1.8),
  ];
}

// ----- The module ----------------------------------------------------------------------------

const ALL = layout.components.map((c) => c.id);
const THREE = ["kai", "app", "cache-a", "cache-b", "cache-c"];

/** The same camera in every step: all eight parts. */
const scene = (focus: string[], beats: Beat[]) => ({ focus, frame: ALL, beats });

export const distributedCachingModule: LearningModule = {
  id: "distributed-caching",
  layout,
  chapters: [{ id: "splitting" }, { id: "redis-cluster" }, { id: "breaking" }],
  steps: [
    { id: "not-enough", chapterId: "splitting", scene: scene(THREE, notEnough()) },
    {
      id: "which-one",
      chapterId: "splitting",
      scene: scene(THREE, whichOne()),
    },
    {
      id: "adding-one",
      chapterId: "splitting",
      scene: scene(["app", "cache-a", "cache-b", "cache-c", "cache-d", "db"], addingOne()),
    },
    { id: "slots", chapterId: "redis-cluster", scene: scene(THREE, slots()) },
    {
      id: "wrong-one",
      chapterId: "redis-cluster",
      scene: scene(["kai", "app", "cache-b", "cache-d"], wrongOne()),
    },
    {
      id: "together",
      chapterId: "redis-cluster",
      scene: scene(["kai", "app", "cache-a", "cache-c", "cache-d"], together()),
    },
    {
      id: "spare-copy",
      chapterId: "breaking",
      scene: scene([...THREE, "replica"], spareCopy()),
    },
    {
      id: "still-lose",
      chapterId: "breaking",
      scene: scene(["kai", "app", "cache-c", "replica", "db"], stillLose()),
    },
  ],
  scenarios: [
    {
      id: "hot-key",
      branchesFromStepId: "slots",
      steps: [
        { id: "one-key-rush", scene: scene([...THREE, "cache-d"], oneKeyRush()) },
        {
          id: "share-rush",
          scene: scene(["kai", "app", "cache-c", "replica"], shareRush()),
        },
      ],
    },
    {
      id: "no-spare",
      branchesFromStepId: "spare-copy",
      steps: [
        { id: "all-stop", scene: scene(THREE, allStop()) },
        { id: "keep-going", scene: scene([...THREE, "db"], keepGoing()) },
      ],
    },
  ],
};
