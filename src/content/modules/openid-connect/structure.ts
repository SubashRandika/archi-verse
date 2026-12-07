import type { Beat, SceneLayout } from "@/lib/scene-spec";
import { badge, send, signal, status, wait, work } from "../beats";
import type { LearningModule } from "../types";

/**
 * OpenID Connect, signing in with an identity provider: scene layout, steps and scenarios.
 * Source of truth for the content: docs/modules/openid-connect.md (approved 2026-12-07).
 * The text lives in ./text (server only). Badges show the (illustrative) real values; playback
 * compresses time.
 *
 * The page is on the left, the Price Tracker server in the middle, with Shop Accounts behind it
 * and the Users DB on its right. Redirects are drawn as trips between the page and the provider,
 * though really the whole tab goes there and back. The Orders API and Other Login (both in
 * front) are wired only in the steps that use them.
 */

const layout: SceneLayout = {
  components: [
    {
      id: "browser",
      kind: "client",
      label: "Price Tracker page",
      role: "Browser",
      position: [-10, 0, 0],
    },
    {
      id: "accounts",
      kind: "identity",
      label: "Shop Accounts",
      role: "OpenID Provider",
      position: [2, 0, -8],
    },
    {
      id: "server",
      kind: "service",
      label: "Price Tracker server",
      role: "Relying Party",
      position: [3, 0, 1],
    },
    {
      id: "api",
      kind: "service",
      label: "Orders API",
      role: "Resource server",
      position: [6, 0, 7],
      labelPlacement: "below",
    },
    {
      id: "db",
      kind: "database",
      label: "Users DB",
      role: "Price Tracker’s accounts",
      position: [10, 0, -1],
    },
    {
      id: "other",
      kind: "identity",
      label: "Other Login",
      role: "Another OpenID Provider",
      position: [-3, 0, 8],
      labelPlacement: "below",
    },
  ],
  connections: [
    { id: "browser-server", from: "browser", to: "server" },
    { id: "browser-accounts", from: "browser", to: "accounts" },
    { id: "server-accounts", from: "server", to: "accounts" },
    { id: "server-db", from: "server", to: "db" },
    // Step 1 only.
    { id: "server-api", from: "server", to: "api", hidden: true },
    // Step 7 and the scenarios.
    { id: "browser-other", from: "browser", to: "other", hidden: true },
    { id: "server-other", from: "server", to: "other", hidden: true },
    { id: "browser-api", from: "browser", to: "api", hidden: true },
  ],
};

/** Travel times, one way (compressed). */
const T = { page: 0.6, redirect: 0.7, accounts: 0.6, db: 0.45, api: 0.5, other: 0.6 } as const;

const ask = (connection: string, message: string, duration: number) =>
  send(connection, "request", { message, duration });
const answer = (connection: string, message: string, duration: number) =>
  send(connection, "response", { message, duration, back: true });
const refuse = (connection: string, message: string, duration: number) =>
  send(connection, "error", { message, duration, back: true });

// ----- Chapter 1: Who signed in? -----------------------------------------------------------------

function whatAndWho(): Beat[] {
  return [
    ask("browser-server", "open-app", T.page),
    work("server", 0.3, { tone: "warning" }),
    status("server", "warning", badge("who")),
    wait(0.8),
    // What OAuth gives it: a token for the API, which says nothing about who is at the page.
    ask("server-api", "orders-token", T.api),
    work("api", 0.4),
    status("api", "info", badge("for-this-api")),
    answer("server-api", "orders-200", T.api),
    wait(0.8),
    // What OpenID Connect adds: a provider that says who, and a party that relies on it.
    status("accounts", "info", badge("role-op")),
    wait(0.6),
    status("server", "info", badge("role-rp")),
    wait(1.2),
  ];
}

function discovery(): Beat[] {
  return [
    ask("server-accounts", "discovery-request", T.accounts),
    work("accounts", 0.3),
    answer("server-accounts", "discovery-response", T.accounts),
    status("accounts", "info", badge("issuer")),
    wait(0.6),
    ask("server-accounts", "jwks-request", T.accounts),
    work("accounts", 0.3),
    answer("server-accounts", "jwks-response", T.accounts),
    work("server", 0.3),
    status("server", "info", badge("cached")),
    wait(1.2),
  ];
}

// ----- Chapter 2: Signing in ---------------------------------------------------------------------

function authRequest(): Beat[] {
  return [
    ask("browser-server", "login-click", T.page),
    work("server", 0.4),
    status("server", "info", badge("saved")),
    answer("browser-server", "redirect-authorize", T.page),
    ask("browser-accounts", "authorize-request", T.redirect),
    work("accounts", 0.3),
    answer("browser-accounts", "login-page", T.redirect),
    work("browser", 0.4),
    ask("browser-accounts", "login-allow", T.redirect),
    work("accounts", 0.4),
    status("accounts", "info", badge("consent")),
    wait(1.2),
  ];
}

function codeForTokens(): Beat[] {
  return [
    answer("browser-accounts", "redirect-code", T.redirect),
    ask("browser-server", "callback", T.page),
    work("server", 0.4),
    status("server", "info", badge("state-ok")),
    wait(0.8),
    ask("server-accounts", "token-request", T.accounts),
    work("accounts", 0.5),
    answer("server-accounts", "token-response", T.accounts),
    work("server", 0.3),
    status("server", "info", badge("tokens")),
    wait(1.4),
  ];
}

/** The rules are checked one badge at a time. No packet: at the server it would be hidden. */
function validate(): Beat[] {
  const check = (id: string): Beat[] => [
    work("server", 0.5),
    status("server", "info", badge(id)),
    wait(1.2),
  ];
  return [
    ...check("iss-aud"),
    ...check("exp-nonce"),
    ...check("signature"),
    work("server", 0.3),
    status("server", "info", badge("valid")),
    wait(1.4),
  ];
}

function userInfo(): Beat[] {
  return [
    ask("server-accounts", "userinfo-request", T.accounts),
    work("accounts", 0.5),
    answer("server-accounts", "userinfo-response", T.accounts),
    work("server", 0.5),
    status("server", "info", badge("sub-matches")),
    wait(1.4),
  ];
}

// ----- Chapter 3: Accounts and sessions ------------------------------------------------------------

function whoIsThis(): Beat[] {
  return [
    ask("server-db", "find-user", T.db),
    work("db", 0.3),
    answer("server-db", "no-user", T.db),
    ask("server-db", "add-user", T.db),
    work("db", 0.3),
    status("db", "info", badge("new-user")),
    answer("browser-server", "set-cookie", T.page),
    status("browser", "info", badge("signed-in")),
    wait(1.2),
    // Later: the same person through another provider (compressed: no consent screen).
    ask("browser-other", "other-login", T.other),
    work("other", 0.3),
    answer("browser-other", "other-redirect", T.other),
    ask("browser-server", "other-callback", T.page),
    ask("server-other", "other-token-request", T.other),
    answer("server-other", "other-token-response", T.other),
    ask("server-db", "find-other", T.db),
    work("db", 0.3),
    status("db", "info", badge("different-user")),
    wait(1.4),
  ];
}

function signOut(): Beat[] {
  return [
    // RP-initiated logout: it starts at Price Tracker and ends both sessions.
    ask("browser-server", "logout-click", T.page),
    work("server", 0.3),
    answer("browser-server", "redirect-logout", T.page),
    status("browser", null),
    ask("browser-accounts", "end-session", T.redirect),
    work("accounts", 0.4),
    status("accounts", "info", badge("op-signed-out")),
    answer("browser-accounts", "redirect-home", T.redirect),
    wait(1),
    // Another day: signed in again (the flow from chapter 2, as pulses).
    status("accounts", null),
    signal("browser-accounts", 0.5),
    signal("server-accounts", 0.5),
    answer("browser-server", "set-cookie", T.page),
    status("browser", "info", badge("signed-in-again")),
    wait(1),
    // Back-channel logout: it starts at the shop; the provider tells Price Tracker's server.
    ask("browser-accounts", "shop-logout", T.redirect),
    work("accounts", 0.3),
    send("server-accounts", "request", {
      message: "logout-token",
      duration: T.accounts,
      back: true,
    }),
    work("server", 0.4),
    status("server", "info", badge("logout-token-ok")),
    status("browser", null),
    send("server-accounts", "response", { message: "logout-200", duration: T.accounts }),
    wait(1.4),
  ];
}

// ----- Scenarios -------------------------------------------------------------------------------

function matchedByEmail(): Beat[] {
  return [
    ask("browser-other", "stranger-login", T.other),
    work("other", 0.4, { tone: "warning" }),
    status("other", "warning", badge("unverified")),
    answer("browser-other", "other-redirect", T.other),
    ask("browser-server", "other-callback", T.page),
    ask("server-other", "other-token-request", T.other),
    answer("server-other", "stranger-token-response", T.other),
    ask("server-db", "find-by-email", T.db),
    work("db", 0.4, { tone: "error" }),
    answer("server-db", "anas-row", T.db),
    status("server", "error", badge("by-email")),
    refuse("browser-server", "stranger-cookie", T.page),
    wait(1.4),
  ];
}

function idTokenRefused(): Beat[] {
  return [
    work("browser", 0.4),
    ask("browser-api", "id-token-bearer", 0.9),
    work("api", 0.6, { tone: "error" }),
    status("api", "error", badge("wrong-aud")),
    refuse("browser-api", "401-audience", 0.9),
    wait(1.4),
  ];
}

// ----- The module ----------------------------------------------------------------------------

/** The whole scene: steps that light only a few parts still keep the same camera. */
const ALL = ["browser", "accounts", "server", "api", "db", "other"];

const scene = (focus: string[], beats: Beat[]) => ({ focus, frame: ALL, beats });

const BACK = ["server", "accounts"];
const FLOW = ["browser", "server", "accounts"];

export const openidConnectModule: LearningModule = {
  id: "openid-connect",
  layout,
  chapters: [{ id: "who" }, { id: "sign-in" }, { id: "accounts" }],
  steps: [
    {
      id: "what-and-who",
      chapterId: "who",
      scene: scene(["browser", "server", "api", "accounts"], whatAndWho()),
    },
    { id: "discovery", chapterId: "who", scene: scene(BACK, discovery()) },
    { id: "auth-request", chapterId: "sign-in", scene: scene(FLOW, authRequest()) },
    { id: "code-for-tokens", chapterId: "sign-in", scene: scene(FLOW, codeForTokens()) },
    { id: "validate", chapterId: "sign-in", scene: scene(["server"], validate()) },
    { id: "userinfo", chapterId: "sign-in", scene: scene(BACK, userInfo()) },
    {
      id: "who-is-this",
      chapterId: "accounts",
      scene: scene(["browser", "server", "db", "other"], whoIsThis()),
    },
    {
      id: "sign-out",
      chapterId: "accounts",
      scene: {
        ...scene(FLOW, signOut()),
        initial: { status: { browser: { tone: "info", badge: badge("signed-in") } } },
      },
    },
  ],
  scenarios: [
    {
      id: "match-by-email",
      branchesFromStepId: "who-is-this",
      steps: [
        {
          id: "matched-by-email",
          scene: scene(["browser", "other", "server", "db"], matchedByEmail()),
        },
      ],
    },
    {
      id: "id-token-to-api",
      branchesFromStepId: "userinfo",
      steps: [{ id: "id-token-refused", scene: scene(["browser", "api"], idTokenRefused()) }],
    },
  ],
};
