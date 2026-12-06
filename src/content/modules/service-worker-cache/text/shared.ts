import type { MessageCode, StepLinks } from "../../types";

/**
 * Language-free parts of the Service Worker Cache module text: each step's terms and message,
 * the code of every message, and code used in worked examples. SERVER ONLY (see ../../text.ts).
 * Source: docs/modules/service-worker-cache.md (approved 2026-12-06).
 *
 * HTTP messages travel to and from the Shop server; calls inside the browser (register(), the
 * Cache API) are shown as the code that makes them.
 */

const http = (...lines: string[]): MessageCode => ({ language: "http", lines });
const text = (...lines: string[]): MessageCode => ({ language: "text", lines });

const HOST = "Host: shop.example";
const get = (path: string, ...headers: string[]) => http(`GET ${path} HTTP/1.1`, HOST, ...headers);
const ok = (...lines: string[]) => http("HTTP/1.1 200 OK", ...lines);

const PRODUCT = '{"id":42,"name":"Kettle","price":"35.00"}';
const SHELL = '["/", "/app.css", "/app.js", "/offline.html"]';

export const messages: Readonly<Record<string, MessageCode>> = {
  // Step 1: register and install
  "register-sw": text(
    'navigator.serviceWorker.register("/sw.js")',
    "// scope: / (the folder sw.js is in)",
  ),
  "get-sw-js": get("/sw.js"),
  "sw-js-v1": ok("Content-Type: text/javascript", "", 'const CACHE = "shop-v1";', "…"),
  "get-shell": text(`install → cache.addAll(${SHELL})`, "GET /, /app.css, /app.js, /offline.html"),
  "shell-files": ok("…four responses: the app shell"),
  "put-shell": text('caches.open("shop-v1") → 4 files stored'),
  // Step 2: taking control (and steps 4, 6, 8)
  "get-product": get("/api/products/42"),
  "product-200": ok("Content-Type: application/json", "", PRODUCT),
  // Step 3: cache first
  "get-app-js": get("/app.js"),
  "match-app-js": text('caches.match("/app.js")'),
  "app-js-cached": ok("Content-Type: text/javascript", "", "// app.js, from shop-v1"),
  // Step 4: network first
  "put-product": text('caches.open("shop-api") → cache.put("/api/products/42", copy)'),
  // Step 5: stale-while-revalidate
  "get-image": get("/img/kettle-42.jpg"),
  "match-image": text('caches.match("/img/kettle-42.jpg")'),
  "image-cached": ok("Content-Type: image/jpeg", "", "(the cached image)"),
  "image-200": ok("Content-Type: image/jpeg", "", "(the image, from the network)"),
  "put-image": text('caches.open("shop-img") → cache.put("/img/kettle-42.jpg", fresh)'),
  // Step 6: offline
  "get-index": get("/"),
  "match-index": text('caches.match("/")'),
  "index-cached": ok(
    "Content-Type: text/html",
    "",
    "<!doctype html>… (the app shell, from shop-v1)",
  ),
  "match-product": text('fetch failed → caches.match("/api/products/42")'),
  "product-saved": ok("Content-Type: application/json", "", PRODUCT),
  "get-orders": get("/orders"),
  "match-offline": text('fetch failed, not cached → caches.match("/offline.html")'),
  "offline-html": ok("Content-Type: text/html", "", "<h1>You’re offline</h1>"),
  // Step 7: a new version waits
  "get-page": get("/"),
  "check-sw": get("/sw.js"),
  "sw-js-v2": ok(
    "Content-Type: text/javascript",
    "",
    'const CACHE = "shop-v2";   // byte-different',
    "…",
  ),
  "get-shell-v2": text(`install (v2) → cache.addAll(${SHELL})`),
  "shell-files-v2": ok("…four responses: the new app shell"),
  "put-shell-v2": text('caches.open("shop-v2") → 4 files stored'),
  "delete-v1": text('activate (v2) → caches.delete("shop-v1")'),
  // Step 8: layers and limits
  "product-http-fresh": ok(
    "Content-Type: application/json",
    "Cache-Control: max-age=60",
    "",
    PRODUCT,
  ),
  // Scenario: stuck on the old version
  "sw-js-same": ok(
    "Content-Type: text/javascript",
    "",
    'const CACHE = "shop-v1";   // byte-identical',
    "…",
  ),
  "index-old": ok(
    "Content-Type: text/html",
    "",
    '<script src="/app.3f9a.js"></script>   (the old page)',
  ),
  // Scenario: offline without a fallback
  "network-error": text(
    "TypeError: Failed to fetch",
    "respondWith() rejected → the browser’s offline page",
  ),
};

/** Code in the worked examples (the same in every language). */
export const exampleCode = {
  install: [
    'navigator.serviceWorker.register("/sw.js");',
    "",
    'self.addEventListener("install", (event) => {',
    "  event.waitUntil(",
    '    caches.open("shop-v1").then((cache) =>',
    '      cache.addAll(["/", "/app.css", "/app.js", "/offline.html"]),',
    "    ),",
    "  );",
    "});",
  ],
  control: [
    'self.addEventListener("activate", (event) => {',
    "  event.waitUntil(clients.claim()); // optional: control open pages now",
    "});",
    "",
    'self.addEventListener("fetch", (event) => {',
    "  event.respondWith(/* a strategy, chosen per request */);",
    "});",
  ],
  cacheFirst: [
    "// By hand",
    "event.respondWith(",
    "  caches.match(event.request).then((cached) => cached ?? fetch(event.request)),",
    ");",
    "",
    "// Workbox",
    'registerRoute(({ request }) => request.destination === "script", new CacheFirst());',
  ],
  networkFirst: [
    "registerRoute(",
    '  ({ url }) => url.pathname.startsWith("/api/"),',
    '  new NetworkFirst({ cacheName: "shop-api", networkTimeoutSeconds: 3 }),',
    ");",
  ],
  staleWhileRevalidate: [
    "registerRoute(",
    '  ({ url }) => url.pathname.startsWith("/img/"),',
    '  new StaleWhileRevalidate({ cacheName: "shop-img" }),',
    ");",
  ],
  offline: [
    'self.addEventListener("fetch", (event) => {',
    '  if (event.request.mode !== "navigate") return;',
    "  event.respondWith(",
    '    fetch(event.request).catch(() => caches.match("/offline.html")),',
    "  );",
    "});",
  ],
  activate: [
    'self.addEventListener("activate", (event) => {',
    "  event.waitUntil(",
    "    caches.keys().then((keys) =>",
    '      Promise.all(keys.filter((key) => key !== "shop-v2").map((key) => caches.delete(key))),',
    "    ),",
    "  );",
    "});",
  ],
  storage: [
    "const { usage, quota } = await navigator.storage.estimate();",
    "const kept = await navigator.storage.persist(); // true if granted",
  ],
  stuck: [
    "// sw.js never changes, so no new worker is ever installed:",
    'caches.open("shop-v1") → "/index.html" stored once, served cache-first forever',
    "",
    "// Workbox: a build step writes the revisions into sw.js",
    'precacheAndRoute([{ url: "/index.html", revision: "383676" }, …]);',
  ],
  noFallback: [
    "// No fallback:",
    "event.respondWith(fetch(event.request)); // offline: rejects → network error",
    "",
    "// With a fallback:",
    'event.respondWith(fetch(event.request).catch(() => caches.match("/offline.html")));',
  ],
} as const;

export const steps: Readonly<Record<string, StepLinks>> = {
  // Main path
  "register-install": {
    terms: ["service-worker", "scope", "precaching", "app-shell"],
    message: "register-sw",
  },
  "taking-control": { terms: ["controlled-page", "fetch-handler"], message: "get-product" },
  "cache-first": { terms: ["cache-first"], message: "app-js-cached" },
  "network-first": { terms: ["network-first"], message: "put-product" },
  "stale-while-revalidate": { terms: ["swr-strategy"], message: "put-image" },
  offline: { terms: ["offline-fallback"], message: "offline-html" },
  "new-version": {
    terms: ["waiting-worker", "skip-waiting", "activate-event"],
    message: "sw-js-v2",
  },
  "layers-limits": {
    terms: ["cache-layers", "best-effort-storage", "eviction"],
    message: "product-http-fresh",
  },
  // Scenario: stuck on the old version
  "page-never-updates": { terms: ["precaching", "cache-first"], message: "sw-js-same" },
  // Scenario: offline without a fallback
  "browser-offline-page": {
    terms: ["offline-fallback", "fetch-handler"],
    message: "network-error",
  },
};
