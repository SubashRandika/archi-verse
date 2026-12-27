import type { Beat, FlowKind, SceneLayout } from "@/lib/scene-spec";
import { badge, burst, send, status, wait, work } from "../beats";
import type { LearningModule } from "../types";

/**
 * Availability and Reliability, "Fresh bread, every day?": scene layout, steps and scenarios.
 * Source of truth for the content: docs/modules/availability-and-reliability.md (approved
 * 2026-12-27). The text lives in ./text (server only). Playback compresses time.
 *
 * An order travels from left to right. The Scoreboard hangs above the Front door, which reports to
 * it how each order went. The Order service needs the two parts on the right.
 */

const layout: SceneLayout = {
  components: [
    {
      id: "page",
      kind: "mobile",
      label: "Kai’s page",
      role: "Client",
      position: [-3.25, 0, 8.25],
      labelPlacement: "below",
    },
    {
      id: "door",
      kind: "gateway",
      label: "Front door",
      role: "Load balancer",
      position: [-4.5, 0, 2.5],
    },
    {
      id: "board",
      kind: "document",
      label: "Scoreboard",
      role: "Monitoring",
      position: [-7.5, 0, -4.5],
    },
    {
      id: "orders",
      kind: "service",
      label: "Order service",
      role: "Backend service",
      position: [2, 0, -1],
    },
    {
      id: "pay",
      kind: "service",
      label: "Payment service",
      role: "Other company",
      position: [2.5, 0, -9.5],
    },
    {
      id: "db",
      kind: "database",
      label: "Orders DB",
      role: "Database",
      position: [10, 0, -1],
      labelPlacement: "below",
    },
  ],
  connections: [
    { id: "page-door", from: "page", to: "door" },
    { id: "door-board", from: "door", to: "board" },
    { id: "door-orders", from: "door", to: "orders" },
    { id: "orders-pay", from: "orders", to: "pay" },
    { id: "orders-db", from: "orders", to: "db" },
  ],
};

/** Travel time over one wire (compressed). */
const HOP = 0.42;

const hop = (connection: string, message: string, flow: FlowKind = "request") =>
  send(connection, flow, { message, duration: HOP });
const answer = (connection: string, message: string, flow: FlowKind = "response") =>
  send(connection, flow, { message, duration: HOP, back: true });

const says = (id: string, label: string) => status(id, "info", badge(label));
const warns = (id: string, label: string) => status(id, "warning", badge(label));
const fails = (id: string, label: string) => status(id, "error", badge(label));
const clear = (...ids: string[]) => ids.map((id) => status(id, null));

/** Kai's order goes to the Order service. */
const order = (message = "order"): Beat[] => [
  hop("page-door", message),
  hop("door-orders", message),
];
/** The Order service's answer goes back to Kai. */
const reply = (message = "ordered", flow: FlowKind = "response"): Beat[] => [
  answer("door-orders", message, flow),
  answer("page-door", message, flow),
];
const fail = () => reply("error", "error");
const pay = (): Beat[] => [hop("orders-pay", "charge"), answer("orders-pay", "paid")];
const cantPay = (): Beat[] => [
  hop("orders-pay", "charge"),
  fails("pay", "not-now"),
  answer("orders-pay", "cant-charge", "error"),
];
const save = (): Beat[] => [hop("orders-db", "save-order"), answer("orders-db", "saved")];
/** An order that goes well, from the tap to the badge. */
const buy = (label = "ordered", bought = "order", got = "ordered"): Beat[] => [
  ...order(bought),
  ...pay(),
  ...save(),
  ...reply(got),
  says("page", label),
];
/** The Front door tells the Scoreboard how an order went. */
const report = (message = "went-well") =>
  hop("door-board", message, message === "went-well" ? "response" : "error");

// ----- Chapter 1: What the words mean -------------------------------------------------------------

function openButWrong(): Beat[] {
  return [
    ...order(),
    work("orders", 0.5),
    says("orders", "here-you-are"),
    ...reply("white-bread"),
    fails("page", "white-bread"),
    wait(0.4),
    report(),
    says("board", "answered-100"),
    wait(2.4),
    // A stricter rule shows the problem.
    warns("board", "right-95"),
    wait(2),
    ...clear("page", "orders"),
    work("orders", 0.9, { tone: "warning" }),
    ...order(),
    ...reply("rye-bread"),
    says("page", "rye-bread"),
    report(),
    wait(1.8),
  ];
}

function countingNines(): Beat[] {
  return [
    wait(0.4),
    fails("board", "two-nines"),
    wait(2.2),
    warns("board", "three-nines"),
    wait(2.2),
    says("board", "four-nines"),
    wait(2.4),
    status("board", null),
    fails("orders", "stopped"),
    ...order(),
    wait(0.4),
    warns("page", "how-long"),
    wait(2.2),
    says("orders", "back-10"),
    wait(0.6),
    status("page", null),
    ...order(),
    ...reply(),
    report(),
    warns("board", "this-month"),
    wait(1.8),
  ];
}

function askCustomers(): Beat[] {
  return [
    answer("door-board", "are-you-open", "request"),
    says("door", "im-open"),
    hop("door-board", "yes-open", "response"),
    says("board", "open-100"),
    wait(0.8),
    fails("pay", "cant-take-money"),
    ...order(),
    hop("orders-pay", "charge"),
    answer("orders-pay", "cant-charge", "error"),
    ...fail(),
    fails("page", "order-failed"),
    wait(2.2),
    // From now on, the orders count.
    report("went-wrong"),
    report(),
    report("went-wrong"),
    warns("board", "good-70"),
    wait(2),
    status("page", null),
    ...order(),
    work("orders", 1.2, { tone: "warning" }),
    report("too-slow"),
    warns("board", "good-quick-53"),
    wait(1.8),
    says("pay", "works-again"),
    wait(0.6),
    ...buy(),
    report(),
    wait(1.8),
  ];
}

// ----- Chapter 2: Making a promise ----------------------------------------------------------------

function goalAndContract(): Beat[] {
  return [
    wait(0.4),
    says("board", "our-goal"),
    wait(2.4),
    says("board", "our-promise"),
    wait(2.4),
    warns("orders", "some-fail"),
    hop("door-orders", "order"),
    answer("door-orders", "error", "error"),
    report("went-wrong"),
    hop("door-orders", "order"),
    answer("door-orders", "ordered"),
    report(),
    warns("board", "under-goal"),
    wait(2),
    work("orders", 1, { tone: "warning" }),
    says("orders", "repaired"),
    wait(0.6),
    ...buy(),
    report(),
    wait(1.8),
  ];
}

function budgetForMistakes(): Beat[] {
  return [
    says("board", "1000-left"),
    wait(1.6),
    says("orders", "new-cakes"),
    wait(1),
    ...order("order-cake"),
    work("orders", 0.6, { tone: "warning" }),
    ...fail(),
    warns("page", "try-again"),
    report("went-wrong"),
    warns("board", "800-left"),
    wait(2.4),
    status("page", null),
    ...buy("got-cake", "order-cake", "cake"),
    report(),
    wait(1.8),
  ];
}

// ----- Chapter 3: Changing the number -------------------------------------------------------------

function rowOrSide(): Beat[] {
  return [
    ...["orders", "db", "pay"].map((id) => says(id, "99")),
    wait(1.4),
    report(),
    warns("board", "together-97"),
    wait(1.4),
    ...order(),
    ...cantPay(),
    ...fail(),
    fails("page", "order-failed"),
    wait(2.2),
    // A second way to pay.
    ...clear("page", "pay"),
    says("orders", "or-counter"),
    wait(1.4),
    ...order(),
    ...cantPay(),
    ...save(),
    ...reply("pay-later"),
    says("page", "ordered-later"),
    report(),
    says("board", "together-98"),
    wait(1.8),
  ];
}

function breakOrMend(): Beat[] {
  return [
    fails("orders", "stopped"),
    ...order(),
    wait(1),
    warns("board", "60-gone"),
    wait(0.8),
    fails("page", "elsewhere"),
    wait(2.2),
    // A shorter way back.
    ...clear("page", "board"),
    work("orders", 0.8, { tone: "warning" }),
    says("orders", "to-yesterday"),
    wait(2.2),
    // The next month.
    fails("orders", "stopped-again"),
    ...order(),
    wait(1.2),
    says("orders", "to-yesterday"),
    says("board", "10-gone"),
    wait(0.4),
    ...pay(),
    ...save(),
    ...reply(),
    says("page", "ordered"),
    wait(1.8),
  ];
}

function priceOfANine(): Beat[] {
  return [
    says("board", "four-for-all"),
    wait(1.6),
    warns("db", "a-spare"),
    wait(1),
    warns("orders", "at-night-too"),
    wait(1.4),
    warns("page", "no-signal"),
    wait(2.4),
    // A goal for each thing.
    ...clear("page", "db", "board"),
    says("orders", "orders-9995"),
    says("door", "photos-99"),
    wait(1.4),
    ...buy(),
    hop("page-door", "photo"),
    answer("page-door", "no-photo", "error"),
    wait(1.8),
  ];
}

// ----- Scenario: same outage, different hour ------------------------------------------------------

function atNight(): Beat[] {
  return [
    says("page", "asleep"),
    wait(0.8),
    fails("orders", "stopped"),
    wait(0.8),
    hop("door-orders", "order"),
    answer("door-orders", "error", "error"),
    report("went-wrong"),
    warns("board", "clock-986"),
    wait(2.4),
    says("board", "orders-998"),
    wait(1.8),
  ];
}

function inTheRush(): Beat[] {
  return [
    warns("door", "everybody-here"),
    ...burst({ connection: "door-orders", count: 5, every: 0.14, travel: 0.5, message: "order" }),
    fails("orders", "stopped"),
    ...burst({ connection: "door-orders", count: 5, every: 0.14, travel: 0.5, message: "order" }),
    hop("page-door", "order"),
    answer("page-door", "error", "error"),
    fails("page", "no-rolls"),
    wait(0.8),
    report("went-wrong"),
    says("board", "clock-986"),
    wait(2.4),
    ...burst({
      connection: "door-board",
      count: 5,
      every: 0.14,
      travel: 0.5,
      message: "went-wrong",
    }),
    fails("board", "orders-926"),
    wait(1.8),
  ];
}

// ----- Scenario: the budget runs out --------------------------------------------------------------

function allAtOnce(): Beat[] {
  return [
    work("orders", 0.6),
    says("orders", "version-all"),
    wait(1.2),
    ...order(),
    ...fail(),
    fails("page", "order-failed"),
    wait(0.8),
    report("went-wrong"),
    report("went-wrong"),
    report("went-wrong"),
    fails("board", "budget-0"),
    wait(1.8),
    warns("orders", "only-repairs"),
    wait(1.8),
  ];
}

function smallTray(): Beat[] {
  return [
    work("orders", 0.6),
    says("orders", "version-1-in-10"),
    wait(1.2),
    ...order(),
    ...fail(),
    warns("page", "try-again"),
    report("went-wrong"),
    warns("board", "too-fast"),
    wait(2),
    work("orders", 0.6, { tone: "warning" }),
    says("orders", "back-to-yesterday"),
    wait(0.6),
    ...buy(),
    report(),
    says("board", "993-left"),
    wait(1.8),
  ];
}

// ----- The module ----------------------------------------------------------------------------

const ALL = layout.components.map((c) => c.id);
const without = (...left: string[]) => ALL.filter((id) => !left.includes(id));

/** The same camera in every step: all six parts. */
const scene = (focus: string[], beats: Beat[]) => ({ focus, frame: ALL, beats });

export const availabilityAndReliabilityModule: LearningModule = {
  id: "availability-and-reliability",
  layout,
  chapters: [
    { id: "what-the-words-mean" },
    { id: "making-a-promise" },
    { id: "changing-the-number" },
  ],
  steps: [
    {
      id: "open-but-wrong",
      chapterId: "what-the-words-mean",
      scene: scene(without("pay", "db"), openButWrong()),
    },
    {
      id: "counting-nines",
      chapterId: "what-the-words-mean",
      scene: scene(without("pay", "db"), countingNines()),
    },
    {
      id: "ask-customers",
      chapterId: "what-the-words-mean",
      scene: scene(ALL, askCustomers()),
    },
    {
      id: "goal-and-contract",
      chapterId: "making-a-promise",
      scene: scene(ALL, goalAndContract()),
    },
    {
      id: "budget-for-mistakes",
      chapterId: "making-a-promise",
      scene: scene(ALL, budgetForMistakes()),
    },
    { id: "row-or-side", chapterId: "changing-the-number", scene: scene(ALL, rowOrSide()) },
    { id: "break-or-mend", chapterId: "changing-the-number", scene: scene(ALL, breakOrMend()) },
    { id: "price-of-a-nine", chapterId: "changing-the-number", scene: scene(ALL, priceOfANine()) },
  ],
  scenarios: [
    {
      id: "same-outage",
      branchesFromStepId: "ask-customers",
      steps: [
        { id: "at-night", scene: scene(without("pay", "db"), atNight()) },
        { id: "in-the-rush", scene: scene(without("pay", "db"), inTheRush()) },
      ],
    },
    {
      id: "budget-runs-out",
      branchesFromStepId: "budget-for-mistakes",
      steps: [
        { id: "all-at-once", scene: scene(without("pay", "db"), allAtOnce()) },
        { id: "small-tray", scene: scene(ALL, smallTray()) },
      ],
    },
  ],
};
