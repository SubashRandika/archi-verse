import type { MessageCode, StepLinks } from "../../types";

/**
 * Language-free parts of the Cache Invalidation module text: each step's terms and message, the
 * code of every message, and code used in worked examples. SERVER ONLY (see ../../text.ts).
 * Source: docs/modules/cache-invalidation.md (approved 2026-12-11).
 *
 * Prices, lifetimes and tags are illustrative; `cdn.purgeTag` and `db.update` are stand-ins. The
 * races and TanStack Query were tried out (.playwright-mcp/ci-tryout); Redis's IFEQ, the CDN and
 * change data capture come from the docs. Example lines stay under about 38 characters.
 */

const http = (...lines: string[]): MessageCode => ({ language: "http", lines });
const sql = (...lines: string[]): MessageCode => ({ language: "sql", lines });
const text = (...lines: string[]): MessageCode => ({ language: "text", lines });

const HOST = "Host: shop.example";
const OK = "HTTP/1.1 200 OK";
const JSON_TYPE = "Content-Type: application/json";
const kettle = (price: number) => `{"id":42,"price":${price}}`;
const okKettle = (price: number) => http(OK, JSON_TYPE, "", kettle(price));
const patch = (price: number) =>
  http("PATCH /api/products/42 HTTP/1.1", HOST, JSON_TYPE, "", `{"price":${price}}`);
const update = (price: number) => sql("UPDATE products", `SET price = ${price}`, "WHERE id = 42");
const row = (price: number) => text(`{ id: 42, price: ${price} }`);
const setCache = (price: number) => text("SET product:42", `  '${kettle(price)}'`, "  EX 300");
const inPage = (data: string) => text('["products", 42] →', `  ${data}`);

export const messages: Readonly<Record<string, MessageCode>> = {
  // Kai's page, the CDN and the app server
  "get-42": http("GET /api/products/42 HTTP/1.1", HOST),
  "ok-100": okKettle(100),
  "ok-80": okKettle(80),
  "ok-70": okKettle(70),
  "if-none-match": http("GET /api/products/42 HTTP/1.1", HOST, 'If-None-Match: "v1"'),
  "not-modified": http("HTTP/1.1 304 Not Modified", 'ETag: "v1"'),
  "tagged-42": http(OK, JSON_TYPE, "Cache-Tag: product-42", "", kettle(100)),
  "tagged-sale": http(OK, JSON_TYPE, "Cache-Tag: product-42, product-43", "", "[…the sale list…]"),
  "purge-42": text("purge tag product-42"),
  "live-42": text("(WebSocket message)", '{"id":42}'),
  // The memory of Kai's page
  "page-100": inPage(kettle(100)),
  "page-80": inPage(kettle(80)),
  "page-70": inPage(kettle(70)),
  "page-review": inPage('{"id":42,"price":80,"reviews":1}'),
  invalidate: text("invalidateQueries({", '  queryKey: ["products", 42],', "})"),
  // The shop manager's changes
  "patch-90": patch(90),
  "patch-80": patch(80),
  "patch-70": patch(70),
  "hand-sql": update(80),
  // The database
  "update-90": update(90),
  "update-80": update(80),
  "update-70": update(70),
  "read-42": sql("SELECT * FROM products", "WHERE id = 42"),
  "row-100": row(100),
  "row-80": row(80),
  "row-70": row(70),
  "row-review": text("{ id: 42, price: 80, reviews: 1 }"),
  "insert-review": sql("INSERT INTO reviews", "(product_id, text)", "VALUES (42, 'Yummy!')"),
  "change-log": text("products, id 42, updated"),
  // The shared cache
  "get-key": text("GET product:42"),
  nil: text("(nil)  MISS"),
  "hit-100": text(`'${kettle(100)}'`, "(HIT)"),
  "set-100": setCache(100),
  "set-90": setCache(90),
  "set-80": setCache(80),
  "del-42": text("DEL product:42"),
  "take-ticket": text("SET product:42 ticket:7", "  NX EX 10"),
  "set-if-ticket": text("SET product:42", `  '${kettle(100)}'`, "  IFEQ ticket:7 EX 300"),
  refused: text("(nil)", "(the ticket is gone)"),
  // Kai's review
  "post-review": http(
    "POST /api/products/42/reviews HTTP/1.1",
    HOST,
    JSON_TYPE,
    "",
    '{"text":"Yummy!"}',
  ),
  "review-saved": http("HTTP/1.1 201 Created"),
  "ok-review": http(OK, JSON_TYPE, "", '{"id":42,"price":80,"reviews":1}'),
};

/** Code in the worked examples (the same in every language). */
export const exampleCode = {
  whereCopies: [
    "Products DB                 80 ✓",
    "shared cache: product:42   100 ✗",
    "CDN: /api/products/42      100 ✗",
    "Kai's page: products, 42   100 ✗",
  ],
  waitAskTell: [
    "wait: EX 300       wrong ≤ 5 min",
    "ask:  ETag, 304    right, a trip each",
    "tell: DEL, purge   wrong for a moment",
  ],
  changeOrDelete: [
    "// ✗ two changes can cross",
    "await db.update(42, { price });",
    "await cache.set(key, json);",
    "// ✓ the order can't matter",
    "await db.update(42, { price });",
    "await cache.del(key);",
  ],
  slowReader: [
    "a miss leaves a ticket for 10 s:",
    "SET product:42 ticket:7 NX EX 10",
    "the change deletes it:",
    "DEL product:42",
    "the slow reader is refused:",
    "SET product:42 '{…}' IFEQ ticket:7",
    "  EX 300",
    "→ (nil)",
  ],
  whatElse: [
    "/api/products/42",
    "  Cache-Tag: product-42",
    "/api/sale",
    "  Cache-Tag: product-42, product-43",
    "purge tag product-42 → both gone",
  ],
  whatOrder: [
    "await db.update(42, { price: 80 });",
    'await cache.del("product:42");',
    'await cdn.purgeTag("product-42");',
    "// and then the page asks again",
  ],
  ownScreen: [
    "useMutation({",
    "  mutationFn: postReview,",
    "  onSuccess: () =>",
    "    client.invalidateQueries({",
    '      queryKey: ["products", 42],',
    "    }),",
    "});",
  ],
  otherScreens: [
    "socket.onmessage = (e) => {",
    "  const { id } = JSON.parse(e.data);",
    "  client.invalidateQueries({",
    '    queryKey: ["products", id],',
    "  });",
    "};",
  ],
  outsideFirst: [
    "1. purge the CDN",
    "2. Kai asks → CDN miss",
    "   → shared cache: 100 → CDN: 100",
    "3. delete from the shared cache",
    "the CDN keeps 100 ✗",
  ],
  insideFirst: [
    'await cache.del("product:42");',
    'await cdn.purgeTag("product-42");',
    "// not Promise.all: the order matters",
  ],
  nobodyTold: [
    "-- at a database console",
    "UPDATE products SET price = 80",
    "WHERE id = 42;",
    "-- no app code ran: nothing cleared",
  ],
  listenDb: [
    "the database's log says:",
    "  products, id 42, updated",
    "the listener does:",
    '  cache.del("product:42")',
    '  cdn.purgeTag("product-42")',
  ],
} as const;

export const steps: Readonly<Record<string, StepLinks>> = {
  // Main path
  "where-copies": { terms: ["cache-invalidation", "source-of-truth"], message: "update-80" },
  "wait-ask-tell": { terms: ["expiration", "revalidation"], message: "if-none-match" },
  "change-or-delete": { terms: ["idempotent", "write-through"], message: "del-42" },
  "slow-reader": { terms: ["race-condition", "lease"], message: "set-if-ticket" },
  "what-else": { terms: ["cache-tag"], message: "tagged-sale" },
  "what-order": { terms: ["purge"], message: "purge-42" },
  "own-screen": { terms: ["query-key", "read-your-own-writes"], message: "invalidate" },
  "other-screens": { terms: ["polling", "refetch-on-focus"], message: "live-42" },
  // Scenario: the wrong order
  "outside-first": { terms: ["purge"], message: "hit-100" },
  "inside-first": { terms: ["source-of-truth"], message: "del-42" },
  // Scenario: the back door
  "nobody-told": { terms: ["expiration"], message: "hand-sql" },
  "listen-db": { terms: ["cdc"], message: "change-log" },
};
