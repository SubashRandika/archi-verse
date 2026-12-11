import type { MessageCode, StepLinks } from "../../types";

/**
 * Language-free parts of the Browser Caching module text: each step's terms and message, the code
 * of every message, and code used in worked examples. SERVER ONLY (see ../../text.ts).
 * Source: docs/modules/browser-caching.md (approved 2026-12-11).
 *
 * File names, the basket and sizes are illustrative. What's marked "tried out" was run in
 * Chromium (.playwright-mcp/bc-tryout). Example lines stay under about 38 characters.
 */

const http = (...lines: string[]): MessageCode => ({ language: "http", lines });
const text = (...lines: string[]): MessageCode => ({ language: "text", lines });

const get = (path: string, ...headers: string[]) =>
  http(`GET ${path} HTTP/1.1`, "Host: shop.example", ...headers);
const ok = (type: string, cacheControl: string, ...body: string[]) =>
  http(
    "HTTP/1.1 200 OK",
    `Content-Type: ${type}`,
    `Cache-Control: ${cacheControl}`,
    ...(body.length ? ["", ...body] : []),
  );

const APP = "/app.1a2b.js";
const JS = "text/javascript";
const YEAR = "max-age=31536000";

export const messages: Readonly<Record<string, MessageCode>> = {
  // What a page asks for
  "get-app": get(APP),
  "get-app-hard": get(APP, "Cache-Control: no-cache"),
  "get-logo": get("/logo.svg"),
  "get-deals": get("/deals"),
  "get-deals-check": get("/deals", "Cache-Control: max-age=0", 'If-None-Match: "v1"'),
  "get-deals-hard": get("/deals", "Cache-Control: no-cache"),
  "get-kettle": get("/kettle"),
  "get-lib": get("/lib.js"),
  "get-css": get("/style.css"),
  "get-css-hash": get("/style.8c1d.css"),
  "get-basket": get("/api/basket"),
  "post-basket": http("POST /api/basket HTTP/1.1", "Host: shop.example", "", '{"add":"mug"}'),
  // Answers
  "ok-app": ok(JS, YEAR, "// the shop’s code"),
  "ok-logo": ok("image/svg+xml", "no-cache", "<svg>(the logo)</svg>"),
  "ok-deals": ok("text/html", "no-cache", "(today’s deals)"),
  "ok-kettle": ok("text/html", "no-cache", "(the Kettle’s page)"),
  "ok-lib": ok(JS, YEAR, "// the library"),
  "ok-pic": ok("image/jpeg", YEAR, "(a picture)"),
  "ok-basket": ok("application/json", "no-store", '{"items":1}'),
  "ok-css-new": http("HTTP/1.1 200 OK", "Content-Type: text/css", "", "/* the new style */"),
  "ok-css-old": http("HTTP/1.1 200 OK", "Content-Type: text/css", "", "/* the old style */"),
  "ok-page-new": ok("text/html", "no-cache", '<link href="/style.8c1d.css">'),
  "not-modified": http("HTTP/1.1 304 Not Modified", 'ETag: "v1"'),
  // The Back button
  pause: text("pagehide  (persisted: true)"),
  restore: text("pageshow  (persisted: true)"),
};

/** Code in the worked examples (the same in every language). */
export const exampleCode = {
  bookshelf: [
    "GET /app.1a2b.js HTTP/1.1",
    "",
    "HTTP/1.1 200 OK",
    "Cache-Control: max-age=31536000",
    "",
    "(the next visit: no request at all)",
  ],
  onDesk: [
    '<img src="/logo.svg">',
    '<img src="/logo.svg">',
    '<img src="/logo.svg">',
    "",
    "three pictures, one request",
  ],
  askedFirst: [
    "the page wants /logo.svg",
    "",
    "1  memory cache    what’s loaded",
    "2  service worker  your own rules",
    "3  disk cache      Cache-Control",
    "4  network         the server",
  ],
  reload: [
    "// reload",
    "GET /deals HTTP/1.1",
    "Cache-Control: max-age=0",
    'If-None-Match: "v1"',
    "",
    "// hard reload",
    "GET /deals HTTP/1.1",
    "Cache-Control: no-cache",
  ],
  backButton: [
    'addEventListener("pageshow", (e) => {',
    "  if (e.persisted) {",
    "    // it was paused, and it’s back",
    "  }",
    "});",
    "",
    '✗ addEventListener("unload", save);',
    '✓ addEventListener("pagehide", save);',
  ],
  ownShelf: [
    "address bar | frame | file",
    "",
    "shop        | shop  | /lib.js",
    "news        | news  | /lib.js",
    "news        | shop  | /lib.js",
    "",
    "one file, three copies",
  ],
  shelfFull: [
    "Cache-Control: max-age=31536000",
    "",
    "in theory   kept for a year",
    "really      until there’s no room,",
    "            or it’s cleared,",
    "            or the window’s private",
  ],
  seeYourself: [
    "const all = performance",
    '  .getEntriesByType("resource");',
    "",
    "for (const e of all) {",
    "  const n = e.transferSize;",
    '  const how = n === 0 ? "cache"',
    '    : n === 300 ? "checked"',
    '    : "downloaded";',
    "  console.log(e.name, how);",
    "}",
  ],
  oldBasket: [
    "the list          basket: 0",
    "open the Mug      the list is paused",
    "add the Mug       server: 1",
    "Back              the list: 0 ✗",
  ],
  checkBack: [
    'addEventListener("pageshow", (e) => {',
    "  if (!e.persisted) return;",
    "  if (signedOut()) location.reload();",
    "  else refreshBasket();",
    "});",
  ],
  fineHere: [
    "style.css, with no Cache-Control,",
    "last changed 100 days ago",
    "",
    "cache off  3 visits, asked 3 times",
    "cache on   3 visits, asked once",
  ],
  likeVisitor: [
    "✓ open the old version",
    "✓ deploy the new one",
    "✓ open it again, from a link",
    "",
    "✗ hard reload",
    "✗ Disable cache",
  ],
} as const;

export const steps: Readonly<Record<string, StepLinks>> = {
  // Main path
  bookshelf: { terms: ["disk-cache"], message: "ok-app" },
  "on-desk": { terms: ["memory-cache"], message: "ok-logo" },
  "asked-first": { terms: ["cache-layers"], message: "get-logo" },
  reload: { terms: ["hard-reload", "revalidation"], message: "get-deals-check" },
  "back-button": { terms: ["bfcache"], message: "pause" },
  "own-shelf": { terms: ["cache-partitioning"], message: "get-lib" },
  "shelf-full": { terms: ["eviction"], message: "ok-app" },
  "see-yourself": { terms: ["transfer-size"], message: "ok-deals" },
  // Scenario: the basket that went back
  "old-basket": { terms: ["bfcache", "stale-copy"], message: "restore" },
  "check-back": { terms: ["bfcache"], message: "get-basket" },
  // Scenario: works on my computer
  "fine-here": { terms: ["heuristic-caching"], message: "ok-css-old" },
  "like-visitor": { terms: ["content-hash"], message: "ok-page-new" },
};
