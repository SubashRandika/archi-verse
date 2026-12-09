import type { MessageCode, StepLinks } from "../../types";

/**
 * Language-free parts of the Authentication and Authorization module text: each step's terms and
 * message, the code of every message, and code used in worked examples. SERVER ONLY (see ../../text.ts).
 * Source: docs/modules/authentication-and-authorization.md (approved 2026-12-08).
 *
 * The values are illustrative. Example lines stay under about 36 characters, so they fit the panel.
 */

const http = (...lines: string[]): MessageCode => ({ language: "http", lines });
const text = (...lines: string[]): MessageCode => ({ language: "text", lines });

const COOKIE = "Cookie: session=8f3a…";
const JSON_TYPE = "Content-Type: application/json";

const get = (path: string) => http(`GET ${path} HTTP/1.1`, "Host: shop.example", COOKIE);
const post = (path: string, ...body: string[]) =>
  http(
    `POST ${path} HTTP/1.1`,
    "Host: shop.example",
    COOKIE,
    ...(body.length ? ["", ...body] : []),
  );
const form = (path: string, body: string) =>
  http(`POST ${path} HTTP/1.1`, "Host: shop.example", "", body);
const ok = (body: string) => http("HTTP/1.1 200 OK", JSON_TYPE, "", body);

export const messages: Readonly<Record<string, MessageCode>> = {
  // Signing in
  "sign-in": form("/sign-in", "name=ana&password=…"),
  lookup: text("users: ana"),
  found: text("ana", "  scrypt, salt 9f3c…", "  d1ff948d…"),
  pass: http("HTTP/1.1 303 See Other", "Set-Cookie: session=8f3a…; Secure; HttpOnly"),
  // Asking the rule book
  yes: text("true"),
  no: text("false"),
  forbidden: http("HTTP/1.1 403 Forbidden"),
  // Step 1: two guards
  "get-orders": get("/orders"),
  "may-orders": text('can(ana, "orders:read")'),
  orders: ok('[{ "id": 1042, "status": "on its way" }]'),
  "set-price": post("/lamps/7/price", '{ "price": 1 }'),
  "may-price": text('can(ana, "price:change")'),
  // Step 2: nobody writes it down
  "copy-plain": text("ana  banana", "ben  banana"),
  "copy-hashed": text("ana  scrypt  9f3c…  d1ff948d…", "ben  scrypt  41a7…  1f635238…"),
  // Step 3: the guessing game
  "guess-wrong": form("/sign-in", "name=ana&password=apple"),
  "guess-right": form("/sign-in", "name=ana&password=banana"),
  refused: http("HTTP/1.1 401 Unauthorized"),
  "too-many": http("HTTP/1.1 429 Too Many Requests", "Retry-After: 30"),
  // Step 4: a guard at every door
  "price-set": ok('{ "lamp": 7, "price": 1 }'),
  // Step 5: shut unless opened
  "get-sales": get("/sales"),
  "may-sales": text('can(ana, "sales:read")'),
  sales: ok('{ "year": 2026, "total": 184200 }'),
  // Step 6: the rule book
  "cancel-1042": post("/orders/1042/cancel"),
  "cancel-1043": post("/orders/1043/cancel"),
  "may-1042": text('can(ana, "cancel", order1042)'),
  "may-1043": text('can(ana, "cancel", order1043)'),
  cancelled: ok('{ "id": 1042, "status": "cancelled" }'),
  // Step 8: ask again
  "set-email": post("/account/email", '{ "email": "…" }'),
  "sign-in-again": http("HTTP/1.1 303 See Other", "Location: /sign-in-again"),
  "wrong-password": form("/sign-in", "name=ana&password=…"),
  "email-set": ok('{ "email": "changed" }'),
  // Scenario: forgot the secret word
  forgot: form("/forgot-password", "name=ana"),
  "pet-question": http("HTTP/1.1 200 OK", "", "What was your first pet called?"),
  "pet-answer": form("/forgot-password", "pet=Milo&password=…"),
  "reset-link": text("https://shop.example/reset?t=c4e9…"),
  "same-answer": http("HTTP/1.1 200 OK", "", "If there is an account, we have sent an e-mail."),
  // Scenario: the unguarded side door
  "get-page": get("/prices"),
  "call-action": http(
    "POST /prices HTTP/1.1",
    "Host: shop.example",
    COOKIE,
    "Next-Action: 7f20…",
    "",
    "lamp=7&price=1",
  ),
};

/** Code in the worked examples (the same in every language). */
export const exampleCode = {
  twoGuards: [
    "const user = await getUser();",
    "if (!user) return status(401);",
    'if (!can(user, "price:change"))',
    "  return status(403);",
  ],
  notWrittenDown: ["ana scrypt salt 9f3c… d1ff948d…", "ben scrypt salt 41a7… 1f635238…"],
  everyDoor: [
    'import "server-only";',
    "",
    "export async function setPrice(p) {",
    "  const user = await verifySession();",
    '  if (!can(user, "price:change"))',
    "    throw new Forbidden();",
    "  return db.lamp.update(p);",
    "}",
  ],
  shutUnlessOpened: [
    "function can(user, action) {",
    "  const rule = rules[action];",
    "  if (!rule) return false;",
    "  return rule(user);",
    "}",
  ],
  ruleBook: [
    'can(ana, "cancel", order1042)',
    "  // true",
    'can(ana, "cancel", order1043)',
    "  // false",
    'can(ana, "price:change", lamp)',
    "  // false",
  ],
  askAgain: [
    "const FIVE_MINUTES = 5 * 60_000;",
    "const age = now - session.provedAt;",
    "",
    "if (age > FIVE_MINUTES)",
    '  redirect("/sign-in-again");',
  ],
  twoDoors: [
    '"use server";',
    "",
    "export async function change(form) {",
    "  const user = await verifySession();",
    '  if (!can(user, "price:change"))',
    "    throw new Forbidden();",
    "  // …",
    "}",
  ],
} as const;

/** Waiting times that grow (step 3); the words are translated. */
export const waits = (words: { tries: string; seconds: string; minutes: string; hour: string }) => [
  `5 ${words.tries}: 30 ${words.seconds}`,
  `6 ${words.tries}: 2 ${words.minutes}`,
  `7 ${words.tries}: 10 ${words.minutes}`,
  `8 ${words.tries}: 1 ${words.hour}`,
];

/** An old pass and today's rules (step 7); the words are translated. */
export const oldPass = (pass: string, today: string) => [
  pass,
  '  { "user": "ana", "role": "helper" }',
  "",
  today,
  "  ana: customer",
];

/** What's stored for a reset link; the words are translated. */
export const resetRecord = (words: { hash: string; until: string; used: string }) => [
  "user: ana",
  `${words.hash}: 7be1…`,
  `${words.until}: 10:30`,
  words.used,
];

export const steps: Readonly<Record<string, StepLinks>> = {
  // Main path
  "two-guards": { terms: ["authentication", "authorization"], message: "set-price" },
  "not-written-down": { terms: ["password-hash", "salt"], message: "copy-hashed" },
  "guessing-game": { terms: ["credential-stuffing", "rate-limiting"], message: "too-many" },
  "every-door": { terms: ["data-access-layer"], message: "set-price" },
  "shut-unless-opened": { terms: ["deny-by-default", "fail-closed"], message: "get-sales" },
  "rule-book": { terms: ["policy"], message: "may-1043" },
  "christmas-is-over": { terms: ["privilege-creep"], message: "may-price" },
  "ask-again": { terms: ["reauthentication"], message: "sign-in-again" },
  // Scenario: forgot the secret word
  "other-way-in": { terms: ["account-recovery"], message: "reset-link" },
  // Scenario: the unguarded side door
  "two-doors": { terms: ["server-action"], message: "call-action" },
};
