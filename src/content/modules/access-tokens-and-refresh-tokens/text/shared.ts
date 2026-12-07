import type { MessageCode, StepLinks } from "../../types";

/**
 * Language-free parts of the Access Tokens and Refresh Tokens module text: each step's terms and
 * message, the code of every message, and code used in worked examples. SERVER ONLY (see
 * ../../text.ts). Source: docs/modules/access-tokens-and-refresh-tokens.md (approved 2026-12-07).
 *
 * The lifetimes (10 minutes, 8 hours) are RFC 10017's example; everything else is illustrative.
 * Example lines stay under about 36 characters, so they fit the panel.
 */

const http = (...lines: string[]): MessageCode => ({ language: "http", lines });
const sql = (...lines: string[]): MessageCode => ({ language: "sql", lines });
const text = (...lines: string[]): MessageCode => ({ language: "text", lines });

const ACCOUNTS = "Host: accounts.shop.example";
const API = "Host: api.shop.example";
const FORM = "Content-Type: application/x-www-form-urlencoded";
const JSON_TYPE = "Content-Type: application/json";

const getOrders = (token: string) =>
  http("GET /orders HTTP/1.1", API, `Authorization: Bearer ${token}…`);

/** A refresh request: a public client, so there's a client_id but no secret. */
const refreshWith = (token: string, ...notes: string[]) =>
  http(
    "POST /token HTTP/1.1",
    ACCOUNTS,
    FORM,
    "",
    `grant_type=refresh_token&refresh_token=${token}…`,
    "&client_id=price-tracker",
    ...notes,
  );

const tokens = (access: string, refresh: string) =>
  http(
    "HTTP/1.1 200 OK",
    JSON_TYPE,
    "Cache-Control: no-store",
    "",
    `{"access_token": "${access}…", "token_type": "Bearer",`,
    ` "expires_in": 600, "refresh_token": "${refresh}…"}`,
  );

export const messages: Readonly<Record<string, MessageCode>> = {
  // Calling the API
  "orders-call": getOrders("at_1"),
  "orders-call-2": getOrders("at_2"),
  "orders-call-3": getOrders("at_3"),
  "orders-200": http(
    "HTTP/1.1 200 OK",
    JSON_TYPE,
    "",
    '{"orders": [{"id": 1042, "item": "Kettle", "price": 4999}, …]}',
  ),
  "401-refused": http(
    "HTTP/1.1 401 Unauthorized",
    'WWW-Authenticate: Bearer error="invalid_token"',
  ),
  // Refreshing
  "refresh-request": refreshWith("rt_1"),
  "new-tokens": tokens("at_2", "rt_2"),
  "refresh-2": refreshWith("rt_2"),
  "tokens-3": tokens("at_3", "rt_3"),
  "find-token": sql(
    "SELECT status, sign_in_id, ends_at",
    "  FROM refresh_tokens",
    " WHERE token_hash = '7d1e…';   -- rt_1, stored as a hash",
  ),
  "token-row": sql("-- active | sign-in 5120 | ends 17:00"),
  // Step 6: catching a thief
  copied: text("(an injected script copies the stored tokens)", "at_2…, rt_2…"),
  "cancel-chain": sql(
    "UPDATE refresh_tokens",
    "   SET status = 'revoked'",
    " WHERE sign_in_id = 5120;   -- every token from this sign-in",
  ),
  "invalid-grant": http(
    "HTTP/1.1 400 Bad Request",
    JSON_TYPE,
    "Cache-Control: no-store",
    "",
    '{"error": "invalid_grant"}',
  ),
  "refresh-3": refreshWith("rt_3"),
  // Step 7: what rotation misses
  "copied-latest": text("(the script copies the newest tokens, again)", "at_9…, rt_9…"),
  "refresh-9": refreshWith("rt_9", "(12:05, from the attacker)"),
  "tokens-10": tokens("at_10", "rt_10"),
  "refresh-late": refreshWith("rt_39", "(17:00, from the attacker)"),
  // Step 8: ending it
  "revoke-request": http(
    "POST /revoke HTTP/1.1",
    ACCOUNTS,
    FORM,
    "",
    "token=rt_7…&token_type_hint=refresh_token",
    "&client_id=price-tracker",
  ),
  "cancel-one": sql(
    "UPDATE refresh_tokens",
    "   SET status = 'revoked'",
    " WHERE token_hash = 'b04c…';   -- rt_7",
  ),
  "revoke-200": http("HTTP/1.1 200 OK"),
  // Scenario: signed out by mistake
  "refresh-tab-two": refreshWith("rt_1", "(the same token, from Tab 2)"),
};

/** Code in the worked examples (the same in every language). */
export const exampleCode = {
  inTime: [
    "async function api(url) {",
    "  let res = await send(",
    "    url, await freshToken());",
    "  if (res.status === 401) {",
    "    res = await send(",
    "      url, await refresh());",
    "  }",
    "  return res;  // still 401? sign in",
    "}",
  ],
  oneRefresh: [
    "let refreshing = null;",
    "",
    "function refresh() {",
    "  refreshing ??= requestNewTokens()",
    "    .finally(() => {",
    "      refreshing = null;",
    "    });",
    "  return refreshing;",
    "}",
  ],
  twoTabs: [
    "navigator.locks.request(",
    '  "refresh",',
    "  async () => {",
    "    const saved = loadTokens();",
    "    if (isFresh(saved)) return saved;",
    "    return saveTokens(",
    "      await refresh(saved));",
    "  });",
  ],
  revoke: [
    "POST /revoke HTTP/1.1",
    ACCOUNTS,
    "Content-Type:",
    "  application/x-www-form-urlencoded",
    "",
    "token=rt_7…",
    "&token_type_hint=refresh_token",
    "&client_id=price-tracker",
    "",
    "HTTP/1.1 200 OK",
  ],
  stopLooping: [
    "const res = await requestNewTokens();",
    'if (res.error === "invalid_grant") {',
    "  deleteTokens();",
    "  goToSignIn();  // don't try again",
    "}",
  ],
} as const;

/** What each token is for (step 1); the notes are translated. */
export const twoJobs = (w: { often: string; short: string; rarely: string; long: string }) => [
  "access token → Orders API",
  `  ${w.often}`,
  `  ${w.short}`,
  "refresh token → Shop Accounts",
  `  ${w.rarely}`,
  `  ${w.long}`,
];

/** A working day of tokens (step 2); the note is translated. */
export const workingDay = (w: { signIn: string }) => [
  "09:00  at_1 → 09:10  rt_1 → 17:00",
  "09:10  at_2 → 09:20  rt_2 → 17:00",
  "09:20  at_3 → 09:30  rt_3 → 17:00",
  "…",
  `17:00  ${w.signIn}`,
];

/** The chain of refresh tokens (step 6); the notes are translated. */
export const chain = (w: { attacker: string; again: string; cancel: string }) => [
  "rt_1  → rt_2",
  `rt_2  → rt_3   ${w.attacker}`,
  `rt_2  ${w.again}`,
  `      ✗ rt_1, rt_2, rt_3: ${w.cancel}`,
];

/** A patient thief (step 7); the notes are translated. */
export const patientThief = (w: {
  copies: string;
  closes: string;
  uses: string;
  quiet: string;
  over: string;
}) => [
  `11:50  ${w.copies}`,
  `12:00  ${w.closes}`,
  `12:05  ${w.uses}`,
  `…      ${w.quiet}`,
  `17:00  ${w.over}`,
];

/** Two tabs, no lock (the scenario); the notes are translated. */
export const raceLog = (w: { one: string; two: string; out: string }) => [
  `Tab 1  rt_1  → rt_2  ${w.one}`,
  `Tab 2  rt_1  → ✗     ${w.two}`,
  `       ${w.out}`,
];

export const steps: Readonly<Record<string, StepLinks>> = {
  // Main path
  "why-two": { terms: ["access-token", "refresh-token"], message: "refresh-request" },
  lifetimes: {
    terms: ["token-lifetime", "idle-timeout", "maximum-lifetime"],
    message: "new-tokens",
  },
  "in-time": { terms: ["proactive-refresh"], message: "401-refused" },
  "one-refresh": { terms: ["single-flight"], message: "refresh-request" },
  "two-tabs": { terms: ["race-condition", "web-locks"], message: "new-tokens" },
  catching: { terms: ["rotation", "reuse-detection", "token-family"], message: "invalid-grant" },
  misses: { terms: ["sender-constrained", "bff-oauth"], message: "refresh-9" },
  ending: { terms: ["token-revocation"], message: "revoke-request" },
  // Scenario: the refresh loop
  "asking-forever": { terms: ["refresh-token"], message: "invalid-grant" },
  // Scenario: signed out by mistake
  "looks-like-theft": {
    terms: ["race-condition", "reuse-detection", "web-locks"],
    message: "refresh-tab-two",
  },
};
