import type { Beat, FlowKind, SceneLayout } from "@/lib/scene-spec";
import { badge, burst, link, send, status, wait, work } from "../beats";
import type { LearningModule } from "../types";

/**
 * Redundancy, one more than you need: scene layout, steps and scenarios. Source of truth for the
 * content: docs/modules/redundancy.md (approved 2026-12-27). The text lives in ./text (server
 * only). Playback compresses time.
 *
 * The Front door is on the left, the three shops in the middle, and the two databases on the right.
 * After a change-over all shops write to the Orders copy, but only Shop 3 has a wire to it: the
 * others would cross something.
 */

const layout: SceneLayout = {
  components: [
    {
      id: "page",
      kind: "mobile",
      label: "Kai’s page",
      role: "Client",
      position: [-2.75, 0, 8.75],
      labelPlacement: "below",
    },
    {
      id: "door",
      kind: "gateway",
      label: "Front door",
      role: "Load balancer",
      position: [-4.5, 0, 3.5],
    },
    {
      id: "shop1",
      kind: "service",
      label: "Shop 1",
      role: "Web server",
      position: [-5.5, 0, -7.5],
    },
    { id: "shop2", kind: "service", label: "Shop 2", role: "Web server", position: [2, 0, -2] },
    {
      id: "shop3",
      kind: "service",
      label: "Shop 3",
      role: "Web server",
      position: [6, 0, 6],
      labelPlacement: "below",
    },
    { id: "db", kind: "database", label: "Orders DB", role: "Database", position: [4, 0, -10] },
    {
      id: "copy",
      kind: "database",
      label: "Orders copy",
      role: "Database",
      position: [9, 0, -3],
      labelPlacement: "below",
    },
  ],
  connections: [
    { id: "page-door", from: "page", to: "door" },
    { id: "door-shop1", from: "door", to: "shop1" },
    { id: "door-shop2", from: "door", to: "shop2" },
    { id: "door-shop3", from: "door", to: "shop3" },
    { id: "shop1-db", from: "shop1", to: "db" },
    { id: "shop2-db", from: "shop2", to: "db" },
    { id: "shop3-db", from: "shop3", to: "db" },
    { id: "shop3-copy", from: "shop3", to: "copy" },
    { id: "db-copy", from: "db", to: "copy" },
  ],
};

/** Travel time over one wire (compressed). */
const HOP = 0.42;

const hop = (connection: string, message: string, flow: FlowKind = "request") =>
  send(connection, flow, { message, duration: HOP });
const answer = (connection: string, message: string, flow: FlowKind = "response") =>
  send(connection, flow, { message, duration: HOP, back: true });

type Shop = "shop1" | "shop2" | "shop3";
/** A shop's way to a database. Only Shop 3 has one to the copy. */
type Store = "shop1-db" | "shop2-db" | "shop3-db" | "shop3-copy";

/** Kai asks for something, and the Front door hands it to one of the shops. */
const ask = (shop: Shop, message = "order"): Beat[] => [
  hop("page-door", message),
  hop(`door-${shop}`, message),
];
/** The shop's answer goes back to Kai. */
const reply = (shop: Shop, message = "ordered", flow: FlowKind = "response"): Beat[] => [
  answer(`door-${shop}`, message, flow),
  answer("page-door", message, flow),
];
const save = (store: Store): Beat[] => [hop(store, "save-order"), answer(store, "saved")];
const passOn = () => hop("db-copy", "pass-on");

const says = (id: string, label: string) => status(id, "info", badge(label));
const warns = (id: string, label: string) => status(id, "warning", badge(label));
const fails = (id: string, label: string) => status(id, "error", badge(label));
const stopped = (id: string) => fails(id, "stopped");
const clear = (...ids: string[]) => ids.map((id) => status(id, null));

/** Many people order at once at one of the shops. */
const rush = (shop: Shop, count: number) =>
  burst({ connection: `door-${shop}`, count, every: 0.14, travel: 0.5, message: "order" });

// ----- Chapter 1: How many spares? ----------------------------------------------------------------

function oneMore(): Beat[] {
  return [
    says("shop1", "can-50"),
    wait(1),
    warns("door", "rush-70"),
    ...rush("shop1", 4),
    ...rush("shop2", 4),
    wait(0.6),
    stopped("shop1"),
    wait(0.8),
    hop("page-door", "order"),
    ...rush("shop2", 8),
    fails("shop2", "too-many"),
    wait(0.8),
    fails("page", "still-waiting"),
    wait(2),
    // The next rush: there's a third shop.
    ...clear("page", "shop1", "shop2"),
    says("shop3", "one-more"),
    wait(2),
    stopped("shop1"),
    wait(0.8),
    ...rush("shop2", 4),
    says("shop2", "35-for-me"),
    hop("page-door", "order"),
    ...rush("shop3", 4),
    says("shop3", "35-too"),
    ...save("shop3-db"),
    ...reply("shop3"),
    says("page", "ordered"),
    wait(1.8),
  ];
}

function playOrWait(): Beat[] {
  const shops: Shop[] = ["shop1", "shop2", "shop3"];
  return [
    // Everybody works.
    says("door", "one-each"),
    ...shops.flatMap((shop) => [hop(`door-${shop}`, "order"), says(shop, "working")]),
    wait(2),
    // One only waits.
    status("door", null),
    says("shop3", "only-waiting"),
    wait(1.6),
    stopped("shop1"),
    wait(0.8),
    hop("page-door", "order"),
    warns("door", "your-turn"),
    hop("door-shop3", "please-start"),
    warns("page", "a-moment"),
    work("shop3", 1),
    says("shop3", "working"),
    ...save("shop3-db"),
    ...reply("shop3"),
    says("page", "ordered"),
    wait(1.8),
  ];
}

function howReady(): Beat[] {
  const readPrices = (seconds: number): Beat[] => [
    hop("shop3-db", "read-prices"),
    answer("shop3-db", "prices"),
    work("shop3", seconds, { tone: "warning" }),
  ];
  const shop1Stops = (spare: string): Beat[] => [
    says("shop3", spare),
    wait(1.9),
    stopped("shop1"),
    wait(0.8),
    ...ask("shop3"),
  ];
  return [
    ...shop1Stops("switched-off"),
    warns("shop3", "start-read"),
    warns("page", "waiting-waiting"),
    work("shop3", 1.2, { tone: "warning" }),
    ...readPrices(1.2),
    ...reply("shop3"),
    ...clear("page", "shop1"),
    // The second time, it's on already.
    ...shop1Stops("no-prices"),
    warns("page", "waiting"),
    ...readPrices(0.6),
    wait(0.5),
    ...reply("shop3"),
    ...clear("page", "shop1"),
    // The third time, it knows everything.
    ...shop1Stops("prices-ready"),
    ...reply("shop3"),
    says("page", "ordered"),
    wait(1.8),
  ];
}

// ----- Chapter 2: Two notebooks -------------------------------------------------------------------

function copyTheOrders(): Beat[] {
  return [
    stopped("shop1"),
    wait(1),
    ...ask("shop2", "where-order"),
    says("shop2", "ask-db"),
    hop("shop2-db", "read-order"),
    answer("shop2-db", "order-6"),
    ...reply("shop2", "order-6"),
    wait(1),
    says("copy", "write-too"),
    wait(2),
    ...ask("shop2"),
    hop("shop2-db", "save-order"),
    says("db", "order-7"),
    wait(0.5),
    passOn(),
    says("copy", "order-7-too"),
    answer("shop2-db", "saved"),
    ...reply("shop2"),
    says("page", "ordered"),
    wait(1.8),
  ];
}

function yesOrWait(): Beat[] {
  return [
    ...ask("shop2"),
    hop("shop2-db", "save-order"),
    says("db", "pass-it-on"),
    answer("shop2-db", "saved"),
    ...reply("shop2"),
    says("page", "ordered"),
    wait(1.9),
    stopped("db"),
    wait(1),
    fails("copy", "what-8"),
    wait(1),
    fails("page", "where-kettle"),
    wait(2.2),
    // The next time, the yes waits for the copy.
    ...clear("db", "copy", "page"),
    wait(0.6),
    ...ask("shop2"),
    hop("shop2-db", "save-order"),
    warns("db", "wait-for-copy"),
    wait(0.6),
    passOn(),
    work("copy", 0.6),
    says("copy", "got-it"),
    answer("db-copy", "copy-has-it"),
    answer("shop2-db", "saved"),
    ...reply("shop2"),
    status("db", null),
    says("page", "ordered-later"),
    wait(1.8),
  ];
}

function changingOver(): Beat[] {
  return [
    stopped("db"),
    wait(1),
    says("copy", "in-charge-now"),
    wait(1.4),
    ...ask("shop3"),
    hop("shop3-db", "save-order", "error"),
    fails("shop3", "db-hello"),
    ...reply("shop3", "error-page", "error"),
    fails("page", "cant-buy"),
    wait(2),
    // The shops learn to ask both.
    status("page", null),
    says("shop3", "who-in-charge"),
    hop("shop3-copy", "in-charge"),
    answer("shop3-copy", "i-am"),
    wait(0.6),
    ...save("shop3-copy"),
    ...reply("shop3"),
    says("page", "ordered"),
    wait(1.4),
    // The old one comes back, and follows.
    says("db", "now-the-copy"),
    answer("db-copy", "pass-on", "request"),
    wait(1.8),
  ];
}

// ----- Chapter 3: Spares you can trust ------------------------------------------------------------

function notOneBus(): Beat[] {
  const dark = (...ids: string[]) => ids.flatMap((id) => [fails(id, "no-power"), wait(0.15)]);
  const everything = ["shop1", "shop2", "shop3", "db", "copy"];
  return [
    wait(0.6),
    ...dark(...everything),
    wait(0.6),
    hop("page-door", "order"),
    answer("page-door", "error-page", "error"),
    fails("page", "nobody-there"),
    wait(2),
    // Three towns.
    ...clear("page", ...everything),
    wait(0.4),
    says("shop1", "north"),
    says("db", "north"),
    wait(0.4),
    says("shop2", "south"),
    says("copy", "south"),
    wait(0.4),
    says("shop3", "east"),
    wait(2),
    ...dark("shop1", "db"),
    wait(0.8),
    says("copy", "in-charge-now"),
    wait(0.6),
    ...ask("shop3"),
    ...save("shop3-copy"),
    ...reply("shop3"),
    says("page", "ordered"),
    wait(1),
    warns("door", "my-spare"),
    wait(1.8),
  ];
}

function letEveryonePlay(): Beat[] {
  const buyAtCopy = [...ask("shop3"), ...save("shop3-copy"), ...reply("shop3")];
  return [
    says("copy", "waiting-a-year"),
    wait(2),
    stopped("db"),
    wait(0.8),
    fails("copy", "old-password"),
    ...ask("shop3"),
    hop("shop3-copy", "save-order", "error"),
    ...reply("shop3", "error-page", "error"),
    fails("page", "cant-buy"),
    wait(2),
    // From now on, they swap on purpose.
    ...clear("page", "copy"),
    says("db", "your-turn-today"),
    wait(0.6),
    hop("db-copy", "take-charge"),
    says("copy", "in-charge"),
    ...buyAtCopy,
    says("page", "ordered"),
    wait(2),
    stopped("db"),
    says("copy", "did-on-tuesday"),
    wait(0.6),
    ...buyAtCopy,
    wait(1.8),
  ];
}

// ----- Scenario: the copied mistake ---------------------------------------------------------------

function theCopyToo(): Beat[] {
  return [
    wait(0.6),
    fails("db", "delete-all"),
    wait(0.8),
    hop("db-copy", "delete-all", "error"),
    fails("copy", "deleted-too"),
    wait(1.4),
    ...ask("shop2", "where-order"),
    hop("shop2-db", "read-order"),
    answer("shop2-db", "no-rows", "error"),
    fails("shop2", "no-orders"),
    wait(0.8),
    ...reply("shop2", "not-found", "error"),
    fails("page", "where-order"),
    wait(1.8),
  ];
}

function yesterdaysNotebook(): Beat[] {
  return [
    work("db", 0.6),
    says("db", "last-backup"),
    wait(2.2),
    work("db", 0.8),
    says("db", "plus-today"),
    wait(1),
    passOn(),
    says("copy", "order-7-too"),
    wait(1),
    ...ask("shop2", "where-order"),
    hop("shop2-db", "read-order"),
    answer("shop2-db", "order-7"),
    ...reply("shop2", "order-7"),
    says("page", "there-it-is"),
    wait(1.8),
  ];
}

// ----- Scenario: the notebook that stopped --------------------------------------------------------

/** Kai asks for an order while the copy is in charge. */
const askTheCopy = (found: boolean): Beat[] => {
  const [message, flow] = found
    ? (["order-7", "response"] as const)
    : (["not-found", "error"] as const);
  return [
    ...ask("shop3", "where-order"),
    hop("shop3-copy", "read-order"),
    answer("shop3-copy", found ? "order-7" : "no-rows", flow),
    ...reply("shop3", message, flow),
  ];
};

function weeksBehind(): Beat[] {
  return [
    link("db-copy", "broken"),
    warns("copy", "no-news"),
    wait(1),
    ...ask("shop2"),
    ...save("shop2-db"),
    says("db", "order-7-8-9"),
    ...reply("shop2"),
    says("page", "ordered"),
    wait(2),
    // Three weeks later.
    status("page", null),
    stopped("db"),
    wait(1),
    fails("copy", "weeks-old"),
    wait(0.8),
    ...askTheCopy(false),
    fails("page", "order-gone"),
    wait(1.8),
  ];
}

function howFarBehind(): Beat[] {
  return [
    link("db-copy", "broken"),
    says("db", "im-at-9"),
    wait(0.8),
    warns("copy", "im-at-7"),
    wait(1.6),
    warns("db", "behind-2"),
    wait(2),
    // Mia mends the line.
    link("db-copy", null),
    passOn(),
    passOn(),
    says("copy", "at-9-too"),
    status("db", null),
    wait(1.6),
    stopped("db"),
    wait(0.8),
    ...askTheCopy(true),
    says("page", "there-it-is"),
    wait(1.8),
  ];
}

// ----- The module ----------------------------------------------------------------------------

const ALL = layout.components.map((c) => c.id);
const without = (...left: string[]) => ALL.filter((id) => !left.includes(id));

/** The same camera in every step: all seven parts. */
const scene = (focus: string[], beats: Beat[]) => ({ focus, frame: ALL, beats });

export const redundancyModule: LearningModule = {
  id: "redundancy",
  layout,
  chapters: [{ id: "how-many-spares" }, { id: "two-notebooks" }, { id: "spares-you-can-trust" }],
  steps: [
    {
      id: "one-more",
      chapterId: "how-many-spares",
      scene: scene(without("copy"), oneMore()),
    },
    {
      id: "play-or-wait",
      chapterId: "how-many-spares",
      scene: scene(without("copy"), playOrWait()),
    },
    {
      id: "how-ready",
      chapterId: "how-many-spares",
      scene: scene(without("copy", "shop2"), howReady()),
    },
    {
      id: "copy-the-orders",
      chapterId: "two-notebooks",
      scene: scene(without("shop3"), copyTheOrders()),
    },
    {
      id: "yes-or-wait",
      chapterId: "two-notebooks",
      scene: scene(without("shop1", "shop3"), yesOrWait()),
    },
    {
      id: "changing-over",
      chapterId: "two-notebooks",
      scene: scene(without("shop1", "shop2"), changingOver()),
    },
    {
      id: "not-one-bus",
      chapterId: "spares-you-can-trust",
      scene: scene(ALL, notOneBus()),
    },
    {
      id: "let-everyone-play",
      chapterId: "spares-you-can-trust",
      scene: scene(without("shop1", "shop2"), letEveryonePlay()),
    },
  ],
  scenarios: [
    {
      id: "copied-mistake",
      branchesFromStepId: "yes-or-wait",
      steps: [
        { id: "the-copy-too", scene: scene(without("shop1", "shop3"), theCopyToo()) },
        {
          id: "yesterdays-notebook",
          scene: scene(without("shop1", "shop3"), yesterdaysNotebook()),
        },
      ],
    },
    {
      id: "stopped-notebook",
      branchesFromStepId: "copy-the-orders",
      steps: [
        { id: "weeks-behind", scene: scene(without("shop1"), weeksBehind()) },
        { id: "how-far-behind", scene: scene(without("shop1", "shop2"), howFarBehind()) },
      ],
    },
  ],
};
