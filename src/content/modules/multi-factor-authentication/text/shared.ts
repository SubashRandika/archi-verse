import type { MessageCode, StepLinks } from "../../types";

/**
 * Language-free parts of the Multi-Factor Authentication module text: each step's terms and
 * message, the code of every message, and code used in worked examples. SERVER ONLY (see
 * ../../text.ts). Source: docs/modules/multi-factor-authentication.md (approved 2026-12-09).
 *
 * The values are illustrative. The TOTP code 287 082 is RFC 6238's SHA-1 test secret at 59 s, cut to
 * 6 digits (.playwright-mcp/mfa-verify.mjs). Example lines stay under about 36 characters.
 */

const http = (...lines: string[]): MessageCode => ({ language: "http", lines });
const text = (...lines: string[]): MessageCode => ({ language: "text", lines });

const LOGIN = "Host: login.shop.example";
const FAKE = "Host: login.shop-example.com";
const FORM = "Content-Type: application/x-www-form-urlencoded";
const JSON_TYPE = "Content-Type: application/json";
const HTML = "Content-Type: text/html";

const post = (path: string, host: string, type: string, ...body: string[]) =>
  http(`POST ${path} HTTP/1.1`, host, type, "", ...body);

export const messages: Readonly<Record<string, MessageCode>> = {
  // Passwords and pages
  "sign-in-pw": post("/login", LOGIN, FORM, "user=kai&password=•••••••"),
  welcome: http(
    "HTTP/1.1 302 Found",
    "Location: /home",
    "Set-Cookie: sid=7d1e…; Secure;",
    "  HttpOnly",
  ),
  "second-factor-page": http(
    "HTTP/1.1 200 OK",
    HTML,
    "",
    "<p>Second step</p>",
    "<input autocomplete=",
    '  "one-time-code">',
  ),
  // Step 3: codes from the phone
  "save-secret": text("kai: TOTP secret", "  JBSWY3DPEHPK3PXP", "  (stored encrypted)"),
  saved: text("saved"),
  qr: text(
    "QR code:",
    "otpauth://totp/Staff%20Login:kai",
    "  ?secret=JBSWY3DPEHPK3PXP",
    "  &digits=6&period=30",
  ),
  "qr-scan": text("phone camera reads the QR"),
  "code-read": text("Kai reads the code:", "  287 082"),
  "send-code": post("/login/otp", LOGIN, FORM, "code=287082"),
  "get-secret": text("TOTP secret of kai?"),
  secret: text("JBSWY3DPEHPK3PXP"),
  // Step 4: approve on the phone
  "push-request": text('{ "prompt": "Sign in to', '  Staff Login?",', '  "enterNumber": true }'),
  "number-page": http("HTTP/1.1 200 OK", HTML, "", "<p>Type 47 on your phone</p>"),
  "number-typed": text('{ "number": 47 }'),
  // Step 5: passkeys
  "create-passkey": text("create a passkey for", '  rpId "login.shop.example"'),
  "new-public-key": text("credential id dGhpcy1p…", "public key pQECAyYg…"),
  "register-key": post(
    "/passkeys",
    LOGIN,
    JSON_TYPE,
    '{ "id": "dGhpcy1p…",',
    '  "publicKey": "pQECAyYg…" }',
  ),
  "save-public-key": text("kai: credential dGhpcy1p…", "  public key pQECAyYg…"),
  "start-passkey": http("GET /login/passkey/options", "  HTTP/1.1", LOGIN),
  challenge: http(
    "HTTP/1.1 200 OK",
    JSON_TYPE,
    "",
    '{ "challenge": "Y2hhbGxl…",',
    '  "rpId": "login.shop.example",',
    '  "userVerification": "required" }',
  ),
  "to-phone": text("challenge + origin", "  to the phone (Bluetooth)"),
  signed: text(
    "clientDataJSON:",
    '  "origin": "https://login.shop…"',
    "authenticatorData: UV ✓",
    "signature: by the private key",
  ),
  assertion: post(
    "/login/passkey",
    LOGIN,
    JSON_TYPE,
    '{ "id": "dGhpcy1p…",',
    '  "signature": "MEUCIQ…" }',
  ),
  "get-public-key": text("public key dGhpcy1p…?"),
  "public-key": text("pQECAyYg…"),
  // Step 6: when to ask
  browse: http("GET /home HTTP/1.1", LOGIN, "Cookie: sid=7d1e…"),
  page: http("HTTP/1.1 200 OK", HTML),
  "step-up": http(
    "GET /authorize?client_id=orders-admin",
    "  &response_type=code&scope=openid",
    "  &max_age=0 HTTP/1.1",
    LOGIN,
  ),
  // Step 7: a lost phone
  "recovery-code": post("/login/recovery", LOGIN, FORM, "code=4f7k-2m9x"),
  "check-recovery": text("hash(4f7k-2m9x) in kai’s", "  unused codes?"),
  "recovery-match": text("yes: code #3", "  now marked used"),
  "remove-key": text("delete credential dGhpcy1p…", "  (the lost phone)"),
  "factor-email": text(
    "To: kai@shop.example",
    "A new passkey was added",
    "  at 11:45. Not you? Tell us.",
  ),
  // Step 8: the sign-in screen
  "open-sign-in": http("GET /login HTTP/1.1", LOGIN),
  "autofill-page": http(
    "HTTP/1.1 200 OK",
    HTML,
    "",
    '<input name="username"',
    '  autocomplete="username webauthn">',
  ),
  "send-wrong-code": post("/login/otp", LOGIN, FORM, "code=287028"),
  "wrong-code": http("HTTP/1.1 401 Unauthorized"),
  "wait-a-minute": http("HTTP/1.1 429 Too Many Requests", "Retry-After: 60"),
  // Scenario: the look-alike page
  "open-fake": http("GET /login HTTP/1.1", FAKE),
  "fake-page": http("HTTP/1.1 200 OK", HTML, "", "<title>Staff Login</title>"),
  "typed-to-fake": post("/login", FAKE, FORM, "user=kai&password=•••••••", "&code=287082"),
  relayed: post("/login", LOGIN, FORM, "user=kai&password=•••••••", "&code=287082"),
  "real-session": http(
    "HTTP/1.1 302 Found",
    "Set-Cookie: sid=9b3a…",
    "  (now held by the fake site)",
  ),
  "fake-passkey-ask": text("asks for a passkey for", '  rpId "login.shop-example.com"'),
  "passkey-for-fake": text('passkey for "login.shop-', '  example.com"?'),
  "no-passkey": text("none: Kai’s passkey is for", "  login.shop.example only"),
  // Scenario: approve, approve, approve
  "push-plain": text('{ "prompt": "Approve?" }'),
  approved: text('{ "approved": true }'),
  report: text('{ "notMe": true }'),
  locked: http("HTTP/1.1 403 Forbidden", JSON_TYPE, "", '{ "error": "account locked" }'),
};

/** Code in the worked examples (the same in every language). */
export const exampleCode = {
  passwordAnyoneCanCopy: [
    "POST /login HTTP/1.1",
    "Host: login.shop.example",
    "",
    "user=kai&password=•••••••",
    "→ 302 Found   for Kai",
    "→ 302 Found   and for anyone",
  ],
  threeKinds: [
    "know  password           ✓",
    "have  Kai’s phone        ✓",
    "are   fingerprint → phone",
    "know + know  (question)  ✗",
  ],
  codesFromPhone: [
    "T = floor(unixTime / 30)",
    "h = HMAC-SHA1(secret, T)",
    "code = truncate(h) mod 10⁶",
    "59 s  → T 1 → 287 082",
    "61 s  → T 2 → 359 152",
  ],
  approveOnPhone: [
    "{",
    '  "prompt": "Sign in to Staff Login?",',
    '  "enterNumber": true,',
    '  "expires": "10 min"',
    "}",
  ],
  passkeys: [
    "const cred = await navigator",
    "  .credentials.get({",
    "    publicKey: {",
    "      challenge,",
    '      rpId: "login.shop.example",',
    '      userVerification: "required",',
    "    },",
    "  });",
  ],
  whenToAsk: [
    "09:00  sign-in      password + passkey",
    "09:00–10:05  browsing  no prompt",
    "10:06  pay-out      passkey again",
  ],
  lostPhone: [
    "recovery codes (shown once)",
    "  4f7k-2m9x  ✓ used 11:40",
    "  9qz3-t8hc",
    "  …  10 codes",
    "stored: hash(code) only",
  ],
  signInScreen: [
    '<input name="username"',
    '  autocomplete="username webauthn">',
    "",
    '<input name="code"',
    '  inputmode="numeric"',
    '  autocomplete="one-time-code">',
  ],
  theRelay: [
    "real   login.shop.example",
    "fake   login.shop-example.com",
    "code     relayed ✗",
    "passkey  bound to real ✓",
  ],
  buzzAtNight: [
    "02:03  approve?  ignored",
    "02:04  approve?  ignored",
    "…",
    "02:09  approve?  approved ✗",
  ],
} as const;

export const steps: Readonly<Record<string, StepLinks>> = {
  // Main path
  "password-anyone-can-copy": {
    terms: ["credential-stuffing", "single-factor"],
    message: "sign-in-pw",
  },
  "three-kinds": { terms: ["authentication-factor", "mfa"], message: "second-factor-page" },
  "codes-from-phone": { terms: ["totp", "shared-secret"], message: "qr" },
  "approve-on-phone": { terms: ["push-approval", "number-matching"], message: "number-typed" },
  passkeys: { terms: ["passkey", "phishing-resistant"], message: "signed" },
  "when-to-ask": { terms: ["step-up", "aal"], message: "step-up" },
  "lost-phone": { terms: ["recovery-code", "account-recovery"], message: "factor-email" },
  "sign-in-screen": { terms: ["conditional-mediation", "rate-limiting"], message: "wait-a-minute" },
  // Scenario: the look-alike page
  "the-relay": { terms: ["aitm"], message: "relayed" },
  // Scenario: approve, approve, approve
  "buzz-at-night": { terms: ["mfa-fatigue"], message: "push-plain" },
};
