import type { MessageCode, StepLinks } from "../../types";

/**
 * Language-free parts of the Network Resilience module text: each step's terms and message, the
 * code of every message, and code used in worked examples. SERVER ONLY (see ../../text.ts).
 * Source: docs/modules/network-resilience.md (approved 2026-12-11).
 *
 * The kettle and the file sizes are illustrative. What's marked "tried out" was run in Chromium
 * on simulated networks (.playwright-mcp/nr-tryout). Example lines stay under about 38
 * characters.
 */

const http = (...lines: string[]): MessageCode => ({ language: "http", lines });
const text = (...lines: string[]): MessageCode => ({ language: "text", lines });

const get = (path: string, host = "shop.example") => http(`GET ${path} HTTP/1.1`, `Host: ${host}`);
const json = (body: string) => http("HTTP/1.1 200 OK", "Content-Type: application/json", "", body);
const photo = (size: number) =>
  http("HTTP/1.1 200 OK", "Content-Type: image/jpeg", `Content-Length: ${size}`);

export const messages: Readonly<Record<string, MessageCode>> = {
  // What Kai's page asks for
  ping: get("/ping"),
  "get-kettle": get("/kettle"),
  "get-another": get("/kettles/9"),
  "get-price": get("/price"),
  "get-stock": get("/stock"),
  "get-delivery": get("/delivery"),
  "get-photo": get("/kettle-large.jpg", "photos.example"),
  "get-small": get("/kettle-small.jpg", "photos.example"),
  "get-reviews": get("/7", "reviews.example"),
  "get-script": get("/w.js", "reviews.example"),
  // Kai's video
  piece: http(
    "POST /videos/42?from=3000000 HTTP/1.1",
    "Host: shop.example",
    "",
    "(0.5 MB of video)",
  ),
  "how-much": get("/videos/42/progress"),
  "so-far": json('{"got":3000000}'),
  // Answers
  "ok-kettle": json('{"name":"Kettle"}'),
  "ok-price": json('{"price":"24.00"}'),
  "ok-stock": json('{"stock":7}'),
  "ok-delivery": json('{"days":2}'),
  "ok-reviews": json('{"stars":4.5}'),
  "ok-photo": photo(400000),
  "ok-small": photo(60000),
  "ok-page": http("HTTP/1.1 200 OK", "Content-Type: text/html", "", "(the Kettle’s page)"),
  broken: http("HTTP/1.1 503 Service Unavailable"),
  "no-network": text("TypeError: Failed to fetch"),
};

/** Code in the worked examples (the same in every language). */
export const exampleCode = {
  connected: [
    "async function canReachShop() {",
    "  const signal =",
    "    AbortSignal.timeout(2000);",
    "  try {",
    '    const r = await fetch("/ping",',
    '      { cache: "no-store", signal });',
    "    return r.status === 204;",
    "  } catch {",
    "    return false;",
    "  }",
    "}",
  ],
  threeRoads: [
    "                 1 KB    1 MB",
    "long             0.4 s   1.2 s",
    "narrow           0.1 s   8.1 s",
    "",
    "long:   400 ms there and back",
    "narrow: 1 Mbit/s",
  ],
  fewerTrips: [
    "// ✗ one after another",
    'const kettle = await get("/kettle");',
    'const price = await get("/price");',
    "",
    "// ✓ together",
    "const [a, b, c, d] =",
    "  await Promise.all([",
    '    get("/kettle"), get("/price"),',
    '    get("/stock"), get("/delivery"),',
    "  ]);",
  ],
  packLight: [
    "const net = navigator.connection;",
    'const type = net?.effectiveType ?? "";',
    "",
    "if (net?.saveData ||",
    '    type.includes("2g")) {',
    "  showOnePhoto();",
    "} else {",
    "  showAllPhotos();",
    "}",
  ],
  breadFirst: [
    '<img src="kettle.jpg"',
    '  fetchpriority="high">',
    "",
    '<img src="toaster.jpg"',
    '  fetchpriority="low"',
    '  loading="lazy">',
    "",
    'fetch("/reviews",',
    '  { priority: "low" });',
  ],
  lostBag: [
    "async function get(url) {",
    "  const r = await fetch(url, {",
    "    signal: AbortSignal.timeout(1000),",
    "  });",
    "  if (!r.ok) throw Error(r.status);",
    "  return r.json();",
    "}",
    "",
    "const [kettle, reviews] =",
    "  await Promise.allSettled([",
    '    get("/kettle"),',
    '    get("https://reviews.example/7"),',
    "  ]);",
  ],
  carryOn: [
    "let at = await howMuchGotThere();",
    "",
    "while (at < file.size) {",
    "  const piece =",
    "    file.slice(at, at + 500_000);",
    "  at = await sendPiece(at, piece);",
    "}",
  ],
  roadChanges: [
    "function retry() {",
    "  if (failed.size > 0) loadAgain();",
    "}",
    "",
    'addEventListener("online", retry);',
    "document.addEventListener(",
    '  "visibilitychange", () => {',
    "    if (!document.hidden) retry();",
    "  });",
  ],
  fastForUs: [
    "one page, 2 MB",
    "",
    "the office          0.03 s",
    "60 ms, 9 Mbit/s     2 s",
    "400 ms, 1 Mbit/s   17 s",
  ],
  inTheRain: [
    "// a Playwright test, in Chromium",
    "const c = await page.context()",
    "  .newCDPSession(page);",
    "",
    "await c.send(",
    '  "Network.emulateNetworkConditions",',
    "  { offline: false, latency: 400,",
    "    downloadThroughput: 125_000,",
    "    uploadThroughput: 125_000 });",
  ],
  waitingFor: [
    "<head>",
    "  <script src=",
    '    "https://reviews.example/w.js">',
    "  </script>",
    "</head>",
    "<h1>Kettle</h1>  <!-- not shown -->",
  ],
  startWithout: [
    "             page   ready   load",
    "plain        no     no      no",
    "defer        yes    no      no",
    "async        yes    yes     no",
    "after load   yes    yes     yes",
    "",
    "ready = DOMContentLoaded",
  ],
} as const;

export const steps: Readonly<Record<string, StepLinks>> = {
  // Main path
  connected: { terms: ["lie-fi", "captive-portal"], message: "ping" },
  "three-roads": { terms: ["latency", "bandwidth", "packet-loss"], message: "ok-photo" },
  "fewer-trips": { terms: ["round-trip", "request-waterfall"], message: "get-price" },
  "pack-light": { terms: ["save-data", "lazy-loading"], message: "ok-small" },
  "bread-first": { terms: ["fetch-priority"], message: "ok-price" },
  "lost-bag": { terms: ["partial-failure"], message: "broken" },
  "carry-on": { terms: ["resumable-upload", "range-request"], message: "piece" },
  "road-changes": { terms: ["network-handover"], message: "no-network" },
  // Scenario: fast at the office
  "fast-for-us": { terms: ["latency", "bandwidth"], message: "ok-photo" },
  "in-the-rain": { terms: ["throttling"], message: "ok-small" },
  // Scenario: the script that stopped the shop
  "waiting-for": { terms: ["third-party-script", "parser-blocking"], message: "get-script" },
  "start-without": { terms: ["third-party-script"], message: "get-script" },
};
