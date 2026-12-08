import type { MessageCode, StepLinks } from "../../types";

/**
 * Language-free parts of the Secure API Communication module text: each step's terms and message,
 * the code of every message, and code used in worked examples. SERVER ONLY (see ../../text.ts).
 * Source: docs/modules/secure-api-communication.md (approved 2026-12-08).
 *
 * The values are illustrative. Example lines stay under about 36 characters, so they fit the panel.
 */

const http = (...lines: string[]): MessageCode => ({ language: "http", lines });
const text = (...lines: string[]): MessageCode => ({ language: "text", lines });

const get = (path: string, ...headers: string[]) =>
  http(`GET ${path} HTTP/1.1`, "Host: shop.example", ...headers);
const json = (body: string, ...headers: string[]) =>
  http("HTTP/1.1 200 OK", "Content-Type: application/json", ...headers, "", body);

const COOKIE = "Cookie: session=8f3a…";
const BEARER = "Authorization: Bearer 8f3a…";
const NO_STORE = "Cache-Control: no-store";

export const messages: Readonly<Record<string, MessageCode>> = {
  // Step 1: a postcard
  "plain-request": get("/lamp", COOKIE),
  "plain-answer": json('{ "price": 25 }'),
  "plain-changed": json('{ "price": 99 }'),
  // Steps 2 and 3: the box and the badge
  hello: text("ClientHello", "  TLS 1.3", "  server name: shop.example", "  key share: 2b 71 …"),
  "hello-back": text("ServerHello", "  key share: 5c 91 …", "  certificate: shop.example"),
  "locked-request": text("17 03 03 01 1a 8e c4 …"),
  "locked-answer": text("17 03 03 00 9c 41 d7 …"),
  "fake-badge": text("certificate: shop.example", "signed by: itself"),
  "real-badge": text("certificate: shop.example", "signed by: a trusted authority"),
  // Step 4: always the box
  "http-visit": get("/"),
  redirect: http("HTTP/1.1 301 Moved Permanently", "Location: https://shop.example/"),
  "hsts-answer": http(
    "HTTP/1.1 200 OK",
    "Strict-Transport-Security: max-age=31536000; includeSubDomains",
  ),
  // Step 5: behind the front door
  "plain-inside": http("GET /orders HTTP/1.1", "Host: orders", COOKIE),
  "inside-hello": text("ClientHello", "  server name: orders", "certificate: gateway"),
  "orders-answer": json('[{ "id": 1042, "status": "on its way" }]', NO_STORE),
  // Step 6: not on the slip
  "token-url": get("/orders?token=8f3a…"),
  "token-header": get("/orders", BEARER),
  // Step 7: check what's inside
  "minus-order": http(
    "POST /orders HTTP/1.1",
    "Host: shop.example",
    "Content-Type: application/json",
    "",
    '{ "lampId": "lamp-7", "count": -5 }',
  ),
  refused: http("HTTP/1.1 400 Bad Request", "", "count: 1 to 10"),
  // Step 8: only what you need
  "ask-1042": get("/orders/1042", BEARER),
  "ask-1043": get("/orders/1043", BEARER),
  "order-1042": json('{ "id": 1042, "status": "on its way" }', NO_STORE),
  "order-1043": json('{ "id": 1043, "name": "Ben", "address": "…" }', NO_STORE),
  "not-found": http("HTTP/1.1 404 Not Found"),
  // Scenario: the very first visit
  "sign-in-page": http(
    "HTTP/1.1 200 OK",
    "Content-Type: text/html",
    "",
    '<form method="post" action="http://shop.example/sign-in">',
  ),
  password: http("POST /sign-in HTTP/1.1", "Host: shop.example", "", "name=ana&password=…"),
  // Scenario: the key in the window
  "page-request": get("/app.js"),
  "page-with-key": http(
    "HTTP/1.1 200 OK",
    "Content-Type: text/javascript",
    "",
    'const apiKey = "key-7Qm…";',
  ),
  "key-call": get("/orders", "Authorization: Bearer key-7Qm…"),
  "all-orders": json('[{ "id": 1042, "name": "Ana" }, { "id": 1043, "name": "Ben" }, …]'),
  "server-call": http("GET /orders HTTP/1.1", "Host: orders", "Authorization: Bearer key-9Xw…"),
  "old-key": http("HTTP/1.1 401 Unauthorized"),
};

/** Code in the worked examples (the same in every language). */
export const exampleCode = {
  postcard: ["GET /lamp HTTP/1.1", "Host: shop.example", "Cookie: session=8f3a…"],
  alwaysTheBox: [
    "HTTP/1.1 301 Moved Permanently",
    "Location: https://shop.example/",
    "",
    "HTTP/1.1 200 OK",
    "Strict-Transport-Security:",
    "  max-age=31536000;",
    "  includeSubDomains",
  ],
  notOnTheSlip: ["✗ GET /orders?token=8f3a…", "", "✓ GET /orders", "  Authorization: Bearer 8f3a…"],
  checkInside: [
    "const Order = z.strictObject({",
    "  lampId: z.string().max(20),",
    "  count: z.int().min(1).max(10),",
    "});",
    "",
    "const order = Order.parse(body);",
  ],
  onlyWhatYouNeed: [
    'import "server-only";',
    "",
    "const order = await db.order.find({",
    "  id,",
    "  customerId: ana.id,",
    "});",
    "if (!order) notFound();",
    "return { id, status: order.status };",
  ],
  firstVisit: [
    "Strict-Transport-Security:",
    "  max-age=31536000;",
    "  includeSubDomains;",
    "  preload",
  ],
  keyInWindow: ["✗ NEXT_PUBLIC_ORDERS_KEY=key-7Qm…", "", "✓ ORDERS_KEY=key-9Xw…"],
} as const;

/** What's visible on the way (step 2); the words are translated. */
export const twoViews = (wifi: string, ends: string) => [
  wifi,
  "  shop.example",
  "  17 03 03 01 1a 8e c4 …",
  "",
  ends,
  "  GET /lamp",
  "  Cookie: session=8f3a…",
];

/** A certificate (step 3); the words are translated. */
export const certificate = (words: {
  name: string;
  valid: string;
  key: string;
  signed: string;
}) => [
  `${words.name}: shop.example`,
  `${words.valid}: 2026-11-01 – 2027-01-30`,
  `${words.key}: 04 a1 7c …`,
  words.signed,
];

/** Who shows a certificate (step 5); the words are translated. */
export const bothBadges = (one: string, both: string) => [
  "browser → gateway: TLS",
  `  ${one}`,
  "",
  "gateway → orders: mTLS",
  `  ${both}`,
];

export const steps: Readonly<Record<string, StepLinks>> = {
  // Main path
  postcard: { terms: ["mitm"], message: "plain-request" },
  "locked-box": { terms: ["tls", "handshake"], message: "hello" },
  "really-the-shop": { terms: ["certificate", "ca"], message: "real-badge" },
  "always-the-box": { terms: ["hsts"], message: "hsts-answer" },
  "behind-the-door": { terms: ["tls-termination", "mtls"], message: "plain-inside" },
  "not-on-the-slip": { terms: ["access-log"], message: "token-url" },
  "check-inside": { terms: ["input-validation"], message: "minus-order" },
  "only-what-you-need": { terms: ["bola", "least-privilege"], message: "ask-1043" },
  // Scenario: the very first visit
  "before-the-rule": { terms: ["ssl-stripping", "preload-list"], message: "sign-in-page" },
  // Scenario: the key in the window
  "everyone-can-read": { terms: ["api-key"], message: "page-with-key" },
};
