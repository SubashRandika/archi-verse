import type { MessageCode, StepLinks } from "../../types";

/**
 * Language-free parts of the Cross-Site Request Forgery module text: each step's terms and message,
 * the code of every message, and code used in worked examples. SERVER ONLY (see ../../text.ts).
 * Source: docs/modules/cross-site-request-forgery.md (approved 2026-12-08).
 *
 * The values are illustrative. Example lines stay under about 36 characters, so they fit the panel.
 */

const http = (...lines: string[]): MessageCode => ({ language: "http", lines });
const text = (...lines: string[]): MessageCode => ({ language: "text", lines });

const SHOP = "Host: shop.example";
const ID = "Cookie: id=8f3a…";
const HTML = "Content-Type: text/html";
const FORM = "Content-Type: application/x-www-form-urlencoded";

/** What the browser adds about the page that caused a request. */
const FROM_SHOP = ["Origin: https://shop.example", "Sec-Fetch-Site: same-origin"];
const FROM_OTHER = ["Origin: https://other.example", "Sec-Fetch-Site: cross-site"];
const FROM_BLOG = ["Origin: https://blog.shop.example", "Sec-Fetch-Site: same-site"];

const post = (path: string, ...lines: string[]) => http(`POST ${path} HTTP/1.1`, SHOP, ...lines);
const page = (...body: string[]) => http("HTTP/1.1 200 OK", HTML, "", ...body);

const ADDRESS = [FORM, "", "street=…"];
const SUBMIT = text("POST https://shop.example/address", "", "street=…");

export const messages: Readonly<Record<string, MessageCode>> = {
  // A page asks the browser to send something
  "own-submit": SUBMIT,
  "other-submit": SUBMIT,
  "blog-submit": SUBMIT,
  // Steps 1 and 2
  "own-post": post("/address", ...FROM_SHOP, ID, ...ADDRESS),
  "forged-post": post("/address", ...FROM_OTHER, ID, ...ADDRESS),
  "saved-200": page("<p>Your address is saved.</p>"),
  // Step 3: what can be forged
  "json-try": text(
    "POST https://shop.example/address",
    "Content-Type: application/json",
    "",
    '{ "street": "…" }',
  ),
  preflight: http(
    "OPTIONS /address HTTP/1.1",
    SHOP,
    "Origin: https://other.example",
    "Access-Control-Request-Method: POST",
    "Access-Control-Request-Headers: content-type",
  ),
  "preflight-no": http("HTTP/1.1 405 Method Not Allowed"),
  // Step 4: looking changes nothing
  "other-link": text("<a href=", '  "https://shop.example/address/change?street=…">'),
  "link-get": http("GET /address/change?street=… HTTP/1.1", SHOP, "Sec-Fetch-Site: cross-site", ID),
  "address-page": page("<h1>Your address</h1>", '<form method="post" action="/address">…</form>'),
  // Step 5: a secret word
  "token-page": page(
    '<form method="post" action="/address">',
    '  <input type="hidden" name="csrf" value="k7Q2…">',
    '  <input name="street">',
    "</form>",
  ),
  "token-post": post("/address", ...FROM_SHOP, ID, FORM, "", "csrf=k7Q2…&street=…"),
  "refused-403": http("HTTP/1.1 403 Forbidden"),
  // Step 7: in a React app
  "action-post": post("/account", ...FROM_SHOP, ID, "Next-Action: 40b1…"),
  "action-200": http("HTTP/1.1 200 OK", "Content-Type: text/x-component"),
  "forged-action": post("/account", ...FROM_OTHER, ID, "Content-Type: multipart/form-data"),
  "action-refused": http(
    "HTTP/1.1 500 Internal Server Error",
    "",
    "Invalid Server Actions request.",
  ),
  "forged-api": post("/api/address", ...FROM_OTHER, ID, ...ADDRESS),
  // Step 8: all the layers
  "no-cookie-post": post("/address", ...FROM_OTHER, ...ADDRESS),
  "ask-password": page("<h1>Please enter your password</h1> …"),
  "own-password": text("POST https://shop.example/address", "", "street=…&password=…"),
  "password-post": post("/address", ...FROM_SHOP, ID, FORM, "", "street=…&password=…"),
  // Scenario: signed in as someone else
  "other-sign-in": text("POST https://shop.example/sign-in", "", "user=attacker&password=…"),
  "forged-sign-in": post("/sign-in", ...FROM_OTHER, FORM, "", "user=attacker&password=…"),
  "wrong-cookie": http("HTTP/1.1 303 See Other", "Location: /", "Set-Cookie: id=c41d…"),
  "own-card": text("POST https://shop.example/cards", "", "number=…"),
  "card-post": post("/cards", ...FROM_SHOP, "Cookie: id=c41d…", FORM, "", "number=…"),
  "card-200": page("<p>Your card is saved.</p>"),
  // Scenario: the blog next door
  "same-site-post": post("/address", ...FROM_BLOG, ID, ...ADDRESS),
};

/** Code in the worked examples (the same in every language). */
export const exampleCode = {
  notAna: ["POST /address HTTP/1.1", SHOP, ID, "", "street=…"],
  looking: [
    "// ✗ a link is enough",
    'app.get("/address/change", change);',
    "",
    "// ✓",
    'app.get("/address", show);',
    'app.post("/address", change);',
  ],
  secretWord: [
    '<form method="post"',
    '      action="/address">',
    '  <input type="hidden"',
    '         name="csrf" value="k7Q2…">',
    '  <input name="street">',
    "</form>",
  ],
  reactApp: [
    "// route.ts, inside POST(req)",
    "const from = req.headers",
    '  .get("origin");',
    "",
    'if (from !== "https://shop.example") {',
    '  return new Response("", {',
    "    status: 403,",
    "  });",
    "}",
  ],
  loginForm: ["POST /sign-in", "Sec-Fetch-Site: cross-site", "→ 403 Forbidden"],
  sameSite: [
    "Origin: https://blog.shop.example",
    "Sec-Fetch-Site: same-site",
    "",
    '✗ if (site !== "cross-site") accept',
    '✓ if (site === "same-origin") accept',
  ],
} as const;

/** A list of "what → what happens" lines; the words are translated. */
export const arrows = (rows: readonly (readonly [label: string, result: string])[]) =>
  rows.map(([label, result]) => `${label} → ${result}`);

/** What another site's page can and can't do (step 2); the words are translated. */
export const rights = (can: readonly string[], cannot: readonly string[]) => [
  ...can.map((label) => `✓ ${label}`),
  ...cannot.map((label) => `✗ ${label}`),
];

export const steps: Readonly<Record<string, StepLinks>> = {
  // Main path
  "not-ana": { terms: ["csrf", "state-changing-request"], message: "forged-post" },
  believes: { terms: ["ambient-authority", "confused-deputy"], message: "forged-post" },
  forgeable: { terms: ["simple-request", "preflight-request"], message: "preflight" },
  looking: { terms: ["safe-method"], message: "link-get" },
  "secret-word": { terms: ["csrf-token"], message: "token-post" },
  "where-from": { terms: ["fetch-metadata", "origin"], message: "own-post" },
  "react-app": { terms: ["server-action"], message: "forged-action" },
  layers: { terms: ["defence-in-depth", "re-authentication"], message: "no-cookie-post" },
  // Scenario: signed in as someone else
  "wrong-name": { terms: ["csrf", "csrf-token"], message: "wrong-cookie" },
  // Scenario: the blog next door
  "wrong-page": { terms: ["fetch-metadata", "origin"], message: "same-site-post" },
};
