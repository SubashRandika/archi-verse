import type { MessageCode, StepLinks } from "../../types";

/**
 * Language-free parts of the Cache-First Strategy module text: each step's terms and message, the
 * code of every message, and code used in worked examples. SERVER ONLY (see ../../text.ts).
 * Source: docs/modules/cache-first-strategy.md (approved 2026-12-11).
 *
 * File names, picture counts and errors are illustrative. What's marked "tried out" was run with
 * a real service worker in Chromium (.playwright-mcp/cf-tryout). Example lines stay under about 38
 * characters.
 */

const http = (...lines: string[]): MessageCode => ({ language: "http", lines });
const text = (...lines: string[]): MessageCode => ({ language: "text", lines });

const get = (path: string) => http(`GET ${path} HTTP/1.1`, "Host: shop.example");
const ok = (type: string, ...body: string[]) =>
  http(
    "HTTP/1.1 200 OK",
    `Content-Type: ${type}`,
    "Cache-Control: no-store",
    ...(body.length ? ["", ...body] : []),
  );
const match = (path: string) => text(`cache.match("${path}")`);
const put = (path: string, note?: string) =>
  text(`cache.put("${path}", …)`, ...(note ? [note] : []));

const APP = "/app.1a2b.js";
const APP_NEW = "/app.3c4d.js";
const STYLE = "/style.css";
const STYLE_HASH = "/style.8c1d.css";
const CHECKOUT = "/checkout.js";
const CHECKOUT_HASH = "/checkout.2f9e.js";
const KETTLE = "/img/kettle.png";
const JS = "text/javascript";

export const messages: Readonly<Record<string, MessageCode>> = {
  // What the page asks for
  "get-app": get(APP),
  "get-app-new": get(APP_NEW),
  "get-kettle": get(KETTLE),
  "get-mug": get("/img/mug.png"),
  "get-style": get(STYLE),
  "get-style-hash": get(STYLE_HASH),
  "get-checkout": get(CHECKOUT),
  "get-checkout-hash": get(CHECKOUT_HASH),
  "get-logo": get("/logo.svg"),
  "get-me": get("/api/me"),
  "get-page": get("/"),
  "get-font": get("/font.woff2"),
  "get-files": text(`GET ${APP_NEW}`, `GET ${STYLE_HASH}`, `GET ${CHECKOUT_HASH}`),
  // Answers
  "ok-app": ok(JS, "// version 1"),
  "ok-app-new": ok(JS, "// version 2"),
  "ok-kettle": ok("image/png", "(the picture)"),
  "ok-pic": ok("image/png", "(a picture)"),
  "ok-blank": ok("image/svg+xml", "<svg>(a blank picture)</svg>"),
  "ok-style-old": ok("text/css", "/* version 1 */"),
  "ok-style-new": ok("text/css", "/* version 2 */"),
  "ok-checkout": ok(JS, "// version 2"),
  "ok-logo": ok("image/svg+xml", "<svg>(the logo)</svg>"),
  "ok-me": http(
    "HTTP/1.1 200 OK",
    "Content-Type: application/json",
    "Cache-Control: private, no-store",
    "",
    '{"name":"Kai"}',
  ),
  "ok-files": text("200 OK, three times"),
  "ok-page": http("HTTP/1.1 200 OK", "Content-Type: text/html", "Cache-Control: no-cache"),
  "ok-font": http(
    "HTTP/1.1 200 OK",
    "Content-Type: font/woff2",
    "Cache-Control: max-age=31536000,",
    "  immutable",
  ),
  "err-500": http("HTTP/1.1 500 Internal Server Error"),
  failed: text("TypeError: Failed to fetch"),
  // Cache Storage
  "match-app": match(APP),
  "match-app-new": match(APP_NEW),
  "match-kettle": match(KETTLE),
  "match-mug": match("/img/mug.png"),
  "match-blank": match("/blank.svg"),
  "match-style": match(STYLE),
  "match-style-hash": match(STYLE_HASH),
  "match-checkout": match(CHECKOUT),
  "match-checkout-hash": match(CHECKOUT_HASH),
  "match-logo": match("/logo.svg"),
  hit: text("Response 200  (HIT)"),
  "hit-old": text("Response 200  (HIT)", "/* version 1 */"),
  "hit-500": text("Response 500  (HIT)"),
  none: text("undefined  (MISS)"),
  "put-kettle": put(KETTLE),
  "put-pic": put("/img/….png"),
  "put-style-hash": put(STYLE_HASH),
  "put-logo": put("/logo.svg"),
  "put-500": put("/logo.svg", "// a 500, and nobody checked"),
  "put-files": text("cache.addAll([", `  "${APP_NEW}",`, `  "${STYLE_HASH}",`, "  …", "])"),
  "delete-v1": text('caches.delete("shop-v1")'),
  "delete-old": text('cache.delete("/img/….png")', "// the ones asked for longest ago"),
};

/** Code in the worked examples (the same in every language). */
export const exampleCode = {
  checkCupboard: [
    "async function cacheFirst(req) {",
    "  const hit = await caches.match(req);",
    "  return hit ?? fetch(req);",
    "}",
    'self.addEventListener("fetch", (e) =>',
    "  e.respondWith(cacheFirst(e.request))",
    ");",
  ],
  firstTime: [
    "const res = await fetch(req);",
    "const cache = await caches.open(NAME);",
    "// put() uses the body up, so copy it",
    "await cache.put(req, res.clone());",
    "return res;",
  ],
  sameName: [
    "✗ /style.css       same name: old file",
    "✓ /style.8c1d.css  new name: new file",
    "/app.js?utm=1   two copies",
    "/app.js?utm=2   of one file",
  ],
  whatToKeep: [
    "const personal =",
    '  req.url.includes("/api/");',
    "if (res.ok && !personal) {",
    "  await cache.put(req, res.clone());",
    "}",
    "return res;",
  ],
  newVersion: [
    "// when version 2 activates",
    "const names = await caches.keys();",
    "for (const n of names) {",
    '  const ours = n.startsWith("shop-");',
    '  if (ours && n !== "shop-v2") {',
    "    await caches.delete(n);",
    "  }",
    "}",
  ],
  fillsUp: [
    "new CacheFirst({",
    '  cacheName: "shop-img",',
    "  plugins: [",
    "    new ExpirationPlugin({",
    "      maxEntries: 60,",
    "      purgeOnQuotaError: true,",
    "    }),",
    "  ],",
    "});",
  ],
  noShop: [
    "try {",
    "  return await fetch(req);",
    "} catch (err) {",
    '  if (req.destination === "image") {',
    '    return caches.match("/blank.svg");',
    "  }",
    "  throw err;",
    "}",
  ],
  whichFirst: [
    "app.1a2b.js, fonts  cache first",
    "the page (HTML)     network first",
    "avatars             stale, refreshed",
    "sign-in, payments   network only",
    "anything else       leave it alone",
  ],
  oneBadMoment: [
    "10:00:00  /logo.svg → 500, kept",
    "10:00:01  the shop is fixed",
    "10:00:02  /logo.svg → 500, from cache",
    "next week /logo.svg → 500, from cache",
  ],
  checkFirst: [
    "if (res.ok) {",
    "  await cache.put(req, res.clone());",
    "}",
    "// and, to clear errors already kept:",
    'const NAME = "shop-v2"; // was shop-v1',
  ],
  twoFiles: [
    "/style.css     kept last week: old",
    "/checkout.js   not kept: new",
    "new code + old styles = broken",
  ],
  oneSet: [
    "await cache.addAll([",
    '  "/style.8c1d.css",',
    '  "/checkout.2f9e.js",',
    "]); // both, or neither",
  ],
} as const;

export const steps: Readonly<Record<string, StepLinks>> = {
  // Main path
  "check-cupboard": { terms: ["cache-first"], message: "match-app" },
  "first-time": { terms: ["runtime-caching", "precaching"], message: "put-kettle" },
  "same-name": { terms: ["cache-key", "content-hash"], message: "match-style-hash" },
  "what-to-keep": { terms: ["opaque-response"], message: "ok-me" },
  "new-version": { terms: ["versioned-cache"], message: "put-files" },
  "fills-up": { terms: ["storage-quota"], message: "delete-old" },
  "no-shop": { terms: ["fallback"], message: "failed" },
  "which-first": { terms: ["immutable"], message: "ok-font" },
  // Scenario: the error that stayed
  "one-bad-moment": { terms: ["cache-first"], message: "put-500" },
  "check-first": { terms: ["versioned-cache"], message: "err-500" },
  // Scenario: half old, half new
  "two-files": { terms: ["cache-key"], message: "hit-old" },
  "one-set": { terms: ["content-hash", "precaching"], message: "put-files" },
};
