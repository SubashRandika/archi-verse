import type { Beat, SceneLayout, StatusBadge, StatusTone } from "@/lib/scene-spec";
import { badge, send, status, timed, wait, work, type TimedBeat } from "../beats";
import type { LearningModule } from "../types";

/**
 * Pagination, one page at a time: scene layout, steps and scenarios.
 * Source of truth for the content: docs/modules/pagination.md (approved 2026-11-29).
 * The text lives in ./text (server only). Badges show the (illustrative) real values; playback
 * compresses time.
 */

const layout: SceneLayout = {
  components: [
    {
      id: "product-list",
      kind: "widget",
      label: "Product list",
      role: "UI component",
      position: [-6, 0, 0],
    },
    { id: "api", kind: "service", label: "API", role: "Backend service", position: [0, 0, 0] },
    {
      id: "products-db",
      kind: "database",
      label: "Products DB",
      role: "Database",
      position: [5, 0, 0],
    },
    {
      id: "admin",
      kind: "client",
      label: "Shop admin",
      role: "Client",
      position: [0, 0, -4.5],
    },
  ],
  connections: [
    { id: "list-api", from: "product-list", to: "api" },
    { id: "api-db", from: "api", to: "products-db" },
    { id: "admin-api", from: "admin", to: "api", hidden: true },
  ],
};

/** Travel times (one way) and how long the database works, compressed. */
const T = { list: 0.6, db: 0.4, admin: 0.6 } as const;
const QUERY = { quick: 0.3, slow: 1.6 } as const;

/** A packet that doesn't hold up the beats after it (for `timed`). */
const packet = (
  connection: string,
  flow: "request" | "response",
  message: string,
  duration: number,
  back = false,
) => send(connection, flow, { message, back, duration, next: 0 });

interface Query {
  /** Message ids: the SQL and the rows that come back. */
  readonly sql: string;
  readonly rows: string;
  /** The Products DB's badge while it works. */
  readonly shows: StatusBadge;
  readonly tone?: StatusTone;
  readonly time?: number;
}

interface Fetch {
  readonly at: number;
  /** Message ids: the request and the response. */
  readonly request: string;
  readonly response: string;
  /** The API's badge when the request arrives. */
  readonly api?: StatusBadge;
  readonly apiTone?: StatusTone;
  /** Queries the API runs, one after another. */
  readonly queries: readonly Query[];
  /** The list's badge when the answer arrives. */
  readonly shows?: StatusBadge;
  readonly showsTone?: StatusTone;
  /** Extra instant beats when the answer arrives (e.g. the API's timing). */
  readonly done?: readonly Beat[];
}

/** One page request: list → API → DB (each query) → API → list. Returns its events and end. */
function fetchPage(fetch: Fetch): { events: TimedBeat[]; end: number } {
  const events: TimedBeat[] = [
    { at: fetch.at, beat: packet("list-api", "request", fetch.request, T.list) },
  ];
  let t = fetch.at + T.list;
  if (fetch.api) events.push({ at: t, beat: status("api", fetch.apiTone ?? "info", fetch.api) });
  for (const query of fetch.queries) {
    const time = query.time ?? QUERY.quick;
    const tone = query.tone ?? "info";
    events.push({ at: t, beat: packet("api-db", "request", query.sql, T.db) });
    t += T.db;
    events.push(
      { at: t, beat: status("products-db", tone, query.shows) },
      { at: t, beat: work("products-db", time, { tone: tone === "info" ? "active" : "warning" }) },
    );
    t += time;
    events.push({ at: t, beat: packet("api-db", "response", query.rows, T.db, true) });
    t += T.db;
  }
  events.push({ at: t, beat: packet("list-api", "response", fetch.response, T.list, true) });
  t += T.list;
  if (fetch.shows) {
    events.push({ at: t, beat: status("product-list", fetch.showsTone ?? "info", fetch.shows) });
  }
  events.push(...(fetch.done ?? []).map((beat) => ({ at: t, beat })));
  return { events, end: t };
}

/** Pages one after another, each starting `gap` seconds after the previous one ends. */
function pages(fetches: readonly Omit<Fetch, "at">[], gap = 0.5, start = 0): Beat[] {
  const events: TimedBeat[] = [];
  let at = start;
  for (const fetch of fetches) {
    const page = fetchPage({ ...fetch, at });
    events.push(...page.events);
    at = page.end + gap;
  }
  return [...timed(events), wait(0.8)];
}

/** The admin adds product 10001 through the API, before the list asks for its next page. */
function adminAdds(): TimedBeat[] {
  const atApi = T.admin;
  const atDb = atApi + T.db;
  return [
    { at: 0, beat: packet("admin-api", "request", "post-product", T.admin) },
    { at: atApi, beat: packet("api-db", "request", "insert-product", T.db) },
    { at: atDb, beat: status("products-db", "info", badge("inserted")) },
    { at: atDb + 0.2, beat: packet("api-db", "response", "inserted-row", T.db, true) },
    {
      at: atDb + 0.2 + T.db,
      beat: packet("admin-api", "response", "product-created", T.admin, true),
    },
    { at: atDb + 0.2 + T.db + T.admin, beat: status("admin", "info", badge("added")) },
  ];
}
const ADMIN_DONE = T.admin + T.db + 0.2 + T.db + T.admin;

function afterInsert(fetch: Omit<Fetch, "at">): Beat[] {
  const page = fetchPage({ ...fetch, at: ADMIN_DONE + 0.5 });
  return [...timed([...adminAdds(), ...page.events]), wait(0.8)];
}

// ----- Steps ----------------------------------------------------------------------------------

const READ_20 = { shows: badge("read-20"), time: QUERY.quick };
const READ_21 = { shows: badge("read-21"), time: QUERY.quick };

const MAIN = ["product-list", "api", "products-db"];
const WITH_ADMIN = [...MAIN, "admin"];

export const paginationModule: LearningModule = {
  id: "pagination",
  layout,
  chapters: [{ id: "why-pages" }, { id: "offset-vs-cursor" }, { id: "front-end" }],
  steps: [
    // ----- Chapter 1: Why pages
    {
      id: "everything-at-once",
      chapterId: "why-pages",
      scene: {
        focus: MAIN,
        beats: pages([
          {
            request: "get-all",
            response: "all-products",
            queries: [
              {
                sql: "select-all",
                rows: "rows-all",
                shows: badge("read-all"),
                tone: "warning",
                time: QUERY.slow,
              },
            ],
            shows: badge("janky"),
            showsTone: "warning",
            done: [status("api", "warning", badge("big-response"))],
          },
        ]),
      },
    },
    {
      id: "one-page",
      chapterId: "why-pages",
      scene: {
        focus: MAIN,
        beats: pages([
          {
            request: "get-first",
            response: "page-first",
            queries: [{ sql: "select-first", rows: "rows-first", ...READ_20 }],
            shows: badge("showing", 20),
          },
        ]),
      },
    },
    // ----- Chapter 2: Offset vs cursor
    {
      id: "offset-pages",
      chapterId: "offset-vs-cursor",
      scene: {
        focus: MAIN,
        beats: pages([
          {
            request: "get-page-3",
            response: "page-3",
            api: badge("page-3"),
            queries: [{ sql: "select-offset-40", rows: "rows-offset-40", shows: badge("read-60") }],
            shows: badge("items-41-60"),
          },
        ]),
      },
    },
    {
      id: "deep-pages",
      chapterId: "offset-vs-cursor",
      scene: {
        focus: MAIN,
        beats: pages([
          {
            request: "get-page-1",
            response: "page-1",
            api: badge("page-1"),
            queries: [{ sql: "select-offset-0", rows: "rows-offset-0", ...READ_20 }],
            shows: badge("items-1-20"),
          },
          {
            request: "get-page-500",
            response: "page-500",
            api: badge("page-500"),
            apiTone: "warning",
            queries: [
              {
                sql: "select-offset-9980",
                rows: "rows-offset-9980",
                shows: badge("read-10000"),
                tone: "warning",
                time: QUERY.slow,
              },
            ],
            shows: badge("items-last"),
          },
        ]),
      },
    },
    {
      id: "cursor-pages",
      chapterId: "offset-vs-cursor",
      scene: {
        focus: MAIN,
        beats: pages([
          {
            request: "get-after-9941",
            response: "page-after-9941",
            api: badge("after", 9941),
            queries: [{ sql: "select-after-9941", rows: "rows-after-9941", ...READ_21 }],
            shows: badge("items-after", 9941),
          },
          {
            request: "get-after-21",
            response: "page-after-21",
            api: badge("after", 21),
            queries: [{ sql: "select-after-21", rows: "rows-after-21", ...READ_20 }],
            shows: badge("last-page"),
          },
        ]),
      },
    },
    // ----- Chapter 3: In the front end
    {
      id: "infinite-scroll",
      chapterId: "front-end",
      scene: {
        focus: MAIN,
        initial: { status: { "product-list": { tone: "info", badge: badge("showing", 20) } } },
        beats: [
          wait(0.4),
          status("product-list", "info", badge("end-in-view")),
          ...pages([
            {
              request: "get-after-9981",
              response: "page-after-9981",
              api: badge("after", 9981),
              queries: [{ sql: "select-after-9981", rows: "rows-after-9981", ...READ_21 }],
              shows: badge("showing", 40),
              done: [status("product-list", "info", badge("end-in-view"))],
            },
            {
              request: "get-after-9961",
              response: "page-after-9961",
              api: badge("after", 9961),
              queries: [{ sql: "select-after-9961", rows: "rows-after-9961", ...READ_21 }],
              shows: badge("pages-shown"),
            },
          ]),
        ],
      },
    },
    {
      id: "totals",
      chapterId: "front-end",
      scene: {
        focus: MAIN,
        beats: pages(
          [
            {
              request: "get-page-3-total",
              response: "page-3-total",
              api: badge("page-3"),
              queries: [
                {
                  sql: "select-count",
                  rows: "count-result",
                  shows: badge("count-all"),
                  tone: "warning",
                  time: QUERY.slow,
                },
                { sql: "select-offset-40", rows: "rows-offset-40", shows: badge("read-60") },
              ],
              shows: badge("page-of"),
            },
            {
              request: "get-page-3-total",
              response: "page-3-estimate",
              api: badge("page-3"),
              queries: [
                { sql: "select-estimate", rows: "estimate-result", shows: badge("estimate") },
                { sql: "select-offset-40", rows: "rows-offset-40", shows: badge("read-60") },
              ],
              shows: badge("page-about"),
            },
          ],
          0.8,
        ),
      },
    },
    {
      id: "coming-back",
      chapterId: "front-end",
      scene: {
        focus: ["product-list", "api"],
        initial: { status: { "product-list": { tone: "info", badge: badge("in-the-dom") } } },
        beats: [
          wait(1.2),
          status("product-list", "info", badge("product-open")),
          wait(1.4),
          status("product-list", "info", badge("back")),
          status("api", "info", badge("no-request")),
          wait(1.6),
        ],
      },
    },
  ],
  scenarios: [
    {
      id: "mid-scroll",
      branchesFromStepId: "offset-pages",
      steps: [
        {
          id: "offset-repeats",
          scene: {
            focus: WITH_ADMIN,
            initial: {
              status: { "product-list": { tone: "info", badge: badge("page-one-shown") } },
            },
            beats: afterInsert({
              request: "get-page-2",
              response: "page-2",
              api: badge("page-2"),
              queries: [
                { sql: "select-offset-20", rows: "rows-offset-20", shows: badge("read-40") },
              ],
              shows: badge("twice"),
              showsTone: "error",
            }),
          },
        },
        {
          id: "cursor-steady",
          scene: {
            focus: WITH_ADMIN,
            initial: {
              status: { "product-list": { tone: "info", badge: badge("page-one-shown") } },
            },
            beats: afterInsert({
              request: "get-after-9981",
              response: "page-after-9981",
              api: badge("after", 9981),
              queries: [{ sql: "select-after-9981", rows: "rows-after-9981", ...READ_21 }],
              shows: badge("no-repeats"),
            }),
          },
        },
      ],
    },
    {
      id: "by-price",
      branchesFromStepId: "cursor-pages",
      steps: [
        {
          id: "ties-skipped",
          scene: {
            focus: MAIN,
            initial: {
              status: { "product-list": { tone: "info", badge: badge("price-page-one") } },
            },
            beats: pages([
              {
                request: "get-after-price",
                response: "page-after-price",
                api: badge("after-price"),
                queries: [{ sql: "select-after-price", rows: "rows-after-price", ...READ_21 }],
                shows: badge("skipped"),
                showsTone: "error",
              },
            ]),
          },
        },
        {
          id: "tie-breaker",
          scene: {
            focus: MAIN,
            initial: {
              status: { "product-list": { tone: "info", badge: badge("price-page-one") } },
            },
            beats: pages([
              {
                request: "get-after-price-id",
                response: "page-after-price-id",
                api: badge("after-price-id"),
                queries: [
                  { sql: "select-after-price-id", rows: "rows-after-price-id", ...READ_21 },
                ],
                shows: badge("no-gaps"),
              },
            ]),
          },
        },
      ],
    },
  ],
};
