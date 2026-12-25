import type { Beat, FlowKind, SceneLayout } from "@/lib/scene-spec";
import { badge, link, send, status, wait, work } from "../beats";
import type { LearningModule } from "../types";

/**
 * Timeout Handling, waiting for a pizza: scene layout, steps and scenarios. Source of truth for
 * the content: docs/modules/timeout-handling.md (approved 2026-12-25). The text lives in ./text
 * (server only). Playback compresses time; badges show the real values.
 *
 * Kai's page, the Proxy, the Shop API and Payments run left to right, with the Stock service
 * above and the Shop database below. No wires cross.
 */

const layout: SceneLayout = {
  components: [
    { id: "page", kind: "mobile", label: "Kai’s page", role: "Client", position: [-9.75, 0, 5.75] },
    {
      id: "proxy",
      kind: "gateway",
      label: "Proxy",
      role: "In front of the shop",
      position: [-4.5, 0, 2.5],
    },
    {
      id: "api",
      kind: "service",
      label: "Shop API",
      role: "Web server",
      position: [0.25, 0, -1.25],
    },
    {
      id: "stock",
      kind: "service",
      label: "Stock service",
      role: "Another service",
      position: [-2.0, 0, -10.0],
    },
    {
      id: "payments",
      kind: "service",
      label: "Payments",
      role: "Another service",
      position: [6.5, 0, -8.5],
    },
    {
      id: "db",
      kind: "database",
      label: "Shop database",
      role: "The shop’s orders",
      position: [4.75, 0, 7.75],
      labelPlacement: "below",
    },
  ],
  connections: [
    { id: "page-proxy", from: "page", to: "proxy" },
    { id: "proxy-api", from: "proxy", to: "api" },
    { id: "api-stock", from: "api", to: "stock" },
    { id: "api-payments", from: "api", to: "payments" },
    { id: "api-db", from: "api", to: "db" },
  ],
};

type Helper = "stock" | "payments" | "db";

/** Travel time over one wire (compressed). */
const HOP = 0.42;

/** A message over one wire; `back` against the wire's direction. */
const hop = (connection: string, message: string, flow: FlowKind = "request", back = false) =>
  send(connection, flow, { message, duration: HOP, back });

/** Several messages close behind one another on the same wire. */
const convoy = (connection: string, message: string, count: number, back = false): Beat[] =>
  Array.from({ length: count }, (_, i) =>
    send(connection, back ? "response" : "request", {
      message,
      back,
      duration: HOP,
      next: i < count - 1 ? 0.14 : HOP,
    }),
  );

/** From Kai's page, through the Proxy, to the Shop API. */
const toApi = (message: string): Beat[] => [
  hop("page-proxy", message),
  hop("proxy-api", message),
  work("api", 0.2),
];

/** The Shop API's answer, through the Proxy, to Kai's page. */
const toPage = (message: string, flow: FlowKind = "response"): Beat[] => [
  hop("proxy-api", message, flow, true),
  hop("page-proxy", message, flow, true),
];

/** The Shop API asks a helper, which works for a while and answers. */
const call = (helper: Helper, question: string, answer: string, busy = 0.2): Beat[] => [
  hop(`api-${helper}`, question),
  work(helper, busy),
  hop(`api-${helper}`, answer, "response", true),
];

// ----- Chapter 1: How long to wait ----------------------------------------------------------------

function waitingForEver(): Beat[] {
  return [
    work("page", 0.3),
    status("page", "info", badge("buying")),
    ...toApi("buy"),
    hop("api-stock", "ask-stock"),
    work("stock", 0.4, { tone: "error" }),
    status("stock", "error", badge("stuck")),
    wait(0.8),
    ...convoy("proxy-api", "buy", 6),
    work("api", 0.6, { tone: "error" }),
    status("api", "error", badge("fifty")),
    wait(2),
    status("api", "info", badge("enough")),
    wait(1),
    ...toPage("sorry", "error"),
    status("page", "info", badge("sorry")),
    wait(1.8),
  ];
}

/** Payments' answer comes a bit at a time. */
const bits = (count: number): Beat[] =>
  Array.from({ length: count }, () =>
    send("api-payments", "response", { message: "a-bit", back: true, duration: 0.6, next: 0.3 }),
  );

function whichWait(): Beat[] {
  return [
    // Nobody there.
    status("payments", "info", badge("nobody")),
    send("api-payments", "request", { message: "pay", duration: 0.8, lost: true }),
    status("api", "info", badge("connect")),
    wait(1.8),
    // Somebody, but no answer.
    status("payments", "info", badge("thinking")),
    hop("api-payments", "pay"),
    work("payments", 0.8),
    status("api", "info", badge("first-answer")),
    wait(1.8),
    // An answer that stops.
    ...bits(3),
    status("payments", "info", badge("halfway")),
    wait(0.4),
    status("api", "info", badge("silence")),
    wait(1.8),
    // All of it.
    status("payments", null),
    ...bits(6),
    wait(0.3),
    status("api", "info", badge("all-of-it")),
    wait(1.8),
  ];
}

function notTooShort(): Beat[] {
  const given: Beat[] = [
    hop("api-stock", "ask-stock"),
    send("api-stock", "response", { message: "ok-stock", back: true, duration: 0.5, lost: true }),
  ];
  return [
    ...call("stock", "ask-stock", "ok-stock"),
    status("stock", "info", badge("usually")),
    wait(1),
    status("api", "error", badge("too-short")),
    ...given,
    ...given,
    wait(1.6),
    status("api", "warning", badge("too-long")),
    hop("api-stock", "ask-stock"),
    work("stock", 1.6, { tone: "warning" }),
    wait(1),
    status("api", "info", badge("just-right")),
    ...call("stock", "ask-stock", "ok-stock"),
    ...call("stock", "ask-stock", "ok-stock", 0.5),
    wait(1.8),
  ];
}

// ----- Chapter 2: Limits that fit together --------------------------------------------------------

function oneBudget(): Beat[] {
  return [
    // A limit for each call.
    ...toApi("buy"),
    ...call("stock", "ask-stock", "ok-stock", 0.7),
    ...call("db", "save-order", "ok-saved", 0.7),
    ...call("payments", "pay", "ok-paid", 0.7),
    status("page", "warning", badge("fourteen")),
    wait(1.8),
    // One budget for the whole job.
    status("page", null),
    status("api", "info", badge("eight")),
    wait(1.2),
    ...call("stock", "ask-stock", "ok-stock", 0.7),
    status("api", "info", badge("left")),
    wait(0.8),
    hop("api-db", "save-order"),
    work("db", 0.6),
    status("api", null),
    ...toPage("gateway-timeout", "error"),
    status("page", "info", badge("eight-answer")),
    wait(1.8),
  ];
}

function outsideLongest(): Beat[] {
  return [
    ...toApi("buy"),
    hop("api-payments", "pay"),
    work("payments", 0.6, { tone: "error" }),
    work("page", 0.3, { tone: "error" }),
    status("page", "error", badge("gave-up")),
    wait(0.4),
    status("api", "warning", badge("still-waiting")),
    work("api", 0.8, { tone: "warning" }),
    wait(1.4),
    // The right way round.
    status("page", "info", badge("limit-10")),
    status("proxy", "info", badge("limit-8")),
    status("api", "info", badge("limit-6")),
    wait(1.8),
    ...toApi("buy"),
    hop("api-payments", "pay"),
    work("payments", 0.8, { tone: "error" }),
    status("api", "info", badge("slow")),
    ...toPage("gateway-timeout", "error"),
    status("page", "info", badge("know-why")),
    wait(1.8),
  ];
}

function reallyStop(): Beat[] {
  return [
    ...toApi("find"),
    hop("api-db", "search"),
    status("page", "info", badge("never-mind")),
    wait(0.6),
    status("db", "warning", badge("still-searching")),
    work("db", 1, { tone: "warning" }),
    wait(0.8),
    ...convoy("api-db", "search", 4),
    status("db", "error", badge("busy")),
    wait(1.8),
    // Next time, the news is passed on.
    status("page", null),
    status("db", null),
    ...toApi("find"),
    hop("api-db", "search"),
    status("page", "info", badge("never-mind")),
    hop("page-proxy", "gone"),
    hop("proxy-api", "gone"),
    status("api", "info", badge("kai-gone")),
    wait(0.4),
    hop("api-db", "cancel"),
    status("db", "info", badge("stopped")),
    wait(1.8),
  ];
}

// ----- Chapter 3: When time runs out --------------------------------------------------------------

function tooLate(): Beat[] {
  return [
    ...toApi("buy"),
    hop("api-payments", "pay"),
    work("payments", 0.8),
    status("api", "warning", badge("no-answer")),
    wait(1),
    work("payments", 0.3),
    status("payments", "info", badge("paid")),
    wait(0.8),
    ...toPage("still-checking"),
    status("page", "warning", badge("checking")),
    wait(1.2),
    hop("api-payments", "ask-42"),
    work("payments", 0.3),
    status("payments", "info", badge("paid-once")),
    hop("api-payments", "ok-42", "response", true),
    status("api", null),
    ...toPage("ok-bought"),
    status("page", "info", badge("yours")),
    wait(1.8),
  ];
}

function whatKaiSees(): Beat[] {
  return [
    work("page", 0.2),
    status("page", "info", badge("pressed")),
    ...toApi("buy"),
    wait(0.8),
    status("page", "info", badge("one-second")),
    work("api", 0.8),
    wait(1),
    status("page", "info", badge("five-seconds")),
    work("api", 0.8),
    wait(1.2),
    hop("api-db", "save-order"),
    work("db", 0.2),
    status("db", "info", badge("paying")),
    hop("api-db", "ok-saved", "response", true),
    status("api", "info", badge("accepted")),
    ...toPage("accepted"),
    status("page", "info", badge("let-know")),
    wait(1.8),
  ];
}

// ----- Scenario: the door that shut too soon ------------------------------------------------------

function nowAndThen(): Beat[] {
  return [
    ...toApi("buy"),
    ...toPage("ok-bought"),
    status("proxy", "info", badge("kept")),
    wait(1.4),
    status("api", "info", badge("shutting")),
    wait(1),
    hop("page-proxy", "buy"),
    link("proxy-api", "broken"),
    send("proxy-api", "request", { message: "buy", duration: 0.7, lost: true }),
    work("proxy", 0.3, { tone: "error" }),
    status("proxy", "error", badge("bad-gateway")),
    hop("page-proxy", "bad-gateway", "error", true),
    status("page", "error", badge("just-once")),
    wait(2),
  ];
}

function callerShuts(): Beat[] {
  return [
    ...toApi("buy"),
    ...toPage("ok-bought"),
    status("api", "info", badge("quiet-fine")),
    wait(1.4),
    work("proxy", 0.3),
    status("proxy", "info", badge("i-shut")),
    wait(1.4),
    ...toApi("buy"),
    ...toPage("ok-bought"),
    status("page", "info", badge("no-surprises")),
    wait(1.8),
  ];
}

// ----- Scenario: the day everything was a bit slow ------------------------------------------------

function everyAnswerLate(): Beat[] {
  return [
    status("api", "warning", badge("slower")),
    wait(1),
    ...convoy("page-proxy", "buy", 5),
    ...convoy("proxy-api", "buy", 5),
    work("api", 1, { tone: "warning" }),
    status("page", "error", badge("one-gave-up")),
    wait(1),
    ...convoy("proxy-api", "ok-bought", 5, true),
    send("page-proxy", "response", { message: "ok-bought", back: true, duration: 0.7, lost: true }),
    status("api", "error", badge("busy-late")),
    wait(2),
  ];
}

function skipLate(): Beat[] {
  return [
    ...convoy("page-proxy", "buy", 5),
    ...convoy("proxy-api", "buy", 5),
    work("api", 0.4),
    status("api", "info", badge("too-old")),
    wait(1.6),
    ...toApi("buy"),
    work("api", 0.3),
    status("api", "info", badge("two-in-three")),
    ...toPage("ok-bought"),
    status("page", "info", badge("yours")),
    wait(1.8),
  ];
}

// ----- The module ----------------------------------------------------------------------------

const ALL = layout.components.map((c) => c.id);
const FRONT = ["page", "proxy", "api"];

/** The same camera in every step: all six parts. */
const scene = (focus: string[], beats: Beat[]) => ({ focus, frame: ALL, beats });

export const timeoutHandlingModule: LearningModule = {
  id: "timeout-handling",
  layout,
  chapters: [{ id: "how-long" }, { id: "fit-together" }, { id: "runs-out" }],
  steps: [
    {
      id: "waiting-for-ever",
      chapterId: "how-long",
      scene: scene([...FRONT, "stock"], waitingForEver()),
    },
    { id: "which-wait", chapterId: "how-long", scene: scene(["api", "payments"], whichWait()) },
    { id: "not-too-short", chapterId: "how-long", scene: scene(["api", "stock"], notTooShort()) },
    { id: "one-budget", chapterId: "fit-together", scene: scene(ALL, oneBudget()) },
    {
      id: "outside-longest",
      chapterId: "fit-together",
      scene: scene([...FRONT, "payments"], outsideLongest()),
    },
    { id: "really-stop", chapterId: "fit-together", scene: scene([...FRONT, "db"], reallyStop()) },
    { id: "too-late", chapterId: "runs-out", scene: scene([...FRONT, "payments"], tooLate()) },
    { id: "what-kai-sees", chapterId: "runs-out", scene: scene([...FRONT, "db"], whatKaiSees()) },
  ],
  scenarios: [
    {
      id: "door-shut",
      branchesFromStepId: "outside-longest",
      steps: [
        { id: "now-and-then", scene: scene(FRONT, nowAndThen()) },
        { id: "caller-shuts", scene: scene(FRONT, callerShuts()) },
      ],
    },
    {
      id: "slow-day",
      branchesFromStepId: "not-too-short",
      steps: [
        { id: "every-answer-late", scene: scene(FRONT, everyAnswerLate()) },
        { id: "skip-late", scene: scene(FRONT, skipLate()) },
      ],
    },
  ],
};
