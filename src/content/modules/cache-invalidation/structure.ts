import type { Beat, FlowKind, SceneLayout } from "@/lib/scene-spec";
import { badge, send, status, wait, work } from "../beats";
import type { LearningModule } from "../types";

/**
 * Cache Invalidation, the price change: scene layout, steps and scenarios. Source of truth for
 * the content: docs/modules/cache-invalidation.md (approved 2026-12-11). The text lives in
 * ./text (server only). Playback compresses time.
 *
 * The main path runs left to right along the middle: Kai's browser, CDN, App server, Products DB.
 * The Query cache is above Kai's browser (it's memory inside the page, not a network hop), the
 * Shared cache above the App server, and the Shop manager below it. Every wire is always drawn
 * and none of them cross. The wire from the Shop manager straight to the database carries
 * something only in "The back door".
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
    { id: "page", kind: "cache", label: "Query cache", role: "In the page", position: [-14, 0, 1] },
    { id: "cdn", kind: "cache", label: "CDN", role: "Edge cache", position: [-3, 0, 3] },
    { id: "app", kind: "service", label: "App server", role: "Shop app", position: [2, 0, -2] },
    {
      id: "shared",
      kind: "cache",
      label: "Shared cache",
      role: "Redis",
      position: [-0.5, 0, -11.5],
    },
    { id: "db", kind: "database", label: "Products DB", role: "Database", position: [8, 0, -8] },
    {
      id: "boss",
      kind: "client",
      label: "Shop manager",
      role: "Admin page",
      labelPlacement: "below",
      position: [9, 0, 5],
    },
  ],
  connections: [
    { id: "kai-page", from: "kai", to: "page" },
    { id: "kai-cdn", from: "kai", to: "cdn" },
    { id: "cdn-app", from: "cdn", to: "app" },
    { id: "app-shared", from: "app", to: "shared" },
    { id: "app-db", from: "app", to: "db" },
    { id: "boss-app", from: "boss", to: "app" },
    { id: "boss-db", from: "boss", to: "db" },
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

/** Kai's page asks for the Kettle, and the request goes through the CDN to the app server. */
const ask = (message = "get-42"): Beat[] => [
  hop("kai-cdn", message),
  hop("cdn-app", message),
  work("app", 0.3),
];

/** The app server's answer goes back through the CDN to Kai. */
const reply = (message: string): Beat[] => [
  hop("cdn-app", message, "response", true),
  hop("kai-cdn", message, "response", true),
];

/** The app server looks in the shared cache; `answer` comes back. */
const look = (answer: string): Beat[] => [
  hop("app-shared", "get-key"),
  work("shared", 0.2),
  hop("app-shared", answer, "response", true),
];

/** The app server reads the Kettle from the database. */
const read = (row: string): Beat[] => [
  hop("app-db", "read-42"),
  work("db", 0.4),
  hop("app-db", row, "response", true),
];

/** The app server writes to the database; `shown` is the database's badge afterwards. */
const save = (message: string, shown?: string): Beat[] => [
  hop("app-db", message),
  work("db", 0.4),
  ...(shown ? [status("db", "info", badge(shown))] : []),
];

/** The shop manager changes the price, and the app server saves it. */
const change = (patch: string, update: string, shown?: string): Beat[] => [
  hop("boss-app", patch),
  work("app", 0.3),
  ...save(update, shown),
];

/** The app server deletes the shared cache's copy. */
const clearShared = (): Beat[] => [hop("app-shared", "del-42"), work("shared", 0.2)];

/** The app server purges the CDN's copies. */
const purgeCdn = (): Beat[] => [hop("cdn-app", "purge-42", "request", true), work("cdn", 0.2)];

// ----- Chapter 1: Copies everywhere ---------------------------------------------------------------

function whereCopies(): Beat[] {
  return [
    work("boss", 0.4),
    status("boss", "info", badge("price-100-80")),
    ...change("patch-80", "update-80", "real-80"),
    wait(0.8),
    // Nobody has told the three copies.
    work("shared", 0.5, { tone: "warning" }),
    status("shared", "warning", badge("still-100")),
    work("cdn", 0.5, { tone: "warning" }),
    status("cdn", "warning", badge("here-too")),
    hop("kai-page", "page-100"),
    work("page", 0.5, { tone: "warning" }),
    status("page", "warning", badge("page-100")),
    wait(1.8),
  ];
}

function waitAskTell(): Beat[] {
  return [
    // Wait: the copy runs out by itself.
    work("shared", 0.8),
    status("shared", "info", badge("wait-5")),
    wait(1.2),
    // Ask: check with the source first.
    work("cdn", 0.4),
    status("cdn", "info", badge("ask-same")),
    hop("cdn-app", "if-none-match"),
    work("app", 0.3),
    hop("cdn-app", "not-modified", "response", true),
    wait(1.2),
    // Tell: the page hears that it has changed.
    work("app", 0.3),
    hop("cdn-app", "live-42", "response", true),
    hop("kai-cdn", "live-42", "response", true),
    hop("kai-page", "invalidate"),
    work("page", 0.4),
    status("page", "info", badge("told")),
    ...ask(),
    ...reply("ok-80"),
    hop("kai-page", "page-80"),
    wait(1.6),
  ];
}

function changeOrDelete(): Beat[] {
  return [
    status("boss", "info", badge("two-prices")),
    wait(0.6),
    rush("boss-app", "patch-90"),
    hop("boss-app", "patch-80"),
    work("app", 0.3),
    rush("app-db", "update-90"),
    hop("app-db", "update-80"),
    work("db", 0.4),
    status("db", "info", badge("price-80")),
    wait(0.6),
    // The newer update overtakes the older one, so the older one lands last.
    send("app-shared", "request", { message: "set-90", duration: 1.6, next: 0.2 }),
    hop("app-shared", "set-80"),
    wait(0.95),
    work("shared", 0.4, { tone: "error" }),
    status("shared", "error", badge("left-90")),
    wait(2),
    // Deleting instead: the order can't matter.
    work("app", 0.3),
    rush("app-shared", "del-42"),
    hop("app-shared", "del-42"),
    work("shared", 0.3),
    status("shared", "info", badge("twice")),
    wait(0.8),
    ...ask(),
    ...look("nil"),
    ...read("row-80"),
    status("app", "info", badge("loads-80")),
    hop("app-shared", "set-80"),
    ...reply("ok-80"),
    wait(1.8),
  ];
}

// ----- Chapter 2: Getting it right ----------------------------------------------------------------

/** How long the slow read takes to come back from the database. */
const SLOW = 3.4;

/** A slow read of the old price, overtaken by the change and the delete. */
const overtaken = (): Beat[] => [
  hop("app-db", "read-42"),
  work("db", 0.3),
  send("app-db", "response", { message: "row-100", duration: SLOW, back: true, next: 0.3 }),
  ...change("patch-80", "update-80", "price-80"),
  ...clearShared(),
];

function slowReader(): Beat[] {
  return [
    ...ask(),
    ...look("nil"),
    status("app", "warning", badge("slow-100")),
    ...overtaken(),
    status("shared", "info", badge("deleted")),
    wait(1.4),
    // The slow read arrives, and stores what it had.
    hop("app-shared", "set-100"),
    work("shared", 0.4, { tone: "error" }),
    status("shared", "error", badge("back-100")),
    wait(2),
    // Again, with a ticket.
    status("app", null),
    status("shared", null),
    status("db", null),
    wait(0.4),
    hop("app-shared", "get-key"),
    hop("app-shared", "nil", "response", true),
    hop("app-shared", "take-ticket"),
    work("shared", 0.2),
    ...overtaken(),
    status("app", "info", badge("torn")),
    wait(1.4),
    hop("app-shared", "set-if-ticket"),
    work("shared", 0.4),
    status("shared", "info", badge("refused")),
    hop("app-shared", "refused", "error", true),
    wait(1.8),
  ];
}

function whatElse(): Beat[] {
  return [
    ...clearShared(),
    status("shared", "info", badge("gone-42")),
    wait(1),
    // The sale list is a separate copy.
    work("cdn", 0.6, { tone: "warning" }),
    status("cdn", "warning", badge("sale-old")),
    wait(2),
    // Label every answer with the products in it.
    work("app", 0.4),
    status("app", "info", badge("tag-42")),
    rush("cdn-app", "tagged-42", true, "response"),
    hop("cdn-app", "tagged-sale", "response", true),
    wait(1),
    ...purgeCdn(),
    status("cdn", "info", badge("both-gone")),
    wait(1.8),
  ];
}

function whatOrder(): Beat[] {
  return [
    ...change("patch-80", "update-80", "first-price"),
    wait(0.8),
    ...clearShared(),
    status("shared", "info", badge("second-del")),
    wait(0.8),
    ...purgeCdn(),
    status("cdn", "info", badge("third-purge")),
    wait(0.8),
    // Every layer fills up again from the one behind it.
    ...ask(),
    ...look("nil"),
    ...read("row-80"),
    hop("app-shared", "set-80"),
    ...reply("ok-80"),
    hop("kai-page", "page-80"),
    status("kai", "info", badge("fourth-ask")),
    wait(1.8),
  ];
}

// ----- Chapter 3: All the way to the screen -------------------------------------------------------

function ownScreen(): Beat[] {
  return [
    work("kai", 0.4),
    status("kai", "info", badge("posts")),
    ...ask("post-review"),
    ...save("insert-review"),
    rush("app-shared", "del-42"),
    hop("cdn-app", "purge-42", "request", true),
    status("app", "info", badge("saved")),
    wait(0.6),
    ...reply("review-saved"),
    // The page knows that it has changed, because it made the change.
    hop("kai-page", "invalidate"),
    work("page", 0.4, { tone: "warning" }),
    status("page", "warning", badge("stale")),
    wait(1.8),
    ...ask(),
    ...read("row-review"),
    ...reply("ok-review"),
    hop("kai-page", "page-review"),
    work("page", 0.4),
    status("page", "info", badge("review-1")),
    wait(1.8),
  ];
}

function otherScreens(): Beat[] {
  return [
    status("boss", "info", badge("price-80-70")),
    ...change("patch-70", "update-70"),
    work("page", 0.5, { tone: "warning" }),
    status("page", "warning", badge("old-80")),
    wait(1.2),
    rush("app-shared", "del-42"),
    hop("cdn-app", "purge-42", "request", true),
    // A small message to every open page.
    work("app", 0.3),
    status("app", "info", badge("live")),
    hop("cdn-app", "live-42", "response", true),
    hop("kai-cdn", "live-42", "response", true),
    hop("kai-page", "invalidate"),
    work("page", 0.3),
    ...ask(),
    ...read("row-70"),
    ...reply("ok-70"),
    hop("kai-page", "page-70"),
    status("kai", "info", badge("seventy")),
    wait(0.8),
    work("page", 0.3),
    status("page", "info", badge("lifetime")),
    wait(1.8),
  ];
}

// ----- Scenario: the wrong order ------------------------------------------------------------------

function outsideFirst(): Beat[] {
  return [
    ...change("patch-80", "update-80"),
    ...purgeCdn(),
    status("cdn", "info", badge("purged-first")),
    status("shared", "warning", badge("not-cleared")),
    wait(1),
    // Kai asks before the shared cache is cleared.
    ...ask(),
    ...look("hit-100"),
    hop("cdn-app", "ok-100", "response", true),
    work("cdn", 0.4, { tone: "error" }),
    status("cdn", "error", badge("again-100")),
    hop("kai-cdn", "ok-100", "response", true),
    status("kai", "error", badge("sees-100")),
    wait(1.2),
    ...clearShared(),
    status("shared", "info", badge("too-late")),
    wait(2),
  ];
}

function insideFirst(): Beat[] {
  return [
    ...change("patch-80", "update-80"),
    ...clearShared(),
    status("shared", "info", badge("in-first")),
    wait(0.8),
    ...purgeCdn(),
    status("cdn", "info", badge("in-second")),
    wait(0.8),
    ...ask(),
    ...look("nil"),
    ...read("row-80"),
    status("db", "info", badge("loaded")),
    hop("app-shared", "set-80"),
    ...reply("ok-80"),
    status("kai", "info", badge("eighty")),
    wait(1.8),
  ];
}

// ----- Scenario: the back door --------------------------------------------------------------------

/** The shop manager changes the price straight in the database. */
const byHand = (): Beat[] => [hop("boss-db", "hand-sql"), work("db", 0.4)];

function nobodyTold(): Beat[] {
  return [
    status("boss", "info", badge("by-hand")),
    wait(0.4),
    ...byHand(),
    status("db", "info", badge("price-80")),
    wait(1),
    // The app's code never runs, so nothing is cleared.
    work("app", 0.5, { tone: "warning" }),
    status("app", "warning", badge("nobody")),
    work("shared", 0.5, { tone: "warning" }),
    status("shared", "warning", badge("for-now")),
    wait(0.8),
    hop("kai-cdn", "get-42"),
    work("cdn", 0.3),
    hop("kai-cdn", "ok-100", "response", true),
    status("kai", "error", badge("sees-100")),
    wait(2),
  ];
}

function listenDb(): Beat[] {
  return [
    ...byHand(),
    status("db", "info", badge("log")),
    wait(0.8),
    // The listener passes the database's own log on.
    hop("app-db", "change-log", "response", true),
    work("app", 0.4),
    status("app", "info", badge("heard")),
    wait(0.8),
    ...clearShared(),
    status("shared", "info", badge("cleared")),
    ...purgeCdn(),
    status("cdn", "info", badge("purged")),
    wait(0.8),
    ...ask(),
    ...look("nil"),
    ...read("row-80"),
    ...reply("ok-80"),
    status("kai", "info", badge("at-last")),
    wait(1.8),
  ];
}

// ----- The module ----------------------------------------------------------------------------

const ALL = layout.components.map((c) => c.id);
const NO_MANAGER = ALL.filter((id) => id !== "boss");
const NO_PAGE = ALL.filter((id) => id !== "page");

/** The same camera in every step: all seven parts. */
const scene = (focus: string[], beats: Beat[]) => ({ focus, frame: ALL, beats });

export const cacheInvalidationModule: LearningModule = {
  id: "cache-invalidation",
  layout,
  chapters: [{ id: "copies" }, { id: "getting-right" }, { id: "to-the-screen" }],
  steps: [
    { id: "where-copies", chapterId: "copies", scene: scene(ALL, whereCopies()) },
    { id: "wait-ask-tell", chapterId: "copies", scene: scene(NO_MANAGER, waitAskTell()) },
    { id: "change-or-delete", chapterId: "copies", scene: scene(NO_PAGE, changeOrDelete()) },
    { id: "slow-reader", chapterId: "getting-right", scene: scene(NO_PAGE, slowReader()) },
    {
      id: "what-else",
      chapterId: "getting-right",
      scene: scene(["app", "shared", "cdn"], whatElse()),
    },
    { id: "what-order", chapterId: "getting-right", scene: scene(ALL, whatOrder()) },
    { id: "own-screen", chapterId: "to-the-screen", scene: scene(NO_MANAGER, ownScreen()) },
    { id: "other-screens", chapterId: "to-the-screen", scene: scene(ALL, otherScreens()) },
  ],
  scenarios: [
    {
      id: "wrong-order",
      branchesFromStepId: "what-order",
      steps: [
        { id: "outside-first", scene: scene(NO_PAGE, outsideFirst()) },
        { id: "inside-first", scene: scene(NO_PAGE, insideFirst()) },
      ],
    },
    {
      id: "back-door",
      branchesFromStepId: "wait-ask-tell",
      steps: [
        { id: "nobody-told", scene: scene(NO_PAGE, nobodyTold()) },
        { id: "listen-db", scene: scene(NO_PAGE, listenDb()) },
      ],
    },
  ],
};
