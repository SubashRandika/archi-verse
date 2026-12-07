import type { ComponentDoc, LocaleText } from "../../types";
import { enSteps } from "./en-steps";

/** The two tabs run the same app, so most of their description is the same. */
const tab = (name: string, summary: string): ComponentDoc => ({
  name,
  kind: "Price Tracker in the browser",
  beginner: {
    summary,
    analogy: "Like two windows looking into the same room.",
    jobs: ["Shows you your orders", "Keeps the wristband and the renewal card"],
  },
  advanced: {
    summary:
      "A public OAuth client. Both tabs run the same app on the same origin, so they share the browser’s storage and the tokens in it.",
    howItWorks:
      "It sends the access token with every API call. Shortly before that expires, or after a 401, it takes a lock, checks whether another tab has already refreshed, and if not, swaps the refresh token for a new pair.",
    responsibilities: [
      "Send each token only where it belongs",
      "Refresh in time, and only once",
      "Throw away used tokens",
    ],
    inputs: ["Access and refresh tokens", "401 and 400 errors"],
    outputs: ["API calls", "Refresh and revoke requests"],
    technologies: ["Any browser", "oidc-client-ts", "Web Locks API"],
    examples: ["access 10 min · refresh 8 h", "has the lock"],
    advantages: ["Ana stays signed in without noticing"],
    limitations: ["Injected script can read whatever it stores"],
  },
  talksTo: ["Shop Accounts", "Orders API"],
});

/**
 * Access Tokens and Refresh Tokens module, English. SERVER ONLY.
 * Source: docs/modules/access-tokens-and-refresh-tokens.md (approved 2026-12-07).
 */
export const en: LocaleText = {
  chapters: {
    "two-jobs": "Two tokens, two jobs",
    refreshing: "Refreshing well",
    safe: "Keeping them safe",
  },
  scenarios: {
    "refresh-loop": {
      title: "The refresh loop",
      summary:
        "The refresh token was cancelled, but the app keeps trying: call, refresh, fail, and again. Ana sees only a spinner.",
    },
    "signed-out-by-mistake": {
      title: "Signed out by mistake",
      summary:
        "Two tabs refresh at the same moment with the same token. Shop Accounts takes it for theft and signs Ana out.",
    },
  },
  steps: enSteps,
  messages: {
    "orders-call": "GET /orders, with the access token",
    "orders-call-2": "GET /orders, with the new access token",
    "orders-call-3": "GET /orders again, with the newest access token",
    "orders-200": "The orders",
    "401-refused": "401: the access token isn’t accepted",
    "refresh-request": "POST /token, with refresh token rt_1",
    "new-tokens": "New tokens: at_2 and rt_2",
    "refresh-2": "POST /token, with refresh token rt_2",
    "tokens-3": "New tokens: at_3 and rt_3",
    "find-token": "Look up the refresh token",
    "token-row": "Found: it’s active",
    copied: "A copy of the tokens",
    "cancel-chain": "Cancel every token from this sign-in",
    "invalid-grant": "400: invalid_grant",
    "refresh-3": "POST /token, with refresh token rt_3",
    "copied-latest": "A copy of the newest tokens",
    "refresh-9": "POST /token, with the stolen rt_9",
    "tokens-10": "New tokens, for the attacker",
    "refresh-late": "POST /token, after the limit",
    "revoke-request": "POST /revoke: cancel rt_7",
    "cancel-one": "Mark rt_7 as cancelled",
    "revoke-200": "200: cancelled",
    "refresh-tab-two": "POST /token, with the same rt_1",
  },
  components: {
    "tab-one": tab("Tab 1", "Price Tracker, open in your browser."),
    "tab-two": tab("Tab 2", "Price Tracker again, open a second time on the same computer."),
    accounts: {
      name: "Shop Accounts",
      kind: "Authorization server",
      beginner: {
        summary: "The ticket desk that gives out wristbands and renewal cards.",
        analogy: "Like the desk at a fun fair’s entrance.",
        jobs: ["Swaps a renewal card for a fresh wristband", "Notices if a card comes back twice"],
      },
      advanced: {
        summary:
          "The authorization server: issues, rotates and revokes tokens, and watches for reuse.",
        howItWorks:
          "On a refresh it finds the token’s record, checks that it’s active, belongs to this client and hasn’t reached its limit, marks it as used and issues the next one. A used token that comes back cancels the whole chain.",
        responsibilities: [
          "Issue short-lived access tokens",
          "Rotate refresh tokens",
          "Detect reuse, and revoke",
          "Enforce the maximum lifetime",
        ],
        inputs: ["Refresh requests", "Revocation requests"],
        outputs: ["New token pairs", "invalid_grant errors"],
        technologies: ["Keycloak", "Auth0", "Okta", "Microsoft Entra ID", "Amazon Cognito"],
        examples: ["rt_2 again? · stop", "17:00 · ends at last"],
        advantages: ["One place to end a session"],
        limitations: ["Can’t tell a thief from a second tab"],
      },
      talksTo: ["Tab 1", "Tab 2", "Token records"],
    },
    records: {
      name: "Token records",
      kind: "Database",
      beginner: {
        summary: "The desk’s notebook of renewal cards, with the used ones crossed out.",
        analogy: "Like a register where each name is ticked off.",
        jobs: ["Remembers every card", "Remembers which are used up"],
      },
      advanced: {
        summary:
          "The issued refresh tokens, which sign-in each belongs to, and whether it’s active, used or revoked.",
        howItWorks:
          "Each row holds a hash of one refresh token, its sign-in, its status and when it ends. All the tokens from one sign-in form a family, so one update can cancel them together.",
        responsibilities: ["Keep each token’s status", "Keep families together"],
        inputs: ["Lookups and updates from Shop Accounts"],
        outputs: ["A token’s status"],
        technologies: ["PostgreSQL", "Redis", "Any database"],
        examples: ["rt_1 · active", "whole chain cancelled"],
        advantages: ["Makes refresh tokens easy to cancel, unlike JWTs"],
        limitations: ["Every refresh needs a lookup and a write"],
      },
      talksTo: ["Shop Accounts"],
    },
    api: {
      name: "Orders API",
      kind: "Resource server",
      beginner: {
        summary: "The ride, where you show your wristband.",
        analogy: "Like the person at the ride’s gate, who only looks at wristbands.",
        jobs: ["Checks the wristband", "Shows you your orders"],
      },
      advanced: {
        summary: "The resource server: accepts access tokens and never sees a refresh token.",
        howItWorks:
          "It checks the access token on every request and answers 401 when it’s expired or invalid. It doesn’t know how the client gets its tokens.",
        responsibilities: ["Validate access tokens", "Answer 401 when one isn’t good any more"],
        inputs: ["Requests with an access token"],
        outputs: ["Orders", "401 errors"],
        technologies: ["Any HTTP API with token validation"],
        examples: ["gets: access token"],
        advantages: ["A leak here exposes only short-lived tokens"],
        limitations: ["May not hear about a sign-out until the token expires"],
      },
      talksTo: ["Tab 1"],
    },
    attacker: {
      name: "Attacker",
      kind: "Attacker",
      beginner: {
        summary: "Someone with a secret copy of your card.",
        analogy: "Like a pickpocket who puts your wallet back, so you don’t notice.",
        jobs: ["Copies your card", "Tries to use it before you notice"],
      },
      advanced: {
        summary: "Receives tokens copied by injected script and uses them from elsewhere.",
        howItWorks:
          "A public client has no secret, so a copied refresh token is all that’s needed to ask for new access tokens, until it’s used up, cancelled or reaches its limit.",
        responsibilities: ["Use stolen tokens"],
        inputs: ["Copied tokens"],
        outputs: ["Refresh requests"],
        technologies: ["Anything that can send HTTP requests"],
        examples: ["copied rt_2", "no reuse · not noticed"],
        advantages: ["None: it’s here to show what the protections stop"],
        limitations: ["Gets nothing if the tokens aren’t in the browser"],
      },
      talksTo: ["Shop Accounts"],
    },
  },
  // Short texts shown in the scene next to a component's name; `{count}` is replaced.
  badges: {
    pair: "access 10 min · refresh 8 h",
    "gets-access": "gets: access token",
    "gets-refresh": "gets: refresh token",
    active: "rt_1 · active",
    "access-long": "access token: 8 h",
    "stolen-long": "stolen: good for 8 h",
    "access-short": "access token: 10 min",
    "stolen-short": "stolen: good for 10 min",
    refreshes: "about 48 refreshes in 8 h",
    early: "30 s left · refresh now",
    refused: "401 · token refused",
    retry: "refreshed · retry once",
    "five-401": "5 × 401",
    "one-refresh": "1 refresh · 5 waiting",
    "five-200": "5 × 200",
    "has-lock": "has the lock",
    waiting: "waiting for the lock",
    saved: "rt_1 → rt_2 saved",
    "already-fresh": "already fresh · no call",
    copied: "copied rt_2",
    used: "rt_2 used → rt_3",
    again: "rt_2 again? · stop",
    cancelled: "whole chain cancelled",
    "sign-in-again": "please sign in again",
    useless: "invalid_grant",
    "copied-latest": "copied rt_9",
    closed: "12:00 · closed",
    unnoticed: "no reuse · not noticed",
    limit: "17:00 · ends at last",
    better: "better: tokens on a server",
    revoked: "rt_7 cancelled",
    "signed-out": "signed out",
    lingers: "at_7 · up to 10 min left",
    loop: "401 → refresh → 400 → …",
    flood: "300 requests a minute",
    loading: "still loading…",
    twice: "rt_1 twice · theft?",
  },
  glossary: {
    "access-token": {
      term: "Access token",
      definition: "A short-lived pass the app shows the API on each call.",
    },
    "refresh-token": {
      term: "Refresh token",
      definition: "A longer-lived token used only at the authorization server, to get new tokens.",
    },
    "token-lifetime": {
      term: "Token lifetime",
      definition: "How long a token works after it’s issued.",
    },
    "idle-timeout": {
      term: "Idle timeout",
      definition: "Ending a session when it hasn’t been used for a while.",
    },
    "maximum-lifetime": {
      term: "Maximum lifetime",
      definition: "The time after which a session ends, however much it’s used.",
    },
    "proactive-refresh": {
      term: "Proactive refresh",
      definition: "Getting a new access token shortly before the old one expires.",
    },
    "single-flight": {
      term: "Single-flight refresh",
      definition: "One refresh at a time, whose result everyone waiting shares.",
    },
    "race-condition": {
      term: "Race condition",
      definition: "A bug that depends on which of two things happens first.",
    },
    "web-locks": {
      term: "Web Locks API",
      definition: "A browser feature that lets only one of a site’s tabs do something at a time.",
    },
    rotation: {
      term: "Refresh token rotation",
      definition: "A new refresh token on each refresh, the old one used up.",
    },
    "reuse-detection": {
      term: "Reuse detection",
      definition: "Treating a used refresh token that comes back as a sign of theft.",
    },
    "token-family": {
      term: "Token family",
      definition: "All the refresh tokens that came from one sign-in, cancelled together.",
    },
    "sender-constrained": {
      term: "Sender-constrained token",
      definition: "A token that only works for whoever holds a matching private key.",
    },
    "bff-oauth": {
      term: "Backend for Frontend (OAuth)",
      definition:
        "A server that is the OAuth client for a browser app, keeps the tokens and forwards its API calls.",
    },
    "token-revocation": {
      term: "Token revocation",
      definition: "Making a token stop working before it expires.",
    },
  },
};
