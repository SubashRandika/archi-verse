import type { Beat, FlowKind, SceneLayout } from "@/lib/scene-spec";
import { badge, send, status, wait, work } from "../beats";
import type { LearningModule } from "../types";

/**
 * Cache Expiration, the use-by sticker: scene layout, steps and scenarios. Source of truth for
 * the content: docs/modules/cache-expiration.md (approved 2026-12-11). The text lives in ./text
 * (server only). Playback compresses time.
 *
 * Kai's browser, the CDN, the App server and the Mug's copy run left to right along the middle;
 * the Kettle's copy is above right, the Toaster's below right, and the Products DB below left.
 * The three copies are keys in one Redis server, drawn apart so each can show its own clock.
 * The CDN only passes requests on until step 7.
 */

const layout: SceneLayout = {
  components: [
    {
      id: "kai",
      kind: "client",
      label: "Kai’s browser",
      role: "Client",
      labelPlacement: "below",
      position: [-8, 0, 8],
    },
    { id: "cdn", kind: "cache", label: "CDN", role: "Edge cache", position: [-4, 0, 4] },
    { id: "app", kind: "service", label: "App server", role: "Shop app", position: [1, 0, -1] },
    {
      id: "kettle",
      kind: "cache",
      label: "Kettle’s copy",
      role: "Shared cache",
      position: [-1, 0, -11],
    },
    {
      id: "mug",
      kind: "cache",
      label: "Mug’s copy",
      role: "Shared cache",
      position: [8.5, 0, -8.5],
    },
    {
      id: "toaster",
      kind: "cache",
      label: "Toaster’s copy",
      role: "Shared cache",
      labelPlacement: "below",
      position: [11, 0, -1],
    },
    {
      id: "db",
      kind: "database",
      label: "Products DB",
      role: "Database",
      labelPlacement: "below",
      position: [6, 0, 10],
    },
  ],
  connections: [
    { id: "kai-cdn", from: "kai", to: "cdn" },
    { id: "cdn-app", from: "cdn", to: "app" },
    { id: "app-kettle", from: "app", to: "kettle" },
    { id: "app-mug", from: "app", to: "mug" },
    { id: "app-toaster", from: "app", to: "toaster" },
    { id: "app-db", from: "app", to: "db" },
  ],
};

/** Travel time over one wire (compressed). */
const HOP = 0.45;

type Copy = "kettle" | "mug" | "toaster";

const COPIES: readonly Copy[] = ["kettle", "mug", "toaster"];

/** A message over one wire; `back` against the wire's direction. */
const hop = (connection: string, message: string, flow: FlowKind = "request", back = false) =>
  send(connection, flow, { message, duration: HOP, back });

/** A message that doesn't wait for the one before it to arrive. */
const rush = (connection: string, message: string, back = false, flow: FlowKind = "request") =>
  send(connection, flow, { message, duration: HOP, back, next: 0.12 });

/** Kai's page asks for a product; the CDN passes the request on to the app server. */
const ask = (message = "get-kettle"): Beat[] => [
  hop("kai-cdn", message),
  hop("cdn-app", message),
  work("app", 0.3),
];

/** The app server's answer goes back through the CDN to Kai. */
const reply = (message: string): Beat[] => [
  hop("cdn-app", message, "response", true),
  hop("kai-cdn", message, "response", true),
];

/** The app server looks for one copy; `answer` comes back. */
const look = (copy: Copy, question: string, answer: string): Beat[] => [
  hop(`app-${copy}`, question),
  work(copy, 0.2),
  hop(`app-${copy}`, answer, "response", true),
];

/** The app server reads from the database. */
const read = (sql = "read-42", row = "row-100"): Beat[] => [
  hop("app-db", sql),
  work("db", 0.4),
  hop("app-db", row, "response", true),
];

/** A copy's clock: how many seconds it has left. */
const left = (copy: Copy, seconds: number) => status(copy, "info", badge("left", seconds));

/** A copy's clock running down. */
const countdown = (copy: Copy, ...seconds: number[]): Beat[] =>
  seconds.flatMap((s) => [wait(0.4), left(copy, s)]);

/** A copy whose time is up, but which is still in memory. */
const expired = (copy: Copy) => status(copy, "warning", badge("expired"));

// ----- Chapter 1: How a use-by date works ---------------------------------------------------------

function aUseByDate(): Beat[] {
  return [
    ...ask(),
    ...look("kettle", "get-42", "nil"),
    ...read(),
    hop("app-kettle", "set-42"),
    left("kettle", 300),
    ...reply("ok-100"),
    ...countdown("kettle", 260, 220, 180),
    wait(0.6),
    // A second request: the copy answers.
    ...ask(),
    ...look("kettle", "get-42", "hit-42"),
    status("app", "info", badge("hit")),
    ...reply("ok-100"),
    wait(0.8),
    ...countdown("kettle", 120, 60, 1),
    wait(0.4),
    expired("kettle"),
    wait(1.2),
    // A third: its time is up, so it's read again.
    status("app", null),
    ...ask(),
    ...look("kettle", "get-42", "nil"),
    ...read(),
    status("db", "info", badge("read-again")),
    hop("app-kettle", "set-42"),
    status("kettle", "info", badge("new-300")),
    ...reply("ok-100"),
    wait(1.8),
  ];
}

function atZero(): Beat[] {
  return [
    left("kettle", 1),
    left("mug", 1),
    left("toaster", 1),
    wait(0.8),
    expired("kettle"),
    status("mug", "warning", badge("still-here")),
    status("toaster", "warning", badge("this-too")),
    wait(1.6),
    // Touched: Redis notices, and removes it.
    ...ask(),
    hop("app-kettle", "get-42"),
    work("kettle", 0.4),
    status("kettle", "info", badge("touched")),
    hop("app-kettle", "nil", "response", true),
    ...read(),
    ...reply("ok-100"),
    wait(1),
    // The sweep in the background tests a few keys at random.
    work("mug", 0.7),
    status("mug", "info", badge("swept")),
    wait(0.6),
    status("toaster", "warning", badge("not-yet")),
    wait(1.8),
  ];
}

function resets(): Beat[] {
  return [
    left("kettle", 120),
    left("mug", 120),
    left("toaster", 120),
    wait(1),
    hop("app-kettle", "set-42"),
    work("kettle", 0.4),
    status("kettle", "info", badge("set-ex")),
    wait(1.2),
    hop("app-mug", "hset-43"),
    work("mug", 0.4),
    status("mug", "info", badge("hset")),
    wait(1.2),
    hop("app-toaster", "set-44-plain"),
    work("toaster", 0.5, { tone: "error" }),
    status("toaster", "error", badge("no-use-by")),
    wait(2),
  ];
}

// ----- Chapter 2: Choosing a lifetime -------------------------------------------------------------

function howLong(): Beat[] {
  const reads: Beat[] = [];
  for (let n = 0; n < 4; n += 1) {
    reads.push(
      rush("kai-cdn", "get-kettle"),
      rush("cdn-app", "get-kettle"),
      rush("app-kettle", "get-42"),
      rush("app-mug", "get-43"),
      rush("app-toaster", "get-44"),
    );
  }
  return [
    ...reads,
    wait(0.4),
    status("kettle", "info", badge("ten-s")),
    wait(0.8),
    status("mug", "info", badge("one-min")),
    wait(0.8),
    status("toaster", "info", badge("one-h")),
    wait(1.8),
    // The sale: every copy is wrong until its time is up.
    work("db", 0.5),
    status("db", "info", badge("sale")),
    wait(0.8),
    status("kettle", "warning", badge("wrong-10s")),
    wait(0.6),
    status("mug", "warning", badge("wrong-1min")),
    wait(0.6),
    work("toaster", 0.4, { tone: "error" }),
    status("toaster", "error", badge("wrong-1h")),
    wait(2),
  ];
}

function storedOrUsed(): Beat[] {
  const beats: Beat[] = [
    status("kettle", "info", badge("fixed", 300)),
    status("mug", "info", badge("sliding")),
    left("toaster", 240),
    wait(1),
  ];
  for (const [kettle, toaster] of [
    [240, 180],
    [180, 120],
    [120, 60],
    [60, 0],
  ] as const) {
    beats.push(
      // Time passes for all three…
      status("kettle", "info", badge("fixed", kettle)),
      left("mug", 240),
      toaster > 0 ? left("toaster", toaster) : status("toaster", "info", badge("unused")),
      wait(0.5),
      // …and Kai reads two of them.
      rush("kai-cdn", "get-kettle"),
      hop("kai-cdn", "get-mug"),
      rush("cdn-app", "get-kettle"),
      hop("cdn-app", "get-mug"),
      rush("app-kettle", "get-42"),
      hop("app-mug", "getex-43"),
      status("mug", "info", badge("sliding")),
      wait(0.4),
    );
  }
  return [...beats, wait(1.4)];
}

function notAtOnce(): Beat[] {
  const swamp: Beat[] = [];
  for (let n = 0; n < 8; n += 1) swamp.push(rush("app-db", "read-any"));
  return [
    work("app", 0.4),
    rush("app-kettle", "set-42"),
    rush("app-mug", "set-43"),
    hop("app-toaster", "set-44"),
    ...COPIES.map((copy) => left(copy, 300)),
    wait(0.8),
    ...COPIES.map((copy) => left(copy, 200)),
    wait(0.4),
    ...COPIES.map((copy) => left(copy, 100)),
    wait(0.4),
    ...COPIES.map(expired),
    wait(0.8),
    ...swamp,
    work("db", 0.7, { tone: "error" }),
    status("db", "error", badge("flood")),
    wait(2),
    // A little randomness: each ends at its own time.
    status("db", null),
    work("app", 0.4),
    status("app", "info", badge("random")),
    rush("app-kettle", "set-42-random"),
    rush("app-mug", "set-43-random"),
    hop("app-toaster", "set-44-random"),
    left("kettle", 312),
    left("mug", 341),
    left("toaster", 327),
    wait(0.8),
    hop("app-db", "read-any"),
    wait(0.5),
    hop("app-db", "read-any"),
    status("db", "info", badge("copes")),
    wait(1.8),
  ];
}

// ----- Chapter 3: In a real system ----------------------------------------------------------------

function addUp(): Beat[] {
  return [
    ...read(),
    hop("app-kettle", "set-42"),
    left("kettle", 300),
    wait(0.5),
    work("db", 0.4),
    status("db", "info", badge("price-100-80")),
    wait(0.4),
    status("kettle", "warning", badge("old-300")),
    wait(1.4),
    // The CDN takes a copy, and starts its own clock.
    hop("cdn-app", "get-kettle"),
    ...look("kettle", "get-42", "hit-42"),
    hop("cdn-app", "ok-60", "response", true),
    status("cdn", "warning", badge("plus-60")),
    wait(1.4),
    // So does Kai's page.
    hop("kai-cdn", "get-kettle"),
    hop("kai-cdn", "ok-60", "response", true),
    work("kai", 0.4, { tone: "error" }),
    status("kai", "error", badge("seven-min")),
    wait(2.2),
    // Again, passing on the time left.
    status("cdn", null),
    status("kai", null),
    ...ask(),
    hop("app-kettle", "ttl-42"),
    hop("app-kettle", "ttl-12", "response", true),
    status("app", "info", badge("time-left")),
    wait(0.6),
    ...reply("ok-12"),
    status("kai", "info", badge("five-min")),
    wait(1.8),
  ];
}

function fullEarly(): Beat[] {
  return [
    status("kettle", "info", badge("reads-900")),
    wait(0.6),
    status("mug", "info", badge("reads-40")),
    wait(0.6),
    status("toaster", "info", badge("reads-1")),
    wait(1),
    work("app", 0.4, { tone: "warning" }),
    status("app", "warning", badge("full")),
    wait(1.4),
    // LRU: the one used longest ago makes room.
    hop("app-kettle", "set-45"),
    work("kettle", 0.5, { tone: "error" }),
    status("kettle", "error", badge("lru")),
    wait(2.2),
    // LFU: the one used least often.
    status("kettle", "info", badge("reads-900")),
    wait(0.6),
    hop("app-toaster", "set-45"),
    work("toaster", 0.5),
    status("toaster", "info", badge("lfu")),
    wait(1.8),
  ];
}

// ----- Scenario: the price that never changed -----------------------------------------------------

/** A read that starts the Kettle's clock again. */
const slidingRead = (): Beat[] => [
  ...ask(),
  ...look("kettle", "getex-42", "hit-42"),
  ...reply("ok-100"),
];

function everyRead(): Beat[] {
  return [
    left("kettle", 280),
    wait(0.4),
    ...slidingRead(),
    status("kettle", "info", badge("sliding")),
    wait(0.8),
    work("db", 0.5),
    status("db", "info", badge("price-80")),
    wait(0.6),
    left("kettle", 280),
    wait(0.3),
    ...slidingRead(),
    status("kettle", "info", badge("sliding")),
    wait(0.8),
    // A day later, it has never once run out.
    ...slidingRead(),
    work("kettle", 0.4, { tone: "error" }),
    status("kettle", "error", badge("day-later")),
    status("kai", "error", badge("sees-100")),
    wait(2),
  ];
}

function withAnEnd(): Beat[] {
  return [
    status("kettle", "info", badge("hour-most")),
    wait(0.6),
    ...slidingRead(),
    wait(0.8),
    status("kettle", "warning", badge("hour-up")),
    wait(1.4),
    ...ask(),
    ...look("kettle", "getex-42", "nil"),
    ...read("read-42", "row-80"),
    status("db", "info", badge("loads-80")),
    hop("app-kettle", "set-42-80"),
    status("kettle", "info", badge("hour-most")),
    ...reply("ok-80"),
    status("kai", "info", badge("sees-80")),
    wait(1.8),
  ];
}

// ----- Scenario: the product that isn't there -----------------------------------------------------

function everyMiss(): Beat[] {
  const crowd: Beat[] = [];
  for (let n = 0; n < 5; n += 1) {
    crowd.push(
      rush("kai-cdn", "get-mug"),
      rush("cdn-app", "get-mug"),
      rush("app-mug", "get-43"),
      rush("app-db", "read-43"),
    );
  }
  return [
    ...ask("get-mug"),
    ...look("mug", "get-43", "nil"),
    status("mug", "warning", badge("nothing")),
    ...read("read-43", "row-none"),
    ...reply("not-found"),
    status("kai", "info", badge("code-404")),
    wait(0.8),
    // And again, and again: the "no" was never stored.
    ...crowd,
    work("db", 0.7, { tone: "error" }),
    status("db", "error", badge("for-nothing")),
    wait(2),
  ];
}

function rememberNo(): Beat[] {
  const crowd: Beat[] = [];
  for (let n = 0; n < 4; n += 1) {
    crowd.push(
      rush("kai-cdn", "get-mug"),
      rush("cdn-app", "get-mug"),
      rush("app-mug", "get-43"),
      rush("app-mug", "hit-no", true, "response"),
    );
  }
  return [
    ...ask("get-mug"),
    ...look("mug", "get-43", "nil"),
    ...read("read-43", "row-none"),
    hop("app-mug", "set-no"),
    work("mug", 0.3),
    status("mug", "info", badge("no-mug")),
    ...reply("not-found"),
    wait(0.6),
    // Everyone after that is answered by the stored "no".
    ...crowd,
    wait(0.4),
    status("db", "info", badge("two-reads")),
    ...reply("not-found"),
    status("kai", "info", badge("quick-404")),
    wait(1.8),
  ];
}

// ----- The module ----------------------------------------------------------------------------

const ALL = layout.components.map((c) => c.id);
const KETTLE_PATH = ["kai", "cdn", "app", "kettle", "db"];
const MUG_PATH = ["kai", "cdn", "app", "mug", "db"];

/** The same camera in every step: all seven parts. */
const scene = (focus: string[], beats: Beat[]) => ({ focus, frame: ALL, beats });

export const cacheExpirationModule: LearningModule = {
  id: "cache-expiration",
  layout,
  chapters: [{ id: "how-it-works" }, { id: "choosing" }, { id: "real-system" }],
  steps: [
    { id: "use-by", chapterId: "how-it-works", scene: scene(KETTLE_PATH, aUseByDate()) },
    { id: "at-zero", chapterId: "how-it-works", scene: scene(ALL, atZero()) },
    {
      id: "resets",
      chapterId: "how-it-works",
      scene: scene(["app", "kettle", "mug", "toaster"], resets()),
    },
    { id: "how-long", chapterId: "choosing", scene: scene(ALL, howLong()) },
    {
      id: "stored-or-used",
      chapterId: "choosing",
      scene: scene(["kai", "cdn", "app", "kettle", "mug", "toaster"], storedOrUsed()),
    },
    {
      id: "not-at-once",
      chapterId: "choosing",
      scene: scene(["app", "kettle", "mug", "toaster", "db"], notAtOnce()),
    },
    { id: "add-up", chapterId: "real-system", scene: scene(KETTLE_PATH, addUp()) },
    {
      id: "full-early",
      chapterId: "real-system",
      scene: scene(["app", "kettle", "mug", "toaster"], fullEarly()),
    },
  ],
  scenarios: [
    {
      id: "never-changed",
      branchesFromStepId: "stored-or-used",
      steps: [
        { id: "every-read", scene: scene(KETTLE_PATH, everyRead()) },
        { id: "with-an-end", scene: scene(KETTLE_PATH, withAnEnd()) },
      ],
    },
    {
      id: "not-there",
      branchesFromStepId: "how-long",
      steps: [
        { id: "every-miss", scene: scene(MUG_PATH, everyMiss()) },
        { id: "remember-no", scene: scene(MUG_PATH, rememberNo()) },
      ],
    },
  ],
};
