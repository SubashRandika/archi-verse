import type { MessageCode, StepLinks } from "../../types";

/**
 * Language-free parts of the Single Sign-On module text: each step's terms and message, the code
 * of every message, and code used in worked examples. SERVER ONLY (see ../../text.ts). Source:
 * docs/modules/single-sign-on.md (approved 2026-12-09).
 *
 * The values are illustrative, and the SAML XML is trimmed to the parts that matter. Example lines
 * stay under about 36 characters, so they fit the panel.
 */

const http = (...lines: string[]): MessageCode => ({ language: "http", lines });
const text = (...lines: string[]): MessageCode => ({ language: "text", lines });

const ORDERS = "Host: orders.shop.example";
const STOCK = "Host: stock.shop.example";
const LOGIN = "Host: login.shop.example";
const FORM = "Content-Type: application/x-www-form-urlencoded";
const JSON_TYPE = "Content-Type: application/json";

const redirect = (...location: string[]) => http("HTTP/1.1 302 Found", ...location);
const ok = (...body: string[]) => http("HTTP/1.1 200 OK", JSON_TYPE, "", ...body);
const samlPost = (response: string) =>
  http("POST /saml/acs HTTP/1.1", STOCK, FORM, "", `SAMLResponse=${response}`, "&RelayState=k7");

export const messages: Readonly<Record<string, MessageCode>> = {
  // Step 1: a password for every app
  "sign-in-orders": http("POST /login HTTP/1.1", ORDERS, FORM, "", "user=kai&password=•••••"),
  "sign-in-stock": http("POST /login HTTP/1.1", STOCK, FORM, "", "user=kai&password=•••••"),
  "signed-in": http(
    "HTTP/1.1 302 Found",
    "Location: /",
    "Set-Cookie: sid=9f2c…; Secure;",
    "  HttpOnly",
  ),
  // OIDC (Orders admin)
  "open-orders": http("GET /refunds HTTP/1.1", ORDERS),
  "to-staff-login": redirect(
    "Location: https://login.shop.example",
    "  /authorize?client_id=orders-admin",
    "  &response_type=code&scope=openid",
    "  &state=k7Qx…&nonce=n-0S6…",
  ),
  authorize: http(
    "GET /authorize?client_id=orders-admin",
    "  &response_type=code&scope=openid",
    "  &state=k7Qx…&nonce=n-0S6… HTTP/1.1",
    LOGIN,
  ),
  "is-kai-staff": text("kai: active? which apps?"),
  "kai-active-answer": text("active: true", "apps: orders-admin, stock-app,", "      payroll"),
  "code-redirect": redirect(
    "Location: https://orders.shop.example",
    "  /callback?code=SplxlOBe…",
    "  &state=k7Qx…",
  ),
  code: http("GET /callback?code=SplxlOBe…", "  &state=k7Qx… HTTP/1.1", ORDERS),
  "code-for-tokens": http(
    "POST /token HTTP/1.1",
    LOGIN,
    FORM,
    "",
    "grant_type=authorization_code",
    "&code=SplxlOBe…",
  ),
  tokens: ok(
    '{ "id_token": "eyJhbGciOi…",',
    '  "access_token": "SlAV32hk…",',
    '  "token_type": "Bearer" }',
  ),
  // SAML (Stock app)
  "open-stock": http("GET /counts HTTP/1.1", STOCK),
  "saml-redirect": redirect(
    "Location: https://login.shop.example",
    "  /saml/sso?SAMLRequest=fZJNT…",
    "  &RelayState=k7",
  ),
  "authn-request": http("GET /saml/sso?SAMLRequest=fZJNT…", "  &RelayState=k7 HTTP/1.1", LOGIN),
  "saml-response": http(
    "HTTP/1.1 200 OK",
    "Content-Type: text/html",
    "",
    '<form method="post" action=',
    '  "https://stock…/saml/acs">',
    '<input name="SAMLResponse"',
    '  value="PHNhbWxwOlJl…">',
    "</form> <!-- posts itself -->",
  ),
  "saml-post": samlPost("PHNhbWxwOlJl…"),
  "saml-post-again": samlPost("PHNhbWxwOlJl…"),
  "saml-post-new": samlPost("PHNhbWxwOkx3…"),
  "stock-page": http(
    "HTTP/1.1 302 Found",
    "Location: /counts",
    "Set-Cookie: sid=c41a…; Secure;",
    "  HttpOnly",
  ),
  // Step 6: three sessions, three clocks
  "pay-out": http("POST /refunds/2041/pay HTTP/1.1", ORDERS),
  "to-staff-login-fresh": redirect(
    "Location: https://login.shop.example",
    "  /authorize?client_id=orders-admin",
    "  &response_type=code&scope=openid",
    "  &max_age=0&state=p3Rt…",
  ),
  "authorize-fresh": http(
    "GET /authorize?client_id=orders-admin",
    "  &response_type=code&scope=openid",
    "  &max_age=0&state=p3Rt… HTTP/1.1",
    LOGIN,
  ),
  "tokens-fresh": text("ID token claims:", '  "sub": "kai-2819",', '  "auth_time": 10:06'),
  "paid-out": ok('{ "refund": 2041, "status": "paid" }'),
  // Step 7: signing out everywhere
  "sign-out": http("POST /logout HTTP/1.1", ORDERS),
  "to-end-session": redirect(
    "Location: https://login.shop.example",
    "  /logout?id_token_hint=eyJhbGciOi…",
    "  &post_logout_redirect_uri=…",
  ),
  "end-session": http("GET /logout?id_token_hint=eyJhbGciOi…", "  HTTP/1.1", LOGIN),
  "logout-request": text(
    '<samlp:LogoutRequest ID="_lo_91">',
    " <saml:NameID>kai@…</saml:NameID>",
    " <samlp:SessionIndex>_s_77",
    " </samlp:SessionIndex>",
    "</samlp:LogoutRequest>",
  ),
  "logout-response": text(
    "<samlp:LogoutResponse",
    '  InResponseTo="_lo_91">',
    " <samlp:StatusCode Value=",
    '  "…:status:Success"/>',
    "</samlp:LogoutResponse>",
  ),
  "signed-out-page": redirect("Location: https://orders.shop.example", "  /signed-out"),
  // Step 8: one key to everything
  "stock-click": http("GET /counts/lamp-7 HTTP/1.1", STOCK, "Cookie: sid=c41a…"),
  // Scenario: the ticket for another ride
  "payroll-post": text(
    '<saml:Assertion ID="_p9e1">',
    " <ds:Signature>… ✓</ds:Signature>",
    " <saml:Audience>",
    "  payroll",
    " </saml:Audience>",
  ),
  forbidden: http("HTTP/1.1 403 Forbidden"),
  // Scenario: the leaver's open tab
  "account-disabled": text("kai-2819: active = false"),
  "change-count": http(
    "POST /counts/lamp-7 HTTP/1.1",
    STOCK,
    "Cookie: sid=c41a…",
    "",
    '{ "count": 12 }',
  ),
  "count-saved": ok('{ "lamp-7": 12 }'),
  "scim-deactivate": http(
    "PATCH /scim/v2/Users/kai-2819",
    "  HTTP/1.1",
    STOCK,
    "Content-Type: application/scim+json",
    "",
    '{ "Operations": [{ "op": "replace",',
    '    "value": { "active": false } }] }',
  ),
  "scim-ok": ok('{ "id": "kai-2819",', '  "active": false }'),
  unauthorized: http("HTTP/1.1 401 Unauthorized"),
};

/** Code in the worked examples (the same in every language). */
export const exampleCode = {
  passwordEveryApp: [
    "Orders admin  kai / ••••••• (1)",
    "Stock app     kai / ••••••• (2)",
    "Payroll       kai / ••••••• (3)",
    "Ravi left:    removed in 1 of 3",
  ],
  oneFrontDesk: [
    "HTTP/1.1 302 Found",
    "Location: https://login.shop.example",
    "  /authorize",
    "  ?client_id=orders-admin",
    "  &response_type=code",
    "  &scope=openid",
  ],
  secondApp: [
    "9:00  Orders admin  password typed",
    "9:20  Stock app     session found",
    "                    no password",
  ],
  twoLanguages: [
    "<samlp:Response",
    '  InResponseTo="_req_4f1a">',
    ' <saml:Assertion ID="_a7c2">',
    "  <saml:Issuer>",
    "   https://login.shop.example",
    "  </saml:Issuer>",
    "  <ds:Signature>…</ds:Signature>",
    "  <saml:Subject>kai@…</saml:Subject>",
    "  …",
  ],
  checkingTheProof: [
    "signature    Staff Login’s key ✓",
    "Audience     stock-app ✓",
    "Recipient    …/saml/acs ✓",
    "NotOnOrAfter 9:25 > 9:20 ✓",
    "ID _a7c2     not used before ✓",
  ],
  threeClocks: [
    "GET /authorize?client_id=orders-admin",
    "  &response_type=code&scope=openid",
    "  &max_age=0&state=k7Qx… HTTP/1.1",
    "Host: login.shop.example",
  ],
  signOutEverywhere: [
    '<samlp:LogoutRequest ID="_lo_91"',
    '  NotOnOrAfter="…">',
    " <saml:NameID>kai@…</saml:NameID>",
    " <samlp:SessionIndex>",
    "  _s_77",
    " </samlp:SessionIndex>",
    "</samlp:LogoutRequest>",
  ],
  oneKey: [
    "Staff Login down  10:30–10:50",
    "Stock app   open session ✓",
    "Orders      new sign-in ✗",
    "admin       break-glass ✓",
  ],
  madeForPayroll: ["Audience  payroll", "expected  stock-app", "→ refuse"],
  lastDay: [
    "PATCH /scim/v2/Users/kai-2819",
    "Content-Type: application/scim+json",
    "",
    '{ "Operations": [{',
    '    "op": "replace",',
    '    "value": { "active": false } }] }',
  ],
} as const;

export const steps: Readonly<Record<string, StepLinks>> = {
  // Main path
  "password-every-app": { terms: ["password-reuse", "orphaned-account"], message: "sign-in-stock" },
  "one-front-desk": {
    terms: ["identity-provider", "relying-party", "idp-session"],
    message: "authorize",
  },
  "second-app": { terms: ["single-sign-on"], message: "saml-response" },
  "two-languages": { terms: ["saml", "assertion"], message: "saml-post" },
  "checking-the-proof": {
    terms: ["signature-check", "assertion-replay"],
    message: "saml-post-again",
  },
  "three-clocks": {
    terms: ["session-lifetime", "reauthentication", "relay-state"],
    message: "authorize-fresh",
  },
  "sign-out-everywhere": {
    terms: ["single-logout", "back-channel-logout"],
    message: "logout-request",
  },
  "one-key": { terms: ["single-point-of-failure", "break-glass-account"], message: "stock-click" },
  // Scenario: the ticket for another ride
  "made-for-payroll": { terms: ["audience-restriction"], message: "payroll-post" },
  // Scenario: the leaver's open tab
  "last-day": { terms: ["deprovisioning", "scim"], message: "scim-deactivate" },
};
