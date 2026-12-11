import type { MessageCode, StepLinks } from "../../types";

/**
 * Language-free parts of the In-Memory Caching module text: each step's terms and message, the
 * code of every message, and code used in worked examples. SERVER ONLY (see ../../text.ts).
 * Source: docs/modules/in-memory-caching.md (approved 2026-12-10).
 *
 * The values are illustrative: prices, timings and keys. The behaviour comes from the docs
 * (Redis, node-redis 6.4.0, Memcached, AWS, Azure), saved in .playwright-mcp/imc-facts; nothing
 * here was run against a live server (option C). Cache messages are shown as Redis commands and
 * replies, the way redis-cli prints them. Example lines stay under about 36 characters.
 */

const http = (...lines: string[]): MessageCode => ({ language: "http", lines });
const sql = (...lines: string[]): MessageCode => ({ language: "sql", lines });
const text = (...lines: string[]): MessageCode => ({ language: "text", lines });

const HOST = "Host: shop.example";
const OK = "HTTP/1.1 200 OK";
const HTML = "Content-Type: text/html";
const JSON_TYPE = "Content-Type: application/json";
const get = (path: string) => http(`GET ${path} HTTP/1.1`, HOST);
const page = (price: number) => http(OK, HTML, "", "<h1>Kettle</h1>", `<p>${price}</p>`);
const row = (price: number) => text(`{ id: 42, name: "Kettle",`, `  price: ${price} }`);
const json = (id: number, price: number) => `'{"id":${id},"price":${price}}'`;

export const messages: Readonly<Record<string, MessageCode>> = {
  // The page and the database
  "get-page": get("/products/42"),
  "read-product": sql("SELECT * FROM products", "WHERE id = 42"),
  "product-row": row(100),
  "product-row-80": row(80),
  "ok-page": page(100),
  "ok-page-80": page(80),
  // The shared cache
  "redis-ping": text("PING"),
  "redis-pong": text("PONG"),
  "redis-get": text("GET product:42"),
  "redis-nil": text("(nil)  MISS"),
  "redis-set": text("SET product:42", `  ${json(42, 100)}`, "  EX 300"),
  "redis-ok": text("OK"),
  "redis-hit": text(json(42, 100), "(HIT: a string)"),
  // Strings in, strings out
  "redis-set-json": text("SET product:42", `  '{"price":100,`, `  "updatedAt":"2026-12-10…"}'`),
  "redis-json": text(`'{"price":100,`, `"updatedAt":"2026-12-10…"}'`),
  // Round trips
  "redis-get-43": text("GET product:43"),
  "redis-hit-43": text(json(43, 25)),
  "redis-get-44": text("GET product:44"),
  "redis-hit-44": text(json(44, 60)),
  "redis-mget": text("MGET product:42", "  product:43 product:44"),
  "redis-mget-reply": text(`1) ${json(42, 100)}`, `2) ${json(43, 25)}`, `3) ${json(44, 60)}`),
  // One write, one delete
  "patch-price": http("PATCH /api/products/42 HTTP/1.1", HOST, JSON_TYPE, "", '{"price":80}'),
  "update-price": sql("UPDATE products", "SET price = 80", "WHERE id = 42"),
  updated: text("1 row updated"),
  "redis-del": text("DEL product:42"),
  "redis-del-1": text("(integer) 1"),
  "ok-updated": http("HTTP/1.1 204 No Content"),
  "redis-set-80": text("SET product:42", `  ${json(42, 80)}`, "  EX 300"),
  // When memory is full
  "get-search": get("/search?q=…"),
  "read-search": sql("SELECT * FROM products", "WHERE name ILIKE '%…%'"),
  "search-rows": text("[ …matching products ]"),
  "redis-get-search": text("GET search:…"),
  "redis-set-search": text("SET search:… '[…]'", "  EX 300"),
  "ok-search": http(OK, JSON_TYPE, "", "[…]"),
  // Redis or Memcached
  "redis-hset": text("HSET product:42 price 80"),
  "redis-hset-reply": text("(integer) 0  (field updated)"),
  "redis-incr": text("INCR views:42"),
  "redis-incr-reply": text("(integer) 1013"),
  // Scenario: the full fridge
  "redis-oom": text("(error) OOM …", "(memory full: SET refused)"),
  "err-500": http("HTTP/1.1 500 Internal Server Error", "(the cache write threw)"),
  // Scenario: the cache went down
  "err-timeout": http("HTTP/1.1 500 Internal Server Error", "(after waiting for the cache)"),
};

/** Code in the worked examples (the same in every language). */
export const exampleCode = {
  sharedFridge: [
    'import { createClient } from "redis";',
    "// both app servers, one address",
    "const cache = await createClient({",
    '  url: "redis://cache:6379",',
    "})",
    '  .on("error", (e) => log.warn(e))',
    "  .connect();",
  ],
  overTheWire: [
    "async function getProduct(id) {",
    "  const key = `product:${id}`;",
    "  const hit = await cache.get(key);",
    "  if (hit !== null) {",
    "    return JSON.parse(hit); // HIT",
    "  }",
    "  const p = await db.find(id); // MISS",
    "  const json = JSON.stringify(p);",
    "  await cache.set(key, json, {",
    "    expiration: {",
    '      type: "EX",',
    "      value: 300,",
    "    },",
    "  });",
    "  return p;",
    "}",
  ],
  stringsInOut: [
    "const json = await cache.get(key);",
    "const p = JSON.parse(json);",
    "p.updatedAt instanceof Date; // false",
    "p.updatedAt = new Date(p.updatedAt);",
  ],
  tripCost: [
    "// 3 round trips",
    "for (const k of keys) {",
    "  await cache.get(k);",
    "}",
    "// 1 round trip",
    "const ps = await cache.mGet(keys);",
  ],
  writeDelete: [
    "async function setPrice(id, price) {",
    "  await db.update(id, { price });",
    "  await cache.del(`product:${id}`);",
    "}",
    "// app 1 and app 2: both see 80",
  ],
  memoryFull: ["# redis.conf", "maxmemory 100mb", "maxmemory-policy allkeys-lru"],
  redisOrMemcached: [
    "// Redis: fields and counters",
    "await cache.hSet(",
    '  "product:42", "price", "80",',
    ");",
    'await cache.incr("views:42");',
    "// Memcached: one blob per key",
    "// set product:42 0 300 <bytes>",
  ],
  goesAway: [
    "// a copy, never the source",
    "// DB:    product 42  (always there)",
    "// cache: product:42  (maybe there)",
  ],
  noRoom: [
    "// noeviction (the default)",
    "await cache.set(key, json);",
    "// ✗ OOM error → page fails",
  ],
  makeRoom: [
    "try {",
    "  await cache.set(key, json, {",
    "    expiration: {",
    '      type: "EX",',
    "      value: 300,",
    "    },",
    "  });",
    "} catch (err) {",
    '  log.warn("cache set failed", err);',
    "}",
    "return p;",
  ],
  everyoneWaits: [
    "const hit = await cache.get(key);",
    "// cache down → waits, then throws",
    "// → the whole page fails",
  ],
  shortWait: [
    "const cache = createClient({",
    "  disableOfflineQueue: true,",
    "  commandOptions: {",
    "    timeout: 50,",
    "    rejectInFlight: true,",
    "  },",
    "});",
    "let hit = null;",
    "try {",
    "  hit = await cache.get(key);",
    "} catch {",
    "  // cache down: treat as a miss",
    "}",
  ],
} as const;

export const steps: Readonly<Record<string, StepLinks>> = {
  // Main path
  "shared-fridge": { terms: ["in-memory-store", "shared-cache"], message: "redis-get" },
  "over-the-wire": { terms: ["cache-aside", "ttl"], message: "redis-set" },
  "strings-in-out": { terms: ["serialization"], message: "redis-json" },
  "trip-cost": { terms: ["round-trip", "pipelining"], message: "redis-mget" },
  "write-delete": { terms: ["cache-invalidation"], message: "redis-del" },
  "memory-full": { terms: ["eviction-policy", "lru"], message: "redis-set-search" },
  "redis-or-memcached": { terms: ["hash", "acl"], message: "redis-hset" },
  "goes-away": { terms: ["ephemeral", "cold-cache"], message: "redis-nil" },
  // Scenario: the full fridge
  "no-room": { terms: ["oom"], message: "redis-oom" },
  "make-room": { terms: ["eviction-policy"], message: "redis-ok" },
  // Scenario: the cache went down
  "everyone-waits": { terms: ["critical-dependency"], message: "redis-get" },
  "short-wait": { terms: ["fallback", "circuit-breaker"], message: "read-product" },
};
