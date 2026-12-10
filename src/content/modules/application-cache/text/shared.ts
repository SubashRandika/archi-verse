import type { MessageCode, StepLinks } from "../../types";

/**
 * Language-free parts of the Application Cache module text: each step's terms and message, the
 * code of every message, and code used in worked examples. SERVER ONLY (see ../../text.ts).
 * Source: docs/modules/application-cache.md (approved 2026-12-09).
 *
 * The values are illustrative: prices, timings and keys. The behaviour shown (hits and misses,
 * LRU, lifetimes, the shared object, one load for fifty callers, React cache() per request) was
 * tried out with Node 22, lru-cache 11.5.3 and React 19.3 against a simulated database
 * (.playwright-mcp/ac-tryout). Example lines stay under about 36 characters.
 */

const http = (...lines: string[]): MessageCode => ({ language: "http", lines });
const sql = (...lines: string[]): MessageCode => ({ language: "sql", lines });
const text = (...lines: string[]): MessageCode => ({ language: "text", lines });

const HOST = "Host: shop.example";
const OK = "HTTP/1.1 200 OK";
const HTML = "Content-Type: text/html";
const JSON_TYPE = "Content-Type: application/json";
const PAGE = "/products/42";
const get = (path: string, ...headers: string[]) => http(`GET ${path} HTTP/1.1`, HOST, ...headers);
const page = (price: number) => http(OK, HTML, "", "<h1>Kettle</h1>", `<p>${price}</p>`);
const row = (price: number) => text(`{ id: 42, name: "Kettle",`, `  price: ${price} }`);
const KAI = "Cookie: session=kai…";
const MIA = "Cookie: session=mia…";

export const messages: Readonly<Record<string, MessageCode>> = {
  // The page and the database
  "get-page": get(PAGE),
  "read-product": sql("SELECT * FROM products", "WHERE id = 42"),
  "product-row": row(100),
  "product-row-80": row(80),
  "ok-page": page(100),
  "ok-page-80": page(80),
  "ok-page-100": page(100),
  // The cache
  "cache-get": text('cache.get("product:42")'),
  "cache-miss": text("undefined  (MISS)"),
  "cache-set": text('cache.set("product:42", p)'),
  "cache-hit": text("{ id: 42, price: 100 }", "(HIT)"),
  // Memoization
  "memo-lookup": text('memo.has("100|0.08")'),
  "memo-lookup-15": text('memo.has("100|0.15")'),
  "memo-miss": text("false  (run it)"),
  "memo-store": text('memo.set("100|0.08", 108)'),
  "memo-store-15": text('memo.set("100|0.15", 115)'),
  "memo-hit": text("108  (from the memo)"),
  "memo-object": text("memo.get({ id: 42 })", "(a new object)"),
  // Lifetimes and limits
  "get-search": get("/search?q=…"),
  "cache-set-search": text('lru.set("search:…", hits)'),
  "map-set-search": text('map.set("search:…", hits)', "(no limit)"),
  // Changing the data
  "patch-price": http("PATCH /api/products/42 HTTP/1.1", HOST, JSON_TYPE, "", '{"price":80}'),
  "update-price": sql("UPDATE products", "SET price = 80", "WHERE id = 42"),
  updated: text("1 row updated"),
  "cache-delete": text('cache.delete("product:42")'),
  "ok-updated": http("HTTP/1.1 204 No Content"),
  "cache-hit-100": text("{ id: 42, price: 100 }", "(HIT, the old copy)"),
  // What not to cache
  "get-cart": get("/api/cart", KAI),
  "get-cart-mia": get("/api/cart", MIA),
  "set-cart-bad": text('cache.set("cart", cart)'),
  "get-cart-bad": text('cache.get("cart")'),
  "cart-kai": text('["kettle"]  (Kai’s)'),
  "ok-cart-kai": http(OK, JSON_TYPE, "", '["kettle"]'),
  "ok-cart-wrong": http(OK, JSON_TYPE, "", '["kettle"]'),
  "set-cart-kai": text('cache.set("cart:kai", cart)'),
  "get-cart-mia-key": text('cache.get("cart:mia")'),
  "ok-cart-mia": http(OK, JSON_TYPE, "", "[]"),
  "post-checkout": http("POST /api/checkout HTTP/1.1", HOST, KAI),
  "read-price": sql("SELECT price FROM products", "WHERE id = 42"),
  "price-80": text("{ price: 80 }"),
  "ok-checkout": http("HTTP/1.1 201 Created", "Location: /orders/9921"),
  // Caching for one request
  "rcache-call": text("getProduct(42)", "(wrapped in React cache)"),
  "rcache-hit": text("the same result,", "this request only"),
  // Scenario: the shared object
  "get-page-vip": get(PAGE, KAI, "(Kai is a VIP)"),
  "cache-ref": text("the cached object itself"),
  mutate: text("p.price = p.price * 0.8"),
  "ok-page-vip": page(80),
  "cache-hit-80": text("{ id: 42, price: 80 }", "(HIT, changed by Kai’s request)"),
  "cache-copy": text("structuredClone(cached)"),
  // Scenario: many misses at once
  "ok-page-slow": http(OK, HTML, "(after waiting for the database)"),
  "load-shared": text('loads.get("product:42")', "(the same promise)"),
  "load-done": text("promise resolved", "→ 50 callers"),
};

/** Code in the worked examples (the same in every language). */
export const exampleCode = {
  sameWorkTwice: [
    "async function getProduct(id) {",
    "  // a database round trip, every call",
    "  return db.find(id);",
    "}",
    "// Kai: 50 ms · Mia: 50 ms",
  ],
  lookThenLoad: [
    "const cache = new Map();",
    "async function getProduct(id) {",
    "  const key = `product:${id}`;",
    "  if (cache.has(key)) {",
    "    return cache.get(key); // HIT",
    "  }",
    "  const p = await db.find(id); // MISS",
    "  cache.set(key, p);",
    "  return p;",
    "}",
  ],
  memoization: [
    "const memo = new Map();",
    "function priceWithTax(c, r) {",
    "  const key = `${c}|${r}`;",
    "  if (!memo.has(key)) {",
    "    memo.set(key, c * (1 + r));",
    "  }",
    "  return memo.get(key);",
    "}",
  ],
  lifetimesLimits: [
    'import { LRUCache } from "lru-cache";',
    "const cache = new LRUCache({",
    "  max: 1000, // entries",
    "  ttl: 5 * 60_000, // 5 minutes",
    "});",
  ],
  changingData: [
    "async function setPrice(id, price) {",
    "  await db.update(id, { price });",
    "  cache.delete(`product:${id}`);",
    "}",
  ],
  copyPerServer: [
    "// on every app server",
    'bus.on("product-changed", (id) =>',
    "  cache.delete(`product:${id}`),",
    ");",
    "// after a write",
    'bus.publish("product-changed", 42);',
  ],
  whatNotToCache: [
    "// ✗ everyone shares one cart",
    'cache.set("cart", cart);',
    "// ✓ one per user",
    "cache.set(`cart:${userId}`, cart);",
  ],
  oneRequest: [
    'import { cache } from "react";',
    "export const getProduct = cache(",
    "  (id: number) => db.find(id),",
    ");",
    "// 3 components → 1 query",
  ],
  oneChange: [
    "const p = await getProduct(42);",
    "p.price = p.price * 0.8; // Kai only?",
    "// Mia: (await getProduct(42)).price",
    "//   → 80 ✗",
  ],
  copiesOrFreeze: [
    "return structuredClone(",
    "  cache.get(key),",
    ");",
    "// or never mutate:",
    "const vip = { ...p, price: 80 };",
  ],
  fiftyLoads: ["key expires", "50 requests → MISS ×50", "DB queries  → 50"],
  waitSameLoad: [
    "const loads = new Map();",
    "function load(key: string) {",
    "  let p = loads.get(key);",
    "  if (!p) {",
    "    p = db.find(key);",
    "    p.catch(() => loads.delete(key));",
    "    loads.set(key, p);",
    "  }",
    "  return p;",
    "}",
  ],
} as const;

export const steps: Readonly<Record<string, StepLinks>> = {
  // Main path
  "same-work-twice": { terms: ["application-cache"], message: "read-product" },
  "look-then-load": { terms: ["cache-aside", "cache-key"], message: "cache-hit" },
  memoization: { terms: ["memoization", "pure-function"], message: "memo-hit" },
  "lifetimes-limits": { terms: ["ttl", "lru"], message: "cache-set-search" },
  "changing-data": { terms: ["cache-invalidation", "write-through"], message: "cache-delete" },
  "copy-per-server": { terms: ["local-cache", "shared-cache"], message: "cache-hit-100" },
  "what-not-to-cache": { terms: ["negative-caching"], message: "set-cart-kai" },
  "one-request": { terms: ["request-scoped-cache"], message: "rcache-call" },
  // Scenario: the shared object
  "one-change": { terms: ["shared-reference"], message: "mutate" },
  "copies-or-freeze": { terms: ["deep-copy"], message: "cache-copy" },
  // Scenario: many misses at once
  "fifty-loads": { terms: ["thundering-herd"], message: "read-product" },
  "wait-same-load": { terms: ["request-coalescing"], message: "load-shared" },
};
