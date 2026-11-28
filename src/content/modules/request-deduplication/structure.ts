import type { Beat, ComponentStatus, FlowKind, SceneLayout } from "@/lib/scene-spec";
import { badge, send, status, timed, wait, work, type TimedBeat } from "../beats";
import type { LearningModule } from "../types";

/**
 * Request Deduplication, one request for many askers: scene layout, steps and scenarios. Source
 * of truth for the content: docs/modules/request-deduplication.md (approved 2026-11-28). The
 * text lives in ./text (server only). Badges show the (illustrative) real values; playback
 * compresses time, and the crowd of 100 shoppers is drawn as 8 packets.
 */

const layout: SceneLayout = {
  components: [
    {
      id: "header",
      kind: "widget",
      label: "Header",
      role: "UI component",
      position: [-10, 0, -3.5],
    },
    {
      id: "cart-badge",
      kind: "widget",
      label: "Cart badge",
      role: "UI component",
      position: [-10, 0, 0],
    },
    {
      id: "account-menu",
      kind: "widget",
      label: "Account menu",
      role: "UI component",
      position: [-10, 0, 3.5],
    },
    {
      id: "query-cache",
      kind: "cache",
      label: "Query cache",
      role: "In-browser data layer",
      position: [-5.5, 0, 0],
      // Above, the Header's wire (which comes straight down on screen) would cross it.
      labelPlacement: "below",
    },
    {
      id: "api",
      kind: "service",
      label: "API",
      role: "Backend service",
      position: [0.5, 0, 0],
      // Above, the wire to the Product cache behind it would cross its label and badge.
      labelPlacement: "below",
    },
    {
      id: "product-cache",
      kind: "cache",
      label: "Product cache",
      role: "Server-side cache",
      position: [0.5, 0, -4.5],
    },
    {
      id: "products-db",
      kind: "database",
      label: "Products DB",
      role: "Database",
      position: [6, 0, 0],
    },
    {
      id: "shopper-b",
      kind: "mobile",
      label: "Shopper B",
      role: "Client",
      position: [-3.5, 0, 7.5],
    },
    {
      id: "shopper-c",
      kind: "mobile",
      label: "Shopper C",
      role: "Client",
      position: [1.5, 0, 7],
      // Above, Shopper B's wire to the API would cross it.
      labelPlacement: "below",
    },
  ],
  connections: [
    { id: "header-cache", from: "header", to: "query-cache" },
    { id: "cart-cache", from: "cart-badge", to: "query-cache" },
    { id: "account-cache", from: "account-menu", to: "query-cache" },
    { id: "cache-api", from: "query-cache", to: "api" },
    { id: "api-db", from: "api", to: "products-db" },
    { id: "api-product-cache", from: "api", to: "product-cache", hidden: true },
    { id: "shopper-b-api", from: "shopper-b", to: "api", hidden: true },
    { id: "shopper-c-api", from: "shopper-c", to: "api", hidden: true },
  ],
};

const ALL = layout.components.map((component) => component.id);
const BROWSER = ["header", "cart-badge", "account-menu", "query-cache", "api", "products-db"];
const SERVER = ["shopper-b", "shopper-c", "api", "product-cache", "products-db"];

type Widget = "header" | "cart-badge" | "account-menu";
const WIDGETS: readonly Widget[] = ["header", "cart-badge", "account-menu"];
const WIRE: Readonly<Record<Widget, string>> = {
  header: "header-cache",
  "cart-badge": "cart-cache",
  "account-menu": "account-cache",
};

/** Travel times, one way. */
const TRAVEL = {
  widget: 0.5,
  api: 0.6,
  db: 0.4,
  productCache: 0.35,
  shopper: 0.7,
} as const;

const durationOf = (connection: string): number => {
  if (connection.endsWith("-cache") && connection !== "api-product-cache") return TRAVEL.widget;
  if (connection === "cache-api") return TRAVEL.api;
  if (connection === "api-db") return TRAVEL.db;
  if (connection === "api-product-cache") return TRAVEL.productCache;
  return TRAVEL.shopper;
};

/** A packet that does not hold up the beats after it (for `timed`). */
const packet = (connection: string, flow: FlowKind, message: string, back = flow !== "request") =>
  send(connection, flow, { back, next: 0, message, duration: durationOf(connection) });

const info = (id: string, count?: number): ComponentStatus => ({
  tone: "info",
  badge: badge(id, count),
});

const gotIt = (widget: Widget) => status(widget, "info", badge("got-it"));

// ----- The browser (chapters 1 and 2) ----------------------------------------------------------

/**
 * One widget's `GET /me` that goes all the way to the database on its own (no deduplication):
 * counts the request on the API and the query on the Products DB.
 */
function unshared(
  at: number,
  widget: Widget,
  count: number,
  requestsBadge = "requests",
): { events: TimedBeat[]; end: number } {
  const atApi = at + TRAVEL.widget + TRAVEL.api;
  const atDb = atApi + TRAVEL.db;
  const backAtCache = atDb + TRAVEL.db + TRAVEL.api;
  const end = backAtCache + TRAVEL.widget;
  const events: TimedBeat[] = [
    { at, beat: packet(WIRE[widget], "request", "get-me") },
    { at: at + TRAVEL.widget, beat: packet("cache-api", "request", "get-me") },
    { at: atApi, beat: status("api", "info", badge(requestsBadge, count)) },
    { at: atApi, beat: packet("api-db", "request", "select-me") },
    { at: atDb, beat: status("products-db", "info", badge("queries", count)) },
    { at: atDb, beat: packet("api-db", "response", "me-row") },
    { at: atDb + TRAVEL.db, beat: packet("cache-api", "response", "me-ok") },
    { at: backAtCache, beat: packet(WIRE[widget], "response", "me-ok") },
    { at: end, beat: gotIt(widget) },
  ];
  return { events, end };
}

/** Step 1: the three widgets each fetch `/me`; three requests, three queries. */
function threeRequests(): Beat[] {
  const runs = WIDGETS.map((widget, index) => unshared(index * 0.15, widget, index + 1));
  return [...timed(runs.flatMap((run) => run.events)), wait(TRAVEL.widget), wait(0.8)];
}

/** Step 2: in development every effect runs twice, so six requests leave in two waves. */
function whyItHappens(): Beat[] {
  const runs = [0, 0.5].flatMap((wave, waveIndex) =>
    WIDGETS.map((widget, index) =>
      unshared(wave + index * 0.12, widget, waveIndex * 3 + index + 1, "dev-requests"),
    ),
  );
  return [
    ...WIDGETS.map((widget) => status(widget, "warning", badge("effect-twice"))),
    wait(0.4),
    ...timed(runs.flatMap((run) => run.events)),
    wait(TRAVEL.widget),
    wait(0.8),
  ];
}

interface SharedOptions {
  /** Widgets that ask, in order, `every` seconds apart. */
  readonly askers?: readonly Widget[];
  readonly every?: number;
  /** The widget that closes while the request is in flight (step 8). */
  readonly closes?: Widget;
  /** The API's answer: the data, or an error (the scenario "The shared request fails"). */
  readonly outcome?: "ok" | "unavailable";
  /** Count the request on the API with this badge and count. */
  readonly apiBadge?: { readonly id: string; readonly count?: number };
}

/**
 * Several widgets ask for `/me` while one request is in flight: the Query cache sends one
 * request and gives its answer to every caller still waiting.
 */
function shared({
  askers = WIDGETS,
  every = 0.25,
  closes,
  outcome = "ok",
  apiBadge = { id: "one-request" },
}: SharedOptions = {}): Beat[] {
  const firstAtCache = TRAVEL.widget;
  const atApi = firstAtCache + TRAVEL.api;
  const ok = outcome === "ok";
  const backAtApi = ok ? atApi + 2 * TRAVEL.db : atApi + 0.4;
  const backAtCache = backAtApi + TRAVEL.api;
  const waiting = askers.filter((widget) => widget !== closes);
  const events: TimedBeat[] = [
    { at: firstAtCache, beat: status("query-cache", "info", badge("in-flight")) },
    { at: firstAtCache, beat: packet("cache-api", "request", "get-me") },
    { at: atApi, beat: status("api", "info", badge(apiBadge.id, apiBadge.count)) },
    ...(ok
      ? [
          { at: atApi, beat: packet("api-db", "request", "select-me") },
          { at: atApi + TRAVEL.db, beat: status("products-db", "info", badge("one-query")) },
          { at: atApi + TRAVEL.db, beat: packet("api-db", "response", "me-row") },
          { at: backAtApi, beat: packet("cache-api", "response", "me-ok") },
        ]
      : [
          { at: atApi, beat: work("api", 0.4, { tone: "error" }) },
          { at: backAtApi, beat: status("api", "error", badge("unavailable")) },
          { at: backAtApi, beat: packet("cache-api", "error", "unavailable") },
        ]),
  ];
  askers.forEach((widget, index) => {
    const at = index * every;
    events.push(
      { at, beat: packet(WIRE[widget], "request", "get-me") },
      { at: at + TRAVEL.widget, beat: status(widget, "info", badge("waiting")) },
      {
        at: at + TRAVEL.widget,
        beat: status("query-cache", "info", badge("in-flight-waiting", index + 1)),
      },
    );
  });
  if (closes) {
    const closesAt = (askers.length - 1) * every + TRAVEL.widget + 0.3;
    events.push(
      { at: closesAt, beat: status(closes, "warning", badge("closed")) },
      {
        at: closesAt,
        beat: status("query-cache", "info", badge("in-flight-waiting", waiting.length)),
      },
    );
  }
  for (const widget of waiting) {
    events.push(
      {
        at: backAtCache,
        beat: packet(WIRE[widget], ok ? "response" : "error", ok ? "me-ok" : "unavailable"),
      },
      {
        at: backAtCache + TRAVEL.widget,
        beat: ok ? gotIt(widget) : status(widget, "error", badge("error")),
      },
    );
  }
  events.push({ at: backAtCache, beat: status("query-cache", null) });
  return [...timed(events), wait(TRAVEL.widget)];
}

/** Step 3: one request in flight, three answers. */
function oneInFlight(): Beat[] {
  return [...shared(), status("api", "info", badge("one-request-answers", 3)), wait(0.8)];
}

/** A widget asks again later; the Query cache answers from what it kept, without a request. */
const fromCache = (widget: Widget): Beat[] => [
  send(WIRE[widget], "request", { duration: TRAVEL.widget, message: "get-me" }),
  work("query-cache", 0.3),
  status("query-cache", "info", badge("cache-hit")),
  send(WIRE[widget], "response", { back: true, duration: TRAVEL.widget, message: "cache-hit" }),
  gotIt(widget),
];

/** Step 4: shared while in flight, then kept as fresh for 30 s, then stale. */
function dedupVsCache(): Beat[] {
  return [
    ...shared(),
    status("query-cache", "info", badge("fresh")),
    wait(0.8),
    ...WIDGETS.map((widget) => status(widget, null)),
    status("account-menu", "info", badge("plus-10")),
    wait(0.5),
    ...fromCache("account-menu"),
    wait(0.8),
    status("account-menu", "info", badge("plus-40")),
    status("query-cache", "warning", badge("stale")),
    wait(0.5),
    send("account-cache", "request", { duration: TRAVEL.widget, message: "get-me" }),
    send("cache-api", "request", { duration: TRAVEL.api, message: "get-me" }),
    status("api", "info", badge("requests", 2)),
    send("api-db", "request", { duration: TRAVEL.db, message: "select-me" }),
    status("products-db", "info", badge("queries", 2)),
    send("api-db", "response", { back: true, duration: TRAVEL.db, message: "me-row" }),
    send("cache-api", "response", { back: true, duration: TRAVEL.api, message: "me-ok" }),
    status("query-cache", "info", badge("fresh")),
    send("account-cache", "response", { back: true, duration: TRAVEL.widget, message: "me-ok" }),
    gotIt("account-menu"),
    wait(0.8),
  ];
}

/** Step 5: two adds to the cart both go through; then the full key. */
function safeToShare(): Beat[] {
  const add = (at: number): TimedBeat[] => {
    const atApi = at + TRAVEL.widget + TRAVEL.api;
    return [
      { at, beat: packet("cart-cache", "request", "add-to-cart") },
      { at: at + TRAVEL.widget, beat: status("query-cache", "info", badge("post-not-shared")) },
      { at: at + TRAVEL.widget, beat: packet("cache-api", "request", "add-to-cart") },
      { at: atApi, beat: packet("api-db", "request", "insert-cart-item") },
      { at: atApi + TRAVEL.db, beat: packet("api-db", "response", "cart-item-row") },
      { at: atApi + 2 * TRAVEL.db, beat: packet("cache-api", "response", "item-added") },
      {
        at: atApi + 2 * TRAVEL.db + TRAVEL.api,
        beat: packet("cart-cache", "response", "item-added"),
      },
    ];
  };
  const second = 0.15;
  const done = second + 2 * TRAVEL.widget + 2 * TRAVEL.api + 2 * TRAVEL.db;
  return [
    status("cart-badge", "info", badge("double-tap")),
    ...timed([
      ...add(0),
      ...add(second),
      {
        at: second + TRAVEL.widget + TRAVEL.api + TRAVEL.db,
        beat: status("products-db", "info", badge("items-added", 2)),
      },
      { at: done, beat: status("cart-badge", "info", badge("items-in-cart", 2)) },
    ]),
    wait(0.8),
    status("query-cache", "info", badge("full-key")),
    wait(1.2),
  ];
}

// ----- The server (chapter 3) ------------------------------------------------------------------

/** The crowd: 8 packets stand for 100 shoppers, from Shoppers B and C in turn. */
const CROWD = 8;
const CROWD_EVERY = 0.15;
const shopperWire = (index: number) => (index % 2 === 0 ? "shopper-b-api" : "shopper-c-api");
/** The count a badge shows when packet `index` (0-based) arrives: 13, 25, … 100. */
const crowdCount = (index: number) => Math.round(((index + 1) * 100) / CROWD);
const crowdArrives = (index: number) => index * CROWD_EVERY + TRAVEL.shopper;

const EXPIRED: ComponentStatus = { tone: "warning", badge: badge("expired") };

/** The 100 requests arrive; the API counts them. */
function crowdRequests(): TimedBeat[] {
  return Array.from({ length: CROWD }, (_, index) => [
    { at: index * CROWD_EVERY, beat: packet(shopperWire(index), "request", "get-product") },
    {
      at: crowdArrives(index),
      beat: status("api", "info", badge("requests", crowdCount(index))),
    },
  ]).flat();
}

/** Answers to everyone, as a burst. */
function crowdAnswers(at: number, flow: "response" | "error", message: string): TimedBeat[] {
  return Array.from({ length: CROWD }, (_, index) => ({
    at: at + index * 0.08,
    beat: packet(shopperWire(index), flow, message),
  }));
}

/** Step 6: every request misses the cache and queries the database. */
function stampede(): Beat[] {
  const events: TimedBeat[] = crowdRequests();
  let lastAnswer = 0;
  for (let index = 0; index < CROWD; index += 1) {
    const arrives = crowdArrives(index);
    const atDb = arrives + TRAVEL.productCache + TRAVEL.db;
    // The database gets slower as the queries pile up.
    const answered = atDb + 0.3 + index * 0.15;
    events.push(
      { at: arrives, beat: packet("api-product-cache", "request", "cache-get") },
      { at: arrives + TRAVEL.productCache, beat: packet("api-db", "request", "select-product") },
      {
        at: atDb,
        beat: status(
          "products-db",
          index < CROWD / 2 ? "info" : "warning",
          badge("queries", crowdCount(index)),
        ),
      },
      { at: answered, beat: packet("api-db", "response", "product-row") },
      { at: answered + TRAVEL.db, beat: packet(shopperWire(index), "response", "product-ok") },
    );
    lastAnswer = answered + TRAVEL.db + TRAVEL.shopper;
  }
  events.push({
    at: lastAnswer - 0.2,
    beat: status("products-db", "warning", badge("slow-queries", 100)),
  });
  return [...timed(events), wait(1)];
}

/** Steps 7 and 8: the first request loads; everyone else waits for its result. */
function coalesced(outcome: "ok" | "error"): { events: TimedBeat[]; end: number } {
  const first = crowdArrives(0);
  const atDb = first + TRAVEL.productCache + TRAVEL.db;
  // The load takes a while, so the crowd is seen waiting for it.
  const back = atDb + 1.6;
  const atApi = back + TRAVEL.db;
  const events: TimedBeat[] = [
    ...crowdRequests().filter(({ beat }) => beat.type === "packet"),
    { at: first, beat: status("api", "info", badge("loading")) },
    { at: first, beat: packet("api-product-cache", "request", "cache-get") },
    { at: first + TRAVEL.productCache, beat: packet("api-db", "request", "select-product") },
    { at: atDb, beat: status("products-db", "info", badge("one-query")) },
    ...Array.from({ length: CROWD - 1 }, (_, index) => ({
      at: crowdArrives(index + 1),
      beat: status("api", "info", badge("waiting-many", crowdCount(index + 1) - 1)),
    })),
  ];
  if (outcome === "ok") {
    events.push(
      { at: back, beat: packet("api-db", "response", "product-row") },
      { at: atApi, beat: packet("api-product-cache", "request", "cache-set") },
      { at: atApi + TRAVEL.productCache, beat: status("product-cache", "info", badge("filled")) },
      ...crowdAnswers(atApi, "response", "product-ok"),
      { at: atApi, beat: status("api", "info", badge("one-query-answers", 100)) },
    );
  } else {
    events.push(
      { at: atDb, beat: work("products-db", 0.3, { tone: "error" }) },
      { at: back, beat: packet("api-db", "error", "db-timeout") },
      { at: atApi, beat: status("products-db", "error", badge("query-failed")) },
      { at: atApi, beat: status("api", "error", badge("failure-errors", 100)) },
      ...crowdAnswers(atApi, "error", "product-unavailable"),
    );
  }
  return { events, end: atApi + (CROWD - 1) * 0.08 + TRAVEL.shopper };
}

function coalescing(): Beat[] {
  const { events, end } = coalesced("ok");
  return [...timed(events), wait(Math.max(0, end - lastAt(events))), wait(0.8)];
}

function errorsAndCancelling(): Beat[] {
  const { events, end } = coalesced("error");
  return [
    ...timed(events),
    wait(Math.max(0, end - lastAt(events))),
    wait(1),
    status("api", null),
    status("products-db", null),
    status("product-cache", null),
    wait(0.4),
    ...shared({ closes: "account-menu", apiBadge: { id: "one-request" } }),
    wait(0.8),
  ];
}

const lastAt = (events: readonly TimedBeat[]) => Math.max(...events.map(({ at }) => at));

// ----- Scenarios -------------------------------------------------------------------------------

const ERRORS: Readonly<Record<string, ComponentStatus>> = {
  header: { tone: "error", badge: badge("error") },
  "cart-badge": { tone: "error", badge: badge("error") },
  "account-menu": { tone: "error", badge: badge("error") },
  api: { tone: "error", badge: badge("unavailable") },
};

/** "Too broad a key": the Header's English request is in flight when the page switches language. */
function switchLanguage(keyIncludesLanguage: boolean): Beat[] {
  const atApi = TRAVEL.widget + TRAVEL.api;
  const firstBack = atApi + 2 * TRAVEL.db + TRAVEL.api;
  const cartAsks = 0.6;
  const cartAtCache = cartAsks + TRAVEL.widget;
  const events: TimedBeat[] = [
    { at: 0, beat: packet("header-cache", "request", "get-me") },
    { at: TRAVEL.widget, beat: packet("cache-api", "request", "get-me") },
    { at: atApi, beat: packet("api-db", "request", "select-me") },
    { at: atApi + TRAVEL.db, beat: packet("api-db", "response", "me-row") },
    { at: atApi + 2 * TRAVEL.db, beat: packet("cache-api", "response", "me-ok") },
    { at: 0.3, beat: status("cart-badge", "info", badge("switched-si")) },
    { at: cartAsks, beat: packet("cart-cache", "request", "get-me-si") },
    { at: firstBack, beat: packet("header-cache", "response", "me-ok") },
    { at: firstBack + TRAVEL.widget, beat: gotIt("header") },
  ];
  if (keyIncludesLanguage) {
    const siAtApi = cartAtCache + TRAVEL.api;
    const siBack = siAtApi + 2 * TRAVEL.db + TRAVEL.api;
    events.push(
      { at: cartAtCache, beat: status("query-cache", "info", badge("two-keys")) },
      { at: cartAtCache, beat: packet("cache-api", "request", "get-me-si") },
      { at: siAtApi, beat: status("api", "info", badge("requests", 2)) },
      { at: siAtApi, beat: packet("api-db", "request", "select-me-si") },
      { at: siAtApi + TRAVEL.db, beat: packet("api-db", "response", "me-row-si") },
      { at: siAtApi + 2 * TRAVEL.db, beat: packet("cache-api", "response", "me-ok-si") },
      { at: siBack, beat: packet("cart-cache", "response", "me-ok-si") },
      { at: siBack + TRAVEL.widget, beat: status("cart-badge", "info", badge("sinhala-names")) },
    );
  } else {
    events.push(
      { at: cartAtCache, beat: status("query-cache", "warning", badge("shared-wrong")) },
      { at: firstBack, beat: packet("cart-cache", "response", "me-ok") },
      {
        at: firstBack + TRAVEL.widget,
        beat: status("cart-badge", "error", badge("english-names")),
      },
    );
  }
  return [...timed(events), wait(TRAVEL.widget), wait(0.8)];
}

export const requestDeduplicationModule: LearningModule = {
  id: "request-deduplication",
  layout,
  chapters: [{ id: "many-times" }, { id: "browser" }, { id: "server" }],
  steps: [
    // ----- Chapter 1: The same request, many times -----------------------------------------
    {
      id: "three-requests",
      chapterId: "many-times",
      scene: {
        focus: BROWSER,
        frame: ALL,
        initial: { status: { "query-cache": info("dedup-off") } },
        beats: threeRequests(),
      },
    },
    {
      id: "why-it-happens",
      chapterId: "many-times",
      scene: {
        focus: BROWSER,
        frame: ALL,
        initial: { status: { "query-cache": info("dedup-off") } },
        beats: whyItHappens(),
      },
    },

    // ----- Chapter 2: Collapse in the browser ----------------------------------------------
    {
      id: "one-in-flight",
      chapterId: "browser",
      scene: { focus: BROWSER, frame: ALL, beats: oneInFlight() },
    },
    {
      id: "dedup-vs-cache",
      chapterId: "browser",
      scene: { focus: BROWSER, frame: ALL, beats: dedupVsCache() },
    },
    {
      id: "safe-to-share",
      chapterId: "browser",
      scene: { focus: BROWSER, frame: ALL, beats: safeToShare() },
    },

    // ----- Chapter 3: Collapse on the server -----------------------------------------------
    {
      id: "stampede",
      chapterId: "server",
      scene: {
        focus: SERVER,
        frame: ALL,
        initial: { status: { "product-cache": EXPIRED } },
        beats: stampede(),
      },
    },
    {
      id: "coalescing",
      chapterId: "server",
      scene: {
        focus: SERVER,
        frame: ALL,
        initial: { status: { "product-cache": EXPIRED } },
        beats: coalescing(),
      },
    },
    {
      id: "errors-cancelling",
      chapterId: "server",
      scene: {
        focus: ALL,
        frame: ALL,
        initial: { status: { "product-cache": EXPIRED } },
        beats: errorsAndCancelling(),
      },
    },
  ],
  scenarios: [
    {
      id: "shared-fails",
      branchesFromStepId: "one-in-flight",
      steps: [
        {
          id: "one-failure",
          scene: {
            focus: BROWSER,
            frame: ALL,
            beats: [
              ...shared({ outcome: "unavailable", apiBadge: { id: "requests", count: 1 } }),
              wait(0.8),
            ],
          },
        },
        {
          id: "one-retry",
          scene: {
            focus: BROWSER,
            frame: ALL,
            initial: { status: ERRORS },
            beats: [
              wait(0.4),
              status("query-cache", "warning", badge("retry-once")),
              status("api", null),
              wait(0.6),
              send("cache-api", "request", { duration: TRAVEL.api, message: "get-me" }),
              send("api-db", "request", { duration: TRAVEL.db, message: "select-me" }),
              status("products-db", "info", badge("one-query")),
              send("api-db", "response", { back: true, duration: TRAVEL.db, message: "me-row" }),
              send("cache-api", "response", { back: true, duration: TRAVEL.api, message: "me-ok" }),
              ...WIDGETS.map((widget) =>
                send(WIRE[widget], "response", {
                  back: true,
                  duration: TRAVEL.widget,
                  next: 0,
                  message: "me-ok",
                }),
              ),
              wait(TRAVEL.widget),
              ...WIDGETS.map(gotIt),
              status("api", "info", badge("requests-answers", 2)),
              status("query-cache", "info", badge("without-sharing")),
              wait(1),
            ],
          },
        },
      ],
    },
    {
      id: "broad-key",
      branchesFromStepId: "safe-to-share",
      steps: [
        {
          id: "wrong-language",
          scene: {
            focus: BROWSER,
            frame: ALL,
            initial: { status: { "query-cache": info("key-me") } },
            beats: switchLanguage(false),
          },
        },
        {
          id: "language-in-key",
          scene: {
            focus: BROWSER,
            frame: ALL,
            initial: { status: { "query-cache": info("key-me-locale") } },
            beats: switchLanguage(true),
          },
        },
      ],
    },
  ],
};
