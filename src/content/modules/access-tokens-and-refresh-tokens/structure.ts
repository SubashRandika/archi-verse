import type { Beat, SceneLayout } from "@/lib/scene-spec";
import { badge, burst, send, signal, status, wait, work } from "../beats";
import type { LearningModule } from "../types";

/**
 * Access tokens and refresh tokens, two tokens with two jobs: scene layout, steps and scenarios.
 * Source of truth for the content: docs/modules/access-tokens-and-refresh-tokens.md (approved
 * 2026-12-07). The text lives in ./text (server only). Playback compresses time.
 *
 * Ana's two browser tabs are on the left, Shop Accounts in the middle with its token records on
 * the right, the Orders API back right. Tab 2 and the attacker (in front) are wired only in the
 * steps that use them.
 */

const layout: SceneLayout = {
  components: [
    {
      id: "tab-one",
      kind: "client",
      label: "Tab 1",
      role: "Price Tracker in Ana’s browser",
      position: [-8.5, 0, 2.5],
    },
    {
      id: "tab-two",
      kind: "client",
      label: "Tab 2",
      role: "Price Tracker in the same browser",
      position: [-1, 0, 10],
      labelPlacement: "below",
    },
    {
      id: "accounts",
      kind: "identity",
      label: "Shop Accounts",
      role: "Authorization server",
      position: [1, 0, 2],
    },
    {
      id: "records",
      kind: "database",
      label: "Token records",
      role: "Issued refresh tokens",
      position: [6.5, 0, -3.5],
    },
    {
      id: "api",
      kind: "service",
      label: "Orders API",
      role: "Resource server",
      position: [-0.5, 0, -9.5],
    },
    {
      id: "attacker",
      kind: "service",
      label: "Attacker",
      role: "Attacker",
      position: [6.5, 0, 7.5],
      labelPlacement: "below",
    },
  ],
  connections: [
    { id: "one-accounts", from: "tab-one", to: "accounts" },
    { id: "one-api", from: "tab-one", to: "api" },
    { id: "accounts-records", from: "accounts", to: "records" },
    // Only the scenario "Signed out by mistake": in step 5, Tab 2 needs no call.
    { id: "two-accounts", from: "tab-two", to: "accounts", hidden: true },
    // The theft steps.
    { id: "one-attacker", from: "tab-one", to: "attacker", hidden: true },
    { id: "attacker-accounts", from: "attacker", to: "accounts", hidden: true },
  ],
};

/** Travel times, one way (compressed). */
const T = { accounts: 0.55, api: 0.65, records: 0.4, attacker: 0.55 } as const;

const ask = (connection: string, message: string, duration: number) =>
  send(connection, "request", { message, duration });
const answer = (connection: string, message: string, duration: number) =>
  send(connection, "response", { message, duration, back: true });
const refuse = (connection: string, message: string, duration: number) =>
  send(connection, "error", { message, duration, back: true });

/** Tab 1 swaps a refresh token for new tokens; Shop Accounts checks its records on the way. */
const refresh = (request: string, response: string): Beat[] => [
  ask("one-accounts", request, T.accounts),
  signal("accounts-records", T.records),
  answer("one-accounts", response, T.accounts),
];

/** Tab 1 calls the Orders API, and it works. */
const callApi = (request: string): Beat[] => [
  ask("one-api", request, T.api),
  work("api", 0.3),
  answer("one-api", "orders-200", T.api),
];

// ----- Chapter 1: Two tokens, two jobs -------------------------------------------------------------

function whyTwo(): Beat[] {
  return [
    status("tab-one", "info", badge("pair")),
    wait(0.8),
    ask("one-api", "orders-call", T.api),
    work("api", 0.3),
    status("api", "info", badge("gets-access")),
    answer("one-api", "orders-200", T.api),
    wait(0.8),
    ask("one-accounts", "refresh-request", T.accounts),
    status("accounts", "info", badge("gets-refresh")),
    ask("accounts-records", "find-token", T.records),
    work("records", 0.3),
    status("records", "info", badge("active")),
    answer("accounts-records", "token-row", T.records),
    answer("one-accounts", "new-tokens", T.accounts),
    wait(1.2),
  ];
}

function lifetimes(): Beat[] {
  return [
    // A long-lived access token: a thief can use it all day.
    status("api", "warning", badge("access-long")),
    wait(0.8),
    work("attacker", 0.6, { tone: "error" }),
    status("attacker", "error", badge("stolen-long")),
    wait(1.6),
    // A short-lived one: worth much less, but refreshed often.
    status("api", "info", badge("access-short")),
    wait(0.6),
    work("attacker", 0.5, { tone: "warning" }),
    status("attacker", "warning", badge("stolen-short")),
    wait(0.8),
    ...Array.from({ length: 3 }, () => signal("one-accounts", 0.35)),
    status("accounts", "info", badge("refreshes")),
    wait(1.4),
  ];
}

// ----- Chapter 2: Refreshing well ------------------------------------------------------------------

function inTime(): Beat[] {
  return [
    // Early: the next call just works.
    status("tab-one", "info", badge("early")),
    wait(0.6),
    ...refresh("refresh-request", "new-tokens"),
    ...callApi("orders-call-2"),
    wait(0.6),
    // Refused anyway: refresh, and retry once.
    status("tab-one", null),
    ask("one-api", "orders-call-2", T.api),
    work("api", 0.3, { tone: "warning" }),
    refuse("one-api", "401-refused", T.api),
    status("tab-one", "warning", badge("refused")),
    wait(0.8),
    ...refresh("refresh-2", "tokens-3"),
    status("tab-one", "info", badge("retry")),
    ...callApi("orders-call-3"),
    wait(1.2),
  ];
}

/** Five packets at once along Tab 1's wire to the API, waiting for the last to arrive. */
const five = (message: string, reply?: "response" | "error"): Beat[] => [
  ...burst({
    connection: "one-api",
    flow: reply ?? "request",
    count: 5,
    every: 0.14,
    travel: T.api,
    message,
    back: reply !== undefined,
  }),
  wait(T.api),
];

function oneRefresh(): Beat[] {
  return [
    ...five("orders-call"),
    work("api", 0.3, { tone: "warning" }),
    ...five("401-refused", "error"),
    status("tab-one", "warning", badge("five-401")),
    wait(0.8),
    status("tab-one", "info", badge("one-refresh")),
    wait(0.4),
    ...refresh("refresh-request", "new-tokens"),
    ...five("orders-call-2"),
    work("api", 0.3),
    ...five("orders-200", "response"),
    status("tab-one", "info", badge("five-200")),
    wait(1.2),
  ];
}

function twoTabs(): Beat[] {
  return [
    work("tab-one", 0.4),
    status("tab-one", "info", badge("has-lock")),
    work("tab-two", 0.4, { tone: "warning" }),
    status("tab-two", "warning", badge("waiting")),
    wait(0.8),
    ...refresh("refresh-request", "new-tokens"),
    status("tab-one", "info", badge("saved")),
    wait(1),
    work("tab-two", 0.5),
    status("tab-two", "info", badge("already-fresh")),
    wait(1.4),
  ];
}

// ----- Chapter 3: Keeping them safe ----------------------------------------------------------------

/** Shop Accounts cancels every refresh token from this sign-in. */
const cancelChain: Beat[] = [
  ask("accounts-records", "cancel-chain", T.records),
  work("records", 0.3, { tone: "error" }),
  status("records", "error", badge("cancelled")),
];

function catching(): Beat[] {
  return [
    send("one-attacker", "error", { message: "copied", duration: T.attacker }),
    status("attacker", "error", badge("copied")),
    wait(0.6),
    // The attacker goes first…
    ask("attacker-accounts", "refresh-2", T.attacker),
    signal("accounts-records", T.records),
    status("records", "info", badge("used")),
    answer("attacker-accounts", "tokens-3", T.attacker),
    wait(1),
    // …and then Ana's tab sends the same token.
    ask("one-accounts", "refresh-2", T.accounts),
    work("accounts", 0.4, { tone: "error" }),
    status("accounts", "error", badge("again")),
    wait(0.8),
    ...cancelChain,
    refuse("one-accounts", "invalid-grant", T.accounts),
    status("tab-one", "warning", badge("sign-in-again")),
    wait(0.4),
    ask("attacker-accounts", "refresh-3", T.attacker),
    refuse("attacker-accounts", "invalid-grant", T.attacker),
    status("attacker", "info", badge("useless")),
    wait(1.4),
  ];
}

function misses(): Beat[] {
  return [
    send("one-attacker", "error", { message: "copied-latest", duration: T.attacker }),
    status("attacker", "error", badge("copied-latest")),
    wait(0.4),
    status("tab-one", "info", badge("closed")),
    wait(1),
    // Nobody else will ever send this token again, so nothing looks wrong.
    ask("attacker-accounts", "refresh-9", T.attacker),
    work("accounts", 0.3),
    answer("attacker-accounts", "tokens-10", T.attacker),
    status("attacker", "error", badge("unnoticed")),
    wait(1.2),
    ask("attacker-accounts", "refresh-late", T.attacker),
    work("accounts", 0.3),
    status("accounts", "info", badge("limit")),
    refuse("attacker-accounts", "invalid-grant", T.attacker),
    wait(1),
    status("tab-one", "info", badge("better")),
    wait(1.4),
  ];
}

function ending(): Beat[] {
  return [
    work("tab-one", 0.4),
    ask("one-accounts", "revoke-request", T.accounts),
    ask("accounts-records", "cancel-one", T.records),
    work("records", 0.3),
    status("records", "info", badge("revoked")),
    answer("one-accounts", "revoke-200", T.accounts),
    status("tab-one", "info", badge("signed-out")),
    wait(1),
    work("api", 0.4, { tone: "warning" }),
    status("api", "warning", badge("lingers")),
    wait(1.6),
  ];
}

// ----- Scenarios -------------------------------------------------------------------------------

function askingForever(): Beat[] {
  const QUICK = 0.38;
  const round: Beat[] = [
    ask("one-api", "orders-call", QUICK),
    refuse("one-api", "401-refused", QUICK),
    ask("one-accounts", "refresh-request", QUICK),
    refuse("one-accounts", "invalid-grant", QUICK),
  ];
  return [
    ...round,
    status("tab-one", "warning", badge("loop")),
    ...round,
    status("accounts", "warning", badge("flood")),
    ...round,
    status("tab-one", "error", badge("loading")),
    wait(1.4),
  ];
}

function looksLikeTheft(): Beat[] {
  return [
    work("tab-one", 0.3),
    work("tab-two", 0.3),
    // Both leave at once; Tab 1's arrives first.
    send("one-accounts", "request", { message: "refresh-request", duration: 0.6, next: 0 }),
    send("two-accounts", "request", { message: "refresh-tab-two", duration: 0.9 }),
    answer("one-accounts", "new-tokens", T.accounts),
    work("accounts", 0.4, { tone: "error" }),
    status("accounts", "error", badge("twice")),
    wait(1),
    ...cancelChain,
    refuse("two-accounts", "invalid-grant", T.accounts),
    status("tab-two", "error", badge("signed-out")),
    wait(0.4),
    status("tab-one", "error", badge("signed-out")),
    wait(1.4),
  ];
}

// ----- The module ----------------------------------------------------------------------------

/** The whole scene: steps that light only a few parts still keep the same camera. */
const ALL = layout.components.map((component) => component.id);

const scene = (focus: string[], beats: Beat[]) => ({ focus, frame: ALL, beats });

const CALLS = ["tab-one", "accounts", "api"];

export const accessTokensAndRefreshTokensModule: LearningModule = {
  id: "access-tokens-and-refresh-tokens",
  layout,
  chapters: [{ id: "two-jobs" }, { id: "refreshing" }, { id: "safe" }],
  steps: [
    { id: "why-two", chapterId: "two-jobs", scene: scene([...CALLS, "records"], whyTwo()) },
    { id: "lifetimes", chapterId: "two-jobs", scene: scene([...CALLS, "attacker"], lifetimes()) },
    { id: "in-time", chapterId: "refreshing", scene: scene(CALLS, inTime()) },
    { id: "one-refresh", chapterId: "refreshing", scene: scene(CALLS, oneRefresh()) },
    {
      id: "two-tabs",
      chapterId: "refreshing",
      scene: scene(["tab-one", "tab-two", "accounts"], twoTabs()),
    },
    {
      id: "catching",
      chapterId: "safe",
      scene: scene(["tab-one", "attacker", "accounts", "records"], catching()),
    },
    {
      id: "misses",
      chapterId: "safe",
      scene: scene(["tab-one", "attacker", "accounts"], misses()),
    },
    { id: "ending", chapterId: "safe", scene: scene([...CALLS, "records"], ending()) },
  ],
  scenarios: [
    {
      id: "refresh-loop",
      branchesFromStepId: "in-time",
      steps: [{ id: "asking-forever", scene: scene(CALLS, askingForever()) }],
    },
    {
      id: "signed-out-by-mistake",
      branchesFromStepId: "two-tabs",
      steps: [
        {
          id: "looks-like-theft",
          scene: scene(["tab-one", "tab-two", "accounts", "records"], looksLikeTheft()),
        },
      ],
    },
  ],
};
