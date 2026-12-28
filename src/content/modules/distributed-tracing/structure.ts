import type { Beat, FlowKind, SceneLayout } from "@/lib/scene-spec";
import { badge, burst, send, status, wait, work } from "../beats";
import type { LearningModule } from "../types";

/**
 * Distributed Tracing, "Paper strips on the wall": scene layout, steps and scenarios.
 * Source of truth for the content: docs/modules/distributed-tracing.md (approved 2026-12-28).
 * The text lives in ./text (server only). Playback compresses time.
 *
 * Orders come in on the left. The Order service asks the Stock and the Payment service, and puts
 * work that can wait into the To-do box. All four services send their strips to Mia's desk.
 */

const layout: SceneLayout = {
  components: [
    {
      id: "page",
      kind: "mobile",
      label: "Kai’s page",
      role: "Client",
      position: [-5.0, 0, 8.5],
      labelPlacement: "below",
    },
    {
      id: "order",
      kind: "service",
      label: "Order service",
      role: "Backend service",
      position: [-5.0, 0, 3.0],
    },
    {
      id: "stock",
      kind: "service",
      label: "Stock service",
      role: "Backend service",
      position: [-5.25, 0, -4.25],
    },
    {
      id: "pay",
      kind: "service",
      label: "Payment service",
      role: "Backend service",
      position: [2.25, 0, 1.75],
      labelPlacement: "below",
    },
    {
      id: "box",
      kind: "bucket",
      label: "To-do box",
      role: "Queue",
      position: [2.25, 0, 8.25],
      labelPlacement: "below",
    },
    {
      id: "courier",
      kind: "service",
      label: "Courier service",
      role: "Backend service",
      position: [8.25, 0, 2.25],
      labelPlacement: "below",
    },
    {
      id: "desk",
      kind: "widget",
      label: "Mia’s desk",
      role: "Dashboard",
      position: [4.75, 0, -7.25],
    },
  ],
  connections: [
    { id: "page-order", from: "page", to: "order" },
    { id: "order-stock", from: "order", to: "stock" },
    { id: "order-pay", from: "order", to: "pay" },
    { id: "order-box", from: "order", to: "box" },
    { id: "box-courier", from: "box", to: "courier" },
    { id: "order-desk", from: "order", to: "desk" },
    { id: "stock-desk", from: "stock", to: "desk" },
    { id: "pay-desk", from: "pay", to: "desk" },
    { id: "courier-desk", from: "courier", to: "desk" },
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

/** Kai orders, and Kai gets an answer. */
const order = () => hop("page-order", "order");
const ordered = () => answer("page-order", "ordered");

/** The Order service asks one of the two, and waits for the answer. */
const askStock = (seconds = 0.5): Beat[] => [
  hop("order-stock", "ask-stock"),
  work("stock", seconds),
  answer("order-stock", "in-stock"),
];
const askPayment = (seconds = 0.7): Beat[] => [
  hop("order-pay", "ask-payment"),
  work("pay", seconds),
  answer("order-pay", "paid"),
];
/** It asks both at once, and the Payment service takes longer. */
const askBoth = (stockSeconds: number, paySeconds: number): Beat[] => [
  send("order-stock", "request", { message: "ask-stock", duration: HOP, next: 0 }),
  hop("order-pay", "ask-payment"),
  work("stock", stockSeconds),
  answer("order-stock", "in-stock"),
  work("pay", paySeconds),
  answer("order-pay", "paid"),
];

type Service = "order" | "stock" | "pay" | "courier";

/** These services send a strip to Mia's desk, all at the same time. */
const strips = (messages: Partial<Record<Service, string>>): Beat[] => {
  const all = Object.entries(messages);
  return all.map(([service, message], index) =>
    send(`${service}-desk`, "response", {
      message,
      duration: HOP,
      next: index < all.length - 1 ? 0 : undefined,
    }),
  );
};
const ALL_STRIPS = { order: "strip-order", stock: "strip-stock", pay: "strip-pay" };

// ----- Chapter 1: Strips on the wall --------------------------------------------------------------

function onePerJob(): Beat[] {
  return [
    order(),
    ...askStock(),
    ...askPayment(),
    ordered(),
    warns("page", "too-slow"),
    wait(0.8),
    warns("desk", "no-idea"),
    wait(2.2),
    // From now on, everybody writes a strip for each job.
    ...clear("page"),
    order(),
    ...askStock(),
    says("stock", "flowers-03"),
    wait(0.6),
    ...askPayment(),
    says("pay", "money-04"),
    wait(0.6),
    says("order", "whole-07"),
    wait(0.8),
    ...strips(ALL_STRIPS),
    says("desk", "7-strips"),
    ordered(),
    says("page", "bouquet-ordered"),
    wait(1.8),
  ];
}

function whoAsked(): Beat[] {
  return [
    order(),
    ...askStock(0.3),
    ...askPayment(0.3),
    ordered(),
    ...strips(ALL_STRIPS),
    warns("desk", "which-where"),
    wait(2.2),
    says("order", "page-asked"),
    wait(0.9),
    says("stock", "order-asked"),
    says("pay", "order-asked-too"),
    wait(1.2),
    says("page", "very-top"),
    wait(1.2),
    ...strips({ order: "who-asked-order", stock: "who-asked-stock", pay: "who-asked-pay" }),
    says("desk", "family-tree"),
    wait(1.8),
  ];
}

function onKaisPhone(): Beat[] {
  return [
    order(),
    ...askBoth(0.4, 0.4),
    ordered(),
    warns("page", "waited-09"),
    wait(1.2),
    says("order", "only-07"),
    wait(0.8),
    ...strips({ order: "strip-order" }),
    warns("desk", "whos-right"),
    wait(2.4),
    // From now on, the page writes a strip as well.
    ...clear("desk"),
    says("page", "own-strip"),
    wait(1),
    order(),
    ...askBoth(0.3, 0.3),
    ordered(),
    ...strips(ALL_STRIPS),
    says("desk", "network-drawing"),
    wait(1.8),
  ];
}

// ----- Chapter 2: Where did the time go? ----------------------------------------------------------

function whoseTime(): Beat[] {
  return [
    order(),
    warns("page", "still-waiting"),
    ...askStock(),
    ...askPayment(),
    ...strips(ALL_STRIPS),
    warns("order", "mine-longest"),
    wait(1),
    warns("desk", "slow-one"),
    wait(2),
    says("order", "only-waiting"),
    wait(1.2),
    says("stock", "mine-03"),
    wait(0.8),
    warns("pay", "mine-04"),
    wait(1.2),
    says("desk", "own-work"),
    ordered(),
    ...clear("page"),
    wait(1.8),
  ];
}

function oneOrTogether(): Beat[] {
  return [
    order(),
    warns("order", "one-then-another"),
    ...askStock(0.6),
    ...askPayment(0.8),
    ordered(),
    wait(0.8),
    says("order", "both-at-once"),
    order(),
    ...askBoth(0.5, 0.4),
    ordered(),
    wait(0.8),
    says("stock", "twice-as-fast"),
    wait(0.8),
    order(),
    ...askBoth(0.2, 0.7),
    ordered(),
    warns("page", "just-as-long"),
    wait(0.8),
    warns("pay", "all-wait"),
    wait(1),
    ...strips(ALL_STRIPS),
    says("desk", "longest-counts"),
    wait(1.4),
    says("pay", "faster-now"),
    wait(0.6),
    order(),
    ...askBoth(0.2, 0.2),
    ordered(),
    says("page", "that-was-quick"),
    wait(1.8),
  ];
}

function whatWentWrong(): Beat[] {
  return [
    order(),
    ...askStock(0.3),
    hop("order-pay", "ask-payment"),
    work("pay", 0.8, { tone: "error" }),
    fails("pay", "bank-silent"),
    answer("order-pay", "no-answer", "error"),
    wait(1),
    warns("order", "once-more"),
    wait(1),
    ...askPayment(0.6),
    says("pay", "second-try"),
    ordered(),
    says("page", "bouquet-ordered"),
    wait(1),
    ...strips({ order: "strip-order", stock: "strip-stock", pay: "strip-red" }),
    says("desk", "red-try"),
    wait(1.6),
    says("order", "two-tries"),
    wait(1.8),
  ];
}

// ----- Chapter 3: Traces that help ----------------------------------------------------------------

function doneLater(): Beat[] {
  return [
    order(),
    ...askBoth(0.2, 0.2),
    hop("order-box", "slip"),
    says("box", "3-waiting"),
    ordered(),
    says("page", "thanks-ordered"),
    wait(1.4),
    ...burst({
      connection: "box-courier",
      count: 3,
      every: 0.18,
      travel: 0.5,
      message: "slip",
    }),
    says("courier", "one-trip"),
    work("courier", 0.8),
    ...strips({ courier: "strip-trip-alone" }),
    warns("desk", "whose-strip"),
    wait(2.4),
    says("box", "number-on-slip"),
    wait(0.8),
    hop("box-courier", "three-slips"),
    says("courier", "tied-to-3"),
    wait(1),
    ...strips({ courier: "strip-trip" }),
    says("desk", "trip-7"),
    wait(1.8),
  ];
}

function goodNames(): Beat[] {
  return [
    warns("order", "every-leaf"),
    ...burst({
      connection: "order-desk",
      flow: "response",
      count: 8,
      every: 0.12,
      travel: 0.5,
      message: "strip-leaf",
    }),
    warns("desk", "200-strips"),
    wait(2.2),
    warns("stock", "name-number"),
    wait(0.6),
    ...strips({ stock: "strip-number" }),
    warns("desk", "10000-names"),
    wait(2.4),
    // They tidy up.
    says("order", "only-slow"),
    wait(1),
    says("stock", "name-kind"),
    wait(1),
    says("pay", "number-detail"),
    wait(1),
    ...strips({ order: "strip-order", stock: "strip-tidy", pay: "strip-pay" }),
    says("desk", "7-clear"),
    wait(1.8),
  ];
}

// ----- Scenario: two clocks -----------------------------------------------------------------------

function answeredBefore(): Beat[] {
  return [
    order(),
    says("order", "asked-50"),
    hop("order-stock", "ask-stock"),
    warns("stock", "started-48"),
    work("stock", 0.6),
    answer("order-stock", "in-stock"),
    ...askPayment(0.4),
    ordered(),
    says("page", "bouquet-ordered"),
    wait(0.8),
    ...strips({ order: "strip-order", stock: "strip-early", pay: "strip-pay" }),
    fails("desk", "before-asked"),
    wait(2.4),
    warns("stock", "clock-slow"),
    wait(1.8),
  ];
}

function trustLengths(): Beat[] {
  return [
    says("stock", "length-03"),
    says("pay", "length-04"),
    wait(1.4),
    ...strips({ stock: "strip-early", pay: "strip-pay" }),
    work("desk", 0.8),
    says("desk", "moved"),
    wait(2.2),
    warns("desk", "a-guess"),
    wait(2.2),
    says("stock", "clock-set"),
    wait(1),
    order(),
    ...askBoth(0.3, 0.3),
    ordered(),
    ...strips(ALL_STRIPS),
    says("desk", "in-order"),
    wait(1.8),
  ];
}

// ----- Scenario: a staircase of small strips ------------------------------------------------------

function fortyQuestions(): Beat[] {
  const oneRose = (): Beat[] => [
    send("order-stock", "request", { message: "one-rose", duration: 0.26 }),
    send("order-stock", "response", { message: "one-yes", duration: 0.26, back: true }),
  ];
  return [
    order(),
    warns("order", "rose-1"),
    ...oneRose(),
    ...oneRose(),
    says("stock", "001-each"),
    ...oneRose(),
    ...oneRose(),
    ...strips({ order: "strip-order", stock: "strip-rose" }),
    warns("desk", "no-slow"),
    ...oneRose(),
    warns("page", "still-waiting"),
    ...oneRose(),
    ...oneRose(),
    ...burst({
      connection: "stock-desk",
      flow: "response",
      count: 8,
      every: 0.12,
      travel: 0.5,
      message: "strip-rose",
    }),
    fails("desk", "staircase"),
    wait(2),
  ];
}

function oneQuestion(): Beat[] {
  return [
    order(),
    says("order", "40-roses"),
    wait(1),
    hop("order-stock", "all-roses"),
    work("stock", 0.6),
    says("stock", "one-look"),
    answer("order-stock", "all-yes"),
    wait(0.8),
    ...strips({ order: "strip-order", stock: "strip-roses" }),
    says("desk", "one-strip"),
    ordered(),
    says("page", "ordered-already"),
    wait(1.8),
  ];
}

// ----- The module ----------------------------------------------------------------------------

const ALL = layout.components.map((c) => c.id);

/** The same camera in every step: all seven parts. */
const scene = (beats: Beat[]) => ({ focus: ALL, frame: ALL, beats });

export const distributedTracingModule: LearningModule = {
  id: "distributed-tracing",
  layout,
  chapters: [{ id: "strips" }, { id: "where-time-went" }, { id: "traces-that-help" }],
  steps: [
    { id: "one-per-job", chapterId: "strips", scene: scene(onePerJob()) },
    { id: "who-asked", chapterId: "strips", scene: scene(whoAsked()) },
    { id: "on-kais-phone", chapterId: "strips", scene: scene(onKaisPhone()) },
    { id: "whose-time", chapterId: "where-time-went", scene: scene(whoseTime()) },
    { id: "one-or-together", chapterId: "where-time-went", scene: scene(oneOrTogether()) },
    { id: "what-went-wrong", chapterId: "where-time-went", scene: scene(whatWentWrong()) },
    { id: "done-later", chapterId: "traces-that-help", scene: scene(doneLater()) },
    { id: "good-names", chapterId: "traces-that-help", scene: scene(goodNames()) },
  ],
  scenarios: [
    {
      id: "two-clocks",
      branchesFromStepId: "whose-time",
      steps: [
        { id: "answered-before", scene: scene(answeredBefore()) },
        { id: "trust-lengths", scene: scene(trustLengths()) },
      ],
    },
    {
      id: "small-strips",
      branchesFromStepId: "one-or-together",
      steps: [
        { id: "forty-questions", scene: scene(fortyQuestions()) },
        { id: "one-question", scene: scene(oneQuestion()) },
      ],
    },
  ],
};
