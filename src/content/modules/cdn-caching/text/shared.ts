import type { MessageCode, StepLinks } from "../../types";

/**
 * Language-free parts of the CDN Caching module text: each step's terms and message, the code of
 * every message, and code used in worked examples. SERVER ONLY (see ../../text.ts).
 * Source: docs/modules/cdn-caching.md (approved 2026-12-09).
 *
 * The values are illustrative: the lifetimes, ages, prices, file hashes, utm ids and request
 * counts. Vendor header names are real (Cloudflare's CF-Cache-Status, Fastly's X-Cache and
 * X-Served-By, Cache-Tag); the purge calls are simplified, not any one CDN's API. Example lines
 * stay under about 36 characters.
 */

const http = (...lines: string[]): MessageCode => ({ language: "http", lines });
const text = (...lines: string[]): MessageCode => ({ language: "text", lines });

const HOST = "Host: shop.example";
const get = (path: string, ...headers: string[]) => http(`GET ${path} HTTP/1.1`, HOST, ...headers);
const OK = "HTTP/1.1 200 OK";
const JSON_TYPE = "Content-Type: application/json";
const HTML = "Content-Type: text/html";
const PRODUCT = "Cache-Control: max-age=60, s-maxage=600";
const HASHED = "Cache-Control: max-age=31536000, immutable";
const KETTLE = '{"id":42,"name":"Kettle","price":3900}';

export const messages: Readonly<Record<string, MessageCode>> = {
  // Step 1: a copy near you
  "get-42": get("/api/products/42"),
  "ok-42-origin": http(OK, JSON_TYPE, PRODUCT, "Cache-Tag: product-42", "", KETTLE),
  "ok-42-miss": http(OK, JSON_TYPE, PRODUCT, "CF-Cache-Status: MISS", "", KETTLE),
  "ok-42-hit": http(OK, JSON_TYPE, PRODUCT, "CF-Cache-Status: HIT", "Age: 120", "", KETTLE),
  // Step 3: the cache key
  "get-q1": get("/api/products/42?lang=en&cur=lkr"),
  "get-q2": get("/api/products/42?cur=lkr&lang=en"),
  "get-42-cookie": get("/api/products/42", "Cookie: sid=7d1e…"),
  // Step 4: what gets cached
  "get-html": get("/index.html"),
  "ok-html-origin": http(
    OK,
    HTML,
    "Cache-Control: no-cache",
    "CDN-Cache-Control: max-age=3600",
    "Cache-Tag: html",
  ),
  "ok-html": http(OK, HTML, "Cache-Control: no-cache", "CF-Cache-Status: MISS"),
  "get-cart": get("/api/cart", "Cookie: sid=7d1e…"),
  "ok-cart-origin": http(OK, JSON_TYPE, "Cache-Control: private", "Set-Cookie: cart=3; Secure"),
  "ok-cart": http(
    OK,
    JSON_TYPE,
    "Cache-Control: private",
    "Set-Cookie: cart=3; Secure",
    "CF-Cache-Status: BYPASS",
  ),
  // Step 5: a shield
  "get-43": get("/api/products/43"),
  "ok-43-origin": http(OK, JSON_TYPE, PRODUCT, "Cache-Tag: product-43"),
  "ok-43-miss": http(
    OK,
    "Cache-Status: OriginShield;",
    "  fwd=uri-miss, ColomboEdge;",
    "  fwd=uri-miss",
  ),
  "ok-43-shield-hit": http(OK, "Cache-Status: OriginShield; hit,", "  LondonEdge; fwd=uri-miss"),
  // Step 6: purging
  "purge-tag-42": text("POST purge (CDN API)", '{"tags": ["product-42"]}'),
  "drop-tag-42": text("drop everything tagged", "  product-42"),
  "ok-42-new": http(
    OK,
    JSON_TYPE,
    PRODUCT,
    "CF-Cache-Status: MISS",
    "",
    '{"id":42,"name":"Kettle","price":3700}',
  ),
  // Step 7: seeing what happened
  "get-app": get("/assets/app.8c1d.js"),
  "ok-app": http(OK, HASHED),
  "ok-app-hit-hit": http(
    OK,
    HASHED,
    "X-Served-By: shield-fra, edge-cmb",
    "X-Cache: HIT, HIT",
    "Age: 86400",
  ),
  "get-44": get("/api/products/44"),
  "ok-44-origin": http(OK, JSON_TYPE, PRODUCT, "Cache-Tag: product-44"),
  "ok-44-miss": http(OK, JSON_TYPE, PRODUCT, "CF-Cache-Status: MISS"),
  // Step 8: a front end on a CDN
  "purge-tag-html": text("POST purge (CDN API)", '{"tags": ["html"]}'),
  "drop-tag-html": text("drop everything tagged", "  html"),
  "get-app-new": get("/assets/app.9f2e.js"),
  "ok-app-new": http(OK, "Content-Type: text/javascript", HASHED),
  "get-me": get("/api/me", "Cookie: sid=91ac…"),
  "ok-me": http(OK, JSON_TYPE, "Cache-Control: private", "", '{"name":"Mia"}'),
  "get-img": get("/img/kettle.jpg", "Accept: image/avif,image/webp,*/*"),
  "ok-img": http(OK, "Content-Type: image/avif", "Cache-Control: max-age=86400", "Vary: Accept"),
  // Scenario: every link is new
  "get-utm-a": get("/?utm_source=mail&utm_id=8121"),
  "get-utm-b": get("/?utm_source=mail&utm_id=8122"),
  "get-utm-c": get("/?utm_source=mail&utm_id=8123"),
  "get-utm-d": get("/?utm_source=mail&utm_id=8124"),
  "ok-home-origin": http(OK, HTML, "CDN-Cache-Control: max-age=3600", "Cache-Tag: html"),
  "ok-home-miss": http(OK, HTML, "CF-Cache-Status: MISS"),
  "ok-home-hit": http(OK, HTML, "CF-Cache-Status: HIT", "Age: 35"),
  // Scenario: purge everything at noon
  "purge-all": text("POST purge (CDN API)", '{"purge_everything": true}'),
  "drop-all": text("drop everything"),
  "get-home": get("/"),
  "unavailable-503": http("HTTP/1.1 503 Service Unavailable", "Retry-After: 30"),
  "soft-purge-html": text("POST purge (CDN API)", '{"tags": ["html"],', ' "soft": true}'),
  "mark-stale-html": text("mark everything tagged", "  html as stale"),
  "ok-html-stale": http(OK, HTML, "Age: 400", "(the old copy, refreshing)"),
};

/** Code in the worked examples (the same in every language). */
export const exampleCode = {
  aCopyNearYou: [
    "GET /api/products/42  (first)",
    "→ 200, CF-Cache-Status: MISS",
    "",
    "GET /api/products/42  (2 min later)",
    "→ 200, CF-Cache-Status: HIT",
    "  Age: 120",
  ],
  everyEdgeOnItsOwn: [
    "Colombo  /api/products/42  MISS → HIT",
    "London   /api/products/42  MISS → HIT",
    "origin   2 fetches, one per edge",
  ],
  theCacheKey: [
    "/api/products/42?lang=en&cur=lkr",
    "/api/products/42?cur=lkr&lang=en",
    "  → two keys, two misses",
    "sorted: ?cur=lkr&lang=en",
    "  → one key",
  ],
  whatGetsCached: [
    "HTTP/1.1 200 OK",
    "Content-Type: text/html",
    "Cache-Control: no-cache",
    "CDN-Cache-Control: max-age=3600",
    "Cache-Tag: html",
  ],
  aShield: [
    "Kai → Colombo  MISS",
    "  Colombo → shield  MISS",
    "    shield → origin  1 fetch",
    "Mia → London   MISS",
    "  London → shield   HIT",
    "origin: 1 request",
  ],
  purging: [
    "HTTP/1.1 200 OK",
    "Cache-Control: max-age=60, s-maxage=600",
    "Cache-Tag: product-42, kitchen",
    "",
    'POST purge  {"tags": ["product-42"]}',
  ],
  seeingWhatHappened: [
    "Cache-Status: OriginShield; hit,",
    "  ColomboEdge; fwd=uri-miss",
    "",
    "CF-Cache-Status: MISS",
    "X-Cache: HIT, HIT",
  ],
  aFrontEndOnACdn: [
    "/assets/app.9f2e.js",
    "  max-age=31536000, immutable",
    "/index.html",
    "  no-cache · CDN 1 h · tag html",
    "/api/products/42",
    "  s-maxage=600 · tag product-42",
    "/api/me",
    "  private (bypass)",
  ],
  aKeyForEveryEmail: [
    "/?utm_source=mail&utm_id=8121  MISS",
    "/?utm_source=mail&utm_id=8122  MISS",
    "/?utm_source=mail&utm_id=8123  MISS",
    "hit ratio: 0%",
  ],
  leaveUtmOut: ["key: /  (utm_* ignored)", "/?utm_id=8121  HIT", "/?utm_id=8122  HIT"],
  everyShelfEmpty: [
    "11:59  hit ratio 94%  origin   6%",
    "12:00  purge everything",
    "12:01  hit ratio  0%  origin 100%",
    "→ 503",
  ],
  purgeByTagSoftly: [
    'purge tag "html", soft',
    "edges: stale copy, then new",
    "origin: 1 fetch (via shield)",
  ],
} as const;

export const steps: Readonly<Record<string, StepLinks>> = {
  // Main path
  "a-copy-near-you": { terms: ["edge", "hit-miss", "age"], message: "ok-42-hit" },
  "every-edge-on-its-own": { terms: ["hit-ratio"], message: "ok-42-miss" },
  "the-cache-key": { terms: ["cache-key", "key-normalization"], message: "get-q2" },
  "what-gets-cached": {
    terms: ["cdn-cache-control", "edge-ttl", "bypass"],
    message: "ok-html-origin",
  },
  "a-shield": { terms: ["origin-shield", "upper-tier"], message: "ok-43-shield-hit" },
  purging: { terms: ["purge", "cache-tag", "soft-purge"], message: "purge-tag-42" },
  "seeing-what-happened": { terms: ["cache-status", "hit-ratio"], message: "ok-app-hit-hit" },
  "a-front-end-on-a-cdn": { terms: ["versioned-url", "cache-tag"], message: "ok-img" },
  // Scenario: every link is new
  "a-key-for-every-email": { terms: ["cache-key"], message: "get-utm-a" },
  "leave-utm-out": { terms: ["key-normalization"], message: "ok-home-hit" },
  // Scenario: purge everything at noon
  "every-shelf-empty": { terms: ["purge"], message: "unavailable-503" },
  "purge-by-tag-softly": { terms: ["soft-purge"], message: "soft-purge-html" },
};
