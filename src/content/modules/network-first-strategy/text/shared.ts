import type { MessageCode, StepLinks } from "../../types";

/**
 * Language-free parts of the Network-First Strategy module text: each step's terms and message,
 * the code of every message, and code used in worked examples. SERVER ONLY (see ../../text.ts).
 * Source: docs/modules/network-first-strategy.md (approved 2026-12-11).
 *
 * Addresses, file names, times of day and the 3-second limit are illustrative. What's marked
 * "tried out" was run with a real service worker in Chromium (.playwright-mcp/nf-tryout). Example
 * lines stay under about 38 characters.
 */

const http = (...lines: string[]): MessageCode => ({ language: "http", lines });
const text = (...lines: string[]): MessageCode => ({ language: "text", lines });

const get = (path: string) => http(`GET ${path} HTTP/1.1`, "Host: shop.example");
const post = (path: string) => http(`POST ${path} HTTP/1.1`, "Host: shop.example");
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
const APP_NEW = "/app.7e4d.js";
const DEALS = "/deals";
const ORDERS = "/orders";
const HTML = "text/html";
const JS = "text/javascript";

export const messages: Readonly<Record<string, MessageCode>> = {
  // What the page asks for
  "get-deals": get(DEALS),
  "get-deals-check": http(
    `GET ${DEALS} HTTP/1.1`,
    "Host: shop.example",
    'If-None-Match: "yesterday"',
  ),
  "get-returns": get("/returns"),
  "get-app": get(APP),
  "get-app-new": get(APP_NEW),
  "get-orders": get(ORDERS),
  "post-pay": post("/pay"),
  "post-logout": post("/logout"),
  // Answers
  "ok-deals": ok(HTML, "(today’s deals)"),
  "ok-deals-new": ok(HTML, "(the newest deals)"),
  "ok-deals-copy": http(
    "HTTP/1.1 200 OK",
    "Content-Type: text/html",
    "Date: Fri, 11 Dec 2026 09:00:00 GMT",
    "",
    "(the last deals, saved)",
  ),
  "ok-deals-old": http(
    "HTTP/1.1 200 OK",
    "Content-Type: text/html",
    "Cache-Control: max-age=600",
    "",
    "(the old deals)",
  ),
  "ok-offline": ok(HTML, "Sorry, you’re offline."),
  "ok-app": ok(JS, "// version 1"),
  "ok-app-new": ok(JS, "// version 2"),
  "ok-page-new": ok(HTML, '<script src="/app.7e4d.js">'),
  "ok-orders": http(
    "HTTP/1.1 200 OK",
    "Content-Type: text/html",
    "Cache-Control: private, no-store",
    "",
    "(Kai’s orders)",
  ),
  "ok-pay": ok("application/json", '{"paid":true}'),
  "ok-logout": http("HTTP/1.1 204 No Content"),
  "err-500": http("HTTP/1.1 500 Internal Server Error"),
  failed: text("TypeError: Failed to fetch"),
  // Cache Storage
  "match-deals": match(DEALS),
  "match-returns": match("/returns"),
  "match-offline": match("/offline.html"),
  "match-app": match(APP),
  "match-app-new": match(APP_NEW),
  "match-orders": match(ORDERS),
  hit: text("Response 200  (HIT)"),
  "hit-deals": text("Response 200  (HIT)", "(the last deals, saved)"),
  "hit-orders": text("Response 200  (HIT)", "(Kai’s orders)"),
  none: text("undefined  (MISS)"),
  "put-deals": put(DEALS),
  "put-500": put(DEALS, "// a 500, and nobody checked"),
  "put-page-new": put(DEALS, "// version 2 of the page"),
  "put-app-new": put(APP_NEW),
  "put-orders": put(ORDERS, "// private, but kept anyway"),
  "delete-orders": text('cache.delete("/orders")'),
};

/** Code in the worked examples (the same in every language). */
export const exampleCode = {
  fresh: [
    "async function networkFirst(req) {",
    "  const c = await caches.open(NAME);",
    "  try {",
    "    const res = await fetch(req);",
    "    await c.put(req, res.clone());",
    "    return res;",
    "  } catch (err) {",
    "    return c.match(req);",
    "  }",
    "}",
  ],
  shopShut: [
    "} catch (err) {",
    "  const copy = await c.match(req);",
    "  if (copy) return copy;",
    '  if (req.mode === "navigate") {',
    "    return caches.match(OFFLINE);",
    "  }",
    "  throw err;",
    "}",
  ],
  price: [
    "// when the worker activates",
    "await self.registration",
    "  .navigationPreload?.enable();",
    "",
    "// when a page is asked for",
    "const res =",
    "  (await e.preloadResponse) ??",
    "  (await fetch(e.request));",
  ],
  slow: [
    "const net = fetchAndKeep(req);",
    "e.waitUntil(net.catch(() => {}));",
    "const clock = sleep(3000)",
    "  .then(() => cache.match(req));",
    "try {",
    "  const first =",
    "    await Promise.race([net, clock]);",
    "  return first ?? (await net);",
    "} catch (err) {",
    "  return cache.match(req);",
    "}",
  ],
  badAnswer: [
    "const res = await fetch(req);",
    "if (res.status >= 500) {",
    "  const copy = await c.match(req);",
    "  return copy ?? res;",
    "}",
    "if (res.ok) {",
    "  await c.put(req, res.clone());",
    "}",
    "return res;",
  ],
  nearlyFresh: [
    "// at the server, for pages and data",
    "Cache-Control: no-cache",
    "",
    "// or in the service worker",
    "const res = await fetch(req, {",
    '  cache: "no-cache",',
    "});",
  ],
  howOld: [
    'const res = await fetch("/api/deals");',
    "const at = Date.parse(",
    '  res.headers.get("Date")',
    ");",
    "if (Date.now() - at > 60_000) {",
    '  showNotice("Saved copy", at);',
    "}",
    'addEventListener("online", reload);',
  ],
  whichRequests: [
    "pages, deals        network first, 3 s",
    "app.1a2b.js, fonts  cache first",
    "avatars             stale, refreshed",
    "sign-in, payments   network only",
  ],
  newPage: [
    "// sw.js: nobody updated the list",
    'const FILES = ["/app.1a2b.js"];',
    "",
    "kept page:  needs app.7e4d.js",
    "kept files: app.1a2b.js",
    "offline:    no app.7e4d.js ✗",
  ],
  keepTogether: [
    "const hit = await caches.match(req);",
    "if (hit) return hit;",
    "const res = await fetch(req);",
    "if (res.ok) {",
    "  await files.put(req, res.clone());",
    "}",
    "return res;",
  ],
  miaSitsDown: [
    "9:00  Kai opens /orders   copy kept",
    "9:05  Kai signs out       copy stays",
    "9:10  the signal goes",
    "9:11  Mia opens /orders   Kai’s copy",
  ],
  clearUp: [
    "async function signOut() {",
    '  await caches.delete("private");',
    '  await fetch("/logout", {',
    '    method: "POST",',
    "  });",
    "}",
  ],
} as const;

export const steps: Readonly<Record<string, StepLinks>> = {
  // Main path
  fresh: { terms: ["network-first"], message: "put-deals" },
  "shop-shut": { terms: ["fallback"], message: "failed" },
  price: { terms: ["navigation-preload"], message: "get-deals" },
  slow: { terms: ["lie-fi", "timeout"], message: "ok-deals-copy" },
  "bad-answer": { terms: ["server-error"], message: "err-500" },
  "nearly-fresh": { terms: ["no-cache"], message: "ok-deals-old" },
  "how-old": { terms: ["stale-copy"], message: "ok-deals-copy" },
  "which-requests": { terms: ["network-only"], message: "post-pay" },
  // Scenario: the page without its code
  "new-page": { terms: ["precaching"], message: "ok-page-new" },
  "keep-together": { terms: ["runtime-caching", "precaching"], message: "put-app-new" },
  // Scenario: someone else's orders
  "mia-sits-down": { terms: ["cache-key"], message: "ok-orders" },
  "clear-up": { terms: ["network-only"], message: "delete-orders" },
};
