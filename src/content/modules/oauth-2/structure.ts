import type { Beat, SceneLayout } from "@/lib/scene-spec";
import { badge, send, status, wait, work } from "../beats";
import type { LearningModule } from "../types";

/**
 * OAuth 2.0, letting an app act for you without your password: scene layout, steps and
 * scenarios. Source of truth for the content: docs/modules/oauth-2.md (approved 2026-12-06).
 * The text lives in ./text (server only). Badges show the (illustrative) real values; playback
 * compresses time.
 *
 * The page's wires fan out: to Shop Accounts (back), the Price Tracker BFF (middle, chapter 3)
 * and the Orders API (front). Redirects are drawn as trips between the page and Shop Accounts,
 * though really the whole tab goes there and back. The attacker's server sits back right and is
 * wired only in the scenarios.
 */

const layout: SceneLayout = {
  components: [
    {
      id: "browser",
      kind: "client",
      label: "Price Tracker page",
      role: "OAuth client (in the browser)",
      position: [-10, 0, 0],
    },
    {
      id: "accounts",
      kind: "identity",
      label: "Shop Accounts",
      role: "Authorization server",
      position: [-2, 0, -8],
    },
    {
      id: "bff",
      kind: "service",
      label: "Price Tracker BFF",
      role: "Backend for frontend",
      position: [2, 0, 0],
    },
    {
      id: "api",
      kind: "service",
      label: "Orders API",
      role: "Resource server",
      position: [8, 0, 5],
      labelPlacement: "below",
    },
    {
      id: "attacker",
      kind: "service",
      label: "Attacker’s server",
      role: "Attacker",
      position: [8, 0, -8.5],
    },
  ],
  connections: [
    { id: "browser-accounts", from: "browser", to: "accounts" },
    { id: "browser-api", from: "browser", to: "api" },
    // Chapter 3: the BFF holds the tokens.
    { id: "browser-bff", from: "browser", to: "bff", hidden: true },
    { id: "bff-accounts", from: "bff", to: "accounts", hidden: true },
    { id: "bff-api", from: "bff", to: "api", hidden: true },
    // Scenarios only.
    { id: "browser-attacker", from: "browser", to: "attacker", hidden: true },
    { id: "attacker-accounts", from: "attacker", to: "accounts", hidden: true },
    { id: "attacker-api", from: "attacker", to: "api", hidden: true },
  ],
};

/** Travel times, one way (compressed). */
const T = { accounts: 0.7, api: 0.8, bff: 0.45, backend: 0.6, attacker: 0.7 } as const;

const ask = (connection: string, message: string, duration: number) =>
  send(connection, "request", { message, duration });
const answer = (connection: string, message: string, duration: number) =>
  send(connection, "response", { message, duration, back: true });
const refuse = (connection: string, message: string, duration: number) =>
  send(connection, "error", { message, duration, back: true });

/** The page calls the BFF with its cookie; the BFF forwards the call with an access token. */
const ordersThroughBff = (call: string, tone?: "warning"): Beat[] => [
  ask("browser-bff", "bff-orders", T.bff),
  work("bff", 0.3),
  ask("bff-api", call, T.backend),
  work("api", 0.4, tone ? { tone } : {}),
];

/** The orders travel back through the BFF to the page. */
const ordersBack: Beat[] = [
  answer("bff-api", "orders-200", T.backend),
  answer("browser-bff", "orders-200-bff", T.bff),
];

// ----- Chapter 1: Why OAuth ---------------------------------------------------------------------

function delegation(): Beat[] {
  return [
    work("browser", 0.3),
    ask("browser-api", "orders-no-token", T.api),
    work("api", 0.4, { tone: "warning" }),
    refuse("browser-api", "401-no-token", T.api),
    status("api", "warning", badge("no-token")),
    wait(1),
    // The four roles (the resource owner is you, at the browser).
    status("browser", "info", badge("role-client")),
    wait(0.5),
    status("accounts", "info", badge("role-as")),
    wait(0.5),
    status("api", "info", badge("role-rs")),
    wait(1.2),
  ];
}

// ----- Chapter 2: Authorization code with PKCE ---------------------------------------------------

function authorize(): Beat[] {
  return [
    work("browser", 0.5),
    status("browser", "info", badge("pkce-made")),
    ask("browser-accounts", "authorize-request", T.accounts),
    work("accounts", 0.4),
    status("accounts", "info", badge("redirect-ok")),
    wait(0.8),
    work("accounts", 0.3),
    status("accounts", "info", badge("challenge-saved")),
    wait(1.2),
  ];
}

function consent(): Beat[] {
  return [
    answer("browser-accounts", "login-page", T.accounts),
    work("browser", 0.5),
    ask("browser-accounts", "login-allow", T.accounts),
    work("accounts", 0.5),
    status("accounts", "info", badge("consent")),
    wait(1.2),
  ];
}

function callback(): Beat[] {
  return [
    answer("browser-accounts", "redirect-code", T.accounts),
    work("browser", 0.4),
    status("browser", "info", badge("state-ok")),
    wait(0.8),
    status("browser", "info", badge("code-once")),
    wait(1.2),
  ];
}

function tokenExchange(): Beat[] {
  return [
    ask("browser-accounts", "token-request", T.accounts),
    work("accounts", 0.6),
    status("accounts", "info", badge("pkce-ok")),
    answer("browser-accounts", "token-response", T.accounts),
    work("browser", 0.3),
    status("browser", "info", badge("tokens")),
    wait(1.2),
  ];
}

function callApi(): Beat[] {
  return [
    ask("browser-api", "orders-bearer", T.api),
    work("api", 0.5),
    status("api", "info", badge("scope-ok")),
    answer("browser-api", "orders-200", T.api),
    work("browser", 0.3),
    wait(1.2),
  ];
}

// ----- Chapter 3: In the browser -----------------------------------------------------------------

function whereTokensLive(): Beat[] {
  return [
    // The BFF runs the code flow (the redirects are the same as chapter 2, not drawn again).
    ask("browser-bff", "bff-login", T.bff),
    work("bff", 0.3),
    ask("bff-accounts", "bff-token-request", T.backend),
    work("accounts", 0.5),
    answer("bff-accounts", "bff-token-response", T.backend),
    work("bff", 0.3),
    status("bff", "info", badge("tokens-kept")),
    answer("browser-bff", "set-cookie", T.bff),
    status("browser", "info", badge("cookie-only")),
    wait(0.6),
    ...ordersThroughBff("bff-orders-bearer"),
    ...ordersBack,
    wait(1.2),
  ];
}

function refresh(): Beat[] {
  return [
    ...ordersThroughBff("bff-orders-bearer", "warning"),
    refuse("bff-api", "401-expired", T.backend),
    status("api", "warning", badge("expired")),
    ask("bff-accounts", "refresh-request", T.backend),
    work("accounts", 0.5),
    status("accounts", "info", badge("rotated")),
    answer("bff-accounts", "refresh-response", T.backend),
    ask("bff-api", "bff-orders-new", T.backend),
    work("api", 0.4),
    status("api", null),
    ...ordersBack,
    wait(0.5),
    status("accounts", "info", badge("max-life")),
    wait(1.2),
  ];
}

// ----- Scenarios -------------------------------------------------------------------------------

function codeWithoutVerifier(): Beat[] {
  return [
    ask("browser-attacker", "code-leaked", T.attacker),
    work("attacker", 0.3, { tone: "warning" }),
    status("attacker", "warning", badge("code-leaked")),
    ask("attacker-accounts", "stolen-code-request", T.attacker),
    work("accounts", 0.5, { tone: "error" }),
    refuse("attacker-accounts", "invalid-grant", T.attacker),
    status("accounts", "error", badge("no-verifier")),
    wait(1.2),
  ];
}

function tokenExfiltrated(): Beat[] {
  return [
    work("browser", 0.6, { tone: "error" }),
    status("browser", "error", badge("xss-read")),
    ask("browser-attacker", "exfiltrate", T.attacker),
    work("attacker", 0.3, { tone: "error" }),
    ask("attacker-api", "stolen-bearer", T.attacker),
    work("api", 0.4),
    answer("attacker-api", "orders-200", T.attacker),
    status("attacker", "error", badge("stolen-200")),
    wait(1.2),
  ];
}

// ----- The module ----------------------------------------------------------------------------

/** The whole scene: steps that light only a few parts still keep the same camera. */
const ALL = ["browser", "accounts", "bff", "api", "attacker"];

const scene = (focus: string[], beats: Beat[]) => ({ focus, frame: ALL, beats });

const AUTH = ["browser", "accounts"];
const BFF = ["browser", "bff", "accounts", "api"];

export const oauth2Module: LearningModule = {
  id: "oauth-2",
  layout,
  chapters: [{ id: "why" }, { id: "code-flow" }, { id: "in-browser" }],
  steps: [
    {
      id: "delegation",
      chapterId: "why",
      scene: scene(["browser", "accounts", "api"], delegation()),
    },
    { id: "authorize", chapterId: "code-flow", scene: scene(AUTH, authorize()) },
    { id: "consent", chapterId: "code-flow", scene: scene(AUTH, consent()) },
    { id: "callback", chapterId: "code-flow", scene: scene(AUTH, callback()) },
    { id: "token-exchange", chapterId: "code-flow", scene: scene(AUTH, tokenExchange()) },
    { id: "call-api", chapterId: "code-flow", scene: scene(["browser", "api"], callApi()) },
    { id: "where-tokens-live", chapterId: "in-browser", scene: scene(BFF, whereTokensLive()) },
    { id: "refresh", chapterId: "in-browser", scene: scene(BFF, refresh()) },
  ],
  scenarios: [
    {
      id: "stolen-code",
      branchesFromStepId: "callback",
      steps: [
        {
          id: "code-without-verifier",
          scene: scene(["browser", "attacker", "accounts"], codeWithoutVerifier()),
        },
      ],
    },
    {
      id: "xss-local-storage",
      branchesFromStepId: "where-tokens-live",
      steps: [
        {
          id: "token-exfiltrated",
          scene: scene(["browser", "attacker", "api"], tokenExfiltrated()),
        },
      ],
    },
  ],
};
