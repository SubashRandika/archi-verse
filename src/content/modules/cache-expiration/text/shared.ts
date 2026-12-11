import type { MessageCode, StepLinks } from "../../types";

/**
 * Language-free parts of the Cache Expiration module text: each step's terms and message, the
 * code of every message, and code used in worked examples. SERVER ONLY (see ../../text.ts).
 * Source: docs/modules/cache-expiration.md (approved 2026-12-11).
 *
 * Prices, lifetimes and read counts are illustrative. The percentages and other numbers marked
 * "tried out" come from simulations (.playwright-mcp/cx-tryout); Redis's behaviour comes from its
 * docs, and no Redis was run. Example lines stay under about 38 characters.
 */

const http = (...lines: string[]): MessageCode => ({ language: "http", lines });
const sql = (...lines: string[]): MessageCode => ({ language: "sql", lines });
const text = (...lines: string[]): MessageCode => ({ language: "text", lines });

const HOST = "Host: shop.example";
const OK = "HTTP/1.1 200 OK";
const JSON_TYPE = "Content-Type: application/json";
const json = (id: number, price: number) => `{"id":${id},"price":${price}}`;
const get = (id: number) => http(`GET /api/products/${id} HTTP/1.1`, HOST);
const ok = (price: number, ...headers: string[]) =>
  http(OK, JSON_TYPE, ...headers, "", json(42, price));
const set = (id: number, price: number, lifetime?: number) =>
  text(`SET product:${id}`, `  '${json(id, price)}'`, ...(lifetime ? [`  EX ${lifetime}`] : []));

export const messages: Readonly<Record<string, MessageCode>> = {
  // Kai's page, the CDN and the app server
  "get-kettle": get(42),
  "get-mug": get(43),
  "ok-100": ok(100),
  "ok-80": ok(80),
  "ok-60": ok(100, "Cache-Control: max-age=60"),
  "ok-12": ok(100, "Cache-Control: max-age=12"),
  "not-found": http("HTTP/1.1 404 Not Found"),
  // The copies in Redis
  "get-42": text("GET product:42"),
  "get-43": text("GET product:43"),
  "get-44": text("GET product:44"),
  "getex-42": text("GETEX product:42 EX 300"),
  "getex-43": text("GETEX product:43 EX 300"),
  "hit-42": text(`'${json(42, 100)}'`, "(HIT)"),
  nil: text("(nil)  MISS"),
  "set-42": set(42, 100, 300),
  "set-43": set(43, 25, 300),
  "set-44": set(44, 60, 300),
  "set-42-80": set(42, 80, 300),
  "set-42-random": set(42, 100, 312),
  "set-43-random": set(43, 25, 341),
  "set-44-random": set(44, 60, 327),
  "set-44-plain": set(44, 60),
  "set-45": set(45, 35, 300),
  "hset-43": text("HSET product:43 price 20"),
  "ttl-42": text("TTL product:42"),
  "ttl-12": text("(integer) 12"),
  "set-no": text("SET product:43 'null'", "  EX 30"),
  "hit-no": text("'null'", "(HIT: there's no such product)"),
  // The database
  "read-42": sql("SELECT * FROM products", "WHERE id = 42"),
  "read-43": sql("SELECT * FROM products", "WHERE id = 43"),
  "read-any": sql("SELECT * FROM products", "WHERE id = …"),
  "row-100": text("{ id: 42, price: 100 }"),
  "row-80": text("{ id: 42, price: 80 }"),
  "row-none": text("(0 rows)"),
};

/** Code in the worked examples (the same in every language). */
export const exampleCode = {
  useBy: [
    "SET product:42 '{…}' EX 300",
    "TTL product:42   → 300",
    "  (two minutes later)",
    "TTL product:42   → 180",
    "  (three more minutes)",
    "TTL product:42   → -2   it's gone",
  ],
  atZero: [
    "12:00:00  SET product:43 '{…}' EX 300",
    "12:05:00  expired, still in memory",
    "          (a GET now returns nil)",
    "12:05:02  a sweep finds it: removed",
  ],
  resets: [
    "SET product:42 '{…}' EX 300   → 300",
    "HSET product:43 price 20      → 120",
    "SET product:44 '{…}'          → -1 ✗",
    "SET product:44 '{…}' KEEPTTL  → kept",
  ],
  howLong: [
    "one read a second, trips saved:",
    "  1 second     50%",
    "  10 seconds   91%",
    "  1 minute     98%",
    "  1 hour       99.97%",
    "saved = reads / (reads + 1)",
    "  (reads in one lifetime)",
  ],
  storedOrUsed: [
    "# fixed: reading changes nothing",
    "GET product:42",
    "# sliding: reading starts it again",
    "GETEX product:43 EX 300",
  ],
  notAtOnce: [
    "// 5 minutes, plus up to 1 more",
    "const extra = Math.random() * 60;",
    "const ttl = 300 + Math.floor(extra);",
    "await cache.set(key, json, {",
    "  expiration: {",
    '    type: "EX",',
    "    value: ttl,",
    "  },",
    "});",
  ],
  addUp: [
    "shared cache    300 s",
    "CDN            + 60 s",
    "Kai's page     + 60 s",
    "worst case      420 s = 7 minutes",
    "",
    "TTL product:42 → 12",
    "Cache-Control: max-age=12",
  ],
  fullEarly: [
    "INFO stats",
    "  keyspace_hits:9500",
    "  keyspace_misses:500   → 95% hits",
    "  expired_keys:480      time was up",
    "  evicted_keys:3        no room",
  ],
  everyRead: [
    "12:00:00  GETEX … EX 300  → 100",
    "12:00:20  GETEX … EX 300  → 100",
    "(4,320 reads a day)",
    "the clock never gets below 280",
  ],
  withAnEnd: [
    "// the copy remembers when to end",
    "const left = copy.endsAt - now;",
    "if (left <= 0) return load();",
    "const ttl = Math.min(300, left);",
  ],
  everyMiss: [
    "const p = await db.find(id); // null",
    "if (p) await cache.set(key, json);",
    "return p; // nothing was stored",
  ],
  rememberNo: [
    "const p = await db.find(id);",
    "const json = JSON.stringify(p);",
    '// null is stored too, as "null"',
    "const value = p ? 300 : 30;",
    "await cache.set(key, json, {",
    '  expiration: { type: "EX", value },',
    "});",
  ],
} as const;

export const steps: Readonly<Record<string, StepLinks>> = {
  // Main path
  "use-by": { terms: ["ttl"], message: "set-42" },
  "at-zero": { terms: ["passive-expiration", "active-expiration"], message: "nil" },
  resets: { terms: ["volatile-key"], message: "hset-43" },
  "how-long": { terms: ["hit-rate", "staleness"], message: "hit-42" },
  "stored-or-used": {
    terms: ["absolute-expiration", "sliding-expiration"],
    message: "getex-43",
  },
  "not-at-once": { terms: ["jitter"], message: "set-42-random" },
  "add-up": { terms: ["stale-time", "gc-time"], message: "ok-12" },
  "full-early": { terms: ["eviction", "lru", "lfu"], message: "set-45" },
  // Scenario: the price that never changed
  "every-read": { terms: ["sliding-expiration", "staleness"], message: "getex-42" },
  "with-an-end": { terms: ["absolute-expiration"], message: "set-42-80" },
  // Scenario: the product that isn't there
  "every-miss": { terms: ["cache-penetration"], message: "row-none" },
  "remember-no": { terms: ["negative-caching"], message: "set-no" },
};
