import type { MessageCode, StepLinks } from "../../types";

/**
 * Language-free parts of the Request Cancellation module text: each step's terms and message,
 * the code of every message, and code used in worked examples. SERVER ONLY (see ../../text.ts).
 * Source: docs/modules/request-cancellation.md (approved 2026-11-28).
 */

/** What the shopper types, one search per keystroke (as in ../structure.ts). */
export const QUERIES = ["k", "ke", "ket", "kett", "kettl", "kettle"] as const;
/** How many products each query matches. */
const MATCHES: Readonly<Record<(typeof QUERIES)[number], number>> = {
  k: 214,
  ke: 96,
  ket: 31,
  kett: 12,
  kettl: 9,
  kettle: 9,
};

const KEY = "5d0c71e2-9a4b-4c1e-8f3d-6b2a90e4c715";

const ORDER = [
  "POST /orders HTTP/1.1",
  "Host: api.shop.example",
  "Content-Type: application/json",
  `Idempotency-Key: ${KEY}`,
  "",
  '{"productId":42,"quantity":1}',
];

const created = (headers: string[] = []): string[] => [
  "HTTP/1.1 201 Created",
  "Content-Type: application/json",
  ...headers,
  "",
  '{"id":1043,"productId":42,"status":"placed"}',
];

const perQuery = Object.fromEntries(
  QUERIES.flatMap((q): [string, MessageCode][] => [
    [
      `search-${q}`,
      {
        language: "http",
        lines: [
          `GET /search?q=${q} HTTP/1.1`,
          "Host: api.shop.example",
          "Accept: application/json",
        ],
      },
    ],
    [
      `query-${q}`,
      {
        language: "sql",
        lines: [
          "SELECT id, name FROM products",
          `WHERE search @@ to_tsquery('english', '${q}:*')`,
          "ORDER BY ts_rank(search, to_tsquery('english', '" + q + ":*')) DESC",
          "LIMIT 20;",
        ],
      },
    ],
    [
      `rows-${q}`,
      { language: "text", lines: [`${MATCHES[q]} products match "${q}"; first 20 returned`] },
    ],
    [
      `results-${q}`,
      {
        language: "http",
        lines: [
          "HTTP/1.1 200 OK",
          "Content-Type: application/json",
          "",
          `{"q":"${q}","total":${MATCHES[q]},"items":[{"id":42,"name":"Tea kettle","price":"4990.00","stock":318},…]}`,
        ],
      },
    ],
  ]),
);

export const messages: Readonly<Record<string, MessageCode>> = {
  ...perQuery,
  "get-prices": {
    language: "http",
    lines: ["GET /prices?ids=42,57,63 HTTP/1.1", "Host: pricing.internal"],
  },
  "prices-ok": {
    language: "http",
    lines: [
      "HTTP/1.1 200 OK",
      "Content-Type: application/json",
      "",
      '{"42":{"price":"4990.00","stock":318},"57":{"price":"3450.00","stock":12},…}',
    ],
  },
  abort: {
    language: "text",
    lines: [
      "controller.abort()",
      "HTTP/1.1: the browser closes the connection",
      "HTTP/2 and HTTP/3: it resets just this stream",
    ],
  },
  "cancel-query": {
    language: "text",
    lines: [
      "the client disconnected → the request's context is canceled",
      "→ the search query is stopped; Pricing is never called",
    ],
  },
  "answer-for-nobody": {
    language: "text",
    lines: [
      "HTTP/1.1 200 OK  {…}",
      "written to a connection the browser already closed: nobody reads it",
    ],
  },
  timeout: {
    language: "text",
    lines: ["AbortSignal.timeout(5000) fired", 'fetch rejected: DOMException name="TimeoutError"'],
  },
  "post-order": { language: "http", lines: ORDER },
  "abort-order": {
    language: "text",
    lines: ["controller.abort() 300 ms after Buy now", "the POST has already left the browser"],
  },
  "insert-order": {
    language: "sql",
    lines: [
      "INSERT INTO orders (id, product_id, quantity, status, idempotency_key)",
      `VALUES (1043, 42, 1, 'placed', '${KEY}');`,
    ],
  },
  "order-row": { language: "text", lines: ["1 row inserted: order 1043 is placed"] },
  "order-created": { language: "http", lines: created() },
  "post-order-retry": { language: "http", lines: ORDER },
  "key-lookup": {
    language: "sql",
    lines: ["SELECT id, status FROM orders", `WHERE idempotency_key = '${KEY}';`],
  },
  "key-found": { language: "text", lines: ["found: order 1043, placed"] },
  "order-replayed": { language: "http", lines: created(["Idempotent-Replayed: true"]) },
  "get-prices-deadline": {
    language: "http",
    lines: [
      "GET /prices?ids=42,57,63 HTTP/1.1",
      "Host: pricing.internal",
      "x-envoy-expected-rq-timeout-ms: 1800",
    ],
  },
  "results-no-prices": {
    language: "http",
    lines: [
      "HTTP/1.1 200 OK",
      "Content-Type: application/json",
      "",
      '{"q":"kettle","items":[{"id":42,"name":"Tea kettle","price":null}],"pricesUnavailable":true}',
    ],
  },
  "cancel-pricing": {
    language: "text",
    lines: ["AbortSignal.timeout(2000) fired", "the API closes its call to Pricing"],
  },
  "prices-late": {
    language: "text",
    lines: ["HTTP/1.1 200 OK  {…prices…}", "finished after 3.1 s: the API stopped waiting at 2 s"],
  },
};

/** Code used in the worked examples (not inspectable messages). */
export const exampleCode = {
  networkPanel: [
    "Name               Status  Time",
    "search?q=k         200     190 ms",
    "search?q=ke        200     210 ms",
    "search?q=ket       200     180 ms",
    "search?q=kett      200     900 ms",
    "search?q=kettl     200     220 ms",
    "search?q=kettle    200     200 ms",
  ],
  raceTimeline: [
    '0 ms     send "kett"',
    '150 ms   send "kettl"',
    '300 ms   send "kettle"',
    '500 ms   "kettle" answers  → show kettle ✓',
    '900 ms   "kett" answers    → show kett   ✗ (wrong list)',
  ],
  abortEffect: [
    "useEffect(() => {",
    "  const controller = new AbortController();",
    "  fetch(`/api/search?q=${encodeURIComponent(q)}`, { signal: controller.signal })",
    "    .then((r) => r.json())",
    "    .then(setResults)",
    "    .catch((error) => {",
    '      if (error.name !== "AbortError") setError(error);',
    "    });",
    "  return () => controller.abort(); // the next keystroke cancels this one",
    "}, [q]);",
  ],
  tanstack: [
    "useQuery({",
    '  queryKey: ["search", q],',
    "  queryFn: ({ signal }) => fetch(`/api/search?q=${q}`, { signal }).then((r) => r.json()),",
    "});",
  ],
  canceled: ["search?q=kettle    (canceled)    navigated away after 120 ms"],
  timeout: [
    "const signal = AbortSignal.any([controller.signal, AbortSignal.timeout(5000)]);",
    "try {",
    "  const response = await fetch(url, { signal });",
    "} catch (error) {",
    '  if (error.name === "TimeoutError") showRetry(); // too slow',
    '  else if (error.name === "AbortError") return; // replaced or left: nothing to do',
    "  else throw error;",
    "}",
  ],
  serverLog: [
    "GET /search?q=k        200  190 ms   client gone (wrote to a closed connection)",
    "GET /search?q=ke       200  210 ms   client gone",
    "…",
    "GET /search?q=kettle   200  200 ms",
  ],
  goContext: [
    "func search(w http.ResponseWriter, r *http.Request) {",
    "    ctx := r.Context() // cancelled when the shopper's browser goes away",
    '    rows, err := db.QueryContext(ctx, searchSQL, r.URL.Query().Get("q"))',
    "    if err != nil {",
    "        return // context canceled: nobody to answer",
    "    }",
    "    prices, err := pricing.Get(ctx, ids(rows)) // the same ctx goes downstream",
    "    ...",
    "}",
  ],
  nodeClose: [
    "const controller = new AbortController();",
    'res.on("close", () => {',
    "  if (!res.writableFinished) controller.abort(); // the client left early",
    "});",
    "const rows = await searchProducts(q, { signal: controller.signal });",
    "const prices = await fetch(pricingUrl, { signal: controller.signal });",
  ],
  order: ORDER,
  orderOutcome: [
    "abort after 80 ms   → the UI doesn't know",
    'retry, same key     → 201 Created (replayed)  {"id":1043,"status":"placed"}',
  ],
  ignoreFlag: [
    "useEffect(() => {",
    "  let ignore = false;",
    "  search(q).then((results) => {",
    "    if (!ignore) setResults(results);",
    "  });",
    "  return () => {",
    "    ignore = true; // the request still runs; its answer is ignored",
    "  };",
    "}, [q]);",
  ],
  pricingDeadline: [
    "const prices = await fetch(pricingUrl, { signal: AbortSignal.timeout(2000) })",
    "  .then((r) => r.json())",
    "  .catch(() => null); // no prices: show the results anyway",
  ],
  deadlineDown: [
    'API      deadline 2 s → calls Pricing with "1.8 s left"',
    "Pricing  stops at 1.8 s → no work after the API has given up",
  ],
};

export const steps: Readonly<Record<string, StepLinks>> = {
  // Main path
  "one-per-keystroke": { terms: ["search-as-you-type", "stale-request"], message: "search-kettle" },
  "the-race": { terms: ["race-condition", "out-of-order-responses"], message: "results-kett" },
  "abort-controller": {
    terms: ["abort-controller", "abort-signal", "abort-error"],
    message: "abort",
  },
  "leaving-the-page": { terms: ["effect-cleanup", "unmount"], message: "abort" },
  timeouts: { terms: ["timeout", "timeout-error"], message: "timeout" },
  "server-keeps-working": {
    terms: ["client-disconnect", "wasted-work"],
    message: "answer-for-nobody",
  },
  "passing-it-on": { terms: ["cancellation-propagation", "context"], message: "cancel-query" },
  writes: { terms: ["unknown-outcome", "idempotency-key"], message: "post-order" },
  // Scenario: just ignore the old answer
  "ignore-flag": { terms: ["race-condition", "wasted-work"], message: "results-kett" },
  // Scenario: the deadline runs out
  "pricing-slow": { terms: ["deadline", "partial-response"], message: "cancel-pricing" },
  "deadline-down": {
    terms: ["deadline", "deadline-propagation"],
    message: "get-prices-deadline",
  },
};
