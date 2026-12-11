import type { MessageCode, StepLinks } from "../../types";

/**
 * Language-free parts of the Distributed Caching module text: each step's terms and message, the
 * code of every message, and code used in worked examples. SERVER ONLY (see ../../text.ts).
 * Source: docs/modules/distributed-caching.md (approved 2026-12-11).
 *
 * The slot numbers, the percentages and the server each key lands on are real, calculated with
 * Redis's hash (.playwright-mcp/dc-tryout). Prices, lifetimes and addresses are illustrative.
 * Redis Cluster's behaviour and error messages come from its docs and source; no cluster was run.
 * Example lines stay under about 36 characters.
 */

const http = (...lines: string[]): MessageCode => ({ language: "http", lines });
const sql = (...lines: string[]): MessageCode => ({ language: "sql", lines });
const text = (...lines: string[]): MessageCode => ({ language: "text", lines });

const HOST = "Host: shop.example";
const OK = "HTTP/1.1 200 OK";
const HTML = "Content-Type: text/html";
const JSON_TYPE = "Content-Type: application/json";
const get = (path: string) => http(`GET ${path} HTTP/1.1`, HOST);
const page = (name: string, price: number) =>
  http(OK, HTML, "", `<h1>${name}</h1>`, `<p>${price}</p>`);
const json = (id: number, price: number) => `'{"id":${id},"price":${price}}'`;

export const messages: Readonly<Record<string, MessageCode>> = {
  // Pages and the database
  "get-kettle": get("/products/42"),
  "get-mug": get("/products/43"),
  "get-toaster": get("/products/44"),
  "get-three": get("/compare?ids=42,43,44"),
  "ok-kettle": page("Kettle", 100),
  "ok-mug": page("Mug", 25),
  "ok-toaster": page("Toaster", 60),
  "ok-three": http(OK, HTML, "", "<h1>Kettle, Mug, Toaster</h1>"),
  "read-42": sql("SELECT * FROM products", "WHERE id = 42"),
  "row-42": text("{ id: 42, price: 100 }"),
  "read-44": sql("SELECT * FROM products", "WHERE id = 44"),
  "row-44": text("{ id: 44, price: 60 }"),
  // The caches
  "get-42": text("GET product:42"),
  "hit-42": text(json(42, 100), "(HIT)"),
  "get-43": text("GET product:43"),
  "hit-43": text(json(43, 25), "(HIT)"),
  "get-44": text("GET product:44"),
  "hit-44": text(json(44, 60), "(HIT)"),
  "get-50": text("GET product:50"),
  "hit-50": text(json(50, 15), "(HIT)"),
  nil: text("(nil)  MISS"),
  "set-key": text("SET product:…", "  EX 300"),
  // Redis Cluster
  "moved-43": text("(error) MOVED 8329", "  cache-d:6379"),
  "mget-three": text("MGET product:42", "  product:43 product:44"),
  crossslot: text("(error) CROSSSLOT Keys in request", "don't hash to the same slot"),
  "mget-tag": text("MGET product:{42}:info", "  product:{42}:reviews"),
  "hit-tag": text("1) '{…info…}'", "2) '[…reviews…]'"),
  // Replicas
  "copy-42": text("SET product:42", `  ${json(42, 100)}`, "  EX 300"),
  "patch-price": http("PATCH /api/products/42 HTTP/1.1", HOST, JSON_TYPE, "", '{"price":80}'),
  "update-price": sql("UPDATE products", "SET price = 80", "WHERE id = 42"),
  updated: text("1 row updated"),
  "del-42": text("DEL product:42"),
  "del-1": text("(integer) 1"),
  "ok-updated": http("HTTP/1.1 204 No Content"),
  // Scenario: no spare fridge
  clusterdown: text("(error) CLUSTERDOWN", "The cluster is down"),
  "err-500": http("HTTP/1.1 500 Internal Server Error", "(no cache server would answer)"),
};

/** Code in the worked examples (the same in every language). */
export const exampleCode = {
  notEnough: [
    "keys to cache: 30 GB",
    "1 server of 16 GB:   ✗ doesn't fit",
    "3 servers of 16 GB:  ✓ 10 GB each",
  ],
  whichOne: [
    "const nodes = [cacheA, cacheB, …];",
    "const i = hash(key) % nodes.length;",
    "const p = await nodes[i].get(key);",
  ],
  addingOne: [
    "3 → 4 servers, 100,000 keys",
    "hash mod n:         75.0% move",
    "consistent hashing: 24.5% move",
    "hash slots:         25.0% move",
  ],
  slots: [
    "slot = CRC16(key) mod 16384",
    "product:44 →  4206 → Cache A",
    "product:43 →  8329 → Cache B",
    "product:42 → 12456 → Cache C",
  ],
  wrongOne: [
    "const cache = await createCluster({",
    "  rootNodes: [",
    '    { url: "redis://cache-a:6379" },',
    '    { url: "redis://cache-b:6379" },',
    "  ],",
    "})",
    '  .on("error", (e) => log.warn(e))',
    "  .connect();",
  ],
  together: [
    "// ✗ different slots: CROSSSLOT",
    "await cache.mGet([",
    '  "product:42", "product:43",',
    "]);",
    "// ✓ one GET each, all at once",
    "await Promise.all(",
    "  keys.map((k) => cache.get(k)),",
    ");",
    "// ✓ same tag, same slot",
    "await cache.mGet([",
    '  "product:{42}:info",',
    '  "product:{42}:reviews",',
    "]);",
  ],
  spareCopy: [
    "# redis.conf, on all six servers",
    "cluster-enabled yes",
    "cluster-node-timeout 15000",
    "# 3 primaries + 3 replicas",
  ],
  stillLose: [
    "app → C:  DEL product:42",
    "C → app:  OK",
    "          C crashes here ✗",
    "replica:  product:42 = 100 (old)",
    "EX 300:   gone within 5 minutes",
  ],
  oneKeyRush: [
    "product:42 → slot 12456 → Cache C",
    "Cache C:     all of the rush ✗",
    "Caches A, B, D: idle",
  ],
  shareRush: [
    "// checked before the shared cache",
    "const local = new LRUCache({",
    "  max: 100,",
    "  ttl: 1000, // one second",
    "});",
    "// and read from replicas too",
    "createCluster({",
    "  rootNodes,",
    "  useReplicas: true,",
    "});",
  ],
  allStop: [
    "Cache C down, no replica",
    "GET product:44   (on Cache A)",
    "→ CLUSTERDOWN The cluster is down",
  ],
  keepGoing: [
    "# redis.conf",
    "cluster-require-full-coverage no",
    "# and, better, a replica for each",
  ],
} as const;

export const steps: Readonly<Record<string, StepLinks>> = {
  // Main path
  "not-enough": { terms: ["distributed-cache", "sharding"], message: "get-42" },
  "which-one": { terms: ["hash-function"], message: "hit-42" },
  "adding-one": { terms: ["consistent-hashing"], message: "nil" },
  slots: { terms: ["hash-slot", "redis-cluster"], message: "get-42" },
  "wrong-one": { terms: ["resharding", "moved-redirect"], message: "moved-43" },
  together: { terms: ["hash-tag"], message: "crossslot" },
  "spare-copy": { terms: ["replica", "failover"], message: "copy-42" },
  "still-lose": { terms: ["async-replication"], message: "del-42" },
  // Scenario: the hot key
  "one-key-rush": { terms: ["hot-key"], message: "get-42" },
  "share-rush": { terms: ["local-cache"], message: "hit-42" },
  // Scenario: no spare fridge
  "all-stop": { terms: ["full-coverage"], message: "clusterdown" },
  "keep-going": { terms: ["fallback"], message: "read-42" },
};
