import type { MessageCode, StepLinks } from "../../types";

/**
 * Language-free parts of the OpenID Connect module text: each step's terms and message, the code
 * of every message, and code used in worked examples. SERVER ONLY (see ../../text.ts).
 * Source: docs/modules/openid-connect.md (approved 2026-12-07).
 *
 * The ID token's header part is real (the base64url of {"alg":"RS256","kid":"2026-11"}); the rest
 * of each token is shortened. Domains, client_id, nonce, state and people are illustrative.
 */

const http = (...lines: string[]): MessageCode => ({ language: "http", lines });
const sql = (...lines: string[]): MessageCode => ({ language: "sql", lines });
const text = (...lines: string[]): MessageCode => ({ language: "text", lines });

const ACCOUNTS = "Host: accounts.shop.example";
const OTHER = "Host: login.other.example";
const API = "Host: api.shop.example";
const TRACKER = "Host: pricetracker.example";
const FORM = "Content-Type: application/x-www-form-urlencoded";
const JSON_TYPE = "Content-Type: application/json";

const ISSUER = "https://accounts.shop.example";
const OTHER_ISSUER = "https://login.other.example";
const NONCE = "yN82JNFMtZCX7_MAPvh08g";
const STATE = "lOoLduz6MJcCdobU-Mrtig";
const CODE = "SplxlOBeZQQYbYS6WxSbIA";
const SUB = "24400320";
const REDIRECT = "https%3A%2F%2Fpricetracker.example%2Fauth%2Fcallback";
const ID_TOKEN = "eyJhbGciOiJSUzI1NiIsImtpZCI6IjIwMjYtMTEifQ.eyJpc3Mi…";
const BASIC = "Authorization: Basic cHJpY2UtdHJhY2tlcjo…";
const BEARER = "Authorization: Bearer at_Lp4…";
const LOGIN_COOKIE = "__Host-login=b71e…";
const SESSION_COOKIE = "__Host-Http-session=9d20…";
const SECURE = "Secure; HttpOnly; Path=/";

const ok = (...lines: string[]) => http("HTTP/1.1 200 OK", ...lines);
const found = (...lines: string[]) => http("HTTP/1.1 302 Found", ...lines);

const AUTHORIZE = [
  "GET /authorize?response_type=code",
  "    &client_id=price-tracker",
  `    &redirect_uri=${REDIRECT}`,
  "    &scope=openid%20profile%20email",
  `    &state=${STATE}`,
  `    &nonce=${NONCE}`,
  "    &code_challenge=…&code_challenge_method=S256 HTTP/1.1",
  ACCOUNTS,
];

const CONFIGURATION = [
  `{"issuer": "${ISSUER}",`,
  ` "authorization_endpoint": "${ISSUER}/authorize",`,
  ` "token_endpoint": "${ISSUER}/token",`,
  ` "userinfo_endpoint": "${ISSUER}/userinfo",`,
  ` "jwks_uri": "${ISSUER}/jwks",`,
  ` "end_session_endpoint": "${ISSUER}/logout",`,
  ' "scopes_supported": ["openid", "profile", "email"],',
  ' "id_token_signing_alg_values_supported": ["RS256"]}',
];

const TOKENS = [
  "HTTP/1.1 200 OK",
  JSON_TYPE,
  "Cache-Control: no-store",
  "",
  '{"access_token": "at_Lp4…", "token_type": "Bearer", "expires_in": 600,',
  ` "id_token": "${ID_TOKEN}"}`,
];

const USERINFO = [
  `{"sub": "${SUB}", "name": "Ana Perera", "email": "ana@example.com",`,
  ' "email_verified": true, "locale": "en"}',
];

const findLogin = (issuer: string, subject: string) => [
  "SELECT user_id FROM user_logins",
  ` WHERE issuer = '${issuer}'`,
  `   AND subject = '${subject}';`,
];

const otherTokens = (verified: boolean, sub: string) =>
  ok(
    JSON_TYPE,
    "",
    '{"access_token": "ot_2k…", "token_type": "Bearer", "id_token": "eyJhbGciOi…"}',
    `(ID token: {"iss": "${OTHER_ISSUER}", "sub": "${sub}",`,
    ` "email": "ana@example.com", "email_verified": ${verified}, …})`,
  );

export const messages: Readonly<Record<string, MessageCode>> = {
  // Step 1: OAuth says what, OIDC says who
  "open-app": http("GET / HTTP/1.1", TRACKER),
  "orders-token": http("GET /orders HTTP/1.1", API, BEARER),
  "orders-200": ok(JSON_TYPE, "", '{"orders": [{"id": 1042, "item": "Kettle", "price": 4999}, …]}'),
  // Step 2: discovery
  "discovery-request": http("GET /.well-known/openid-configuration HTTP/1.1", ACCOUNTS),
  "discovery-response": ok(JSON_TYPE, "", ...CONFIGURATION),
  "jwks-request": http("GET /jwks HTTP/1.1", ACCOUNTS),
  "jwks-response": ok(
    JSON_TYPE,
    "",
    '{"keys": [{"kid": "2026-11", "kty": "RSA", "use": "sig", "alg": "RS256",',
    '           "n": "0vx7ag…", "e": "AQAB"}]}',
  ),
  // Step 3: the authentication request
  "login-click": http("GET /auth/login HTTP/1.1", TRACKER),
  "redirect-authorize": found(
    `Location: ${ISSUER}/authorize?response_type=code&scope=openid%20profile%20email&…`,
    `Set-Cookie: ${LOGIN_COOKIE}; ${SECURE}; SameSite=Lax`,
  ),
  "authorize-request": http(...AUTHORIZE),
  "login-page": ok(
    "Content-Type: text/html",
    "",
    "Sign in to Shop Accounts",
    "Price Tracker wants to: know who you are, and see your profile and email",
  ),
  "login-allow": http("POST /authorize/consent HTTP/1.1", ACCOUNTS, FORM, "", "decision=allow"),
  // Step 4: code for tokens
  "redirect-code": found(
    `Location: https://pricetracker.example/auth/callback?code=${CODE}&state=${STATE}`,
  ),
  callback: http(
    `GET /auth/callback?code=${CODE}&state=${STATE} HTTP/1.1`,
    TRACKER,
    `Cookie: ${LOGIN_COOKIE}`,
  ),
  "token-request": http(
    "POST /token HTTP/1.1",
    ACCOUNTS,
    BASIC,
    FORM,
    "",
    `grant_type=authorization_code&code=${CODE}`,
    `&redirect_uri=${REDIRECT}`,
    "&code_verifier=…",
  ),
  "token-response": http(...TOKENS),
  // Step 5: validate the ID token
  "id-token": text(
    '{"alg": "RS256", "kid": "2026-11"}',
    `{"iss": "${ISSUER}",`,
    ` "sub": "${SUB}",`,
    ' "aud": "price-tracker",',
    ' "exp": 1796551800,',
    ' "iat": 1796551200,',
    ' "auth_time": 1796551190,',
    ` "nonce": "${NONCE}"}`,
  ),
  // Step 6: UserInfo
  "userinfo-request": http("GET /userinfo HTTP/1.1", ACCOUNTS, BEARER),
  "userinfo-response": ok(JSON_TYPE, "", ...USERINFO),
  // Step 7: who is this user?
  "find-user": sql(...findLogin(ISSUER, SUB)),
  "no-user": sql("-- 0 rows"),
  "add-user": sql(
    "INSERT INTO users (name, email)",
    "VALUES ('Ana Perera', 'ana@example.com') RETURNING id;  -- 7",
    "INSERT INTO user_logins (issuer, subject, user_id)",
    `VALUES ('${ISSUER}', '${SUB}', 7);`,
  ),
  "set-cookie": found("Location: /", `Set-Cookie: ${SESSION_COOKIE}; ${SECURE}; SameSite=Strict`),
  "other-login": http(
    "GET /authorize?response_type=code&client_id=pt-41&scope=openid%20email&… HTTP/1.1",
    OTHER,
  ),
  "other-redirect": found(
    "Location: https://pricetracker.example/auth/other/callback?code=Qcb0Orv1…&state=…",
  ),
  "other-callback": http(
    "GET /auth/other/callback?code=Qcb0Orv1…&state=… HTTP/1.1",
    TRACKER,
    "Cookie: __Host-login=…",
  ),
  "other-token-request": http(
    "POST /token HTTP/1.1",
    OTHER,
    "Authorization: Basic …",
    FORM,
    "",
    "grant_type=authorization_code&code=Qcb0Orv1…&code_verifier=…",
  ),
  "other-token-response": otherTokens(true, "a-9f31"),
  "find-other": sql(...findLogin(OTHER_ISSUER, "a-9f31"), "-- 0 rows"),
  // Step 8: signing out, both ways
  "logout-click": http("POST /auth/logout HTTP/1.1", TRACKER, `Cookie: ${SESSION_COOKIE}`),
  "redirect-logout": found(
    `Location: ${ISSUER}/logout?id_token_hint=eyJhbGciOi…`,
    "  &post_logout_redirect_uri=https%3A%2F%2Fpricetracker.example%2F&state=…",
    `Set-Cookie: __Host-Http-session=; Max-Age=0; ${SECURE}`,
  ),
  "end-session": http(
    "GET /logout?id_token_hint=eyJhbGciOi…",
    "    &post_logout_redirect_uri=https%3A%2F%2Fpricetracker.example%2F&state=… HTTP/1.1",
    ACCOUNTS,
  ),
  "redirect-home": found("Location: https://pricetracker.example/?state=…"),
  "shop-logout": http("POST /logout HTTP/1.1", ACCOUNTS, "Cookie: (the shop’s own session)"),
  "logout-token": http(
    "POST /auth/backchannel-logout HTTP/1.1",
    TRACKER,
    FORM,
    "",
    "logout_token=eyJhbGciOi…",
    `(payload: {"iss": "${ISSUER}", "aud": "price-tracker",`,
    ` "sub": "${SUB}", "iat": …, "exp": …, "jti": "…",`,
    ' "events": {"http://schemas.openid.net/event/backchannel-logout": {}}})',
  ),
  "logout-200": ok("Cache-Control: no-store"),
  // Scenario: matching accounts by email
  "stranger-login": http(
    "GET /authorize?response_type=code&client_id=pt-41&scope=openid%20email&… HTTP/1.1",
    OTHER,
    "(signed up at Other Login as ana@example.com, never confirmed)",
  ),
  "stranger-token-response": otherTokens(false, "x-5c07"),
  "find-by-email": sql(
    "SELECT id FROM users",
    " WHERE email = 'ana@example.com';   -- the mistake",
  ),
  "anas-row": sql("-- 1 row: id 7, Ana Perera"),
  "stranger-cookie": found(
    "Location: /",
    `Set-Cookie: __Host-Http-session=c3a8…; ${SECURE}; SameSite=Strict`,
    "(a session for user 7: Ana)",
  ),
  // Scenario: the ID token sent to the API
  "id-token-bearer": http(
    "GET /orders HTTP/1.1",
    API,
    `Authorization: Bearer ${ID_TOKEN}`,
    "(an ID token: aud = price-tracker)",
  ),
  "401-audience": http(
    "HTTP/1.1 401 Unauthorized",
    'WWW-Authenticate: Bearer error="invalid_token",',
    '  error_description="The token is not for this API"',
  ),
};

/** Code in the worked examples (the same in every language). */
export const exampleCode = {
  discovery: [
    "GET /.well-known/openid-configuration HTTP/1.1",
    ACCOUNTS,
    "",
    "HTTP/1.1 200 OK",
    JSON_TYPE,
    "",
    ...CONFIGURATION,
  ],
  authorize: AUTHORIZE,
  tokens: TOKENS,
  userinfo: [
    "GET /userinfo HTTP/1.1",
    ACCOUNTS,
    BEARER,
    "",
    "HTTP/1.1 200 OK",
    JSON_TYPE,
    "",
    ...USERINFO,
  ],
  userLogins: [
    "CREATE TABLE user_logins (",
    `  issuer   text NOT NULL,      -- ${ISSUER}`,
    `  subject  text NOT NULL,      -- ${SUB}`,
    "  user_id  bigint NOT NULL REFERENCES users(id),",
    "  PRIMARY KEY (issuer, subject)",
    ");",
  ],
  logout: [
    "HTTP/1.1 302 Found",
    `Location: ${ISSUER}/logout?id_token_hint=eyJhbGciOi…`,
    "  &post_logout_redirect_uri=https%3A%2F%2Fpricetracker.example%2F&state=…",
    "",
    "POST /auth/backchannel-logout HTTP/1.1",
    TRACKER,
    FORM,
    "",
    "logout_token=eyJhbGciOi…",
    `(payload: {"iss": "${ISSUER}", "aud": "price-tracker",`,
    ` "sub": "${SUB}", "events": {"http://schemas.openid.net/event/backchannel-logout": {}}, …})`,
  ],
  byEmail: [
    "-- Wrong: anyone who can get this email onto an ID token becomes Ana",
    "SELECT id FROM users WHERE email = 'ana@example.com';",
    "",
    "-- Right: only Shop Accounts' user 24400320 is Ana",
    "SELECT user_id FROM user_logins",
    ` WHERE issuer = '${ISSUER}' AND subject = '${SUB}';`,
  ],
  idTokenAtApi: [
    "GET /orders HTTP/1.1",
    API,
    `Authorization: Bearer ${ID_TOKEN}`,
    "",
    "HTTP/1.1 401 Unauthorized",
    'WWW-Authenticate: Bearer error="invalid_token",',
    '  error_description="The token is not for this API"',
  ],
} as const;

/** The checks in step 5; the words on the right are translated. */
export const tokenChecks = (w: {
  key: string;
  issuer: string;
  client: string;
  now: string;
  nonce: string;
  user: string;
}) => [
  `header  {"alg": "RS256", "kid": "2026-11"}   → ${w.key}`,
  `iss     ${ISSUER}        = ${w.issuer} ✓`,
  `aud     price-tracker                        = ${w.client} ✓`,
  `exp     1796551800 (10:10 UTC)               > ${w.now} ✓`,
  `nonce   ${NONCE}               = ${w.nonce} ✓`,
  `sub     ${SUB}                             → ${w.user}`,
];

/** OAuth's token next to OpenID Connect's (step 1); the words on the right are translated. */
export const twoTokens = (w: { access: string; id: string }) => [
  `OAuth 2.0:      access token → Orders API     ${w.access}`,
  `OpenID Connect: ID token     → Price Tracker  ${w.id}`,
];

export const steps: Readonly<Record<string, StepLinks>> = {
  // Main path
  "what-and-who": {
    terms: ["oidc", "openid-provider", "relying-party", "id-token"],
    message: "orders-token",
  },
  discovery: { terms: ["discovery", "issuer", "jwks"], message: "discovery-response" },
  "auth-request": { terms: ["openid-scope", "nonce"], message: "authorize-request" },
  "code-for-tokens": { terms: ["token-response-oidc"], message: "token-response" },
  validate: { terms: ["id-token-validation", "claim"], message: "id-token" },
  userinfo: { terms: ["userinfo", "standard-claims"], message: "userinfo-response" },
  "who-is-this": { terms: ["subject", "account-linking", "rp-session"], message: "find-user" },
  "sign-out": {
    terms: ["rp-initiated-logout", "back-channel-logout", "logout-token"],
    message: "logout-token",
  },
  // Scenario: matching accounts by email
  "matched-by-email": { terms: ["subject", "account-linking"], message: "stranger-token-response" },
  // Scenario: the ID token sent to the API
  "id-token-refused": { terms: ["id-token", "claim"], message: "id-token-bearer" },
};
