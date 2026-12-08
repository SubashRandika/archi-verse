import type { MessageCode, StepLinks } from "../../types";

/**
 * Language-free parts of the Cross-Origin Resource Sharing module text: each step's terms and
 * message, the code of every message, and code used in worked examples. SERVER ONLY (see
 * ../../text.ts). Source: docs/modules/cross-origin-resource-sharing.md (approved 2026-12-08).
 *
 * The values are illustrative. Example lines stay under about 36 characters, so they fit the panel.
 */

const http = (...lines: string[]): MessageCode => ({ language: "http", lines });
const text = (...lines: string[]): MessageCode => ({ language: "text", lines });

const API = "https://api.shop.example";
const SHOP = "https://shop.example";
const OTHER = "https://other.example";

/** A request to the API from a page of the given origin. */
const get = (path: string, origin: string, ...headers: string[]) =>
  http(`GET ${path} HTTP/1.1`, "Host: api.shop.example", `Origin: ${origin}`, ...headers);
const allow = (origin: string) => `Access-Control-Allow-Origin: ${origin}`;
const json = (headers: readonly string[], body: string) =>
  http("HTTP/1.1 200 OK", "Content-Type: application/json", ...headers, "", body);

const COOKIE = "Cookie: session=8f3a…";
const CREDENTIALS = "Access-Control-Allow-Credentials: true";
const CACHE = "Cache-Control: public, max-age=60";
const VARY = "Vary: Origin";
const LAMP = '{ "lamp": 25 }';
const ORDERS = '{ "orders": ["lamp", "chair"] }';

export const messages: Readonly<Record<string, MessageCode>> = {
  // The lamp's price (steps 1, 2, 3, 7)
  "lamp-fetch": text(`fetch("${API}/lamp")`),
  "lamp-request": get("/lamp", SHOP),
  "lamp-request-other": get("/lamp", OTHER),
  "lamp-plain": json([], LAMP),
  "lamp-allowed": json([allow(SHOP), VARY], LAMP),
  "cors-failed": text("TypeError: Failed to fetch"),
  // A review (steps 4 and 5)
  "review-fetch": text(
    `fetch("${API}/reviews", {`,
    '  method: "POST",',
    '  headers: { "Content-Type": "application/json" },',
    "  body: '{ \"stars\": 5 }',",
    "})",
  ),
  preflight: http(
    "OPTIONS /reviews HTTP/1.1",
    "Host: api.shop.example",
    `Origin: ${SHOP}`,
    "Access-Control-Request-Method: POST",
    "Access-Control-Request-Headers: content-type",
  ),
  "preflight-yes": http(
    "HTTP/1.1 204 No Content",
    allow(SHOP),
    "Access-Control-Allow-Headers: content-type",
    "Access-Control-Max-Age: 600",
    VARY,
  ),
  "review-post": http(
    "POST /reviews HTTP/1.1",
    "Host: api.shop.example",
    `Origin: ${SHOP}`,
    "Content-Type: application/json",
    "",
    '{ "stars": 5 }',
  ),
  "review-created": http("HTTP/1.1 201 Created", allow(SHOP), VARY),
  // Ana's orders (step 6)
  "orders-fetch": text(`fetch("${API}/orders")`),
  "orders-request": get("/orders", SHOP),
  "orders-401": http("HTTP/1.1 401 Unauthorized", allow("*")),
  "orders-fetch-cookie": text(`fetch("${API}/orders", {`, '  credentials: "include",', "})"),
  "orders-request-cookie": get("/orders", SHOP, COOKIE),
  "orders-star": json([allow("*")], ORDERS),
  "orders-allowed": json([allow(SHOP), CREDENTIALS, VARY], ORDERS),
  // Step 7: the crash
  "lamp-500": http("HTTP/1.1 500 Internal Server Error", "Content-Type: text/html"),
  // Step 8: one origin
  "own-fetch": text('fetch("/api/lamp")'),
  "own-request": http("GET /api/lamp HTTP/1.1", "Host: shop.example"),
  "passed-request": http("GET /lamp HTTP/1.1", "Host: api.shop.example"),
  // Scenario: the mixed-up copy
  "lamp-for-shop": json([CACHE, allow(SHOP)], LAMP),
  "lamp-for-other": json([CACHE, allow(OTHER), VARY], LAMP),
  // Scenario: everyone may read it
  "orders-other": text(`GET ${API}/orders`, "", "(with Ana’s cookie)"),
  "orders-request-other": get("/orders", OTHER, COOKIE),
  "orders-any-name": json([allow(OTHER), CREDENTIALS], ORDERS),
};

/** Code in the worked examples (the same in every language). */
export const exampleCode = {
  keptBack: [
    "Access to fetch at",
    "'https://api.shop.example/lamp'",
    "from origin 'https://shop.example'",
    "has been blocked by CORS policy:",
    "No 'Access-Control-Allow-Origin'",
    "header…",
  ],
  permissionSlip: [
    "HTTP/1.1 200 OK",
    "Access-Control-Allow-Origin:",
    "  https://shop.example",
    "Vary: Origin",
    "",
    '{ "lamp": 25 }',
  ],
  phonesFirst: [
    "OPTIONS /reviews HTTP/1.1",
    "Origin: https://shop.example",
    "Access-Control-Request-Method: POST",
    "Access-Control-Request-Headers:",
    "  content-type",
    "",
    "HTTP/1.1 204 No Content",
    "Access-Control-Allow-Origin:",
    "  https://shop.example",
    "Access-Control-Allow-Headers:",
    "  content-type",
  ],
  bringingKey: [
    "HTTP/1.1 200 OK",
    "Access-Control-Allow-Origin:",
    "  https://shop.example",
    "Access-Control-Allow-Credentials:",
    "  true",
    "Vary: Origin",
  ],
  noNeed: [
    "// next.config.js",
    "const api =",
    '  "https://api.shop.example";',
    "",
    "async rewrites() {",
    "  return [{",
    '    source: "/api/:path*",',
    "    destination: `${api}/:path*`,",
    "  }];",
    "}",
  ],
  mixedUpCopy: [
    "✗ Access-Control-Allow-Origin:",
    "    https://shop.example",
    "",
    "✓ Access-Control-Allow-Origin:",
    "    https://shop.example",
    "  Vary: Origin",
  ],
  anyName: [
    'const list = ["https://shop.example"]',
    "",
    "✗ allow(origin)",
    '✗ origin.endsWith("shop.example")',
    "✓ list.includes(origin)",
  ],
} as const;

/** Addresses compared with the shop's (step 1); the heading is translated. */
export const origins = (heading: string) => [
  heading,
  "",
  "✓ https://shop.example/lamp",
  "✗ https://api.shop.example",
  "✗ http://shop.example",
  "✗ https://shop.example:8443",
];

/** What's sent for each review (step 5); the words are translated. */
export const reviews = (first: string, second: string, third: string, later: string) => [
  "Access-Control-Max-Age: 600",
  "",
  `${first} → OPTIONS, POST`,
  `${second} → POST`,
  `${third} → POST`,
  `${later} → OPTIONS, POST`,
];

/** Where to look first (step 7); the words are translated. */
export const checks = (words: {
  status: string;
  server: string;
  signIn: string;
  goOn: string;
  header: string;
  cookies: string;
}) => [
  `1. ${words.status}`,
  `   500 → ${words.server}`,
  `   401 → ${words.signIn}`,
  `   200 → ${words.goOn}`,
  `2. ${words.header}`,
  `3. ${words.cookies}`,
];

export const steps: Readonly<Record<string, StepLinks>> = {
  // Main path
  "same-house": { terms: ["origin", "same-origin-policy"], message: "lamp-fetch" },
  "kept-back": { terms: ["cross-origin-request", "cors-error"], message: "lamp-plain" },
  "permission-slip": { terms: ["allow-origin"], message: "lamp-allowed" },
  "phones-first": { terms: ["preflight", "simple-request"], message: "preflight" },
  remembers: { terms: ["max-age"], message: "preflight-yes" },
  "bringing-key": { terms: ["credentialed-request"], message: "orders-allowed" },
  "reading-error": { terms: ["opaque-response"], message: "lamp-500" },
  "no-need": { terms: ["reverse-proxy"], message: "own-request" },
  // Scenario: the mixed-up copy
  "somebody-elses-slip": { terms: ["allow-origin"], message: "lamp-for-shop" },
  // Scenario: everyone may read it
  "any-name": { terms: ["credentialed-request", "allow-origin"], message: "orders-any-name" },
};
