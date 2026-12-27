import type { Beat, FlowKind, SceneLayout } from "@/lib/scene-spec";
import { badge, burst, send, status, wait, work } from "../beats";
import type { LearningModule } from "../types";

/**
 * Health Checks, "Are you okay?": scene layout, steps and scenarios. Source of truth for the
 * content: docs/modules/health-checks.md (approved 2026-12-27). The text lives in ./text (server
 * only). Playback compresses time.
 *
 * The Front door is on the left, the two shops above and below, and the Orders DB on the right. The
 * Caretaker stands between the shops. A third shop would force wires to cross.
 */

const layout: SceneLayout = {
  components: [
    {
      id: "page",
      kind: "mobile",
      label: "Kai’s page",
      role: "Client",
      position: [-2.25, 0, 9.25],
      labelPlacement: "below",
    },
    {
      id: "door",
      kind: "gateway",
      label: "Front door",
      role: "Load balancer",
      position: [-5.5, 0, 3.5],
    },
    {
      id: "shop1",
      kind: "service",
      label: "Shop 1",
      role: "Web server",
      position: [-7.75, 0, -4.75],
    },
    {
      id: "shop2",
      kind: "service",
      label: "Shop 2",
      role: "Web server",
      position: [5.5, 0, 6.5],
      labelPlacement: "below",
    },
    {
      id: "caretaker",
      kind: "identity",
      label: "Caretaker",
      role: "Orchestrator",
      position: [3.25, 0, -1.75],
    },
    { id: "db", kind: "database", label: "Orders DB", role: "Database", position: [4.0, 0, -10.0] },
  ],
  connections: [
    { id: "page-door", from: "page", to: "door" },
    { id: "door-shop1", from: "door", to: "shop1" },
    { id: "door-shop2", from: "door", to: "shop2" },
    { id: "caretaker-shop1", from: "caretaker", to: "shop1" },
    { id: "caretaker-shop2", from: "caretaker", to: "shop2" },
    { id: "shop1-db", from: "shop1", to: "db" },
    { id: "shop2-db", from: "shop2", to: "db" },
  ],
};

/** Travel time over one wire (compressed). */
const HOP = 0.42;

const hop = (connection: string, message: string, flow: FlowKind = "request") =>
  send(connection, flow, { message, duration: HOP });
const answer = (connection: string, message: string, flow: FlowKind = "response") =>
  send(connection, flow, { message, duration: HOP, back: true });

type Shop = "shop1" | "shop2";
/** Who asks: the Front door leaves a shop out, the Caretaker restarts it. */
type Asker = "door" | "caretaker";

/** Kai's request goes to one of the shops. */
const ask = (shop: Shop, message = "look"): Beat[] => [
  hop("page-door", message),
  hop(`door-${shop}`, message),
];
/** The shop's answer goes back to Kai. */
const reply = (shop: Shop, message = "price", flow: FlowKind = "response"): Beat[] => [
  answer(`door-${shop}`, message, flow),
  answer("page-door", message, flow),
];
const fail = (shop: Shop) => reply(shop, "error-page", "error");
/** Kai buys a raincoat at one of the shops. */
const buy = (shop: Shop): Beat[] => [
  ...ask(shop, "order"),
  hop(`${shop}-db`, "save-order"),
  answer(`${shop}-db`, "saved"),
  ...reply(shop, "ordered"),
  says("page", "bought"),
];

const says = (id: string, label: string) => status(id, "info", badge(label));
const warns = (id: string, label: string) => status(id, "warning", badge(label));
const fails = (id: string, label: string) => status(id, "error", badge(label));
const clear = (...ids: string[]) => ids.map((id) => status(id, null));

/** A health check with an answer. */
const check = (by: Asker, shop: Shop, question: string, result: string, ok = true): Beat[] => [
  hop(`${by}-${shop}`, question),
  answer(`${by}-${shop}`, result, ok ? "response" : "error"),
];
/** A health check that nobody answers. */
const missed = (by: Asker, shop: Shop, question = "are-you-okay"): Beat[] => [
  hop(`${by}-${shop}`, question),
  wait(0.7),
];

/** Many people want something from one of the shops. */
const rush = (shop: Shop, count: number) =>
  burst({ connection: `door-${shop}`, count, every: 0.14, travel: 0.5, message: "order" });

// ----- Chapter 1: What to ask ---------------------------------------------------------------------

function areYouOkay(): Beat[] {
  return [
    ...ask("shop1"),
    ...reply("shop1"),
    ...ask("shop2"),
    ...reply("shop2"),
    wait(0.4),
    warns("shop1", "stuck-dots"),
    wait(1),
    ...ask("shop1"),
    wait(1),
    fails("page", "no-answer"),
    wait(2),
    // From now on, somebody asks.
    status("page", null),
    says("door", "are-you-okay"),
    wait(0.6),
    ...check("door", "shop2", "are-you-okay", "yes"),
    says("shop2", "im-okay"),
    ...missed("door", "shop1"),
    ...missed("door", "shop1"),
    says("door", "break-shop1"),
    wait(1),
    ...buy("shop2"),
    wait(1.8),
  ];
}

function aNod(): Beat[] {
  return [
    wait(0.4),
    ...check("door", "shop1", "are-you-okay", "yes"),
    says("shop1", "im-okay"),
    wait(1.4),
    ...ask("shop1"),
    ...fail("shop1"),
    fails("page", "error-page"),
    wait(2),
    // A better question.
    ...clear("page", "shop1"),
    says("door", "what-raincoat"),
    wait(0.8),
    ...check("door", "shop2", "look", "price"),
    says("shop2", "25-euros"),
    wait(0.6),
    ...check("door", "shop1", "look", "cant-read", false),
    fails("shop1", "cant-read"),
    wait(1.4),
    ...ask("shop2"),
    ...reply("shop2"),
    says("page", "25-euros"),
    wait(1.8),
  ];
}

function awakeOrReady(): Beat[] {
  return [
    work("shop1", 0.8, { tone: "warning" }),
    says("caretaker", "are-you-awake"),
    ...check("caretaker", "shop1", "awake", "awake-yes"),
    warns("shop1", "awake-not-ready"),
    wait(0.6),
    says("door", "are-you-ready"),
    ...check("door", "shop1", "ready", "not-yet", false),
    wait(1),
    ...buy("shop2"),
    wait(0.8),
    work("shop1", 0.8, { tone: "warning" }),
    ...check("door", "shop1", "ready", "yes"),
    says("shop1", "ready"),
    wait(2),
    // Another day: it's stuck for good.
    ...clear("page", "door"),
    fails("shop1", "stuck"),
    wait(1),
    ...missed("caretaker", "shop1", "awake"),
    ...missed("caretaker", "shop1", "awake"),
    says("caretaker", "restart-you"),
    wait(0.6),
    hop("caretaker-shop1", "restart"),
    status("shop1", null),
    work("shop1", 1.2, { tone: "warning" }),
    says("shop1", "ready"),
    wait(1.8),
  ];
}

// ----- Chapter 2: What to do with the answer ------------------------------------------------------

function oneSneeze(): Beat[] {
  return [
    warns("shop1", "short-pause"),
    wait(0.8),
    ...missed("door", "shop1"),
    fails("door", "one-miss-out"),
    wait(0.8),
    ...rush("shop2", 6),
    warns("shop2", "all-of-them"),
    wait(0.6),
    says("shop1", "only-sneezed"),
    wait(2),
    // The door learns to count.
    ...clear("door", "shop2"),
    warns("shop1", "short-pause"),
    wait(0.8),
    ...missed("door", "shop1"),
    warns("door", "one-miss-wait"),
    wait(1.2),
    ...check("door", "shop1", "are-you-okay", "yes"),
    says("shop1", "here-i-am"),
    wait(1.9),
    // And one day, it's real.
    status("door", null),
    fails("shop1", "stopped"),
    ...missed("door", "shop1"),
    ...missed("door", "shop1"),
    ...missed("door", "shop1"),
    says("door", "three-misses"),
    wait(0.8),
    ...buy("shop2"),
    wait(1.8),
  ];
}

function busIsLate(): Beat[] {
  const shops: Shop[] = ["shop1", "shop2"];
  return [
    fails("db", "stopped"),
    wait(0.8),
    ...shops.flatMap((shop) => [
      hop(`caretaker-${shop}`, "are-you-okay"),
      hop(`${shop}-db`, "db-there"),
      wait(0.3),
      fails(shop, "no-db"),
      answer(`caretaker-${shop}`, "no", "error"),
    ]),
    wait(0.8),
    says("caretaker", "restart-you"),
    ...shops.map((shop) => hop(`caretaker-${shop}`, "restart")),
    work("shop1", 0.8, { tone: "error" }),
    work("shop2", 0.8, { tone: "error" }),
    hop("page-door", "look"),
    answer("page-door", "error-page", "error"),
    fails("page", "shop-closed"),
    wait(2.2),
    // From now on, each shop speaks for itself.
    ...clear("page", "caretaker", "shop1", "shop2"),
    wait(0.4),
    ...shops.flatMap((shop) => [
      ...check("caretaker", shop, "are-you-okay", "yes"),
      says(shop, "im-okay"),
    ]),
    wait(0.8),
    ...ask("shop1"),
    ...reply("shop1"),
    says("page", "buy-later"),
    wait(1.8),
  ];
}

function everybodyIll(): Beat[] {
  const badQuestion: Beat[] = [
    ...check("door", "shop1", "typo", "dont-know", false),
    fails("shop1", "dont-know"),
    ...check("door", "shop2", "typo", "dont-know", false),
    fails("shop2", "dont-know"),
  ];
  return [
    says("door", "what-raincot"),
    wait(1.2),
    ...badQuestion,
    wait(1),
    fails("door", "nobody-left"),
    hop("page-door", "order"),
    answer("page-door", "error-page", "error"),
    fails("page", "shop-closed"),
    wait(2.2),
    // The next time, the door thinks first.
    ...clear("page", "door"),
    wait(0.4),
    warns("door", "all-ill"),
    wait(1.6),
    ...buy("shop1"),
    wait(1),
    warns("door", "mia-look"),
    wait(1.8),
  ];
}

// ----- Chapter 3: Checks you can trust ------------------------------------------------------------

function tooBusy(): Beat[] {
  return [
    warns("door", "everybody"),
    ...rush("shop1", 5),
    ...rush("shop2", 5),
    hop("door-shop1", "are-you-okay"),
    warns("shop1", "40-before"),
    wait(2),
    fails("door", "no-answer-out"),
    wait(0.8),
    hop("page-door", "order"),
    ...rush("shop2", 9),
    fails("shop2", "80-in-line"),
    wait(1),
    fails("page", "still-waiting"),
    wait(2.2),
    // The next sale: the check goes first, and the line is short.
    ...clear("page", "shop1", "shop2"),
    warns("door", "everybody"),
    ...rush("shop1", 4),
    ...check("door", "shop1", "are-you-okay", "yes"),
    says("shop1", "okay-busy"),
    ...rush("shop2", 4),
    answer("door-shop2", "try-later", "error"),
    says("shop2", "20-in-line"),
    wait(0.8),
    ...buy("shop2"),
    wait(1.8),
  ];
}

function realCustomers(): Beat[] {
  const noSale: Beat[] = [
    hop("door-shop1", "order"),
    hop("shop1-db", "save-order"),
    answer("shop1-db", "old-password", "error"),
    answer("door-shop1", "error-page", "error"),
  ];
  return [
    ...check("door", "shop1", "look", "price"),
    ...check("door", "shop2", "look", "price"),
    says("door", "both-okay"),
    wait(1.4),
    hop("page-door", "order"),
    ...noSale,
    answer("page-door", "error-page", "error"),
    fails("page", "error-page"),
    wait(1),
    ...noSale,
    ...noSale,
    warns("door", "3-errors"),
    wait(1.4),
    warns("shop1", "having-break"),
    wait(1),
    status("page", null),
    ...buy("shop2"),
    wait(1.8),
  ];
}

// ----- Scenario: the fastest shop -----------------------------------------------------------------

function errorsAreQuick(): Beat[] {
  const quickError: Beat[] = [
    send("door-shop1", "request", { message: "look", duration: 0.25 }),
    send("door-shop1", "error", { message: "error-page", duration: 0.25, back: true }),
  ];
  return [
    says("door", "who-least"),
    wait(1.2),
    hop("door-shop2", "look"),
    says("shop2", "one-moment"),
    wait(0.6),
    ...quickError,
    fails("shop1", "error-next"),
    ...quickError,
    ...quickError,
    ...quickError,
    warns("door", "so-quick"),
    wait(1),
    ...ask("shop1"),
    ...fail("shop1"),
    fails("page", "error-page"),
    wait(1.8),
  ];
}

function quickIsntWell(): Beat[] {
  return [
    hop("door-shop1", "look"),
    warns("shop1", "error-slowly"),
    work("shop1", 1.6, { tone: "warning" }),
    answer("door-shop1", "error-page", "error"),
    wait(0.8),
    says("door", "what-raincoat"),
    wait(0.8),
    ...check("door", "shop1", "look", "cant-read", false),
    fails("shop1", "cant-read"),
    wait(1.2),
    ...buy("shop2"),
    wait(1.8),
  ];
}

// ----- Scenario: the polite goodbye ---------------------------------------------------------------

function justSwitchedOff(): Beat[] {
  return [
    ...ask("shop1", "order"),
    says("shop1", "kais-order"),
    work("shop1", 1.9),
    fails("shop1", "switched-off"),
    wait(1.2),
    fails("page", "no-answer"),
    wait(1),
    hop("door-shop1", "order", "error"),
    hop("door-shop1", "order", "error"),
    warns("door", "shop1-hello"),
    wait(1.8),
  ];
}

function closeTheDoor(): Beat[] {
  return [
    ...ask("shop1", "order"),
    warns("shop1", "no-new"),
    wait(0.8),
    ...check("door", "shop1", "ready", "not-yet", false),
    says("door", "to-shop2"),
    hop("door-shop2", "order"),
    work("shop1", 0.6),
    hop("shop1-db", "save-order"),
    answer("shop1-db", "saved"),
    ...reply("shop1", "ordered"),
    says("page", "bought"),
    wait(1),
    says("shop1", "all-done"),
    wait(2),
    status("shop1", "down"),
    wait(0.8),
    status("shop1", null),
    work("shop1", 1, { tone: "warning" }),
    ...check("door", "shop1", "ready", "yes"),
    says("shop1", "new-ready"),
    wait(1.8),
  ];
}

// ----- The module ----------------------------------------------------------------------------

const ALL = layout.components.map((c) => c.id);
const without = (...left: string[]) => ALL.filter((id) => !left.includes(id));

/** The same camera in every step: all six parts. */
const scene = (focus: string[], beats: Beat[]) => ({ focus, frame: ALL, beats });

export const healthChecksModule: LearningModule = {
  id: "health-checks",
  layout,
  chapters: [{ id: "what-to-ask" }, { id: "what-to-do" }, { id: "checks-you-can-trust" }],
  steps: [
    {
      id: "are-you-okay",
      chapterId: "what-to-ask",
      scene: scene(without("caretaker"), areYouOkay()),
    },
    {
      id: "a-nod",
      chapterId: "what-to-ask",
      scene: scene(without("caretaker", "db"), aNod()),
    },
    { id: "awake-or-ready", chapterId: "what-to-ask", scene: scene(ALL, awakeOrReady()) },
    {
      id: "one-sneeze",
      chapterId: "what-to-do",
      scene: scene(without("caretaker"), oneSneeze()),
    },
    { id: "bus-is-late", chapterId: "what-to-do", scene: scene(ALL, busIsLate()) },
    {
      id: "everybody-ill",
      chapterId: "what-to-do",
      scene: scene(without("caretaker"), everybodyIll()),
    },
    {
      id: "too-busy",
      chapterId: "checks-you-can-trust",
      scene: scene(without("caretaker"), tooBusy()),
    },
    {
      id: "real-customers",
      chapterId: "checks-you-can-trust",
      scene: scene(without("caretaker"), realCustomers()),
    },
  ],
  scenarios: [
    {
      id: "fastest-shop",
      branchesFromStepId: "a-nod",
      steps: [
        {
          id: "errors-are-quick",
          scene: scene(without("caretaker", "db"), errorsAreQuick()),
        },
        { id: "quick-isnt-well", scene: scene(without("caretaker"), quickIsntWell()) },
      ],
    },
    {
      id: "polite-goodbye",
      branchesFromStepId: "awake-or-ready",
      steps: [
        { id: "just-switched-off", scene: scene(without("caretaker"), justSwitchedOff()) },
        { id: "close-the-door", scene: scene(without("caretaker"), closeTheDoor()) },
      ],
    },
  ],
};
