import type { MessageCode, StepLinks } from "../../types";

/**
 * Language-free parts of the JWT module text: each step's terms and message, the code of every
 * message, and code used in worked examples. SERVER ONLY (see ../../text.ts).
 * Source: docs/modules/jwt.md (approved 2026-12-07).
 *
 * The tokens are real (jwt.test.ts checks them): the JWT was signed once with a key pair whose
 * private key was never saved. Domains, people, times and the weak secret are illustrative.
 */

/** The example JWT's parts, and its payload with orders:read changed to orders:write. */
export const JWT = {
  header: "eyJ0eXAiOiJhdCtqd3QiLCJhbGciOiJFUzI1NiIsImtpZCI6IjIwMjYtMTIifQ",
  payload:
    "eyJpc3MiOiJodHRwczovL2FjY291bnRzLnNob3AuZXhhbXBsZSIsInN1YiI6IjI0NDAwMzIwIiwiYXVkIjoiaHR0cHM6Ly9hcGkuc2hvcC5leGFtcGxlIiwiY2xpZW50X2lkIjoicHJpY2UtdHJhY2tlciIsInNjb3BlIjoib3JkZXJzOnJlYWQiLCJpYXQiOjE3OTY2Mzc2MDAsImV4cCI6MTc5NjYzODIwMCwianRpIjoiNWYxYzBhN2JlMmQ5NGMzZiJ9",
  signature:
    "xlLUguup4ScjoQJ5AdN78UHuNVrzPUZQHggw3yaqTqUxE6tCHl80pQq7oLOr44u7TMANqW8asByH7Bx2av9F3Q",
  editedPayload:
    "eyJpc3MiOiJodHRwczovL2FjY291bnRzLnNob3AuZXhhbXBsZSIsInN1YiI6IjI0NDAwMzIwIiwiYXVkIjoiaHR0cHM6Ly9hcGkuc2hvcC5leGFtcGxlIiwiY2xpZW50X2lkIjoicHJpY2UtdHJhY2tlciIsInNjb3BlIjoib3JkZXJzOndyaXRlIiwiaWF0IjoxNzk2NjM3NjAwLCJleHAiOjE3OTY2MzgyMDAsImp0aSI6IjVmMWMwYTdiZTJkOTRjM2YifQ",
} as const;

/** The public key that checks it. */
export const PUBLIC_KEY = {
  kty: "EC",
  crv: "P-256",
  kid: "2026-12",
  use: "sig",
  alg: "ES256",
  x: "tPZg2lYCu2CxlDS7zEyFXeKy5jw6rKv8apSaB1ExOLs",
  y: "ElZzL_4B6Hw-Ef0rs4G0srd7jFBxReYHfTVSu_OZQ14",
} as const;

/** Scenario "alg: none": a forged header; the edited payload; no signature. */
export const NONE_HEADER = "eyJ0eXAiOiJhdCtqd3QiLCJhbGciOiJub25lIn0";

/** Scenario "A guessable secret": a token for Ana that the attacker signed. */
export const FORGED = {
  secret: "shop2026",
  header: "eyJ0eXAiOiJhdCtqd3QiLCJhbGciOiJIUzI1NiJ9",
  payload:
    "eyJpc3MiOiJodHRwczovL2FjY291bnRzLnNob3AuZXhhbXBsZSIsInN1YiI6IjI0NDAwMzIwIiwiYXVkIjoiaHR0cHM6Ly9hcGkuc2hvcC5leGFtcGxlIiwiY2xpZW50X2lkIjoicHJpY2UtdHJhY2tlciIsInNjb3BlIjoib3JkZXJzOnJlYWQiLCJpYXQiOjE3OTY2Mzc2MDAsImV4cCI6MTc5NjYzODIwMCwianRpIjoiNWYxYzBhN2JlMmQ5NGMzZiJ9",
  signature: "qR41XM_L-Yo4FnshPMQziMxB92hi2odmkh9JtMFIhdU",
} as const;

const http = (...lines: string[]): MessageCode => ({ language: "http", lines });
const text = (...lines: string[]): MessageCode => ({ language: "text", lines });

const ACCOUNTS = "Host: accounts.shop.example";
const API = "Host: api.shop.example";
const JSON_TYPE = "Content-Type: application/json";

/** A long token's parts, shortened: the full one is in step 2. */
const short = (part: string) => (part ? `${part.slice(0, 12)}…` : "");
const bearer = (header: string, payload: string, signature: string) =>
  `Authorization: Bearer ${short(header)}.${short(payload)}.${short(signature)}`;
const ok = (...lines: string[]) => http("HTTP/1.1 200 OK", ...lines);
const getOrders = (...headers: string[]) => http("GET /orders HTTP/1.1", API, ...headers);

const VALID = bearer(JWT.header, JWT.payload, JWT.signature);

const HEADER_JSON = '{"typ":"at+jwt","alg":"ES256","kid":"2026-12"}';

const CLAIMS = [
  '{"iss":"https://accounts.shop.example",',
  ' "sub":"24400320",',
  ' "aud":"https://api.shop.example",',
  ' "client_id":"price-tracker",',
  ' "scope":"orders:read",',
  ' "iat":1796637600,',
  ' "exp":1796638200,',
  ' "jti":"5f1c0a7be2d94c3f"}',
];

const jwk = (last: boolean) => [
  '  {"kid": "2026-12", "kty": "EC", "crv": "P-256", "use": "sig", "alg": "ES256",',
  `   "x": "${PUBLIC_KEY.x}",`,
  `   "y": "${PUBLIC_KEY.y}"}${last ? "]}" : ","}`,
];

export const messages: Readonly<Record<string, MessageCode>> = {
  // Step 1: ask, or read it yourself
  "opaque-call": getOrders("Authorization: Bearer 8xLOxBtZp8"),
  introspect: http(
    "POST /introspect HTTP/1.1",
    ACCOUNTS,
    "Content-Type: application/x-www-form-urlencoded",
    "",
    "token=8xLOxBtZp8",
  ),
  "introspect-200": ok(
    JSON_TYPE,
    "",
    '{"active": true, "sub": "24400320", "client_id": "price-tracker",',
    ' "scope": "orders:read", "exp": 1796638200}',
  ),
  "orders-200": ok(JSON_TYPE, "", '{"orders": [{"id": 1042, "item": "Kettle", "price": 4999}, …]}'),
  "jwt-call": getOrders(VALID),
  // Step 2: three parts
  "token-issued": ok(
    JSON_TYPE,
    "Cache-Control: no-store",
    "",
    `{"access_token": "${short(JWT.header)}.${short(JWT.payload)}.${short(JWT.signature)}",`,
    ' "token_type": "Bearer", "expires_in": 600, "scope": "orders:read"}',
  ),
  // Step 3: readable, not secret
  decoded: text(HEADER_JSON, ...CLAIMS),
  // Step 4: signing
  "signing-input": text(JWT.header, `.${JWT.payload}`),
  // Step 5: checking the signature
  "jwks-request": http("GET /jwks HTTP/1.1", ACCOUNTS),
  "jwks-response": ok(JSON_TYPE, "", '{"keys": [', ...jwk(true)),
  "edited-call": getOrders(
    bearer(JWT.header, JWT.editedPayload, JWT.signature),
    "(the payload now says orders:write; the signature is the old one)",
  ),
  "401-invalid": http(
    "HTTP/1.1 401 Unauthorized",
    'WWW-Authenticate: Bearer error="invalid_token",',
    '  error_description="The signature does not match"',
  ),
  // Step 7: changing keys
  "token-new-key": ok(
    JSON_TYPE,
    "Cache-Control: no-store",
    "",
    '{"access_token": "eyJ0eXAiOiJh….eyJpc3MiOiJo….q8Zt…", "token_type": "Bearer", …}',
    '(header: {"typ":"at+jwt","alg":"ES256","kid":"2027-01"})',
  ),
  "new-key-call": getOrders(
    "Authorization: Bearer eyJ0eXAiOiJh….eyJpc3MiOiJo….q8Zt…",
    '(header: {"typ":"at+jwt","alg":"ES256","kid":"2027-01"})',
  ),
  "jwks-two": ok(
    JSON_TYPE,
    "",
    '{"keys": [',
    ...jwk(false),
    '  {"kid": "2027-01", "kty": "EC", "crv": "P-256", "use": "sig", "alg": "ES256",',
    '   "x": "…", "y": "…"}]}',
  ),
  // Step 8: you can't take it back
  "401-expired": http(
    "HTTP/1.1 401 Unauthorized",
    'WWW-Authenticate: Bearer error="invalid_token",',
    '  error_description="The access token expired"',
  ),
  // Scenario: alg: none
  "none-call": http(
    "POST /orders/1042/cancel HTTP/1.1",
    API,
    `Authorization: Bearer ${NONE_HEADER}.${short(JWT.editedPayload)}.`,
    '(header: {"typ":"at+jwt","alg":"none"}; nothing after the last dot)',
  ),
  "cancelled-200": ok(JSON_TYPE, "", '{"id": 1042, "status": "cancelled"}'),
  // Scenario: a guessable secret
  "forged-call": getOrders(
    bearer(FORGED.header, FORGED.payload, FORGED.signature),
    '(header: {"typ":"at+jwt","alg":"HS256"}; sub: 24400320, Ana)',
  ),
};

/** Breaks a long token into lines that fit the panel. */
const wrap = (token: string) => token.match(/.{1,34}/g) ?? [];

/** Code in the worked examples (the same in every language). */
export const exampleCode = {
  wholeToken: [...wrap(JWT.header), ...wrap(`.${JWT.payload}`), ...wrap(`.${JWT.signature}`)],
  decode: [
    '> const payload = token.split(".")[1]',
    '> atob(payload.replaceAll("-", "+").replaceAll("_", "/"))',
    `'{"iss":"https://accounts.shop.example","sub":"24400320",…,"scope":"orders:read",…}'`,
  ],
  algorithms: [
    "        sign      check    size",
    "HS256   secret    secret   32 bytes",
    "RS256   private   public   256 bytes",
    "ES256   private   public   64 bytes",
  ],
  verify: [
    'import { createRemoteJWKSet, jwtVerify } from "jose";',
    "",
    'const keys = createRemoteJWKSet(new URL("https://accounts.shop.example/jwks"));',
    "const { payload } = await jwtVerify(token, keys, {",
    '  algorithms: ["ES256"],',
    '  typ: "at+jwt",',
    '  issuer: "https://accounts.shop.example",',
    '  audience: "https://api.shop.example",',
    "});",
  ],
  algNone: [
    "// Wrong: the token's own header chooses the check",
    'if (header.alg === "none") return payload;',
    "",
    "// Right: the API chooses",
    'await jwtVerify(token, keys, { algorithms: ["ES256"] });',
  ],
  secret: [
    "// Wrong: a person could think of it, so a computer can guess it",
    'const secret = "shop2026";',
    "",
    "// Right: 256 random bits",
    "const secret = crypto.randomBytes(32);",
  ],
} as const;

/** The two kinds of token (step 1); the words on the right are translated. */
export const twoKinds = (w: { opaque: string; jwt: string }) => [
  "opaque  8xLOxBtZp8",
  `  → ${w.opaque}`,
  `JWT     ${JWT.header.slice(0, 8)}….${JWT.payload.slice(0, 8)}….${JWT.signature.slice(0, 6)}…`,
  `  → ${w.jwt}`,
];

/** The claim checks (step 6); the words on the right are translated. */
export const claimChecks = (w: {
  typ: string;
  iss: string;
  aud: string;
  exp: string;
  scope: string;
}) => [
  "typ    at+jwt",
  `       ✓ ${w.typ}`,
  "iss    https://accounts.shop.example",
  `       ✓ ${w.iss}`,
  "aud    https://api.shop.example",
  `       ✓ ${w.aud}`,
  "exp    1796638200 (10:10 UTC)",
  `       ✓ ${w.exp}`,
  "scope  orders:read",
  `       ✓ ${w.scope}`,
];

/** Changing keys over a morning (step 7); the notes are translated. */
export const rotation = (w: {
  before: string;
  publish: string;
  switched: string;
  expired: string;
  remove: string;
}) => [
  "09:00  JWKS: [2026-12]",
  `       ${w.before}`,
  "10:00  JWKS: [2026-12, 2027-01]",
  `       ${w.publish}`,
  `11:00  ${w.switched}`,
  `11:10  ${w.expired}`,
  "12:00  JWKS: [2027-01]",
  `       ${w.remove}`,
];

/** A sign-out the API never hears about (step 8); the notes are translated. */
export const afterSignOut = (w: {
  issued: string;
  signedOut: string;
  accepted: string;
  expired: string;
}) => [
  `10:00  ${w.issued}`,
  `10:03  ${w.signedOut}`,
  "10:05  GET /orders → 200",
  `       ${w.accepted}`,
  "10:10  GET /orders → 401",
  `       ${w.expired}`,
];

export const steps: Readonly<Record<string, StepLinks>> = {
  // Main path
  "ask-or-read": {
    terms: ["jwt", "opaque-token", "token-introspection"],
    message: "introspect-200",
  },
  "three-parts": {
    terms: ["header", "payload", "signature", "base64url"],
    message: "token-issued",
  },
  readable: { terms: ["encoding", "encryption"], message: "decoded" },
  signing: { terms: ["private-key", "public-key", "shared-secret"], message: "signing-input" },
  "check-signature": { terms: ["kid", "signature-verification"], message: "jwks-response" },
  "check-claims": { terms: ["registered-claims", "explicit-typing"], message: "decoded" },
  "changing-keys": { terms: ["key-rotation"], message: "jwks-two" },
  "no-taking-back": {
    terms: ["token-revocation", "denylist", "stateless"],
    message: "401-expired",
  },
  // Scenario: alg: none
  "checks-itself": { terms: ["header", "signature-verification"], message: "none-call" },
  // Scenario: a guessable secret
  "cracked-at-home": { terms: ["shared-secret", "public-key"], message: "forged-call" },
};
