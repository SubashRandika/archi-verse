import type { MessageCode, StepLinks } from "../../types";

/**
 * Language-free parts of the Secure, HttpOnly and SameSite Cookies module text: each step's terms
 * and message, the code of every message, and code used in worked examples. SERVER ONLY (see
 * ../../text.ts). Source: docs/modules/secure-httponly-and-samesite-cookies.md (approved 2026-12-07).
 *
 * The values are illustrative. Example lines stay under about 36 characters, so they fit the panel.
 */

const http = (...lines: string[]): MessageCode => ({ language: "http", lines });
const text = (...lines: string[]): MessageCode => ({ language: "text", lines });

const SHOP = "Host: shop.example";
const BLOG = "Host: blog.shop.example";
const OTHER = "Host: other.example";
const ID = "Cookie: id=8f3a…";
const HTML = "Content-Type: text/html";

const get = (path: string, ...headers: string[]) => http(`GET ${path} HTTP/1.1`, ...headers);
const page = (...body: string[]) => http("HTTP/1.1 200 OK", HTML, "", ...body);

const ORDER_LINK = '<a href="https://shop.example/orders/1042">…</a>';
const CHAT_FRAME = '<iframe src="https://other.example/chat"></iframe>';

export const messages: Readonly<Record<string, MessageCode>> = {
  // Step 1: no rules
  "http-cookie": text("http://shop.example/orders", "", "GET /orders HTTP/1.1", SHOP, ID),
  "stolen-cookie": text("id=8f3a…"),
  "bad-page": text("(a page that makes the browser send a request to the shop)"),
  "forced-request": http("POST /account/email HTTP/1.1", SHOP, "Origin: https://other.example", ID),
  // Step 2: Secure
  "http-no-cookie": text("http://shop.example/orders", "", "GET /orders HTTP/1.1", SHOP),
  "to-https": http("HTTP/1.1 301 Moved Permanently", "Location: https://shop.example/orders"),
  "https-cookie": text("https://shop.example/orders", "", "GET /orders HTTP/1.1", SHOP, ID),
  "orders-200": page("<h1>Your orders</h1> …"),
  // Step 3: HttpOnly
  "empty-copy": text('""'),
  "orders-cookie": get("/orders", SHOP, ID),
  // Step 4: same site or not?
  "blog-request": get("/", BLOG),
  "blog-page": page('<img src="https://shop.example/kettle.jpg">'),
  "picture-cookie": get("/kettle.jpg", SHOP, "Sec-Fetch-Site: same-site", ID),
  picture: http("HTTP/1.1 200 OK", "Content-Type: image/jpeg"),
  "other-request": get("/", OTHER),
  "other-page": page('<img src="https://shop.example/kettle.jpg">'),
  "picture-no-cookie": get("/kettle.jpg", SHOP, "Sec-Fetch-Site: cross-site"),
  // Steps 5 and 6: Strict and Lax
  "link-page": page(ORDER_LINK),
  "order-no-cookie": get("/orders/1042", SHOP, "Sec-Fetch-Site: cross-site"),
  "sign-in-page": page("<h1>Please sign in</h1> …"),
  "order-cookie": get("/orders/1042", SHOP, "Sec-Fetch-Site: cross-site", ID),
  "order-200": page("<h1>Order 1042</h1> …"),
  "form-page": text("(a page with a hidden form that sends itself)"),
  "form-no-cookie": http(
    "POST /account/email HTTP/1.1",
    SHOP,
    "Origin: https://other.example",
    "Sec-Fetch-Site: cross-site",
  ),
  refused: http("HTTP/1.1 401 Unauthorized"),
  // Step 7: None
  "page-request": get("/", SHOP, ID),
  "page-with-chat": page("<h1>Welcome back, Ana</h1> …", CHAT_FRAME),
  "chat-no-cookie": get("/chat", OTHER, "Sec-Fetch-Site: cross-site"),
  "chat-cookie": get("/chat", OTHER, "Sec-Fetch-Site: cross-site", "Cookie: __Host-chat=5d20…"),
  "chat-partitioned": get(
    "/chat",
    OTHER,
    "Sec-Fetch-Site: cross-site",
    "Cookie: __Host-chat=e71b…",
  ),
  "chat-answer": page("<h2>How can we help?</h2> …"),
  // Step 8: one home only
  "set-domain": http(
    "HTTP/1.1 200 OK",
    "Set-Cookie: id=8f3a…; Domain=shop.example;",
    "  Secure; HttpOnly; SameSite=Lax; Path=/",
  ),
  "blog-with-cookie": get("/", BLOG, ID),
  "set-host": http(
    "HTTP/1.1 200 OK",
    "Set-Cookie: id=; Domain=shop.example; Path=/; Max-Age=0",
    "Set-Cookie: __Host-id=8f3a…;",
    "  Secure; HttpOnly; SameSite=Lax; Path=/",
  ),
  "orders-host-cookie": get("/orders", SHOP, "Cookie: __Host-id=8f3a…"),
  // Scenario: the script that stayed
  "email-change": http(
    "POST /account/email HTTP/1.1",
    SHOP,
    "Origin: https://shop.example",
    "Sec-Fetch-Site: same-origin",
    ID,
  ),
  "email-200": http("HTTP/1.1 200 OK"),
  // Scenario: signed out after paying
  pay: http("POST /pay HTTP/1.1", OTHER, "", "order=1042&card=…"),
  "return-form": page('<form method="post"', '      action="https://shop.example/paid">…</form>'),
  "paid-post": http(
    "POST /paid HTTP/1.1",
    SHOP,
    "Origin: https://other.example",
    "Sec-Fetch-Site: cross-site",
    "",
    "order=1042&status=paid&signature=…",
  ),
  "guest-cookie": http(
    "HTTP/1.1 200 OK",
    "Set-Cookie: id=2c71…; Secure; HttpOnly; SameSite=Lax; Path=/",
    "",
    "<h1>Please sign in</h1> …",
  ),
};

/** Code in the worked examples (the same in every language). */
export const exampleCode = {
  noRules: ["HTTP/1.1 303 See Other", "Location: /cart", "Set-Cookie: id=8f3a…"],
  httpOnly: [
    "// Set-Cookie: theme=dark",
    "// Set-Cookie: id=8f3a…; HttpOnly",
    "",
    "document.cookie",
    '→ "theme=dark"',
  ],
  sites: [
    "✓ https://blog.shop.example",
    "✓ https://shop.example:8443",
    "✗ http://shop.example",
    "✗ https://other.example",
  ],
  chat: [
    "Set-Cookie: __Host-chat=5d20…;",
    "  Secure; HttpOnly; Path=/;",
    "  SameSite=None; Partitioned",
  ],
  recipe: ["Set-Cookie: __Host-id=8f3a…;", "  Secure; HttpOnly;", "  SameSite=Lax; Path=/"],
  afterPaying: [
    "POST /paid   (no cookie)",
    "  check the signature",
    "  set no cookie",
    "",
    "HTTP/1.1 303 See Other",
    "Location: /orders/1042",
    "",
    "GET /orders/1042",
    "Cookie: id=8f3a…",
  ],
} as const;

/** When the cookie is sent (steps 2, 5 and 6); the words are translated. */
export const whenSent = (
  heading: string,
  words: { sent: string; notSent: string },
  rows: readonly (readonly [label: string, sent: boolean])[],
) => [
  heading,
  "",
  ...rows.map(([label, sent]) => `${label} → ${sent ? words.sent : words.notSent}`),
];

export const steps: Readonly<Record<string, StepLinks>> = {
  // Main path
  "no-rules": { terms: ["cookie-attribute"], message: "http-cookie" },
  secure: { terms: ["secure-cookie", "eavesdropper"], message: "http-no-cookie" },
  "http-only": { terms: ["httponly-cookie", "injected-script"], message: "orders-cookie" },
  "same-site": {
    terms: ["site", "registrable-domain", "samesite-cookie"],
    message: "picture-no-cookie",
  },
  strict: { terms: ["cross-site-request"], message: "order-no-cookie" },
  lax: { terms: ["top-level-navigation", "safe-method"], message: "form-no-cookie" },
  none: { terms: ["third-party-cookie", "partitioned-cookie"], message: "chat-cookie" },
  "one-home": { terms: ["host-only-cookie", "cookie-prefix"], message: "set-host" },
  // Scenario: the script that stayed
  "no-need-to-read": { terms: ["injected-script", "httponly-cookie"], message: "email-change" },
  // Scenario: signed out after paying
  "way-back": { terms: ["cross-site-request", "safe-method"], message: "paid-post" },
};
