import type { Beat, FlowKind, SceneLayout } from "@/lib/scene-spec";
import { badge, send, status, wait, work } from "../beats";
import type { LearningModule } from "../types";

/**
 * Single Sign-On (SSO), one wristband for every ride: scene layout, steps and scenarios.
 * Source of truth for the content: docs/modules/single-sign-on.md (approved 2026-12-09). The text
 * lives in ./text (server only). Playback compresses time.
 *
 * Kai on the left; Orders admin (OIDC) above and the Stock app (SAML) below, in the middle; Staff
 * Login on the right, with the Staff directory behind it. Redirects travel Kai → Staff Login,
 * between the two apps. OIDC tokens come over Orders admin's own wire; the SAML assertion comes
 * through the browser. Badges stay under about 24 characters.
 */

const layout: SceneLayout = {
  components: [
    { id: "kai", kind: "client", label: "Kai’s browser", role: "Staff", position: [-7, 0, 7] },
    {
      id: "orders",
      kind: "service",
      label: "Orders admin",
      role: "OIDC app",
      position: [-4.5, 0, -2.5],
    },
    {
      id: "stock",
      kind: "service",
      label: "Stock app",
      labelPlacement: "below",
      role: "SAML app",
      position: [2.5, 0, 4.5],
    },
    {
      id: "idp",
      kind: "identity",
      label: "Staff Login",
      role: "Identity provider",
      position: [4.5, 0, -4.5],
    },
    {
      id: "directory",
      kind: "database",
      label: "Staff directory",
      role: "Who works here",
      position: [4, 0, -12],
    },
  ],
  connections: [
    { id: "kai-orders", from: "kai", to: "orders" },
    { id: "kai-stock", from: "kai", to: "stock" },
    { id: "kai-idp", from: "kai", to: "idp" },
    { id: "orders-idp", from: "orders", to: "idp" },
    { id: "stock-idp", from: "stock", to: "idp" },
    { id: "idp-directory", from: "idp", to: "directory" },
  ],
};

/** Travel time over one wire (compressed). */
const HOP = 0.45;

/** A message over one wire; `back` against the wire's direction. */
const hop = (connection: string, message: string, flow: FlowKind, back = false) =>
  send(connection, flow, { message, duration: HOP, back });

/** Orders admin (OIDC): redirect to Staff Login and back with a code, then tokens over its own wire. */
const oidcSignIn = (atStaffLogin: Beat[], authorize = "authorize", toLogin = "to-staff-login") => [
  hop("kai-orders", "open-orders", "request"),
  hop("kai-orders", toLogin, "response", true),
  hop("kai-idp", authorize, "request"),
  work("idp", 0.4),
  ...atStaffLogin,
  hop("kai-idp", "code-redirect", "response", true),
  hop("kai-orders", "code", "request"),
  hop("orders-idp", "code-for-tokens", "request"),
  hop("orders-idp", "tokens", "response", true),
  work("orders", 0.3),
];

/** Stock app (SAML): redirect with an AuthnRequest; the assertion comes back through the browser. */
const samlSignIn = (atStaffLogin: Beat[], post = "saml-post"): Beat[] => [
  hop("kai-stock", "open-stock", "request"),
  hop("kai-stock", "saml-redirect", "response", true),
  hop("kai-idp", "authn-request", "request"),
  work("idp", 0.4),
  ...atStaffLogin,
  hop("kai-idp", "saml-response", "response", true),
  hop("kai-stock", post, "request"),
  work("stock", 0.4),
];

// ----- Chapter 1: One sign-in, many apps ------------------------------------------------------------

function passwordEveryApp(): Beat[] {
  return [
    status("orders", "info", badge("own-login")),
    status("stock", "info", badge("own-login")),
    wait(0.8),
    hop("kai-orders", "sign-in-orders", "request"),
    hop("kai-orders", "signed-in", "response", true),
    hop("kai-stock", "sign-in-stock", "request"),
    hop("kai-stock", "signed-in", "response", true),
    status("kai", "info", badge("three-passwords")),
    wait(1.2),
    // Ravi left; one app never heard.
    work("stock", 0.6, { tone: "warning" }),
    status("stock", "warning", badge("ravi-still-user")),
    wait(1.8),
  ];
}

function oneFrontDesk(): Beat[] {
  return [
    ...oidcSignIn([
      hop("idp-directory", "is-kai-staff", "request"),
      work("directory", 0.3),
      status("directory", "info", badge("kai-active")),
      hop("idp-directory", "kai-active-answer", "response", true),
      status("idp", "info", badge("password-9")),
      wait(1),
      status("idp", "info", badge("idp-session-8h")),
      wait(0.6),
    ]),
    status("orders", "info", badge("orders-signed-in")),
    wait(1.8),
  ];
}

function secondApp(): Beat[] {
  return [
    ...samlSignIn([status("idp", "info", badge("session-found")), wait(0.6)]),
    status("stock", "info", badge("stock-signed-in")),
    status("kai", "info", badge("no-password")),
    wait(1.8),
  ];
}

// ----- Chapter 2: How apps trust the desk -----------------------------------------------------------

function twoLanguages(): Beat[] {
  return [
    status("idp", "info", badge("two-languages")),
    wait(1),
    ...oidcSignIn([]),
    status("orders", "info", badge("tokens-back-channel")),
    wait(1),
    ...samlSignIn([]),
    status("stock", "info", badge("assertion-via-browser")),
    wait(1.8),
  ];
}

function checkingTheProof(): Beat[] {
  return [
    hop("kai-stock", "saml-post", "request"),
    work("stock", 0.4),
    status("stock", "info", badge("sig-issuer")),
    wait(1.1),
    status("stock", "info", badge("aud-recipient")),
    wait(1.1),
    status("stock", "info", badge("time-new-id")),
    wait(1.1),
    hop("kai-stock", "stock-page", "response", true),
    wait(0.8),
    // Kai presses Back: the same form is posted again.
    hop("kai-stock", "saml-post-again", "request"),
    work("stock", 0.4, { tone: "warning" }),
    status("stock", "warning", badge("id-seen")),
    wait(1),
    hop("kai-stock", "saml-redirect", "response", true),
    hop("kai-idp", "authn-request", "request"),
    work("idp", 0.3),
    hop("kai-idp", "saml-response", "response", true),
    hop("kai-stock", "saml-post-new", "request"),
    work("stock", 0.3),
    status("kai", "info", badge("signed-in-again")),
    wait(1.8),
  ];
}

function threeClocks(): Beat[] {
  return [
    work("orders", 0.5),
    status("orders", "info", badge("orders-ended-10")),
    wait(1),
    ...oidcSignIn([status("idp", "info", badge("session-found"))]),
    status("kai", "info", badge("same-page")),
    wait(1.2),
    // A sensitive action asks for a fresh sign-in.
    hop("kai-orders", "pay-out", "request"),
    work("orders", 0.3),
    hop("kai-orders", "to-staff-login-fresh", "response", true),
    hop("kai-idp", "authorize-fresh", "request"),
    work("idp", 0.4),
    status("idp", "info", badge("fresh-asked")),
    wait(1),
    status("idp", "info", badge("password-1006")),
    wait(0.6),
    hop("kai-idp", "code-redirect", "response", true),
    hop("kai-orders", "code", "request"),
    hop("orders-idp", "code-for-tokens", "request"),
    hop("orders-idp", "tokens-fresh", "response", true),
    work("orders", 0.4),
    status("orders", "info", badge("auth-time-ok")),
    hop("kai-orders", "paid-out", "response", true),
    wait(1.6),
  ];
}

// ----- Chapter 3: Leaving, and the risks ------------------------------------------------------------

function signOutEverywhere(): Beat[] {
  return [
    hop("kai-orders", "sign-out", "request"),
    work("orders", 0.3),
    status("orders", "info", badge("session-ended")),
    hop("kai-orders", "to-end-session", "response", true),
    hop("kai-idp", "end-session", "request"),
    work("idp", 0.4),
    status("idp", "info", badge("session-ended")),
    wait(0.6),
    // Staff Login tells the other app.
    hop("stock-idp", "logout-request", "request", true),
    work("stock", 0.3),
    status("stock", "info", badge("logout-ok")),
    hop("stock-idp", "logout-response", "response"),
    work("idp", 0.3),
    status("idp", "info", badge("two-of-two")),
    hop("kai-idp", "signed-out-page", "response", true),
    status("kai", "info", badge("signed-out-everywhere")),
    wait(1.8),
  ];
}

function oneKey(): Beat[] {
  return [
    work("idp", 0.6, { tone: "warning" }),
    status("idp", "warning", badge("one-sign-in-all")),
    wait(1.6),
    work("idp", 0.5),
    status("idp", "info", badge("password-passkey")),
    wait(1.6),
    // Staff Login is down.
    work("idp", 0.6, { tone: "error" }),
    status("idp", "error", badge("down-20")),
    wait(0.8),
    hop("kai-stock", "stock-click", "request"),
    work("stock", 0.3),
    status("stock", "info", badge("still-works")),
    hop("kai-stock", "stock-page", "response", true),
    wait(0.6),
    hop("kai-orders", "open-orders", "request"),
    hop("kai-orders", "to-staff-login", "response", true),
    hop("kai-idp", "authorize", "error"),
    work("orders", 0.3, { tone: "warning" }),
    status("orders", "warning", badge("new-sign-in-cant")),
    wait(1.8),
  ];
}

// ----- Scenarios -------------------------------------------------------------------------------

function madeForPayroll(): Beat[] {
  return [
    work("directory", 0.4),
    status("directory", "info", badge("kai-no-stock")),
    wait(0.8),
    status("kai", "info", badge("payroll-assertion")),
    wait(0.6),
    hop("kai-stock", "payroll-post", "request"),
    work("stock", 0.4, { tone: "warning" }),
    status("stock", "warning", badge("signature-only")),
    wait(1),
    work("stock", 0.4, { tone: "error" }),
    status("stock", "error", badge("in-with-payroll")),
    hop("kai-stock", "stock-page", "error", true),
    wait(2),
    // The Stock app adds the missing checks.
    status("kai", null),
    hop("kai-stock", "payroll-post", "request"),
    work("stock", 0.5, { tone: "warning" }),
    status("stock", "warning", badge("audience-payroll-no")),
    hop("kai-stock", "forbidden", "response", true),
    status("kai", "warning", badge("not-for-this-app")),
    wait(1.8),
  ];
}

function lastDay(): Beat[] {
  return [
    work("directory", 0.5),
    status("directory", "info", badge("kai-disabled")),
    hop("idp-directory", "account-disabled", "request", true),
    work("idp", 0.3, { tone: "warning" }),
    status("idp", "warning", badge("kai-cant-sign-in")),
    wait(1),
    status("stock", "info", badge("nine-hours-left")),
    wait(1),
    hop("kai-stock", "change-count", "request"),
    work("stock", 0.4, { tone: "error" }),
    status("stock", "error", badge("leaver-changed")),
    hop("kai-stock", "count-saved", "error", true),
    wait(2),
    // Staff Login now tells the apps when someone leaves.
    hop("stock-idp", "scim-deactivate", "request", true),
    work("stock", 0.4),
    status("stock", "info", badge("kai-deactivated")),
    hop("stock-idp", "scim-ok", "response"),
    wait(0.6),
    hop("kai-stock", "change-count", "request"),
    hop("kai-stock", "unauthorized", "response", true),
    status("kai", "warning", badge("signed-out-401")),
    wait(1.8),
  ];
}

// ----- The module ----------------------------------------------------------------------------

const ALL = layout.components.map((c) => c.id);

/** The same camera in every step: all five parts. */
const scene = (focus: string[], beats: Beat[]) => ({ focus, frame: ALL, beats });

const APPS = ["kai", "orders", "stock", "idp"];
const ORDERS = ["kai", "orders", "idp"];
const STOCK = ["kai", "stock", "idp"];
const LEAVER = ["kai", "stock", "idp", "directory"];

export const singleSignOnModule: LearningModule = {
  id: "single-sign-on",
  layout,
  chapters: [{ id: "many-apps" }, { id: "trust" }, { id: "leaving" }],
  steps: [
    {
      id: "password-every-app",
      chapterId: "many-apps",
      scene: scene(["kai", "orders", "stock"], passwordEveryApp()),
    },
    {
      id: "one-front-desk",
      chapterId: "many-apps",
      scene: scene(["kai", "orders", "idp", "directory"], oneFrontDesk()),
    },
    { id: "second-app", chapterId: "many-apps", scene: scene(STOCK, secondApp()) },
    { id: "two-languages", chapterId: "trust", scene: scene(APPS, twoLanguages()) },
    { id: "checking-the-proof", chapterId: "trust", scene: scene(STOCK, checkingTheProof()) },
    { id: "three-clocks", chapterId: "trust", scene: scene(ORDERS, threeClocks()) },
    { id: "sign-out-everywhere", chapterId: "leaving", scene: scene(APPS, signOutEverywhere()) },
    { id: "one-key", chapterId: "leaving", scene: scene(APPS, oneKey()) },
  ],
  scenarios: [
    {
      id: "another-ride",
      branchesFromStepId: "checking-the-proof",
      steps: [{ id: "made-for-payroll", scene: scene(LEAVER, madeForPayroll()) }],
    },
    {
      id: "leavers-tab",
      branchesFromStepId: "sign-out-everywhere",
      steps: [{ id: "last-day", scene: scene(LEAVER, lastDay()) }],
    },
  ],
};
