import type { Beat, ComponentStatus, SceneLayout } from "@/lib/scene-spec";
import { badge, send, status, timed, wait, type TimedBeat } from "../beats";
import type { LearningModule } from "../types";

/**
 * Request Cancellation, stop asking when nobody is listening: scene layout, steps and scenarios.
 * Source of truth for the content: docs/modules/request-cancellation.md (approved 2026-11-28).
 * The text lives in ./text (server only). Badges show the (illustrative) real values; playback
 * compresses time.
 */

const layout: SceneLayout = {
  components: [
    {
      id: "search-box",
      kind: "widget",
      label: "Search box",
      role: "UI component",
      position: [-8, 0, -1.5],
    },
    {
      id: "results",
      kind: "widget",
      label: "Results",
      role: "UI component",
      position: [-8, 0, 2.5],
    },
    {
      id: "api",
      kind: "service",
      label: "API",
      role: "Backend service",
      position: [0, 0, 0],
      // Above, the wire to Pricing behind it would cross its label and badge.
      labelPlacement: "below",
    },
    { id: "shop-db", kind: "database", label: "Shop DB", role: "Database", position: [5.5, 0, 0] },
    {
      id: "pricing",
      kind: "service",
      label: "Pricing",
      role: "Downstream service",
      position: [0, 0, -4.5],
    },
  ],
  connections: [
    { id: "search-api", from: "search-box", to: "api" },
    // Answers travel forward to the part that shows them; step 8's order travels back along it.
    { id: "api-results", from: "api", to: "results" },
    { id: "api-db", from: "api", to: "shop-db" },
    { id: "api-pricing", from: "api", to: "pricing" },
  ],
};

const ALL = layout.components.map((component) => component.id);
const BROWSER = ["search-box", "results", "api"];

/** What the shopper types, one search per keystroke. */
const QUERIES = ["k", "ke", "ket", "kett", "kettl", "kettle"] as const;
type Query = (typeof QUERIES)[number];
/** Seconds between keystrokes (compressed; the badges and text say about 150 ms). */
const KEY = 0.7;

/** Travel times, one way. */
const TRAVEL = { box: 0.45, results: 0.5, db: 0.35, pricing: 0.3 } as const;
/** How long the Shop DB takes for one search: usually short, "kett" slow in the race steps. */
const DB_TIME = { normal: 0.9, slow: 3 } as const;
const PRICING_TIME = 0.15;
/** Time from the request reaching the API to its answer leaving (the server's whole path). */
const serverTime = (slow: boolean) =>
  2 * TRAVEL.db + (slow ? DB_TIME.slow : DB_TIME.normal) + 2 * TRAVEL.pricing + PRICING_TIME;

/** A packet that does not hold up the beats after it (for `timed`). */
const packet = (
  connection: string,
  flow: "request" | "response" | "error",
  message: string,
  { back = false, lost = false } = {},
) => {
  const duration =
    connection === "search-api"
      ? TRAVEL.box
      : connection === "api-results"
        ? TRAVEL.results
        : connection === "api-db"
          ? TRAVEL.db
          : TRAVEL.pricing;
  return send(connection, flow, { back, lost, next: 0, message, duration });
};

// ----- One search ----------------------------------------------------------------------------

interface SearchOptions {
  /** 1-based position in the typing, for counters. */
  readonly n: number;
  /** "kett" in the race steps: the Shop DB takes much longer. */
  readonly slow?: boolean;
  /** Draw the Shop DB and Pricing (otherwise only the API, as in the browser's view). */
  readonly server?: boolean;
  /** When the browser aborts this search (absolute time), if it does. */
  readonly abortAt?: number;
  /** The API passes the cancellation on (step 7). */
  readonly propagate?: boolean;
}

interface SearchResult {
  readonly events: TimedBeat[];
  /** When the answer reaches Results, if it does. */
  readonly arrives?: number;
  /** When an answer left the API for a browser that had gone (it vanishes on the way). */
  readonly forNobody?: number;
  /** When the cancellation reached the Shop DB, if the API passed it on. */
  readonly cancelledAt?: number;
  /** When the call reached Pricing, if it was made. Counted by the caller, in time order. */
  readonly pricingAt?: number;
}

/** One keystroke's search, from the Search box through the API (and the server) to Results. */
function search(at: number, q: Query, options: SearchOptions): SearchResult {
  const { n, slow = false, server = false, abortAt, propagate = false } = options;
  const atApi = at + TRAVEL.box;
  const answerLeaves = atApi + serverTime(slow);
  const events: TimedBeat[] = [{ at, beat: packet("search-api", "request", `search-${q}`) }];
  let pricingAt: number | undefined;

  // The browser closes the connection: a small error packet on the request's wire.
  if (abortAt !== undefined) {
    events.push({ at: abortAt, beat: packet("search-api", "error", "abort") });
  }
  const cancelAtApi = abortAt === undefined ? undefined : abortAt + TRAVEL.box;

  if (server) {
    const atDb = atApi + TRAVEL.db;
    const dbDone = atDb + (slow ? DB_TIME.slow : DB_TIME.normal);
    events.push(
      { at: atApi, beat: packet("api-db", "request", `query-${q}`) },
      { at: atDb, beat: status("shop-db", "info", badge("searches", n)) },
    );
    if (propagate && cancelAtApi !== undefined && cancelAtApi < dbDone) {
      // The API notices the disconnect and stops the search; Pricing is never called.
      events.push({ at: cancelAtApi, beat: packet("api-db", "error", "cancel-query") });
      return { events, cancelledAt: cancelAtApi + TRAVEL.db };
    }
    const backAtApi = dbDone + TRAVEL.db;
    pricingAt = backAtApi + TRAVEL.pricing;
    events.push(
      { at: dbDone, beat: packet("api-db", "response", `rows-${q}`, { back: true }) },
      { at: backAtApi, beat: packet("api-pricing", "request", "get-prices") },
      {
        at: pricingAt + PRICING_TIME,
        beat: packet("api-pricing", "response", "prices-ok", { back: true }),
      },
    );
  }

  const gone = abortAt !== undefined && abortAt < answerLeaves;
  events.push({
    at: answerLeaves,
    beat: packet("api-results", "response", gone ? "answer-for-nobody" : `results-${q}`, {
      lost: gone,
    }),
  });
  return gone
    ? { events, forNobody: answerLeaves, pricingAt }
    : { events, arrives: answerLeaves + TRAVEL.results, pricingAt };
}

interface TypingOptions {
  /** "kett" is slow (the race). */
  readonly race?: boolean;
  readonly server?: boolean;
  /** Each keystroke aborts the previous search. */
  readonly abort?: boolean;
  readonly propagate?: boolean;
  /** The `ignore` flag: only the last answer is shown; earlier ones are counted as ignored. */
  readonly ignore?: boolean;
}

/** The shopper types "kettle": six searches, one per keystroke. */
function typing({
  race = false,
  server = false,
  abort = false,
  propagate = false,
  ignore = false,
}: TypingOptions): Beat[] {
  const events: TimedBeat[] = [];
  const arrivals: { at: number; q: Query }[] = [];
  const forNobody: number[] = [];
  const cancelled: number[] = [];
  const pricing: number[] = [];
  QUERIES.forEach((q, index) => {
    const at = index * KEY;
    const last = index === QUERIES.length - 1;
    if (!abort) events.push({ at, beat: status("search-box", "info", badge(`typed-${q}`)) });
    const abortAt = abort && !last ? at + KEY : undefined;
    if (abortAt !== undefined) {
      events.push({
        at: abortAt,
        beat: status("search-box", "warning", badge("aborted", index + 1)),
      });
    }
    const result = search(at, q, {
      n: index + 1,
      slow: race && q === "kett",
      server,
      abortAt,
      propagate,
    });
    events.push(...result.events);
    if (result.arrives !== undefined) arrivals.push({ at: result.arrives, q });
    if (result.forNobody !== undefined) forNobody.push(result.forNobody);
    if (result.cancelledAt !== undefined) cancelled.push(result.cancelledAt);
    if (result.pricingAt !== undefined) pricing.push(result.pricingAt);
  });

  // Counters count in time order: the slow "kett" finishes after later searches.
  const byTime = (a: number, b: number) => a - b;
  arrivals.sort((a, b) => a.at - b.at);
  pricing
    .sort(byTime)
    .forEach((at, index) =>
      events.push({ at, beat: status("pricing", "info", badge("calls", index + 1)) }),
    );

  // Results shows whatever arrives (or, with `ignore`, only the newest query's answer).
  let ignored = 0;
  for (const { at, q } of arrivals) {
    const newest = q === "kettle";
    if (ignore && !newest) {
      ignored += 1;
      events.push({ at, beat: status("search-box", "info", badge("ignored", ignored)) });
      continue;
    }
    const arrivedBeforeNewest = arrivals.some((other) => other.q === "kettle" && other.at < at);
    const shown = newest
      ? badge("showing-ok")
      : arrivedBeforeNewest
        ? badge("showing-wrong")
        : badge(`showing-${q}`);
    events.push({
      at,
      beat: status("results", arrivedBeforeNewest && !newest ? "error" : "info", shown),
    });
  }
  forNobody
    .sort((a, b) => a - b)
    .forEach((at, index) =>
      events.push({ at, beat: status("api", "warning", badge("for-nobody", index + 1)) }),
    );
  cancelled
    .sort((a, b) => a - b)
    .forEach((at, index) =>
      events.push({ at, beat: status("shop-db", "info", badge("cancelled", index + 1)) }),
    );
  if (propagate) {
    const kettleDone = Math.max(...arrivals.map(({ at }) => at));
    events.push(
      { at: kettleDone, beat: status("shop-db", "info", badge("one-search-cancelled", 5)) },
      { at: kettleDone, beat: status("pricing", "info", badge("one-call")) },
    );
  }
  // The last packets are still travelling when the last event starts.
  return [...timed(events), wait(TRAVEL.results), wait(0.8)];
}

// ----- Steps 4, 5 and 8 ------------------------------------------------------------------------

/** Step 4: the shopper leaves the page while a search is in flight. */
function leavingThePage(): Beat[] {
  const leaves = 0.9;
  const answerLeaves = TRAVEL.box + serverTime(false);
  return [
    status("search-box", "info", badge("typed-kettle")),
    status("results", "info", badge("showing-ok")),
    wait(0.4),
    ...timed([
      { at: 0, beat: packet("search-api", "request", "search-kettle") },
      { at: leaves, beat: status("results", "warning", badge("closed")) },
      { at: leaves, beat: status("search-box", "warning", badge("page-left")) },
      { at: leaves, beat: packet("search-api", "error", "abort") },
      {
        at: answerLeaves,
        beat: packet("api-results", "response", "answer-for-nobody", { lost: true }),
      },
    ]),
    wait(TRAVEL.results),
    wait(0.8),
  ];
}

/** Step 5: the Shop DB is overloaded; the search's 5-second timeout aborts it. */
function timeouts(): Beat[] {
  const atApi = TRAVEL.box;
  const atDb = atApi + TRAVEL.db;
  const timesOut = 2.6;
  const dbDone = atDb + 3.2;
  const backAtApi = dbDone + TRAVEL.db;
  const pricingBack = backAtApi + 2 * TRAVEL.pricing + PRICING_TIME;
  return [
    status("search-box", "info", badge("typed-kettle")),
    wait(0.3),
    ...timed([
      { at: 0, beat: packet("search-api", "request", "search-kettle") },
      { at: atApi, beat: packet("api-db", "request", "query-kettle") },
      { at: timesOut, beat: packet("search-api", "error", "timeout") },
      { at: timesOut, beat: status("results", "error", badge("timed-out")) },
      { at: dbDone, beat: packet("api-db", "response", "rows-kettle", { back: true }) },
      { at: backAtApi, beat: packet("api-pricing", "request", "get-prices") },
      {
        at: backAtApi + TRAVEL.pricing + PRICING_TIME,
        beat: packet("api-pricing", "response", "prices-ok", { back: true }),
      },
      {
        at: pricingBack,
        beat: packet("api-results", "response", "answer-for-nobody", { lost: true }),
      },
    ]),
    wait(TRAVEL.results),
    wait(0.8),
  ];
}

/** Step 8: "Buy now", then Cancel straight away; the order exists anyway. */
function writes(): Beat[] {
  /** The retry with the same idempotency key: the API finds the order and replays its answer. */
  const retry = [
    send("api-results", "request", {
      back: true,
      duration: TRAVEL.results,
      message: "post-order-retry",
    }),
    send("api-db", "request", { duration: TRAVEL.db, message: "key-lookup" }),
    send("api-db", "response", { back: true, duration: TRAVEL.db, message: "key-found" }),
    send("api-results", "response", { duration: TRAVEL.results, message: "order-replayed" }),
  ];
  const sent = 0;
  const cancels = 0.3;
  const atApi = sent + TRAVEL.results;
  const dbBack = atApi + 2 * TRAVEL.db + 0.3;
  return [
    status("results", "info", badge("buy-now")),
    wait(0.6),
    ...timed([
      {
        at: sent,
        beat: send("api-results", "request", {
          back: true,
          next: 0,
          duration: TRAVEL.results,
          message: "post-order",
        }),
      },
      { at: cancels, beat: status("results", "warning", badge("cancel-pressed")) },
      {
        at: cancels,
        beat: send("api-results", "error", {
          back: true,
          next: 0,
          duration: TRAVEL.results,
          message: "abort-order",
        }),
      },
      { at: atApi, beat: packet("api-db", "request", "insert-order") },
      {
        at: atApi + TRAVEL.db + 0.3,
        beat: packet("api-db", "response", "order-row", { back: true }),
      },
      { at: dbBack, beat: status("shop-db", "info", badge("order-placed")) },
      {
        at: dbBack,
        beat: packet("api-results", "response", "order-created", { lost: true }),
      },
      { at: dbBack + 0.6, beat: status("results", "warning", badge("cancelled-unknown")) },
    ]),
    wait(1.2),
    status("results", "info", badge("checking")),
    wait(0.4),
    ...retry,
    status("results", "info", badge("order-placed-ok")),
    wait(0.8),
  ];
}

// ----- Scenario: the deadline runs out ---------------------------------------------------------

/** One "kettle" search whose Pricing call is slow; the API's 2-second deadline runs out. */
function deadline(passedDown: boolean): Beat[] {
  const atApi = TRAVEL.box;
  const dbDone = atApi + TRAVEL.db + DB_TIME.normal;
  const backAtApi = dbDone + TRAVEL.db;
  const atPricing = backAtApi + TRAVEL.pricing;
  const deadlineAt = backAtApi + 1.4;
  const events: TimedBeat[] = [
    { at: 0, beat: packet("search-api", "request", "search-kettle") },
    { at: atApi, beat: packet("api-db", "request", "query-kettle") },
    { at: dbDone, beat: packet("api-db", "response", "rows-kettle", { back: true }) },
    { at: backAtApi, beat: status("api", "info", badge("deadline")) },
    {
      at: backAtApi,
      beat: packet("api-pricing", "request", passedDown ? "get-prices-deadline" : "get-prices"),
    },
    { at: deadlineAt, beat: status("api", "warning", badge("deadline-passed")) },
    {
      at: deadlineAt,
      beat: packet("api-results", "response", "results-no-prices"),
    },
    {
      at: deadlineAt + TRAVEL.results,
      beat: status("results", "warning", badge("prices-unavailable")),
    },
  ];
  if (passedDown) {
    // Pricing knew the time left, so it stops when the deadline passes.
    events.push({ at: deadlineAt, beat: status("pricing", "info", badge("stopped")) });
  } else {
    const pricingDone = atPricing + 2.6;
    events.push(
      { at: deadlineAt, beat: packet("api-pricing", "error", "cancel-pricing") },
      {
        at: pricingDone,
        beat: packet("api-pricing", "response", "prices-late", { back: true, lost: true }),
      },
      { at: pricingDone, beat: status("pricing", "warning", badge("finished-for-nobody")) },
    );
  }
  return [wait(0.3), ...timed(events), wait(TRAVEL.results), wait(0.8)];
}

const SLOW_PRICING: Readonly<Record<string, ComponentStatus>> = {
  pricing: { tone: "warning", badge: badge("slow") },
};

export const requestCancellationModule: LearningModule = {
  id: "request-cancellation",
  layout,
  chapters: [{ id: "nobody-needs" }, { id: "browser" }, { id: "server" }],
  steps: [
    // ----- Chapter 1: Requests nobody needs ------------------------------------------------
    {
      id: "one-per-keystroke",
      chapterId: "nobody-needs",
      scene: { focus: ALL, frame: ALL, beats: typing({ server: true }) },
    },
    {
      id: "the-race",
      chapterId: "nobody-needs",
      scene: { focus: ALL, frame: ALL, beats: typing({ server: true, race: true }) },
    },

    // ----- Chapter 2: Cancelling in the browser --------------------------------------------
    {
      id: "abort-controller",
      chapterId: "browser",
      scene: { focus: BROWSER, frame: ALL, beats: typing({ race: true, abort: true }) },
    },
    {
      id: "leaving-the-page",
      chapterId: "browser",
      scene: { focus: BROWSER, frame: ALL, beats: leavingThePage() },
    },
    {
      id: "timeouts",
      chapterId: "browser",
      scene: {
        focus: ALL,
        frame: ALL,
        initial: { status: { "shop-db": { tone: "warning", badge: badge("overloaded") } } },
        beats: timeouts(),
      },
    },

    // ----- Chapter 3: Cancelling on the server ---------------------------------------------
    {
      id: "server-keeps-working",
      chapterId: "server",
      scene: {
        focus: ["api", "shop-db", "pricing"],
        frame: ALL,
        beats: typing({ server: true, race: true, abort: true }),
      },
    },
    {
      id: "passing-it-on",
      chapterId: "server",
      scene: {
        focus: ["api", "shop-db", "pricing"],
        frame: ALL,
        beats: typing({ server: true, race: true, abort: true, propagate: true }),
      },
    },
    {
      id: "writes",
      chapterId: "server",
      scene: { focus: ["results", "api", "shop-db"], frame: ALL, beats: writes() },
    },
  ],
  scenarios: [
    {
      id: "just-ignore",
      branchesFromStepId: "abort-controller",
      steps: [
        {
          id: "ignore-flag",
          scene: {
            focus: ALL,
            frame: ALL,
            beats: typing({ server: true, race: true, ignore: true }),
          },
        },
      ],
    },
    {
      id: "deadline",
      branchesFromStepId: "passing-it-on",
      steps: [
        {
          id: "pricing-slow",
          scene: {
            focus: ["api", "pricing", "results"],
            frame: ALL,
            initial: { status: SLOW_PRICING },
            beats: deadline(false),
          },
        },
        {
          id: "deadline-down",
          scene: {
            focus: ["api", "pricing", "results"],
            frame: ALL,
            initial: { status: SLOW_PRICING },
            beats: deadline(true),
          },
        },
      ],
    },
  ],
};
