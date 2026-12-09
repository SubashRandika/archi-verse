import type { MessageCode, StepLinks } from "../../types";

/**
 * Language-free parts of the Reverse Proxy Caching module text: each step's terms and message,
 * the code of every message, and code used in worked examples. SERVER ONLY (see ../../text.ts).
 * Source: docs/modules/reverse-proxy-caching.md (approved 2026-12-09).
 *
 * The values are illustrative: timings, sizes, addresses and other.example. The nginx behaviour
 * shown (X-Cache-Status values, what is and isn't stored, the lock and stale numbers) was tried
 * out against nginx 1.30.8 (.playwright-mcp/rpc-verify.mjs). Example lines stay under about 36
 * characters.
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
const status = (s: string) => `X-Cache-Status: ${s}`;
const LINK = (host: string) => `<link rel=canonical href="https://${host}${PAGE}">`;

export const messages: Readonly<Record<string, MessageCode>> = {
  // Pages
  "get-page": get(PAGE),
  "read-product": sql("SELECT name, price", "FROM products WHERE id = 42"),
  "product-row": text("Kettle · 3900"),
  "ok-page": http(OK, HTML, "(no caching headers)", "", "<h1>Kettle</h1>"),
  "ok-page-cacheable": http(OK, HTML, "", "<h1>Kettle</h1>"),
  "ok-page-miss": http(OK, HTML, status("MISS")),
  "ok-page-hit": http(OK, HTML, status("HIT")),
  "lookup-page": text("look up key", "  http shop.example /products/42"),
  "store-page": text("store under key", "  http shop.example /products/42"),
  "not-found": text("not in the cache"),
  // The API
  "get-42": get("/api/products/42"),
  "lookup-42": text("look up key", "  http shop.example", "  /api/products/42"),
  "ok-42-app": http(OK, JSON_TYPE, "Cache-Control: max-age=60", "", '{"id":42,"name":"Kettle"}'),
  "store-42": text("store for 60 s", "  http shop.example", "  /api/products/42"),
  "ok-42-miss": http(OK, JSON_TYPE, "Cache-Control: max-age=60", status("MISS")),
  "ok-42-hit": http(OK, JSON_TYPE, "Cache-Control: max-age=60", status("HIT")),
  "get-42-via-cdn": get("/api/products/42", "Via: 1.1 cdn-edge-cmb"),
  // What isn't kept
  "get-cart": get("/api/cart", "Cookie: session=7d1e…"),
  "ok-cart": http(OK, JSON_TYPE, "Set-Cookie: cart=3", status("MISS")),
  "get-account": get("/account", "Cookie: session=7d1e…"),
  "ok-account": http(OK, HTML, "Cache-Control: private", status("MISS")),
  "post-order": http("POST /orders HTTP/1.1", HOST, JSON_TYPE, "", '{"product":42}'),
  "ok-order": http("HTTP/1.1 201 Created", "Location: /orders/9921"),
  // Logged in
  "get-page-session": get(PAGE, "Cookie: session=7d1e…"),
  "ok-page-kai": http(OK, HTML, status("BYPASS"), "", "<p>Hello, Kai</p>"),
  "get-shell": get(PAGE, "Cookie: session=7d1e…", "(the shell: nothing personal)"),
  "lookup-shell": text("look up key", "  http shop.example /products/42"),
  "ok-shell-hit": http(OK, HTML, status("HIT"), "", '<p id="hello"></p>'),
  "get-me": get("/api/me", "Cookie: session=7d1e…"),
  "ok-me": http(OK, JSON_TYPE, "Cache-Control: private", "", '{"name":"Kai"}'),
  // Microcaching
  "ok-page-1s": http(OK, HTML, "(cached by the proxy for 1 s)"),
  // Scenario: an unkeyed header
  "get-page-odd": get(PAGE, "X-Forwarded-Host: other.example"),
  "ok-page-bad": http(OK, HTML, "", LINK("other.example")),
  "store-bad": text("store under key", "  http shop.example /products/42", "  (the odd page)"),
  "ok-page-bad-hit": http(OK, HTML, status("HIT"), "", LINK("other.example")),
  "get-page-fixed": get(PAGE, "X-Forwarded-Host: shop.example", "(set by the proxy)"),
  "ok-page-good": http(OK, HTML, "", LINK("shop.example")),
  // Scenario: rush hour at expiry
  "ok-page-slow": http(OK, HTML, status("EXPIRED"), "(after a 300 ms build)"),
  "ok-page-stale": http(OK, HTML, status("UPDATING"), "(the copy from 1 s ago)"),
};

/** Code in the worked examples (the same in every language). */
export const exampleCode = {
  aCounter: [
    "upstream app {",
    "  server 10.0.0.11:8080;",
    "  server 10.0.0.12:8080;",
    "}",
    "server {",
    "  listen 443 ssl;",
    "  location / { proxy_pass http://app; }",
    "}",
  ],
  missStoredHit: [
    "proxy_cache_path /var/cache/nginx",
    "  keys_zone=shop:10m;",
    "location /api/ {",
    "  proxy_cache shop;",
    "  proxy_pass http://app;",
    "  add_header X-Cache-Status",
    "    $upstream_cache_status;",
    "}",
  ],
  oneCacheForAll: [
    "GET /products/42  → app 2  MISS",
    "GET /products/42  → HIT (no app)",
    "app 1, app 2 restarting …",
    "GET /products/42  → HIT",
  ],
  wontKeep: [
    "Set-Cookie: cart=3       not cached",
    "Cache-Control: private   not cached",
    "Cache-Control: no-store  not cached",
    "Vary: *                  not cached",
    "POST /orders             not cached",
    "(no headers)             not cached",
    "  + proxy_cache_valid 10m  cached",
  ],
  loggedIn: [
    "location / {",
    "  proxy_cache shop;",
    "  proxy_cache_valid 200 10m;",
    "  proxy_cache_bypass $cookie_session;",
    "  proxy_no_cache     $cookie_session;",
    "  proxy_pass http://app;",
    "}",
  ],
  microcaching: [
    "location /products/ {",
    "  proxy_cache shop;",
    "  proxy_cache_valid 200 1s;",
    "  proxy_pass http://app;",
    "}",
    "1000 req/s → ~1 app build/s",
  ],
  sizeMemoryDisk: [
    "proxy_cache_path /var/cache/nginx",
    "  levels=1:2",
    "  keys_zone=shop:10m   # ~80,000 keys",
    "  max_size=1g          # then LRU",
    "  inactive=10m;        # unused → gone",
  ],
  theLayers: [
    "browser   (60 s)   miss",
    "CDN       (600 s)  MISS",
    "nginx     (60 s)   HIT",
    "app                not asked",
  ],
  oneOddRequest: [
    "req 1: X-Forwarded-Host: other.example",
    "  → MISS, page links to other.example",
    "req 2: (normal)",
    "  → HIT, same page ✗",
  ],
  proxyDecidesHost: [
    "proxy_set_header X-Forwarded-Host",
    "  $host;",
    "req 1: X-Forwarded-Host: other.example",
    "  → page links to shop.example ✓",
  ],
  fiftyAtOnce: ["12:00:01.000  copy expires", "50 requests  → EXPIRED ×50", "app builds   → 50"],
  oneRefresh: [
    "proxy_cache_lock on;",
    "proxy_cache_use_stale updating;",
    "proxy_cache_background_update on;",
    "50 requests → STALE 1, UPDATING 49",
    "app builds  → 1",
  ],
} as const;

export const steps: Readonly<Record<string, StepLinks>> = {
  // Main path
  "a-counter": { terms: ["reverse-proxy", "upstream"], message: "get-page" },
  "miss-stored-hit": { terms: ["cache-key", "cache-status"], message: "ok-42-hit" },
  "one-cache-for-all": { terms: ["shared-cache"], message: "ok-page-hit" },
  "wont-keep": { terms: ["proxy-cache-valid"], message: "ok-cart" },
  "logged-in": { terms: ["cache-bypass", "hole-punching"], message: "ok-page-kai" },
  microcaching: { terms: ["microcaching"], message: "ok-page-1s" },
  "size-memory-disk": { terms: ["cache-zone", "lru"], message: "store-page" },
  "the-layers": { terms: ["cache-layers"], message: "ok-42-hit" },
  // Scenario: an unkeyed header
  "one-odd-request": { terms: ["unkeyed-input", "cache-poisoning"], message: "get-page-odd" },
  "proxy-decides-host": { terms: ["cache-key"], message: "get-page-fixed" },
  // Scenario: rush hour at expiry
  "fifty-at-once": { terms: ["cache-stampede"], message: "ok-page-slow" },
  "one-refresh": { terms: ["cache-lock", "stale-while-updating"], message: "ok-page-stale" },
};
