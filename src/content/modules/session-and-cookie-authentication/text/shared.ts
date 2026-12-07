import type { MessageCode, StepLinks } from "../../types";

/**
 * Language-free parts of the Session and Cookie Authentication module text: each step's terms and
 * message, the code of every message, and code used in worked examples. SERVER ONLY (see
 * ../../text.ts). Source: docs/modules/session-and-cookie-authentication.md (approved 2026-12-07).
 *
 * The values are illustrative. Example lines stay under about 36 characters, so they fit the panel.
 */

const http = (...lines: string[]): MessageCode => ({ language: "http", lines });
const sql = (...lines: string[]): MessageCode => ({ language: "sql", lines });
const text = (...lines: string[]): MessageCode => ({ language: "text", lines });

const SHOP = "Host: shop.example";
const FORM = "Content-Type: application/x-www-form-urlencoded";
const PASSWORD = "email=ana%40example.com&password=…";
const ATTRIBUTES = "Secure; HttpOnly; SameSite=Lax; Path=/";

const get = (path: string, ...headers: string[]) => http(`GET ${path} HTTP/1.1`, SHOP, ...headers);

/** Ana sends her password; `headers` is the cookie she already has, if any. */
const login = (path: string, ...headers: string[]) =>
  http(`POST ${path} HTTP/1.1`, SHOP, ...headers, FORM, "", PASSWORD);

const setCookie = (cookie: string) =>
  http("HTTP/1.1 303 See Other", "Location: /cart", `Set-Cookie: ${cookie}`);

export const messages: Readonly<Record<string, MessageCode>> = {
  // Without a session
  "cart-request": get("/cart"),
  "please-sign-in": http("HTTP/1.1 302 Found", "Location: /login"),
  // Signing in
  login: login("/login"),
  "find-user": sql("SELECT id, password_hash", "  FROM users", " WHERE email = 'ana@example.com';"),
  "user-row": sql("-- 7 | $argon2id$v=19$…"),
  "save-session": text(`SET session:8f3a… '{"user": 7}' EX 1800`),
  "login-ok": setCookie(`__Host-id=8f3a…; ${ATTRIBUTES}`),
  // With a session
  "orders-cookie": get("/orders", "Cookie: __Host-id=8f3a…"),
  "find-session": text("GET session:8f3a…"),
  "session-row": text('{"user": 7}'),
  "orders-200": http("HTTP/1.1 200 OK", "Content-Type: text/html", "", "<h1>Your orders</h1> …"),
  // Step 5: inside the cookie
  "signed-cookie": setCookie(`__Host-session={user 7, …}.3b9d…; ${ATTRIBUTES}`),
  "orders-signed": get("/orders", "Cookie: __Host-session={user 7, …}.3b9d…"),
  // Step 6: session or token?
  "orders-token": get("/orders", "Authorization: Bearer eyJhbGciOi…"),
  // Step 7: a new number at sign-in
  "login-guest": login("/login", "Cookie: __Host-id=2c71…"),
  "renew-session": text(
    "DEL session:2c71…",
    `SET session:8f3a… '{"user": 7, "cart": [1042]}' EX 1800`,
  ),
  // Step 8: ending it
  logout: http("POST /logout HTTP/1.1", SHOP, "Cookie: __Host-id=8f3a…"),
  "delete-session": text("DEL session:8f3a…"),
  "logout-ok": http(
    "HTTP/1.1 303 See Other",
    "Location: /",
    `Set-Cookie: __Host-id=; Max-Age=0; ${ATTRIBUTES}`,
  ),
  "orders-old": get("/orders", "Cookie: __Host-id=8f3a…"),
  "no-session": text("(nil)"),
  // Scenario: the planted session id
  "home-request": get("/"),
  "guest-cookie": http(
    "HTTP/1.1 200 OK",
    "Set-Cookie: id=2c71…",
    "",
    "<h1>Welcome to the shop</h1> …",
  ),
  "planted-link": text("https://shop.example/?id=2c71…"),
  "login-planted": login("/login?id=2c71…"),
  "keep-id": text(`SET session:2c71… '{"user": 7}' EX 1800`),
  "login-kept": http("HTTP/1.1 303 See Other", "Location: /cart?id=2c71…"),
  "orders-planted": get("/orders", "Cookie: id=2c71…"),
  "find-planted": text("GET session:2c71…"),
  // Scenario: only the cookie was deleted
  copied: text("__Host-id=8f3a…"),
  "orders-copied": get("/orders", "Cookie: __Host-id=8f3a…"),
};

/** Code in the worked examples (the same in every language). */
export const exampleCode = {
  forgets: ["GET /cart HTTP/1.1", SHOP, "", "HTTP/1.1 302 Found", "Location: /login"],
  signingIn: [
    "POST /login HTTP/1.1",
    SHOP,
    "",
    "email=ana%40example.com&password=…",
    "",
    "HTTP/1.1 303 See Other",
    "Location: /cart",
    "Set-Cookie: __Host-id=8f3a…;",
    "  Secure; HttpOnly; SameSite=Lax;",
    "  Path=/",
  ],
  comesAlong: ["GET /orders HTTP/1.1", SHOP, "Cookie: __Host-id=8f3a…"],
  redis: [
    "SET session:8f3a… \\",
    `  '{"user": 7}' EX 1800`,
    "",
    "GET session:8f3a…",
    '→ {"user": 7}',
    "EXPIRE session:8f3a… 1800",
  ],
  regenerate: [
    "const { cart } = req.session;",
    "req.session.regenerate((err) => {",
    "  if (err) return next(err);",
    "  req.session.userId = user.id;",
    "  req.session.cart = cart;",
    '  res.redirect(303, "/cart");',
    "});",
  ],
  logout: [
    "POST /logout HTTP/1.1",
    SHOP,
    "Cookie: __Host-id=8f3a…",
    "",
    "HTTP/1.1 303 See Other",
    "Location: /",
    "Set-Cookie: __Host-id=; Max-Age=0;",
    "  Secure; HttpOnly; SameSite=Lax;",
    "  Path=/",
  ],
} as const;

/** Where the data is (step 5); the words are translated. */
export const twoPlaces = (w: {
  server: string;
  client: string;
  store: string;
  user: string;
  signature: string;
  nothing: string;
}) => [
  w.server,
  "  cookie: 8f3a…",
  `  ${w.store}: 8f3a… → ${w.user}`,
  "",
  w.client,
  `  cookie: {${w.user}} + ${w.signature}`,
  `  ${w.store}: ${w.nothing}`,
];

/** Both ways, side by side (step 6); everything is translated. */
export const compared = (w: {
  session: readonly string[];
  token: readonly string[];
  sessionName: string;
  tokenName: string;
}) => [
  w.sessionName,
  ...w.session.map((line) => `  ${line}`),
  "",
  w.tokenName,
  ...w.token.map((line) => `  ${line}`),
];

/** What happened, in order (the scenarios); the words are translated. */
export const story = (lines: readonly string[]) =>
  lines.map((line, index) => `${index + 1}. ${line}`);

export const steps: Readonly<Record<string, StepLinks>> = {
  // Main path
  forgets: { terms: ["stateless"], message: "cart-request" },
  "signing-in": { terms: ["session", "session-id", "cookie"], message: "login-ok" },
  "comes-along": { terms: ["session-lookup", "ambient-authority"], message: "orders-cookie" },
  "one-store": { terms: ["session-store", "sticky-session"], message: "find-session" },
  "inside-cookie": {
    terms: ["server-side-session", "client-side-session"],
    message: "signed-cookie",
  },
  "session-or-token": { terms: ["session-lookup"], message: "orders-token" },
  "new-number": { terms: ["session-fixation", "session-renewal"], message: "renew-session" },
  ending: { terms: ["idle-timeout", "overall-timeout"], message: "logout-ok" },
  // Scenario: the planted session id
  "attackers-number": {
    terms: ["session-fixation", "session-renewal"],
    message: "planted-link",
  },
  // Scenario: only the cookie was deleted
  "browser-only": { terms: ["session-id", "overall-timeout"], message: "orders-copied" },
};
