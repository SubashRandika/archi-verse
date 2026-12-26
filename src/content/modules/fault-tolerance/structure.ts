import type { Beat, FlowKind, SceneLayout } from "@/lib/scene-spec";
import { badge, burst, send, status, wait, work } from "../beats";
import type { LearningModule } from "../types";

/**
 * Fault Tolerance, a hole in the ship: scene layout, steps and scenarios. Source of truth for the
 * content: docs/modules/fault-tolerance.md (approved 2026-12-26). The text lives in ./text (server
 * only). Playback compresses time.
 *
 * Kai's page and the Front door are on the left, the two copies of the shop above and below, with
 * the Lookout between them. Shop 2 asks Reviews as well, but that wire would cross two others.
 */

const layout: SceneLayout = {
  components: [
    {
      id: "page",
      kind: "mobile",
      label: "Kai’s page",
      role: "Client",
      position: [-3, 0, 9.5],
      labelPlacement: "below",
    },
    {
      id: "door",
      kind: "gateway",
      label: "Front door",
      role: "Load balancer",
      position: [-4, 0, 4],
    },
    {
      id: "shop1",
      kind: "service",
      label: "Shop 1",
      role: "Web server",
      position: [-4.5, 0, -8.5],
    },
    {
      id: "shop2",
      kind: "service",
      label: "Shop 2",
      role: "Web server",
      position: [8.5, 0, 4.5],
      labelPlacement: "below",
    },
    {
      id: "lookout",
      kind: "identity",
      label: "Lookout",
      role: "Supervisor",
      position: [-0.5, 0, 0.5],
      labelPlacement: "right",
    },
    { id: "reviews", kind: "service", label: "Reviews", role: "Service", position: [1, 0, -13] },
    {
      id: "db",
      kind: "database",
      label: "Orders DB",
      role: "Database",
      position: [7.5, 0, -6.5],
      labelPlacement: "below",
    },
  ],
  connections: [
    { id: "page-door", from: "page", to: "door" },
    { id: "door-shop1", from: "door", to: "shop1" },
    { id: "door-shop2", from: "door", to: "shop2" },
    { id: "door-lookout", from: "door", to: "lookout" },
    { id: "lookout-shop1", from: "lookout", to: "shop1" },
    { id: "lookout-shop2", from: "lookout", to: "shop2" },
    { id: "shop1-reviews", from: "shop1", to: "reviews" },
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

/** Kai orders, and the Front door hands the order to one of the shops. */
const order = (shop: Shop): Beat[] => [hop("page-door", "order"), hop(`door-${shop}`, "order")];
/** The shop's answer goes back to Kai. */
const reply = (shop: Shop, message: string, flow: FlowKind = "response"): Beat[] => [
  answer(`door-${shop}`, message, flow),
  answer("page-door", message, flow),
];
const errorPage = (): Beat[] => [
  answer("page-door", "error-page", "error"),
  status("page", "error", badge("error-page")),
];

/** The Lookout asks a shop whether it's there. */
const call = (shop: Shop) => hop(`lookout-${shop}`, "are-you-there");
const restart = (shop: Shop) => hop(`lookout-${shop}`, "start-again");

const stopped = (id: string) => status(id, "error", badge("stopped"));

// ----- Chapter 1: Something always breaks ---------------------------------------------------------

function oneSmallHole(): Beat[] {
  const askTotal = [hop("page-door", "two-kettles"), hop("door-shop1", "two-kettles")];
  return [
    status("shop1", "warning", badge("price-comma")),
    wait(1.4),
    ...askTotal,
    work("shop1", 0.5, { tone: "warning" }),
    status("shop1", "warning", badge("nan")),
    wait(1),
    ...reply("shop1", "total-nan", "error"),
    status("page", "error", badge("total-nan")),
    wait(2),
    // The price is checked before it's used.
    status("page", null),
    status("shop1", null),
    ...askTotal,
    work("shop1", 0.5),
    status("shop1", "info", badge("comma-means")),
    wait(0.8),
    ...reply("shop1", "total-60"),
    status("page", "info", badge("total-60")),
    wait(1.8),
  ];
}

function whichHole(): Beat[] {
  const ask = (id: string, tone: "info" | "warning", label: string): Beat[] => [
    work(id, 0.4),
    status(id, tone, badge(label)),
    wait(0.9),
  ];
  return [
    ...ask("reviews", "info", "fine-without"),
    ...ask("shop1", "warning", "no-shop"),
    ...ask("db", "warning", "no-orders"),
    ...ask("door", "warning", "no-way-in"),
    wait(0.8),
    stopped("shop1"),
    wait(0.8),
    hop("page-door", "order"),
    hop("door-shop1", "order", "error"),
    ...errorPage(),
    wait(1.8),
  ];
}

function twoOfEverything(): Beat[] {
  return [
    status("shop2", "info", badge("open-too")),
    wait(1.2),
    stopped("shop1"),
    wait(0.8),
    hop("page-door", "order"),
    status("door", "info", badge("ask-shop2")),
    hop("door-shop2", "order"),
    hop("shop2-db", "save-order"),
    answer("shop2-db", "saved"),
    ...reply("shop2", "ordered"),
    status("page", "info", badge("ordered")),
    wait(2),
    // Both shops need the same database.
    ...["shop1", "shop2", "door", "page"].map((id) => status(id, null)),
    wait(0.6),
    stopped("db"),
    wait(0.8),
    ...order("shop1"),
    hop("shop1-db", "save-order", "error"),
    status("shop1", "error", badge("cant-sell")),
    hop("door-shop2", "order"),
    hop("shop2-db", "save-order", "error"),
    status("shop2", "error", badge("cant-sell")),
    ...errorPage(),
    wait(1.8),
  ];
}

// ----- Chapter 2: Keep it small -------------------------------------------------------------------

function wallsInside(): Beat[] {
  const askStars = (count: number) =>
    burst({
      connection: "shop1-reviews",
      count,
      every: 0.16,
      travel: 0.6,
      message: "get-stars",
    });
  return [
    status("reviews", "warning", badge("no-answer")),
    wait(0.6),
    ...askStars(10),
    status("shop1", "error", badge("ten-busy")),
    wait(0.8),
    ...order("shop1"),
    answer("page-door", "error-page", "error"),
    status("page", "error", badge("cant-buy")),
    wait(2),
    // A wall: at most three for Reviews.
    status("page", null),
    status("shop1", "info", badge("three-lines")),
    ...askStars(3),
    wait(0.6),
    ...order("shop1"),
    hop("shop1-db", "save-order"),
    answer("shop1-db", "saved"),
    ...reply("shop1", "ordered-no-stars"),
    status("page", "info", badge("no-stars")),
    wait(1.8),
  ];
}

function theLookout(): Beat[] {
  return [
    status("shop1", "error", badge("crashed")),
    wait(0.6),
    call("shop1"),
    status("lookout", "info", badge("saw-that")),
    wait(2),
    // The next day: silence.
    status("lookout", null),
    status("shop1", null),
    wait(0.5),
    status("shop1", "warning", badge("stuck")),
    call("shop1"),
    wait(0.3),
    call("shop1"),
    wait(0.3),
    call("shop1"),
    status("lookout", "warning", badge("three-calls")),
    wait(2),
    // The third day: two different answers.
    status("lookout", null),
    status("shop1", null),
    wait(0.5),
    call("shop1"),
    answer("lookout-shop1", "im-here"),
    call("shop2"),
    answer("lookout-shop2", "im-here"),
    status("lookout", "info", badge("both-answer")),
    wait(0.8),
    hop("page-door", "how-much"),
    hop("door-shop1", "how-much"),
    status("shop1", "info", badge("three-euros")),
    answer("door-shop1", "three-euros"),
    hop("door-shop2", "how-much"),
    status("shop2", "info", badge("thirty-euros")),
    answer("door-shop2", "thirty-euros"),
    status("door", "warning", badge("three-or-thirty")),
    wait(1.8),
  ];
}

function startAgain(): Beat[] {
  const again = (pause: number): Beat[] => [
    restart("shop1"),
    work("shop1", 0.4, { tone: "error" }),
    wait(pause),
  ];
  return [
    status("shop1", "error", badge("mixed-up")),
    wait(1.4),
    status("lookout", "info", badge("start-clean")),
    restart("shop1"),
    status("shop1", null),
    work("shop1", 0.7),
    status("shop1", "info", badge("like-new")),
    wait(2),
    // The next day, it stops each time.
    status("lookout", null),
    stopped("shop1"),
    wait(0.8),
    status("lookout", "warning", badge("longer")),
    ...again(0.3),
    ...again(0.7),
    ...again(1.4),
    status("lookout", "info", badge("enough")),
    wait(1.8),
  ];
}

// ----- Chapter 3: Ready for the next one ----------------------------------------------------------

function theLogbook(): Beat[] {
  return [
    ...order("shop1"),
    work("shop1", 0.5),
    hop("shop1-db", "save-paid"),
    status("db", "info", badge("paid")),
    wait(1),
    stopped("shop1"),
    wait(0.8),
    hop("door-shop2", "order"),
    status("shop2", "info", badge("whats-done")),
    hop("shop2-db", "read-order"),
    answer("shop2-db", "already-paid"),
    wait(1.2),
    status("shop2", "info", badge("then-pack")),
    work("shop2", 0.6),
    hop("shop2-db", "save-packed"),
    work("shop2", 0.6),
    hop("shop2-db", "save-sent"),
    status("db", "info", badge("all-done")),
    wait(0.8),
    ...reply("shop2", "ordered"),
    status("page", "info", badge("paid-once")),
    wait(1.8),
  ];
}

function lifeboatDrill(): Beat[] {
  const stopShop1 = (): Beat[] => [
    status("lookout", "info", badge("drill")),
    wait(1),
    hop("lookout-shop1", "stop"),
    status("shop1", "info", badge("on-purpose")),
    wait(1),
  ];
  return [
    ...stopShop1(),
    hop("page-door", "order"),
    status("door", "warning", badge("still-asking")),
    hop("door-shop1", "order", "error"),
    ...errorPage(),
    wait(1.8),
    status("lookout", "info", badge("stop-drill")),
    restart("shop1"),
    status("shop1", null),
    wait(1.6),
    // The Front door learns to try the other one, and they do it again.
    status("page", null),
    status("door", "info", badge("ask-other")),
    wait(1.4),
    ...stopShop1(),
    hop("page-door", "order"),
    hop("door-shop1", "order", "error"),
    hop("door-shop2", "order"),
    hop("shop2-db", "save-order"),
    answer("shop2-db", "saved"),
    ...reply("shop2", "ordered"),
    status("page", "info", badge("didnt-notice")),
    wait(1.8),
  ];
}

// ----- Scenario: two captains ---------------------------------------------------------------------

function onlySlow(): Beat[] {
  return [
    status("shop1", "warning", badge("frozen")),
    wait(0.8),
    call("shop1"),
    wait(0.4),
    call("shop1"),
    status("lookout", "info", badge("one-gone")),
    wait(1),
    hop("lookout-shop2", "take-over"),
    work("shop2", 0.5),
    hop("shop2-db", "send-kettle"),
    status("shop2", "info", badge("sent-it")),
    wait(1.2),
    // Shop 1 wakes up, and doesn't know that it was away.
    status("shop1", "warning", badge("where-was-i")),
    wait(1),
    hop("shop1-db", "send-kettle", "error"),
    status("db", "error", badge("sent-twice")),
    wait(0.8),
    answer("page-door", "two-parcels", "error"),
    status("page", "error", badge("two-kettles")),
    wait(1.8),
  ];
}

function newestNumber(): Beat[] {
  return [
    status("shop1", "warning", badge("number-1")),
    wait(1.2),
    hop("lookout-shop2", "turn-2"),
    status("shop2", "info", badge("number-2")),
    wait(0.8),
    hop("shop2-db", "send-2"),
    status("db", "info", badge("newest-2")),
    wait(2),
    hop("shop1-db", "send-1"),
    status("db", "info", badge("too-old")),
    answer("shop1-db", "refused", "error"),
    wait(1),
    answer("page-door", "one-parcel"),
    status("page", "info", badge("one-kettle")),
    wait(1.8),
  ];
}

// ----- Scenario: the poison order -----------------------------------------------------------------

/** The Orders DB hands order 4 to a shop, and the shop crashes. */
const orderFour = (shop: Shop): Beat[] => [
  answer(`${shop}-db`, "order-4", "request"),
  work(shop, 0.4, { tone: "error" }),
  status(shop, "error", badge("crash-4")),
];

function everyCopy(): Beat[] {
  return [
    ...orderFour("shop1"),
    wait(1.4),
    restart("shop1"),
    status("shop1", null),
    ...orderFour("shop2"),
    wait(0.8),
    status("db", "warning", badge("four-first")),
    wait(0.8),
    status("lookout", "warning", badge("again")),
    restart("shop2"),
    status("shop2", null),
    ...orderFour("shop1"),
    wait(0.4),
    restart("shop1"),
    ...orderFour("shop2"),
    wait(0.4),
    status("page", "error", badge("where-kettle")),
    wait(1.8),
  ];
}

function putAside(): Beat[] {
  return [
    status("db", "info", badge("try-3")),
    wait(1),
    ...orderFour("shop1"),
    wait(1.2),
    status("db", "info", badge("aside")),
    wait(1.2),
    ...burst({
      connection: "shop2-db",
      count: 6,
      every: 0.2,
      travel: 0.5,
      message: "next-orders",
      back: true,
    }),
    work("shop2", 0.5),
    status("shop2", "info", badge("five-to-ten")),
    wait(0.6),
    ...reply("shop2", "one-parcel"),
    status("page", "info", badge("there-it-is")),
    wait(0.8),
    status("lookout", "info", badge("mia-four")),
    wait(1.8),
  ];
}

// ----- The module ----------------------------------------------------------------------------

const ALL = layout.components.map((c) => c.id);
const without = (...left: string[]) => ALL.filter((id) => !left.includes(id));

/** The same camera in every step: all seven parts. */
const scene = (focus: string[], beats: Beat[]) => ({ focus, frame: ALL, beats });

export const faultToleranceModule: LearningModule = {
  id: "fault-tolerance",
  layout,
  chapters: [{ id: "something-breaks" }, { id: "keep-it-small" }, { id: "ready-for-the-next-one" }],
  steps: [
    {
      id: "one-small-hole",
      chapterId: "something-breaks",
      scene: scene(["page", "door", "shop1"], oneSmallHole()),
    },
    {
      id: "which-hole",
      chapterId: "something-breaks",
      scene: scene(without("shop2", "lookout"), whichHole()),
    },
    {
      id: "two-of-everything",
      chapterId: "something-breaks",
      scene: scene(without("reviews", "lookout"), twoOfEverything()),
    },
    {
      id: "walls-inside",
      chapterId: "keep-it-small",
      scene: scene(without("shop2", "lookout"), wallsInside()),
    },
    {
      id: "the-lookout",
      chapterId: "keep-it-small",
      scene: scene(without("reviews", "db"), theLookout()),
    },
    {
      id: "start-again",
      chapterId: "keep-it-small",
      scene: scene(["shop1", "lookout"], startAgain()),
    },
    {
      id: "the-logbook",
      chapterId: "ready-for-the-next-one",
      scene: scene(without("reviews", "lookout"), theLogbook()),
    },
    {
      id: "lifeboat-drill",
      chapterId: "ready-for-the-next-one",
      scene: scene(without("reviews"), lifeboatDrill()),
    },
  ],
  scenarios: [
    {
      id: "two-captains",
      branchesFromStepId: "the-lookout",
      steps: [
        { id: "only-slow", scene: scene(without("reviews"), onlySlow()) },
        { id: "newest-number", scene: scene(without("reviews"), newestNumber()) },
      ],
    },
    {
      id: "poison-order",
      branchesFromStepId: "start-again",
      steps: [
        { id: "every-copy", scene: scene(without("reviews"), everyCopy()) },
        { id: "put-aside", scene: scene(without("reviews"), putAside()) },
      ],
    },
  ],
};
