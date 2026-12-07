import type { Beat, SceneLayout } from "@/lib/scene-spec";
import { badge, send, signal, status, wait, work } from "../beats";
import type { LearningModule } from "../types";

/**
 * Session and cookie authentication, the server remembers you: scene layout, steps and scenarios.
 * Source of truth for the content: docs/modules/session-and-cookie-authentication.md (approved
 * 2026-12-07). The text lives in ./text (server only). Playback compresses time.
 *
 * Ana's browser is on the left, two copies of the shop's server in the middle, the Users DB and
 * the shared session store on the right. The attacker (in front) is wired only in the scenarios.
 */

const layout: SceneLayout = {
  components: [
    {
      id: "browser",
      kind: "client",
      label: "Ana’s browser",
      role: "Browser",
      position: [-7, 0, 5],
    },
    {
      id: "server-a",
      kind: "service",
      label: "Shop server A",
      role: "Web server",
      position: [-3.5, 0, -2.5],
    },
    {
      id: "server-b",
      kind: "service",
      label: "Shop server B",
      role: "Web server",
      position: [3, 0, 4],
      labelPlacement: "below",
    },
    {
      id: "store",
      kind: "cache",
      label: "Session store",
      role: "Shared sessions",
      position: [6, 0, -4],
    },
    {
      id: "users",
      kind: "database",
      label: "Users DB",
      role: "Accounts",
      position: [-0.5, 0, -10.5],
    },
    {
      id: "attacker",
      kind: "service",
      label: "Attacker",
      role: "Attacker",
      position: [0, 0, 12],
      labelPlacement: "below",
    },
  ],
  connections: [
    { id: "browser-a", from: "browser", to: "server-a" },
    { id: "a-store", from: "server-a", to: "store" },
    { id: "a-users", from: "server-a", to: "users" },
    { id: "browser-b", from: "browser", to: "server-b" },
    { id: "b-store", from: "server-b", to: "store" },
    // Only the scenarios.
    { id: "attacker-browser", from: "attacker", to: "browser", hidden: true },
    { id: "attacker-b", from: "attacker", to: "server-b", hidden: true },
  ],
};

/** Travel times, one way (compressed). */
const T = { server: 0.6, store: 0.5, users: 0.45, attacker: 0.6 } as const;

const ask = (connection: string, message: string, duration: number) =>
  send(connection, "request", { message, duration });
const answer = (connection: string, message: string, duration: number) =>
  send(connection, "response", { message, duration, back: true });
const refuse = (connection: string, message: string, duration: number) =>
  send(connection, "error", { message, duration, back: true });

/** Server A finds the account and checks the password. */
const checkPassword: Beat[] = [
  ask("a-users", "find-user", T.users),
  work("users", 0.3),
  answer("a-users", "user-row", T.users),
];

/** A server asks the store whose session this is, and gets an answer. */
const lookUp = (
  wire: "a-store" | "b-store",
  found = "session-row",
  id = "find-session",
): Beat[] => [ask(wire, id, T.store), work("store", 0.3), answer(wire, found, T.store)];

// ----- Chapter 1: Remembering you ------------------------------------------------------------------

function forgets(): Beat[] {
  const visit = (badgeId: string): Beat[] => [
    ask("browser-a", "cart-request", T.server),
    work("server-a", 0.4, { tone: "warning" }),
    status("server-a", "warning", badge(badgeId)),
    wait(0.8),
    refuse("browser-a", "please-sign-in", T.server),
    wait(0.8),
  ];
  return [...visit("who"), ...visit("who-again"), wait(0.4)];
}

function signingIn(): Beat[] {
  return [
    ask("browser-a", "login", T.server),
    ...checkPassword,
    status("server-a", "info", badge("password")),
    wait(0.6),
    ask("a-store", "save-session", T.store),
    work("store", 0.3),
    status("store", "info", badge("saved")),
    wait(0.6),
    answer("browser-a", "login-ok", T.server),
    status("browser", "info", badge("cookie")),
    wait(1.4),
  ];
}

function comesAlong(): Beat[] {
  return [
    status("browser", "info", badge("by-itself")),
    wait(0.8),
    ask("browser-a", "orders-cookie", T.server),
    ...lookUp("a-store"),
    status("server-a", "info", badge("found")),
    wait(0.6),
    answer("browser-a", "orders-200", T.server),
    wait(1.2),
  ];
}

// ----- Chapter 2: Where sessions live --------------------------------------------------------------

function oneStore(): Beat[] {
  return [
    // The session is in server A's own memory…
    status("server-a", "info", badge("only-here")),
    wait(1),
    ask("browser-b", "orders-cookie", T.server),
    work("server-b", 0.4, { tone: "warning" }),
    status("server-b", "warning", badge("unknown")),
    wait(0.8),
    refuse("browser-b", "please-sign-in", T.server),
    wait(1.2),
    // …and now it's in a store both servers share.
    status("server-b", null),
    status("server-a", null),
    ask("a-store", "save-session", T.store),
    work("store", 0.3),
    wait(0.4),
    ask("browser-b", "orders-cookie", T.server),
    ...lookUp("b-store"),
    status("server-b", "info", badge("found")),
    wait(0.4),
    answer("browser-b", "orders-200", T.server),
    wait(1.2),
  ];
}

function insideCookie(): Beat[] {
  return [
    ask("browser-a", "login", T.server),
    work("server-a", 0.4),
    status("server-a", "info", badge("signed")),
    wait(0.6),
    answer("browser-a", "signed-cookie", T.server),
    wait(0.8),
    ask("browser-b", "orders-signed", T.server),
    work("server-b", 0.4),
    status("server-b", "info", badge("signature")),
    wait(0.6),
    answer("browser-b", "orders-200", T.server),
    wait(0.8),
    work("store", 0.4, { tone: "warning" }),
    status("store", "warning", badge("nothing")),
    wait(1.4),
  ];
}

function sessionOrToken(): Beat[] {
  return [
    // With a session: look it up.
    ask("browser-a", "orders-cookie", T.server),
    ...lookUp("a-store"),
    status("server-a", "info", badge("looked-up")),
    answer("browser-a", "orders-200", T.server),
    wait(0.4),
    status("store", "info", badge("can-cancel")),
    wait(1.2),
    // With a token: check it on the spot.
    ask("browser-b", "orders-token", T.server),
    work("server-b", 0.5),
    status("server-b", "info", badge("token")),
    answer("browser-b", "orders-200", T.server),
    wait(1.4),
  ];
}

// ----- Chapter 3: Keeping sessions safe ------------------------------------------------------------

function newNumber(): Beat[] {
  return [
    status("browser", "info", badge("guest")),
    wait(1),
    ask("browser-a", "login-guest", T.server),
    ...checkPassword,
    ask("a-store", "renew-session", T.store),
    work("store", 0.3),
    status("store", "info", badge("renewed")),
    wait(1),
    answer("browser-a", "login-ok", T.server),
    status("browser", "info", badge("cookie")),
    wait(1.4),
  ];
}

function ending(): Beat[] {
  return [
    status("store", "info", badge("limits")),
    wait(1.6),
    ask("browser-a", "logout", T.server),
    ask("a-store", "delete-session", T.store),
    work("store", 0.3),
    status("store", "info", badge("deleted")),
    wait(0.4),
    answer("browser-a", "logout-ok", T.server),
    status("browser", "info", badge("signed-out")),
    wait(1.2),
    // The old number comes back, and means nothing.
    ask("browser-a", "orders-old", T.server),
    ...lookUp("a-store", "no-session"),
    status("server-a", "info", badge("unknown")),
    refuse("browser-a", "please-sign-in", T.server),
    wait(1.4),
  ];
}

// ----- Scenarios -------------------------------------------------------------------------------

function plantedId(): Beat[] {
  return [
    // The attacker gets a number of their own…
    ask("attacker-b", "home-request", T.attacker),
    signal("b-store", T.store),
    answer("attacker-b", "guest-cookie", T.attacker),
    status("attacker", "warning", badge("guest")),
    wait(0.8),
    // …plants it…
    send("attacker-browser", "error", { message: "planted-link", duration: T.attacker }),
    wait(0.6),
    ask("browser-a", "login-planted", T.server),
    ...checkPassword,
    ask("a-store", "keep-id", T.store),
    work("store", 0.3, { tone: "error" }),
    status("store", "error", badge("became-ana")),
    answer("browser-a", "login-kept", T.server),
    wait(0.8),
    // …and uses it.
    ask("attacker-b", "orders-planted", T.attacker),
    ...lookUp("b-store", "session-row", "find-planted"),
    status("server-b", "error", badge("planted-works")),
    answer("attacker-b", "orders-200", T.attacker),
    wait(1.4),
  ];
}

function onlyCookie(): Beat[] {
  return [
    send("attacker-browser", "error", { message: "copied", duration: T.attacker, back: true }),
    status("attacker", "warning", badge("copied")),
    wait(1),
    // This version of the shop clears the cookie, and nothing else.
    ask("browser-a", "logout", T.server),
    work("server-a", 0.4),
    answer("browser-a", "logout-ok", T.server),
    status("browser", "info", badge("signed-out")),
    wait(0.8),
    work("store", 0.4, { tone: "warning" }),
    status("store", "warning", badge("still-ana")),
    wait(1),
    ask("attacker-b", "orders-copied", T.attacker),
    ...lookUp("b-store"),
    status("server-b", "error", badge("copy-works")),
    answer("attacker-b", "orders-200", T.attacker),
    wait(1.4),
  ];
}

// ----- The module ----------------------------------------------------------------------------

/** The whole scene: steps that light only a few parts still keep the same camera. */
const ALL = layout.components.map((component) => component.id);

const scene = (focus: string[], beats: Beat[]) => ({ focus, frame: ALL, beats });

const ONE_SERVER = ["browser", "server-a", "store"];
const TWO_SERVERS = [...ONE_SERVER, "server-b"];
const SIGN_IN = [...ONE_SERVER, "users"];

export const sessionAndCookieAuthenticationModule: LearningModule = {
  id: "session-and-cookie-authentication",
  layout,
  chapters: [{ id: "remembering" }, { id: "where" }, { id: "safe" }],
  steps: [
    { id: "forgets", chapterId: "remembering", scene: scene(["browser", "server-a"], forgets()) },
    { id: "signing-in", chapterId: "remembering", scene: scene(SIGN_IN, signingIn()) },
    { id: "comes-along", chapterId: "remembering", scene: scene(ONE_SERVER, comesAlong()) },
    { id: "one-store", chapterId: "where", scene: scene(TWO_SERVERS, oneStore()) },
    { id: "inside-cookie", chapterId: "where", scene: scene(TWO_SERVERS, insideCookie()) },
    { id: "session-or-token", chapterId: "where", scene: scene(TWO_SERVERS, sessionOrToken()) },
    { id: "new-number", chapterId: "safe", scene: scene(SIGN_IN, newNumber()) },
    { id: "ending", chapterId: "safe", scene: scene(ONE_SERVER, ending()) },
  ],
  scenarios: [
    {
      id: "planted-session-id",
      branchesFromStepId: "new-number",
      steps: [{ id: "attackers-number", scene: scene(ALL, plantedId()) }],
    },
    {
      id: "only-the-cookie",
      branchesFromStepId: "ending",
      steps: [{ id: "browser-only", scene: scene([...TWO_SERVERS, "attacker"], onlyCookie()) }],
    },
  ],
};
