import type { Beat, FlowKind, SceneLayout } from "@/lib/scene-spec";
import { badge, burst, send, status, wait, work } from "../beats";
import type { LearningModule } from "../types";

/**
 * Observability, "Who's been in the kitchen?": scene layout, steps and scenarios.
 * Source of truth for the content: docs/modules/observability.md (approved 2026-12-27).
 * The text lives in ./text (server only). Playback compresses time.
 *
 * Orders travel along the top, from Kai's page to the Voucher service. Clues travel down to the
 * Collector, and from there to Mia's desk.
 */

const layout: SceneLayout = {
  components: [
    {
      id: "page",
      kind: "mobile",
      label: "Kai’s page",
      role: "Client",
      position: [-4.75, 0, 7.75],
      labelPlacement: "below",
    },
    { id: "door", kind: "gateway", label: "Front door", role: "Gateway", position: [-5, 0, 2.5] },
    {
      id: "tickets",
      kind: "service",
      label: "Ticket service",
      role: "Backend service",
      position: [-4.75, 0, -4.75],
    },
    {
      id: "vouchers",
      kind: "service",
      label: "Voucher service",
      role: "Backend service",
      position: [1.75, 0, -8.75],
    },
    {
      id: "collector",
      kind: "hop",
      label: "Collector",
      role: "Telemetry",
      position: [2.25, 0, 0.75],
      labelPlacement: "below",
    },
    {
      id: "desk",
      kind: "widget",
      label: "Mia’s desk",
      role: "Dashboard",
      position: [9, 0, -2],
      labelPlacement: "below",
    },
  ],
  connections: [
    { id: "page-door", from: "page", to: "door" },
    { id: "door-tickets", from: "door", to: "tickets" },
    { id: "tickets-vouchers", from: "tickets", to: "vouchers" },
    { id: "door-collector", from: "door", to: "collector" },
    { id: "tickets-collector", from: "tickets", to: "collector" },
    { id: "vouchers-collector", from: "vouchers", to: "collector" },
    { id: "collector-desk", from: "collector", to: "desk" },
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

type Part = "door" | "tickets" | "vouchers";
/** A part hands a clue to the Collector, and the Collector hands clues to Mia's desk. */
const clue = (from: Part, message: string) => hop(`${from}-collector`, message, "response");
const show = (message: string) => hop("collector-desk", message, "response");

/** An order from Kai's page to the Ticket service. */
const orderIn = (message = "order"): Beat[] => [
  hop("page-door", message),
  hop("door-tickets", message),
];
const ticketOut = (): Beat[] => [answer("door-tickets", "ticket"), answer("page-door", "ticket")];
const kaiHasTicket = (): Beat[] => [...ticketOut(), says("page", "your-ticket")];
const checkVoucher = (message = "check") => hop("tickets-vouchers", message);
const voucherOk = () => answer("tickets-vouchers", "valid");

/** An order whose number goes with it, all the way to the Voucher service. */
const numberedOrder = (): Beat[] => [
  hop("page-door", "order-voucher"),
  says("door", "number-4bf9"),
  wait(0.6),
  hop("door-tickets", "traced-order"),
  says("tickets", "passed-on"),
  wait(0.6),
  checkVoucher("traced-check"),
  says("vouchers", "here-too"),
];
const spansOfAll = (): Beat[] => [
  clue("door", "span"),
  clue("tickets", "span"),
  clue("vouchers", "span"),
];

// ----- Chapter 1: Seeing inside -------------------------------------------------------------------

function allGreen(): Beat[] {
  const parts: Part[] = ["door", "tickets", "vouchers"];
  return [
    answer("collector-desk", "health", "request"),
    ...parts.flatMap((id) => [
      answer(`${id}-collector`, "health", "request"),
      says(id, "fine"),
      clue(id, "healthy"),
    ]),
    show("healthy"),
    says("desk", "all-green"),
    wait(1.2),
    ...orderIn("order-voucher"),
    checkVoucher(),
    warns("page", "still-waiting"),
    work("vouchers", 1.6),
    says("desk", "average-45"),
    wait(2.2),
    warns("desk", "but-why"),
    wait(1.4),
    voucherOk(),
    ...kaiHasTicket(),
    wait(1.8),
  ];
}

function threeClues(): Beat[] {
  return [
    ...orderIn(),
    work("tickets", 1, { tone: "warning" }),
    says("door", "one-more-slow"),
    clue("door", "metric"),
    warns("tickets", "815-ms"),
    clue("tickets", "span"),
    wait(1.6),
    warns("tickets", "old-plan"),
    clue("tickets", "log"),
    ...ticketOut(),
    wait(0.8),
    show("metric"),
    says("desk", "metric-slow"),
    wait(2),
    show("span"),
    says("desk", "trace-tickets"),
    wait(2),
    show("log"),
    says("desk", "log-plan"),
    wait(1.8),
    says("tickets", "new-plan"),
    wait(0.8),
    ...orderIn(),
    ...kaiHasTicket(),
    wait(1.8),
  ];
}

function oneNumber(): Beat[] {
  return [
    ...burst({ connection: "page-door", count: 4, every: 0.2, travel: 0.5, message: "order" }),
    ...burst({
      connection: "door-collector",
      flow: "response",
      count: 4,
      every: 0.2,
      travel: 0.5,
      message: "mixed-lines",
    }),
    show("mixed-lines"),
    warns("desk", "677-lines"),
    wait(2.4),
    ...numberedOrder(),
    work("vouchers", 1),
    ...spansOfAll(),
    show("six-lines"),
    says("desk", "6-lines"),
    wait(0.8),
    voucherOk(),
    ...kaiHasTicket(),
    wait(1.8),
  ];
}

// ----- Chapter 2: Leaving good clues --------------------------------------------------------------

function whatMatters(): Beat[] {
  return [
    ...orderIn("order-voucher"),
    checkVoucher(),
    work("vouchers", 1, { tone: "warning" }),
    warns("vouchers", "something-slow"),
    clue("vouchers", "vague"),
    show("vague"),
    warns("desk", "what-for-whom"),
    voucherOk(),
    ...ticketOut(),
    wait(1.4),
    // The next order: everybody writes down the details, too.
    status("vouchers", null),
    hop("page-door", "order-voucher"),
    says("door", "app-cinema"),
    clue("door", "details"),
    wait(0.6),
    hop("door-tickets", "order-voucher"),
    says("tickets", "card-voucher"),
    clue("tickets", "details"),
    wait(0.6),
    checkVoucher(),
    work("vouchers", 0.8),
    says("vouchers", "took-812"),
    clue("vouchers", "details"),
    wait(0.6),
    show("details"),
    says("desk", "now-i-can-ask"),
    wait(0.8),
    voucherOk(),
    ...kaiHasTicket(),
    wait(1.8),
  ];
}

function notInThere(): Beat[] {
  return [
    says("page", "paying"),
    wait(0.8),
    ...orderIn("pay"),
    fails("tickets", "card-noted"),
    wait(0.8),
    clue("tickets", "secret"),
    fails("collector", "copied-3"),
    wait(0.8),
    show("secret"),
    fails("desk", "all-read"),
    wait(2.4),
    // The new rule: a short list, and somebody who checks.
    ...clear("collector", "desk"),
    says("tickets", "only-app-cinema"),
    wait(1.2),
    ...orderIn("pay"),
    clue("tickets", "slipped"),
    work("collector", 0.8),
    says("collector", "password-removed"),
    wait(0.8),
    show("clean"),
    says("desk", "nothing-private"),
    wait(0.8),
    ...ticketOut(),
    says("page", "paid"),
    wait(1.8),
  ];
}

function collectIt(): Beat[] {
  return [
    warns("collector", "slow-500"),
    ...orderIn(),
    clue("tickets", "details"),
    warns("tickets", "waiting-receipt"),
    wait(0.4),
    warns("page", "still-waiting"),
    work("collector", 2, { tone: "warning" }),
    answer("tickets-collector", "receipt"),
    ...ticketOut(),
    ...clear("page"),
    wait(0.6),
    // From now on, the clue goes into a box, and nobody waits.
    says("tickets", "in-background"),
    wait(0.8),
    ...orderIn(),
    send("tickets-collector", "response", { message: "details", duration: 1.6, next: 0 }),
    ...kaiHasTicket(),
    wait(1),
    work("collector", 0.8),
    says("collector", "50-at-a-time"),
    wait(0.8),
    show("batch"),
    says("desk", "few-lost"),
    wait(1.8),
  ];
}

// ----- Chapter 3: Finding the answer --------------------------------------------------------------

function alarmToCause(): Beat[] {
  return [
    warns("vouchers", "92-busy"),
    wait(0.8),
    clue("vouchers", "busy"),
    show("busy"),
    says("desk", "till-morning"),
    wait(2.2),
    // An hour later.
    status("vouchers", null),
    ...orderIn(),
    answer("door-tickets", "failed", "error"),
    answer("page-door", "failed", "error"),
    fails("page", "order-failed"),
    clue("door", "errors"),
    show("errors"),
    fails("desk", "alarm"),
    wait(2),
    says("door", "5-ms"),
    wait(1),
    fails("tickets", "stops-here"),
    wait(1.4),
    clue("tickets", "disk-full"),
    show("disk-full"),
    warns("desk", "log-disk"),
    wait(1.8),
    says("tickets", "room-again"),
    wait(0.6),
    ...orderIn(),
    ...kaiHasTicket(),
    wait(1.8),
  ];
}

function goodAndBad(): Beat[] {
  return [
    ...orderIn("order-voucher"),
    checkVoucher(),
    warns("page", "still-waiting"),
    work("vouchers", 2),
    voucherOk(),
    ...ticketOut(),
    ...clear("page"),
    show("two-heaps"),
    says("desk", "48-slow"),
    wait(2.2),
    warns("desk", "not-app"),
    wait(2),
    warns("desk", "not-cinema"),
    wait(2),
    says("desk", "voucher-all"),
    wait(1.4),
    fails("vouchers", "whole-list"),
    work("vouchers", 2, { tone: "error" }),
    says("vouchers", "looks-up"),
    wait(0.8),
    ...orderIn("order-voucher"),
    checkVoucher(),
    voucherOk(),
    ...kaiHasTicket(),
    wait(1.8),
  ];
}

// ----- Scenario: the trail breaks off -------------------------------------------------------------

function notPassedOn(): Beat[] {
  return [
    hop("page-door", "order-voucher"),
    says("door", "number-4bf9"),
    wait(0.8),
    hop("door-tickets", "traced-order"),
    warns("tickets", "and-then"),
    wait(1),
    checkVoucher(),
    warns("vouchers", "new-c07e"),
    wait(0.6),
    warns("page", "still-waiting"),
    work("vouchers", 1.6, { tone: "warning" }),
    clue("door", "span"),
    clue("tickets", "span"),
    clue("vouchers", "other-trail"),
    show("span"),
    show("other-trail"),
    fails("desk", "two-halves"),
    wait(1.8),
  ];
}

function passItOn(): Beat[] {
  return [
    ...numberedOrder(),
    work("vouchers", 1.8),
    ...spansOfAll(),
    show("whole-trail"),
    says("desk", "one-trail"),
    wait(1),
    warns("vouchers", "812-of-830"),
    wait(1.2),
    voucherOk(),
    ...kaiHasTicket(),
    wait(1.8),
  ];
}

// ----- Scenario: one in a hundred -----------------------------------------------------------------

const manyTrails = () =>
  burst({
    connection: "door-collector",
    flow: "response",
    count: 5,
    every: 0.16,
    travel: 0.5,
    message: "span",
  });

function chosenAtStart(): Beat[] {
  return [
    ...manyTrails(),
    warns("collector", "so-many"),
    wait(1.6),
    says("door", "keep-1"),
    wait(1.8),
    hop("page-door", "order-voucher"),
    warns("door", "not-this-one"),
    wait(0.8),
    hop("door-tickets", "not-sampled"),
    checkVoucher(),
    warns("page", "still-waiting"),
    work("vouchers", 2),
    work("desk", 0.8),
    fails("desk", "trails-none"),
    wait(1.8),
  ];
}

function chosenAtEnd(): Beat[] {
  return [
    hop("page-door", "order-voucher"),
    clue("door", "span"),
    warns("collector", "wait-and-see"),
    hop("door-tickets", "traced-order"),
    clue("tickets", "span"),
    checkVoucher("traced-check"),
    warns("page", "still-waiting"),
    work("vouchers", 2),
    voucherOk(),
    clue("vouchers", "span"),
    ...kaiHasTicket(),
    wait(0.4),
    says("collector", "slow-keep"),
    wait(2),
    ...manyTrails(),
    says("collector", "good-1-in-100"),
    wait(1.6),
    show("whole-trail"),
    says("desk", "here-it-is"),
    wait(1.8),
  ];
}

// ----- The module ----------------------------------------------------------------------------

const ALL = layout.components.map((c) => c.id);

/** The same camera in every step: all six parts. */
const scene = (beats: Beat[]) => ({ focus: ALL, frame: ALL, beats });

export const observabilityModule: LearningModule = {
  id: "observability",
  layout,
  chapters: [{ id: "seeing-inside" }, { id: "good-clues" }, { id: "finding-the-answer" }],
  steps: [
    { id: "all-green", chapterId: "seeing-inside", scene: scene(allGreen()) },
    { id: "three-clues", chapterId: "seeing-inside", scene: scene(threeClues()) },
    { id: "one-number", chapterId: "seeing-inside", scene: scene(oneNumber()) },
    { id: "what-matters", chapterId: "good-clues", scene: scene(whatMatters()) },
    { id: "not-in-there", chapterId: "good-clues", scene: scene(notInThere()) },
    { id: "collect-it", chapterId: "good-clues", scene: scene(collectIt()) },
    { id: "alarm-to-cause", chapterId: "finding-the-answer", scene: scene(alarmToCause()) },
    { id: "good-and-bad", chapterId: "finding-the-answer", scene: scene(goodAndBad()) },
  ],
  scenarios: [
    {
      id: "broken-trail",
      branchesFromStepId: "one-number",
      steps: [
        { id: "not-passed-on", scene: scene(notPassedOn()) },
        { id: "pass-it-on", scene: scene(passItOn()) },
      ],
    },
    {
      id: "one-in-a-hundred",
      branchesFromStepId: "collect-it",
      steps: [
        { id: "chosen-at-start", scene: scene(chosenAtStart()) },
        { id: "chosen-at-end", scene: scene(chosenAtEnd()) },
      ],
    },
  ],
};
