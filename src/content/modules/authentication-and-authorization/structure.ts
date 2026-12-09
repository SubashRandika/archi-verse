import type { Beat, FlowKind, SceneLayout } from "@/lib/scene-spec";
import { badge, send, status, wait, work } from "../beats";
import type { LearningModule } from "../types";

/**
 * Authentication and Authorization, two guards at a castle: scene layout, steps and scenarios.
 * Source of truth for the content: docs/modules/authentication-and-authorization.md (approved
 * 2026-12-08). The text lives in ./text (server only). Playback compresses time.
 *
 * Two lanes lead away from Ana's browser. The upper one (the sign-in service and the users
 * database) answers "Who are you?", the lower one (the shop's API and the rule book) "May you?".
 * The attacker stands above, next to the upper lane. Badges stay under about 24 characters.
 */

const layout: SceneLayout = {
  components: [
    {
      id: "browser",
      kind: "client",
      label: "Ana’s browser",
      role: "Browser",
      position: [-5.5, 0, 5.5],
    },
    {
      id: "signin",
      kind: "identity",
      label: "Sign-in service",
      role: "Who are you?",
      position: [-3.5, 0, -2.5],
    },
    {
      id: "users",
      kind: "database",
      label: "Users DB",
      role: "Accounts",
      position: [1.5, 0, -7.5],
    },
    { id: "api", kind: "service", label: "Shop API", role: "Service", position: [2.5, 0, 3.5] },
    {
      id: "rules",
      kind: "document",
      label: "Rule book",
      role: "May you?",
      position: [7.5, 0, -1.5],
    },
    {
      id: "attacker",
      kind: "service",
      label: "Attacker",
      role: "Outside",
      position: [-4.5, 0, -8.5],
    },
  ],
  connections: [
    { id: "browser-signin", from: "browser", to: "signin" },
    { id: "signin-users", from: "signin", to: "users" },
    { id: "browser-api", from: "browser", to: "api" },
    { id: "api-rules", from: "api", to: "rules" },
    { id: "attacker-signin", from: "attacker", to: "signin", hidden: true },
    { id: "attacker-users", from: "attacker", to: "users", hidden: true },
  ],
};

/** Travel time over one wire (compressed). */
const HOP = 0.45;

/** A message over one wire; `back` against the wire's direction. */
const hop = (connection: string, message: string, flow: FlowKind, back = false) =>
  send(connection, flow, { message, duration: HOP, back });

/** Ana signs in: the sign-in service looks up her account, and gives her a pass. */
const signsIn = (): Beat[] => [
  hop("browser-signin", "sign-in", "request"),
  hop("signin-users", "lookup", "request"),
  hop("signin-users", "found", "response", true),
  work("signin", 0.3),
  status("signin", "info", badge("its-ana")),
  wait(0.8),
  hop("browser-signin", "pass", "response", true),
];

/** The API asks the rule book; `shown` is the rule book's badge, if it gets a new one. */
const consults = (question: string, answer: "yes" | "no", shown?: string): Beat[] => [
  hop("api-rules", question, "request"),
  work("rules", 0.3),
  ...(shown ? [status("rules", "info", badge(shown))] : []),
  hop("api-rules", answer, "response", true),
];

/** Ana asks for something that isn't allowed, and the rule book says so. */
const isRefused = (request: string, question: string, shown?: string): Beat[] => [
  hop("browser-api", request, "request"),
  ...consults(question, "no", shown),
  hop("browser-api", "forbidden", "response", true),
  status("browser", "warning", badge("not-allowed")),
  wait(1.6),
];

/** Nobody checks, and the API just does it. */
const slipsThrough = (request: string, shown: string): Beat[] => [
  hop("browser-api", request, "error"),
  work("api", 0.4, { tone: "error" }),
  status("api", "error", badge(shown)),
  hop("browser-api", "price-set", "error", true),
  wait(2),
];

// ----- Chapter 1: Who are you? -----------------------------------------------------------------------

function twoGuards(): Beat[] {
  return [
    ...signsIn(),
    status("browser", "info", badge("has-pass")),
    wait(1),
    hop("browser-api", "get-orders", "request"),
    ...consults("may-orders", "yes", "own-yes"),
    hop("browser-api", "orders", "response", true),
    wait(1.4),
    ...isRefused("set-price", "may-price", "prices-no"),
  ];
}

function notWrittenDown(): Beat[] {
  return [
    status("users", "warning", badge("plain")),
    wait(1.2),
    hop("attacker-users", "copy-plain", "error", true),
    status("attacker", "error", badge("knows-all")),
    wait(2),
    // Hashed.
    work("users", 0.8),
    status("users", "info", badge("hashed")),
    status("attacker", null),
    wait(1.2),
    hop("attacker-users", "copy-hashed", "error", true),
    status("attacker", "info", badge("must-guess")),
    wait(1.6),
  ];
}

function guessingGame(): Beat[] {
  const wrongGuess: Beat[] = [
    hop("attacker-signin", "guess-wrong", "error"),
    status("signin", "warning", badge("wrong")),
    hop("attacker-signin", "refused", "error", true),
    wait(0.5),
  ];
  return [
    ...wrongGuess,
    ...wrongGuess,
    hop("attacker-signin", "guess-right", "error"),
    status("signin", null),
    work("signin", 0.3, { tone: "error" }),
    hop("attacker-signin", "pass", "error", true),
    status("attacker", "error", badge("im-ana")),
    wait(2),
    // A limit, and a new password.
    work("signin", 0.6),
    status("signin", "info", badge("limit")),
    status("attacker", null),
    wait(1),
    hop("attacker-signin", "guess-wrong", "request"),
    hop("attacker-signin", "too-many", "response", true),
    status("attacker", "info", badge("has-to-wait")),
    wait(1.6),
  ];
}

// ----- Chapter 2: May you come in? -------------------------------------------------------------------

function guardAtEveryDoor(): Beat[] {
  return [
    status("browser", "info", badge("hidden")),
    wait(1),
    ...slipsThrough("set-price", "lamp-1"),
    // With a check.
    work("api", 0.6),
    status("api", null),
    status("rules", "info", badge("helpers-only")),
    wait(0.8),
    ...isRefused("set-price", "may-price"),
  ];
}

function shutUnlessOpened(): Beat[] {
  return [
    hop("browser-api", "get-sales", "request"),
    hop("api-rules", "may-sales", "request"),
    work("rules", 0.3, { tone: "error" }),
    status("rules", "error", badge("not-forbidden")),
    wait(0.6),
    hop("api-rules", "yes", "error", true),
    hop("browser-api", "sales", "error", true),
    status("browser", "error", badge("all-sales")),
    wait(2),
    // The book now lists what's allowed.
    work("rules", 0.6),
    status("rules", "info", badge("no-rule")),
    status("browser", null),
    wait(1),
    ...isRefused("get-sales", "may-sales"),
  ];
}

function ruleBook(): Beat[] {
  return [
    hop("browser-api", "cancel-1042", "request"),
    status("api", "info", badge("ask-1042")),
    wait(0.8),
    ...consults("may-1042", "yes", "her-own"),
    work("api", 0.3),
    hop("browser-api", "cancelled", "response", true),
    status("browser", "info", badge("cancelled")),
    wait(1.6),
    // Ben's order.
    status("rules", null),
    status("browser", null),
    hop("browser-api", "cancel-1043", "request"),
    status("api", "info", badge("ask-1043")),
    wait(0.8),
    ...consults("may-1043", "no", "bens"),
    hop("browser-api", "forbidden", "response", true),
    status("browser", "warning", badge("not-allowed")),
    wait(1.6),
  ];
}

// ----- Chapter 3: Things change ----------------------------------------------------------------------

function christmasIsOver(): Beat[] {
  return [
    status("browser", "info", badge("pass-helper")),
    wait(1),
    work("rules", 0.5),
    status("rules", "info", badge("now-customer")),
    wait(1.2),
    ...slipsThrough("set-price", "pass-says"),
    // The API looks it up.
    work("api", 0.6),
    status("api", "info", badge("looks-up")),
    wait(0.8),
    ...isRefused("set-price", "may-price"),
  ];
}

function askAgain(): Beat[] {
  return [
    // Somebody else sits at Ana's laptop.
    hop("browser-api", "set-email", "request"),
    work("api", 0.3),
    status("api", "info", badge("who-really")),
    hop("browser-api", "sign-in-again", "response", true),
    wait(1),
    hop("browser-signin", "wrong-password", "request"),
    work("signin", 0.3, { tone: "warning" }),
    status("signin", "warning", badge("wrong")),
    hop("browser-signin", "refused", "response", true),
    wait(2),
    // Ana is back.
    status("signin", null),
    ...signsIn(),
    wait(0.4),
    hop("browser-api", "set-email", "request"),
    work("api", 0.3),
    status("api", "info", badge("email-changed")),
    hop("browser-api", "email-set", "response", true),
    wait(1.6),
  ];
}

// ----- Scenarios -------------------------------------------------------------------------------

function theOtherWayIn(): Beat[] {
  return [
    hop("attacker-signin", "forgot", "error"),
    status("signin", "warning", badge("first-pet")),
    hop("attacker-signin", "pet-question", "error", true),
    wait(1),
    hop("attacker-signin", "pet-answer", "error"),
    work("signin", 0.3, { tone: "error" }),
    status("attacker", "error", badge("new-password")),
    wait(2),
    // A link to Ana instead.
    work("signin", 0.6),
    status("signin", null),
    status("attacker", null),
    wait(0.6),
    hop("attacker-signin", "forgot", "request"),
    hop("browser-signin", "reset-link", "response", true),
    status("browser", "info", badge("link-once")),
    wait(0.6),
    hop("attacker-signin", "same-answer", "response", true),
    status("attacker", "info", badge("no-link")),
    wait(1.6),
  ];
}

function twoDoors(): Beat[] {
  return [
    hop("browser-api", "get-page", "request"),
    ...consults("may-price", "no"),
    status("api", "info", badge("page-guarded")),
    hop("browser-api", "forbidden", "response", true),
    status("browser", "warning", badge("not-allowed")),
    wait(1.6),
    // The Server Action behind it.
    status("browser", null),
    ...slipsThrough("call-action", "no-guard"),
    // Checked there as well.
    work("api", 0.6),
    status("api", "info", badge("checks-too")),
    wait(0.8),
    ...isRefused("call-action", "may-price"),
  ];
}

// ----- The module ----------------------------------------------------------------------------

/**
 * The same camera in every step. These three outermost parts enclose the others on the screen; a
 * box around all six would reach into empty corners, and push the scene out of the middle.
 */
const FRAME = ["browser", "users", "attacker"];

const scene = (focus: string[], beats: Beat[]) => ({ focus, frame: FRAME, beats });

const WHO = ["browser", "signin", "users"];
const MAY = ["browser", "api", "rules"];

export const authenticationAndAuthorizationModule: LearningModule = {
  id: "authentication-and-authorization",
  layout,
  chapters: [{ id: "who" }, { id: "may" }, { id: "change" }],
  steps: [
    { id: "two-guards", chapterId: "who", scene: scene([...WHO, "api", "rules"], twoGuards()) },
    {
      id: "not-written-down",
      chapterId: "who",
      scene: scene(["users", "attacker"], notWrittenDown()),
    },
    { id: "guessing-game", chapterId: "who", scene: scene(["signin", "attacker"], guessingGame()) },
    { id: "every-door", chapterId: "may", scene: scene(MAY, guardAtEveryDoor()) },
    { id: "shut-unless-opened", chapterId: "may", scene: scene(MAY, shutUnlessOpened()) },
    { id: "rule-book", chapterId: "may", scene: scene(MAY, ruleBook()) },
    { id: "christmas-is-over", chapterId: "change", scene: scene(MAY, christmasIsOver()) },
    { id: "ask-again", chapterId: "change", scene: scene([...WHO, "api"], askAgain()) },
  ],
  scenarios: [
    {
      id: "forgot-the-word",
      branchesFromStepId: "guessing-game",
      steps: [
        {
          id: "other-way-in",
          scene: scene(["browser", "signin", "attacker"], theOtherWayIn()),
        },
      ],
    },
    {
      id: "side-door",
      branchesFromStepId: "every-door",
      steps: [{ id: "two-doors", scene: scene(MAY, twoDoors()) }],
    },
  ],
};
