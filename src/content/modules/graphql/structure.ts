import type { Beat, SceneLayout } from "@/lib/scene-spec";
import { badge, burst, send, stage, status, timed, wait, work, type TimedBeat } from "../beats";
import type { LearningModule } from "../types";

/**
 * GraphQL, one query shaped like the page: scene layout, steps and scenarios.
 * Source of truth for the content: docs/modules/graphql.md (approved 2026-12-01).
 * The text lives in ./text (server only). Badges show the (illustrative) real values; playback
 * compresses time. The Shop API's stations are the phases of a query: Parse, Validate, Execute.
 */

const layout: SceneLayout = {
  components: [
    { id: "page", kind: "client", label: "Product page", role: "Client", position: [-9, 0, 0] },
    {
      id: "cache",
      kind: "cache",
      label: "Client cache",
      role: "In the browser",
      position: [-9, 0, -5.5],
    },
    {
      id: "cdn",
      kind: "cache",
      label: "CDN",
      role: "Edge cache",
      // Its wires appear in step 8 only.
      position: [-5.5, 0, 5],
      labelPlacement: "below",
    },
    {
      id: "api",
      kind: "gateway",
      label: "Shop API",
      role: "GraphQL server",
      position: [-2, 0, 0],
      stages: [
        { id: "parse", label: "Parse" },
        { id: "validate", label: "Validate" },
        { id: "execute", label: "Execute" },
      ],
    },
    {
      id: "products",
      kind: "service",
      label: "Products",
      role: "Backend service",
      position: [5, 0, -5],
    },
    {
      id: "reviews",
      kind: "service",
      label: "Reviews",
      role: "Backend service",
      position: [5, 0, 0],
      labelPlacement: "below",
    },
    {
      id: "users",
      kind: "service",
      label: "Users",
      role: "Backend service",
      position: [5, 0, 5],
      labelPlacement: "below",
    },
  ],
  connections: [
    { id: "page-api", from: "page", to: "api" },
    { id: "page-cache", from: "page", to: "cache", style: "dashed" },
    { id: "page-cdn", from: "page", to: "cdn", hidden: true },
    { id: "cdn-api", from: "cdn", to: "api", hidden: true },
    { id: "api-products", from: "api", to: "products" },
    { id: "api-reviews", from: "api", to: "reviews" },
    { id: "api-users", from: "api", to: "users" },
  ],
};

/** Travel times, one way (compressed). */
const T = { leg: 0.6, service: 0.5, cache: 0.4 } as const;

const REVIEWS = 10;

type Flow = "request" | "response" | "error";

/** A packet that doesn't hold up the beats after it (for `timed`). */
const packet = (connection: string, flow: Flow, message: string, duration: number, back = false) =>
  send(connection, flow, { message, duration, next: 0, back });

/** The page sends something to the Shop API. */
const ask = (message: string): Beat => send("page-api", "request", { message, duration: T.leg });

/** The Shop API answers the page. */
const answer = (message: string, flow: Flow = "response"): Beat =>
  send("page-api", flow, { message, back: true, duration: T.leg });

/** One call from the Shop API to a service and back. */
const call = (service: string, request: string, reply: string, flow: Flow = "response"): Beat[] => [
  send(`api-${service}`, "request", { message: request, duration: T.service }),
  work(service, 0.3),
  send(`api-${service}`, flow, { message: reply, back: true, duration: T.service }),
];

/** Parse and Validate light in turn. */
const check = (): Beat[] => [stage("api", "parse", 0.3), stage("api", "validate", 0.3)];

/** Products and Reviews at the same time; Execute stays lit while they work. */
function productAndReviews(reviews: Flow = "response"): Beat[] {
  const turn = 2 * T.service + 0.3;
  const failed = reviews === "error";
  const events: TimedBeat[] = [
    { at: 0, beat: stage("api", "execute", turn + 0.2) },
    { at: 0, beat: packet("api-products", "request", "load-product", T.service) },
    { at: 0.05, beat: packet("api-reviews", "request", "load-reviews", T.service) },
    { at: T.service, beat: work("products", 0.3) },
    { at: T.service + 0.05, beat: work("reviews", 0.3, failed ? { tone: "error" } : {}) },
    {
      at: T.service + 0.3,
      beat: packet("api-products", "response", "product-row", T.service, true),
    },
    {
      at: T.service + 0.35,
      beat: packet(
        "api-reviews",
        reviews,
        failed ? "reviews-down" : "review-rows",
        T.service,
        true,
      ),
    },
  ];
  return [...timed(events), wait(0.3)];
}

// ----- Chapter 1: One query, one answer ------------------------------------------------------

function threeRequests(): Beat[] {
  const rest = (request: string, service: string, inner: string, row: string, reply: string) => [
    ask(request),
    work("api", 0.2),
    ...call(service, inner, row),
    answer(reply),
  ];
  return [
    ...rest("rest-product", "products", "load-product", "product-row", "product-41"),
    status("api", "warning", badge("over-fetch")),
    ...rest("rest-reviews", "reviews", "load-reviews", "review-rows", "reviews-10"),
    ...rest("rest-users", "users", "load-users", "user-rows", "users-10"),
    status("page", "warning", badge("rest-trips")),
    wait(1),
  ];
}

function oneQuery(): Beat[] {
  return [
    ask("gql-query"),
    ...check(),
    stage("api", "execute", 0.8),
    answer("gql-data"),
    status("page", "info", badge("one-trip")),
    wait(1),
  ];
}

function schemaCheck(): Beat[] {
  return [
    ask("gql-typo"),
    stage("api", "parse", 0.3),
    stage("api", "validate", 0.6, "error"),
    status("api", "error", badge("rejected")),
    answer("gql-invalid", "error"),
    wait(1.2),
  ];
}

// ----- Chapter 2: Inside the server ----------------------------------------------------------

function resolvers(): Beat[] {
  return [
    ask("gql-query"),
    ...check(),
    status("api", "info", badge("parallel")),
    ...productAndReviews(),
    answer("gql-data"),
    wait(1),
  ];
}

function nPlusOne(): Beat[] {
  return [
    ask("gql-query"),
    ...check(),
    ...productAndReviews(),
    // Each review's author resolver asks for its own user.
    stage("api", "execute", 0.2),
    ...burst({
      connection: "api-users",
      count: REVIEWS,
      every: 0.14,
      travel: T.service,
      message: "load-user",
      onArrive: (index) => status("users", "warning", badge("n-plus-one", index + 1)),
    }),
    work("users", 0.3),
    ...burst({
      connection: "api-users",
      flow: "response",
      back: true,
      count: REVIEWS,
      every: 0.14,
      travel: T.service,
      message: "user-row",
    }),
    answer("gql-data"),
    wait(1),
  ];
}

function batching(): Beat[] {
  return [
    ask("gql-query"),
    ...check(),
    ...productAndReviews(),
    stage("api", "execute", 0.2),
    ...call("users", "load-users", "user-rows"),
    status("users", "info", badge("batched")),
    answer("gql-data"),
    wait(1),
  ];
}

// ----- Chapter 3: On the front end -----------------------------------------------------------

function mutationAndCache(): Beat[] {
  return [
    ask("gql-mutation"),
    ...check(),
    stage("api", "execute", 0.2),
    ...call("reviews", "save-review", "review-saved"),
    answer("mutation-data"),
    send("page-cache", "request", { message: "cache-write", duration: T.cache }),
    work("cache", 0.3),
    status("cache", "info", badge("updated")),
    wait(1),
    // The shopper opens the product again: the page reads it from the cache.
    send("page-cache", "request", { message: "cache-read", duration: T.cache }),
    work("cache", 0.2),
    send("page-cache", "response", { message: "cache-hit", back: true, duration: T.cache }),
    status("page", "info", badge("from-cache")),
    wait(1),
  ];
}

function persistedQueries(): Beat[] {
  const viaCdn = (request: string, reply: string): Beat[] => [
    send("page-cdn", "request", { message: request, duration: T.leg }),
    send("cdn-api", "request", { message: request, duration: T.leg }),
    ...check(),
    stage("api", "execute", 0.4),
    send("cdn-api", "response", { message: reply, back: true, duration: T.leg }),
  ];
  return [
    // A POST passes through the CDN untouched.
    ...viaCdn("gql-post", "gql-data"),
    status("cdn", "warning", badge("post-miss")),
    send("page-cdn", "response", { message: "gql-data", back: true, duration: T.leg }),
    wait(0.6),
    // The same query as a persisted-query GET: a miss, then the CDN keeps the answer.
    ...viaCdn("apq-get", "apq-data"),
    work("cdn", 0.3),
    status("cdn", "info", badge("cdn-miss")),
    send("page-cdn", "response", { message: "apq-data", back: true, duration: T.leg }),
    wait(0.6),
    // The next visitor's GET is answered at the edge.
    send("page-cdn", "request", { message: "apq-get", duration: T.leg }),
    work("cdn", 0.3),
    send("page-cdn", "response", { message: "cdn-hit", back: true, duration: T.leg }),
    status("cdn", "info", badge("cdn-hit")),
    wait(1),
  ];
}

// ----- Scenarios -----------------------------------------------------------------------------

function partialData(): Beat[] {
  return [
    ask("gql-query"),
    ...check(),
    ...productAndReviews("error"),
    answer("partial-data"),
    status("page", "warning", badge("partial")),
    wait(1.2),
  ];
}

function tooDeep(): Beat[] {
  /** One level of the nested query: review loads at once, then one batched user call. */
  const level = (count: number, shown: string, last: boolean): Beat[] => [
    ...burst({
      connection: "api-reviews",
      count,
      every: 0.06,
      travel: T.service,
      message: "load-reviews",
    }),
    work("reviews", 0.4, { tone: last ? "error" : "warning" }),
    status("reviews", last ? "error" : "warning", badge(shown)),
    ...burst({
      connection: "api-reviews",
      flow: "response",
      back: true,
      count,
      every: 0.06,
      travel: T.service,
      message: "review-rows",
    }),
    ...call("users", "load-users", "user-rows"),
  ];
  return [
    ask("deep-query"),
    ...check(),
    stage("api", "execute", 0.2),
    ...level(1, "deep-1", false),
    ...level(4, "deep-2", false),
    ...level(10, "deep-3", true),
    stage("api", "execute", 0.8, "warning"),
    send("page-api", "response", { message: "deep-data", back: true, duration: 1.4 }),
    wait(1),
  ];
}

function depthLimit(): Beat[] {
  return [
    ask("deep-query"),
    stage("api", "parse", 0.3),
    stage("api", "validate", 0.6, "error"),
    status("api", "error", badge("too-deep")),
    answer("depth-error", "error"),
    wait(1.2),
  ];
}

// ----- The module ----------------------------------------------------------------------------

/** The whole scene: steps that light only a few parts still keep the same camera. */
const ALL = ["page", "cache", "cdn", "api", "products", "reviews", "users"];
const SERVER = ["page", "api", "products", "reviews", "users"];

const scene = (focus: string[], beats: Beat[]) => ({ focus, frame: ALL, beats });

export const graphqlModule: LearningModule = {
  id: "graphql",
  layout,
  chapters: [{ id: "query" }, { id: "server" }, { id: "front-end" }],
  steps: [
    { id: "rest", chapterId: "query", scene: scene(SERVER, threeRequests()) },
    { id: "one-query", chapterId: "query", scene: scene(["page", "api"], oneQuery()) },
    { id: "schema", chapterId: "query", scene: scene(["page", "api"], schemaCheck()) },
    {
      id: "resolvers",
      chapterId: "server",
      scene: scene(["page", "api", "products", "reviews"], resolvers()),
    },
    { id: "n-plus-one", chapterId: "server", scene: scene(SERVER, nPlusOne()) },
    { id: "dataloader", chapterId: "server", scene: scene(SERVER, batching()) },
    {
      id: "mutations-cache",
      chapterId: "front-end",
      scene: scene(["page", "cache", "api", "reviews"], mutationAndCache()),
    },
    {
      id: "persisted",
      chapterId: "front-end",
      scene: scene(["page", "cdn", "api"], persistedQueries()),
    },
  ],
  scenarios: [
    {
      id: "service-fails",
      branchesFromStepId: "resolvers",
      steps: [
        {
          id: "partial-data",
          scene: {
            ...scene(["page", "api", "products", "reviews"], partialData()),
            initial: { status: { reviews: { tone: "down", badge: badge("down") } } },
          },
        },
      ],
    },
    {
      id: "too-deep",
      branchesFromStepId: "dataloader",
      steps: [
        { id: "no-limit", scene: scene(["page", "api", "reviews", "users"], tooDeep()) },
        { id: "depth-limit", scene: scene(["page", "api", "reviews", "users"], depthLimit()) },
      ],
    },
  ],
};
