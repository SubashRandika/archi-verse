import type { MessageCode, StepLinks } from "../../types";

/**
 * Language-free parts of the HTTP Cache-Control module text: each step's terms and message, the
 * code of every message, and code used in worked examples. SERVER ONLY (see ../../text.ts).
 * Source: docs/modules/http-cache-control.md (approved 2026-12-04).
 *
 * A message answered by a cache shows the stored response it hands back.
 */

const http = (...lines: string[]): MessageCode => ({ language: "http", lines });

const HOST = "Host: shop.example";
const JSON_TYPE = "Content-Type: application/json";
const get = (path: string, ...headers: string[]) => http(`GET ${path} HTTP/1.1`, HOST, ...headers);
const ok = (...lines: string[]) => http("HTTP/1.1 200 OK", ...lines);

const PRODUCT = '{"id":42,"name":"Kettle","price":3900}';
const ACCOUNT_A = '{"name":"Shopper A","email":"a@example.com"}';
const COOKIE_A = "Cookie: session=a81f…";
const COOKIE_B = "Cookie: session=7c2e…";
const SHARED = "Cache-Control: max-age=60, s-maxage=600";

export const messages: Readonly<Record<string, MessageCode>> = {
  // Step 1: no caching
  "get-product": get("/api/products/42"),
  "product-no-store": ok(JSON_TYPE, "Cache-Control: no-store", "", PRODUCT),
  // Step 2: a copy with an expiry time
  "product-max-age": ok(JSON_TYPE, "Cache-Control: max-age=600", 'ETag: "v7"', "", PRODUCT),
  "product-from-cache": ok(JSON_TYPE, "Cache-Control: max-age=600", 'ETag: "v7"', "", PRODUCT),
  // Step 3: stale, then checked (and step 8)
  "revalidate-v7": get("/api/products/42", 'If-None-Match: "v7"'),
  "not-modified-v7": http("HTTP/1.1 304 Not Modified", "Cache-Control: max-age=600", 'ETag: "v7"'),
  // Step 4: a shared cache
  "product-shared": ok(JSON_TYPE, SHARED, 'ETag: "v7"', "", PRODUCT),
  "product-age-42": ok(JSON_TYPE, SHARED, 'ETag: "v7"', "Age: 42", "", PRODUCT),
  // Step 5: private
  "get-me": get("/api/me", COOKIE_A),
  "me-private": ok(JSON_TYPE, "Cache-Control: private, max-age=60", "", ACCOUNT_A),
  // Step 6: no-cache vs no-store
  "get-stock": get("/api/products/42/stock"),
  "revalidate-stock": get("/api/products/42/stock", 'If-None-Match: "s3"'),
  "stock-not-modified": http("HTTP/1.1 304 Not Modified", "Cache-Control: no-cache", 'ETag: "s3"'),
  "stock-from-cache": ok(
    JSON_TYPE,
    "Cache-Control: no-cache",
    'ETag: "s3"',
    "",
    '{"productId":42,"inStock":12}',
  ),
  "get-payment-methods": get("/api/payment-methods", COOKIE_A),
  "payment-methods-no-store": ok(
    JSON_TYPE,
    "Cache-Control: no-store",
    "",
    '[{"brand":"visa","last4":"4242"}]',
  ),
  // Step 7: hashed files and HTML that always checks
  "get-index": get("/index.html"),
  "revalidate-index": get("/index.html", 'If-None-Match: "h41"'),
  "index-new": ok(
    "Content-Type: text/html",
    "Cache-Control: no-cache",
    'ETag: "h42"',
    "",
    '<script type="module" src="/assets/app.8c1d.js"></script>',
  ),
  "get-app-new": get("/assets/app.8c1d.js"),
  "app-immutable": ok(
    "Content-Type: text/javascript",
    "Cache-Control: max-age=31536000, immutable",
    "",
    "// the new bundle",
  ),
  // Step 8: the front end's side
  "fetch-product": get("/api/products/42"),
  "fetch-no-cache": get("/api/products/42"),
  // Scenario: HTML cached for a day
  "index-old-cached": ok(
    "Content-Type: text/html",
    "Cache-Control: max-age=86400",
    "",
    '<script type="module" src="/assets/app.3f9a.js"></script>',
  ),
  "get-checkout-chunk": get("/assets/checkout.71ab.js"),
  "chunk-404": http("HTTP/1.1 404 Not Found", "Content-Type: text/html"),
  // Scenario: personal data in a shared cache
  "get-me-a": get("/api/me", COOKIE_A),
  "me-shared": ok(JSON_TYPE, "Cache-Control: max-age=60", "", ACCOUNT_A),
  "get-me-b": get("/api/me", COOKIE_B),
  "me-a-age-12": ok(JSON_TYPE, "Cache-Control: max-age=60", "Age: 12", "", ACCOUNT_A),
};

/** Code in the worked examples (the same in every language). */
export const exampleCode = {
  noStore: [
    "GET /api/products/42 HTTP/1.1",
    "",
    "HTTP/1.1 200 OK",
    "Content-Type: application/json",
    "Cache-Control: no-store",
    "",
    PRODUCT,
  ],
  maxAge: [
    "HTTP/1.1 200 OK",
    "Content-Type: application/json",
    "Cache-Control: max-age=600",
    'ETag: "v7"',
  ],
  timeline: [
    "0 s     stored, fresh",
    "590 s   still fresh: used straight from the cache, no request",
    "600 s   stale: must be checked first",
  ],
  revalidate: [
    "GET /api/products/42 HTTP/1.1",
    'If-None-Match: "v7"',
    "",
    "HTTP/1.1 304 Not Modified",
    "Cache-Control: max-age=600",
    'ETag: "v7"',
  ],
  shared: [
    "HTTP/1.1 200 OK                         (from the Shop server)",
    SHARED,
    'ETag: "v7"',
    "",
    "HTTP/1.1 200 OK                         (to the phone, from the CDN)",
    SHARED,
    'ETag: "v7"',
    "Age: 42",
  ],
  private: [
    "GET /api/me HTTP/1.1",
    COOKIE_A,
    "",
    "HTTP/1.1 200 OK",
    "Cache-Control: private, max-age=60",
    "",
    ACCOUNT_A,
  ],
  noCacheNoStore: [
    "GET /api/products/42/stock HTTP/1.1",
    'If-None-Match: "s3"',
    "",
    "HTTP/1.1 304 Not Modified",
    "Cache-Control: no-cache",
    'ETag: "s3"',
    "",
    "GET /api/payment-methods HTTP/1.1",
    "",
    "HTTP/1.1 200 OK",
    "Cache-Control: no-store",
  ],
  hashed: [
    "GET /index.html HTTP/1.1",
    'If-None-Match: "h41"',
    "",
    "HTTP/1.1 200 OK",
    "Cache-Control: no-cache",
    'ETag: "h42"',
    "",
    "GET /assets/app.8c1d.js HTTP/1.1",
    "",
    "HTTP/1.1 200 OK",
    "Cache-Control: max-age=31536000, immutable",
  ],
  fetchModes: [
    "// Fresh copy? Answered from the HTTP cache, no request.",
    'await fetch("/api/products/42");',
    "",
    "// Always check with the server first (a 304 if nothing changed).",
    'await fetch("/api/products/42", { cache: "no-cache" });',
  ],
  oldPage: [
    "index.html      Cache-Control: max-age=86400   ← stored yesterday, still fresh",
    "app.3f9a.js     from the browser cache          ← the page opens",
    "checkout.71ab.js  never loaded here → CDN (purged) → Shop server: 404",
    "",
    'window.addEventListener("vite:preloadError", () => window.location.reload());',
  ],
  wrongAccount: [
    "GET /api/me          Cookie: session=a81f…   (Shopper A)",
    "← 200  Cache-Control: max-age=60             the CDN keeps it",
    "",
    "GET /api/me          Cookie: session=7c2e…   (Shopper B, 12 s later)",
    '← 200  Age: 12  {"name":"Shopper A",…}      same URL, same copy',
    "",
    "Fix: Cache-Control: private, max-age=60",
  ],
} as const;

export const steps: Readonly<Record<string, StepLinks>> = {
  // Main path
  "no-caching": {
    terms: ["cache-control", "heuristic-caching"],
    message: "product-no-store",
  },
  "max-age": { terms: ["private-cache", "fresh", "max-age"], message: "product-max-age" },
  "stale-then-checked": { terms: ["stale", "revalidation"], message: "not-modified-v7" },
  "shared-cache": {
    terms: ["shared-cache", "cdn", "s-maxage", "age", "cache-key", "vary"],
    message: "product-age-42",
  },
  private: { terms: ["private"], message: "me-private" },
  "no-cache-vs-no-store": {
    terms: ["no-cache", "no-store"],
    message: "payment-methods-no-store",
  },
  "hashed-files": { terms: ["cache-busting", "immutable"], message: "app-immutable" },
  "front-end": { terms: ["cache-mode"], message: "fetch-no-cache" },
  // Scenario: HTML cached for a day
  "old-page-new-server": { terms: ["cache-busting", "fresh"], message: "chunk-404" },
  // Scenario: personal data in a shared cache
  "wrong-account": { terms: ["private", "cache-key"], message: "me-a-age-12" },
};
