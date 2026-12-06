import type { LocaleText } from "../../types";
import { enSteps } from "./en-steps";

/**
 * OAuth 2.0 module, English. SERVER ONLY.
 * Source: docs/modules/oauth-2.md (approved 2026-12-06).
 */
export const en: LocaleText = {
  chapters: {
    why: "Why OAuth",
    "code-flow": "Authorization code with PKCE",
    "in-browser": "In the browser",
  },
  scenarios: {
    "stolen-code": {
      title: "A stolen authorization code",
      summary:
        "The code from the redirect leaks to an attacker, who tries to swap it for tokens without the code_verifier. Shop Accounts refuses.",
    },
    "xss-local-storage": {
      title: "Token in localStorage meets XSS",
      summary:
        "A browser-only version keeps its tokens in localStorage. An injected script sends them to the attacker, who calls the Orders API with them.",
    },
  },
  steps: enSteps,
  messages: {
    "orders-no-token": "GET /orders, with no token",
    "401-no-token": "401: no token",
    "authorize-request": "GET /authorize, with the code_challenge",
    "login-page": "The login and consent page",
    "login-allow": "You log in and allow orders:read",
    "redirect-code": "302 back to /callback, with the code and state",
    "token-request": "POST /token, with the code and code_verifier",
    "token-response": "An access token and a refresh token",
    "orders-bearer": "GET /orders, with the Bearer token",
    "orders-200": "Your orders",
    "bff-login": "GET /bff/login",
    "bff-token-request": "POST /token, with the BFF’s secret and PKCE",
    "bff-token-response": "The tokens, kept by the BFF",
    "set-cookie": "Set-Cookie: an HttpOnly session cookie",
    "bff-orders": "GET /bff/orders, with the cookie",
    "bff-orders-bearer": "GET /orders, with the access token",
    "orders-200-bff": "Your orders, without any token",
    "401-expired": "401: invalid_token (expired)",
    "refresh-request": "POST /token, with the refresh token",
    "refresh-response": "A new access token and a new refresh token",
    "bff-orders-new": "GET /orders, with the new access token",
    "code-leaked": "The code leaks from the URL",
    "stolen-code-request": "POST /token, with no code_verifier",
    "invalid-grant": "400: invalid_grant",
    exfiltrate: "The tokens, sent to the attacker",
    "stolen-bearer": "GET /orders, with the stolen token",
  },
  components: {
    browser: {
      name: "Price Tracker page",
      kind: "OAuth client (in the browser)",
      beginner: {
        summary: "The Price Tracker app, open in your browser.",
        analogy: "Like a helper who wants to look at your shopping receipts.",
        jobs: ["Asks the shop for permission", "Shows you when prices drop"],
      },
      advanced: {
        summary:
          "A browser app. In chapter 2 it’s the OAuth client itself (a public client); in chapter 3 it’s the front end of a BFF and holds only a session cookie.",
        howItWorks:
          "As a browser-based client it makes the PKCE verifier and state, sends the tab to /authorize, checks state on the way back, swaps the code at /token and calls the API with a Bearer token. With a BFF it calls the BFF with a cookie instead.",
        responsibilities: [
          "Start the authorization request",
          "Check state",
          "Keep the code_verifier until the token request",
          "Call the API (directly, or through the BFF)",
        ],
        inputs: ["The authorization code", "Tokens, or only a session cookie with a BFF"],
        outputs: ["Authorization and token requests", "API calls"],
        technologies: ["Any modern browser", "oidc-client-ts (browser-based clients)"],
        examples: ["verifier kept · challenge sent", "state matches ✓", "only an HttpOnly cookie"],
        advantages: ["Never sees your shop password", "Gets only the access it asked for"],
        limitations: [
          "Can’t keep a secret: it’s a public client",
          "Anything it stores can be read by injected script",
        ],
      },
      talksTo: ["Shop Accounts", "Orders API", "Price Tracker BFF"],
    },
    accounts: {
      name: "Shop Accounts",
      kind: "Authorization server",
      beginner: {
        summary: "The shop’s front desk, where you show who you are and give permission.",
        analogy: "Like a hotel reception that hands out room cards.",
        jobs: ["Checks who you are", "Asks if you allow it", "Hands out passes"],
      },
      advanced: {
        summary:
          "The authorization server: the authorization and token endpoints, login, consent, PKCE checks, token issuing and refresh token rotation.",
        howItWorks:
          "At /authorize it matches the redirect_uri exactly, stores the code_challenge, logs you in, asks for consent and redirects back with a short-lived code. At /token it hashes the code_verifier, compares it with the challenge and issues tokens; on refresh it rotates the refresh token.",
        responsibilities: [
          "Authenticate the resource owner",
          "Ask for consent",
          "Check redirect URIs and PKCE",
          "Issue, rotate and revoke tokens",
        ],
        inputs: ["Authorization requests", "Token and refresh requests"],
        outputs: [
          "Authorization codes",
          "Access and refresh tokens",
          "Errors such as invalid_grant",
        ],
        technologies: [
          "Keycloak",
          "Auth0",
          "Okta",
          "Microsoft Entra ID",
          "Amazon Cognito",
          "Spring Authorization Server",
          "Duende IdentityServer",
        ],
        examples: ["redirect_uri exact match ✓", "SHA-256(verifier) = challenge ✓"],
        advantages: ["One place for login, MFA and consent", "Tokens can be scoped and revoked"],
        limitations: ["Every login depends on it", "A misconfiguration affects every app"],
      },
      talksTo: ["Price Tracker page", "Price Tracker BFF"],
    },
    bff: {
      name: "Price Tracker BFF",
      kind: "Backend for frontend",
      beginner: {
        summary: "Price Tracker’s own guard, who keeps the pass safe at home.",
        analogy: "Like a hotel safe that keeps your passport while you carry a room card.",
        jobs: ["Keeps the pass", "Shows it for the page when asked"],
      },
      advanced: {
        summary:
          "A confidential OAuth client on the app’s own domain: runs the code flow, keeps the tokens in a session, sets an HttpOnly cookie and forwards API calls with the access token.",
        howItWorks:
          "It swaps the code at /token with its client secret and PKCE, stores the tokens with the session, and answers with a __Host-Http- cookie (Secure, HttpOnly, SameSite=Strict). For each API call it finds the session, adds the access token, and refreshes it when it expires.",
        responsibilities: [
          "Act as a confidential client",
          "Keep tokens out of the browser",
          "Forward API calls with the access token",
          "Refresh tokens",
        ],
        inputs: ["Calls from the page, with the session cookie"],
        outputs: ["API calls with the access token", "A session cookie"],
        technologies: ["A small server (Node, .NET, Java)", "Duende.BFF", "Auth.js / NextAuth"],
        examples: ["tokens kept here"],
        advantages: [
          "No token in the browser to steal",
          "Can authenticate itself to Shop Accounts",
        ],
        limitations: [
          "One more server to run",
          "Injected script can still call it through the open page",
        ],
      },
      talksTo: ["Price Tracker page", "Shop Accounts", "Orders API"],
    },
    api: {
      name: "Orders API",
      kind: "Resource server",
      beginner: {
        summary: "The counter that has your order list and checks the pass.",
        analogy: "Like a guard at a festival who checks wristbands.",
        jobs: ["Checks the pass", "Hands out your orders"],
      },
      advanced: {
        summary:
          "The resource server: validates the access token (expiry, audience, scope) on every request.",
        howItWorks:
          "It reads the Bearer token from the Authorization header and checks it by introspection or by verifying a signed token. It answers 401 invalid_token for an expired or bad token and 403 insufficient_scope for too little scope.",
        responsibilities: [
          "Validate every access token",
          "Refuse tokens meant for another API",
          "Enforce the scope",
        ],
        inputs: ["Requests with a Bearer token"],
        outputs: ["Orders", "401 or 403 errors"],
        technologies: ["Any HTTP API", "Token-validation middleware (introspection or JWT)"],
        examples: ["orders:read · audience ✓", "401 · invalid_token (expired)"],
        advantages: ["Never sees passwords", "Each call carries its own permission"],
        limitations: ["Can’t tell a stolen bearer token from the real client’s"],
      },
      talksTo: ["Price Tracker page", "Price Tracker BFF"],
    },
    attacker: {
      name: "Attacker’s server",
      kind: "Attacker",
      beginner: {
        summary: "A thief’s hideout, where stolen tickets and passes are sent.",
        analogy: "Like a pickpocket’s den.",
        jobs: ["Tries to use what was stolen"],
      },
      advanced: {
        summary:
          "The attacker’s own machine, which tries to redeem a leaked code or replay stolen tokens from outside your browser.",
        howItWorks:
          "It receives whatever leaks or injected script sends it, then calls Shop Accounts or the Orders API directly, pretending to be Price Tracker.",
        responsibilities: ["Redeem leaked codes", "Replay stolen tokens"],
        inputs: ["Leaked codes", "Stolen tokens"],
        outputs: ["Token requests", "API calls"],
        technologies: ["Anything that can send HTTP requests"],
        examples: ["code leaked", "stolen token · 200 OK"],
        advantages: ["None: it’s here to show what the defences stop"],
        limitations: ["Without the code_verifier, a leaked code is useless"],
      },
      talksTo: ["Shop Accounts", "Orders API"],
    },
  },
  // Short texts shown in the scene next to a component's name; `{count}` is replaced.
  badges: {
    "no-token": "401 · no token",
    "role-client": "client · wants orders:read",
    "role-as": "authorization server",
    "role-rs": "resource server · your orders",
    "pkce-made": "verifier kept · challenge sent",
    "redirect-ok": "redirect_uri exact match ✓",
    "challenge-saved": "code_challenge saved (S256)",
    consent: "login ✓ · allow orders:read",
    "state-ok": "state matches ✓",
    "code-once": "code · one use, short-lived",
    "pkce-ok": "SHA-256(verifier) = challenge ✓",
    tokens: "access 10 min · refresh 8 h",
    "scope-ok": "orders:read · audience ✓",
    "tokens-kept": "tokens kept here",
    "cookie-only": "only an HttpOnly cookie",
    expired: "401 · invalid_token (expired)",
    rotated: "rt_1 used up → rt_2 issued",
    "max-life": "refresh ends at 8 h, no later",
    "code-leaked": "code leaked",
    "no-verifier": "no code_verifier · invalid_grant",
    "xss-read": "script read localStorage",
    "stolen-200": "stolen token · 200 OK",
  },
  glossary: {
    oauth: {
      term: "OAuth 2.0",
      definition:
        "A standard that lets an app get limited access to your data on another service, without your password.",
    },
    "resource-owner": {
      term: "Resource owner",
      definition: "Whoever the data belongs to and can allow access to it: here, you.",
    },
    client: {
      term: "Client",
      definition: "The app that wants access on your behalf: here, Price Tracker.",
    },
    "authorization-server": {
      term: "Authorization server",
      definition: "The server that logs you in, asks for consent and issues tokens.",
    },
    "resource-server": {
      term: "Resource server",
      definition: "The API that holds the data and accepts access tokens.",
    },
    scope: {
      term: "Scope",
      definition: "A name for what a token allows, such as orders:read.",
    },
    "code-flow": {
      term: "Authorization code flow",
      definition:
        "OAuth’s main flow: a redirect returns a short-lived code, which the client swaps for tokens.",
    },
    pkce: {
      term: "PKCE",
      definition:
        "Proof Key for Code Exchange: the client proves at /token that it started the flow, with a secret only it knows.",
    },
    "code-verifier": {
      term: "Code verifier",
      definition:
        "A random secret of 43–128 characters that the client keeps until the token request.",
    },
    "code-challenge": {
      term: "Code challenge",
      definition: "The SHA-256 hash of the code verifier, base64url-encoded, sent at the start.",
    },
    "redirect-uri": {
      term: "Redirect URI",
      definition: "Where the authorization server sends the browser back; it must match exactly.",
    },
    state: {
      term: "State",
      definition: "A one-time random value the client sends and checks on the way back.",
    },
    consent: {
      term: "Consent",
      definition: "You allowing an app the scopes it asked for.",
    },
    "authorization-code": {
      term: "Authorization code",
      definition: "A short-lived, single-use value in the redirect, swapped for tokens.",
    },
    "csrf-oauth": {
      term: "CSRF (in OAuth)",
      definition:
        "An attacker feeding their own code into your session; state or PKCE prevents it.",
    },
    "token-endpoint": {
      term: "Token endpoint",
      definition: "The authorization server’s URL (/token) that gives out tokens.",
    },
    "access-token": {
      term: "Access token",
      definition: "A short-lived pass the client shows the API on each call.",
    },
    "refresh-token": {
      term: "Refresh token",
      definition: "A longer-lived token used only at /token, to get new access tokens.",
    },
    "public-client": {
      term: "Public client",
      definition: "A client that can’t keep a secret, such as code running in a browser.",
    },
    "confidential-client": {
      term: "Confidential client",
      definition: "A client on a server, which can keep a secret and authenticate itself.",
    },
    "bearer-token": {
      term: "Bearer token",
      definition: "A token anyone holding it can use, sent as Authorization: Bearer.",
    },
    audience: {
      term: "Audience",
      definition: "The API a token is meant for; other APIs must refuse it.",
    },
    "bff-oauth": {
      term: "Backend for Frontend (OAuth)",
      definition:
        "A server that is the OAuth client for a browser app, keeps the tokens and forwards its API calls.",
    },
    "token-mediating": {
      term: "Token-mediating backend",
      definition: "A server that gets the tokens but hands the access token to the browser.",
    },
    "httponly-cookie": {
      term: "HttpOnly cookie",
      definition: "A cookie the browser sends but no script on the page can read.",
    },
    "token-expiry": {
      term: "Token expiry",
      definition: "The time after which a token stops working (expires_in, in seconds).",
    },
    rotation: {
      term: "Refresh token rotation",
      definition: "A new refresh token on each refresh, the old one used up.",
    },
    "implicit-grant": {
      term: "Implicit grant",
      definition:
        "An old flow that put the access token in the redirect URL; removed in OAuth 2.1.",
    },
    "password-grant": {
      term: "Password grant",
      definition: "An old flow where the app took your password; MUST NOT be used.",
    },
  },
};
