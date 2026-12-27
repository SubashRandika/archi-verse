import type { Beat, FlowKind, SceneLayout } from "@/lib/scene-spec";
import { badge, burst, send, status, wait, work } from "../beats";
import type { LearningModule } from "../types";

/**
 * Metrics, "Marbles in a jar": scene layout, steps and scenarios.
 * Source of truth for the content: docs/modules/metrics.md (approved 2026-12-28).
 * The text lives in ./text (server only). Playback compresses time.
 *
 * Orders travel along the left, from Kai's page through the Front door to a print server. The
 * Metrics store visits both servers, fetches their numbers, and Mia sees them at the desk.
 */

const layout: SceneLayout = {
  components: [
    {
      id: "page",
      kind: "mobile",
      label: "Kai’s page",
      role: "Client",
      position: [-4.75, 0, 8.25],
      labelPlacement: "below",
    },
    { id: "door", kind: "gateway", label: "Front door", role: "Gateway", position: [-4.5, 0, 3.0] },
    {
      id: "one",
      kind: "service",
      label: "Print server 1",
      role: "Backend service",
      position: [-4.5, 0, -3.5],
    },
    {
      id: "two",
      kind: "service",
      label: "Print server 2",
      role: "Backend service",
      position: [1.75, 0, 2.75],
      labelPlacement: "below",
    },
    {
      id: "store",
      kind: "database",
      label: "Metrics store",
      role: "Database",
      position: [2.0, 0, -3.5],
    },
    {
      id: "desk",
      kind: "widget",
      label: "Mia’s desk",
      role: "Dashboard",
      position: [7.75, 0, -3.75],
      labelPlacement: "below",
    },
  ],
  connections: [
    { id: "page-door", from: "page", to: "door" },
    { id: "door-one", from: "door", to: "one" },
    { id: "door-two", from: "door", to: "two" },
    { id: "one-store", from: "one", to: "store" },
    { id: "two-store", from: "two", to: "store" },
    { id: "store-desk", from: "store", to: "desk" },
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

type Server = "one" | "two";

/** Kai orders, and a print server gets to work. */
const order = (server: Server, message = "order") => [
  hop("page-door", message),
  hop(`door-${server}`, message),
];
/** The answer goes back to Kai. */
const reply = (server: Server, message = "pictures", flow: FlowKind = "response") => [
  answer(`door-${server}`, message, flow),
  answer("page-door", message, flow),
];
/** Lots of orders at once, for both servers or for one. */
const rush = (servers: readonly Server[], count = 6): Beat[] => [
  ...burst({ connection: "page-door", count, every: 0.16, travel: 0.5, message: "orders" }),
  ...servers.flatMap((server) =>
    burst({ connection: `door-${server}`, count: 3, every: 0.16, travel: 0.5, message: "orders" }),
  ),
];

/** The Metrics store visits one server, which hands over its numbers. */
const visit = (server: Server, message: string): Beat[] => [
  answer(`${server}-store`, "visit", "request"),
  hop(`${server}-store`, message, "response"),
];
/** The same for both servers at once. */
const visitBoth = (message: string): Beat[] => [
  send("one-store", "request", { message: "visit", duration: HOP, back: true, next: 0 }),
  answer("two-store", "visit", "request"),
  send("one-store", "response", { message, duration: HOP, next: 0 }),
  hop("two-store", message, "response"),
];
/** The Metrics store shows Mia something. */
const show = (message: string, flow: FlowKind = "response") => hop("store-desk", message, flow);

// ----- Chapter 1: Counting ------------------------------------------------------------------------

function howMany(): Beat[] {
  return [
    says("door", "everybody-at-once"),
    ...rush(["one", "two"]),
    warns("one", "one-note"),
    work("one", 0.8, { tone: "warning" }),
    work("desk", 0.8, { tone: "warning" }),
    warns("desk", "counting-notes"),
    wait(2.4),
    // From now on, both servers simply count.
    says("one", "one-more"),
    says("two", "one-more"),
    ...clear("desk"),
    ...rush(["one", "two"], 3),
    ...visitBoth("numbers"),
    says("store", "two-numbers"),
    wait(1.2),
    show("sum"),
    says("desk", "100000-today"),
    wait(1.8),
  ];
}

function onlyFuller(): Beat[] {
  return [
    ...order("one"),
    ...visit("one", "count-500"),
    says("store", "first-300"),
    wait(1),
    show("grew-200"),
    says("desk", "200-more"),
    wait(2),
    warns("one", "restarted"),
    work("one", 1, { tone: "warning" }),
    ...order("one"),
    ...visit("one", "count-80"),
    warns("store", "it-was-500"),
    wait(1.4),
    show("minus-420", "error"),
    fails("desk", "minus-420"),
    wait(2.2),
    says("store", "new-jar"),
    wait(1.2),
    show("grew-80"),
    says("desk", "80-more"),
    wait(1.8),
  ];
}

function upAndDown(): Beat[] {
  return [
    ...order("two"),
    says("two", "3-waiting"),
    wait(0.6),
    ...visit("two", "line-3"),
    says("store", "right-now-3"),
    wait(1.4),
    ...rush(["two"]),
    warns("two", "40-waiting"),
    warns("page", "still-printing"),
    work("two", 1.8, { tone: "warning" }),
    wait(0.6),
    says("two", "0-waiting"),
    ...reply("two"),
    ...clear("page"),
    wait(0.4),
    ...visit("two", "line-0"),
    says("store", "right-now-0"),
    wait(0.8),
    show("line-0"),
    warns("desk", "all-quiet"),
    wait(2.2),
    // From now on, the longest line is remembered as well.
    says("two", "longest-40"),
    wait(1),
    ...visit("two", "line-longest"),
    show("line-longest"),
    says("desk", "was-a-rush"),
    wait(1.8),
  ];
}

// ----- Chapter 2: Measuring well ------------------------------------------------------------------

function howLong(): Beat[] {
  return [
    ...order("two"),
    warns("page", "still-printing"),
    work("two", 0.8, { tone: "warning" }),
    ...visitBoth("average"),
    show("average"),
    says("desk", "average-014"),
    wait(1.8),
    warns("two", "this-one-2s"),
    wait(1),
    warns("desk", "whos-waiting"),
    ...reply("two"),
    ...clear("page"),
    wait(1.6),
    says("one", "three-boxes"),
    says("two", "three-boxes"),
    wait(1.2),
    ...visitBoth("boxes"),
    says("store", "6-in-100"),
    wait(1),
    show("boxes"),
    says("desk", "there-they-are"),
    wait(1.8),
  ];
}

function eachKind(): Beat[] {
  return [
    ...order("one", "poster"),
    ...reply("one", "failed", "error"),
    ...visitBoth("one-number"),
    warns("store", "3-in-100"),
    wait(1),
    show("one-number"),
    warns("desk", "which-ones"),
    wait(2.2),
    says("one", "photos-posters"),
    says("two", "photos-posters"),
    wait(1.2),
    ...visitBoth("by-kind"),
    says("store", "8-numbers"),
    wait(1),
    show("by-kind"),
    says("desk", "only-posters"),
    wait(1.6),
    ...order("one", "poster"),
    work("one", 0.8),
    ...reply("one", "poster-ready"),
    says("page", "poster-here"),
    wait(1.8),
  ];
}

function comesAndCounts(): Beat[] {
  return [
    says("store", "every-15"),
    wait(0.8),
    ...visitBoth("numbers"),
    says("one", "here-you-are"),
    says("two", "here-you-are"),
    wait(2),
    fails("two", "switched-off"),
    wait(1.2),
    answer("two-store", "visit", "request"),
    work("store", 0.8, { tone: "error" }),
    fails("store", "server-2-no-answer"),
    wait(1),
    show("silent", "error"),
    fails("desk", "server-2-silent"),
    wait(2.2),
    says("two", "back-again"),
    wait(0.8),
    ...visitBoth("numbers"),
    says("store", "both-answered"),
    ...clear("desk"),
    show("numbers"),
    wait(1.8),
  ];
}

// ----- Chapter 3: Using the numbers ---------------------------------------------------------------

function whichOnes(): Beat[] {
  return [
    ...burst({
      connection: "store-desk",
      flow: "response",
      count: 6,
      every: 0.16,
      travel: 0.5,
      message: "charts",
    }),
    warns("desk", "97-charts"),
    wait(0.6),
    ...order("one"),
    ...reply("one", "failed", "error"),
    fails("page", "order-failed"),
    wait(1),
    warns("desk", "which-one"),
    work("desk", 0.8, { tone: "warning" }),
    wait(1.8),
    // Only four questions.
    ...clear("desk"),
    says("door", "20-a-second"),
    wait(1.2),
    fails("one", "1-in-5"),
    says("two", "half-full"),
    wait(1.2),
    ...visitBoth("four-signals"),
    show("four-signals"),
    says("desk", "server-1"),
    wait(1.6),
    ...clear("one"),
    ...order("one"),
    ...reply("one"),
    says("page", "my-pictures"),
    wait(1.8),
  ];
}

function whenToRing(): Beat[] {
  return [
    ...order("one"),
    ...reply("one", "failed", "error"),
    ...visit("one", "half-failed"),
    show("alarm-half", "error"),
    fails("desk", "half-fail"),
    wait(2),
    warns("desk", "just-one"),
    wait(2.2),
    says("store", "over-5"),
    wait(1.4),
    warns("one", "one-hiccup"),
    ...visit("one", "half-failed"),
    says("desk", "zzz"),
    wait(2.2),
    ...clear("one"),
    fails("two", "1-in-5"),
    ...order("two"),
    ...reply("two", "failed", "error"),
    ...visit("two", "fifth-failed"),
    work("store", 1.6, { tone: "warning" }),
    show("alarm-fifth", "error"),
    fails("desk", "alarm-1-in-5"),
    wait(2.4),
    says("two", "repaired"),
    ...clear("desk"),
    wait(1.8),
  ];
}

// ----- Scenario: two averages ---------------------------------------------------------------------

function theMiddle(): Beat[] {
  return [
    says("one", "p95-one"),
    warns("two", "p95-two"),
    wait(1.2),
    ...visitBoth("finished-values"),
    warns("store", "the-middle"),
    work("store", 0.8, { tone: "warning" }),
    wait(0.8),
    show("middle", "error"),
    fails("desk", "whole-second"),
    wait(1.4),
    ...order("one"),
    ...reply("one"),
    says("page", "quick-as-always"),
    wait(1.8),
  ];
}

function allTheBoxes(): Beat[] {
  return [
    says("one", "my-boxes"),
    says("two", "my-boxes"),
    wait(0.8),
    ...visitBoth("boxes"),
    says("store", "all-in-one"),
    wait(1.2),
    show("both-boxes"),
    says("desk", "really-01"),
    wait(1.6),
    warns("two", "slow-ones-me"),
    wait(1.8),
  ];
}

// ----- Scenario: a million jars -------------------------------------------------------------------

function oneForEverybody(): Beat[] {
  return [
    says("desk", "who-orders"),
    wait(1.4),
    warns("one", "jar-per-customer"),
    warns("two", "jar-per-customer"),
    ...rush(["one", "two"]),
    ...(["one-store", "two-store"] as const).flatMap((connection) =>
      burst({
        connection,
        flow: "response",
        count: 5,
        every: 0.16,
        travel: 0.6,
        message: "per-customer",
      }),
    ),
    warns("store", "million-numbers"),
    work("store", 1.8, { tone: "warning" }),
    wait(0.4),
    fails("store", "out-of-memory"),
    wait(1.2),
    show("nothing", "error"),
    fails("desk", "no-numbers"),
    wait(1.8),
  ];
}

function backToAFew(): Beat[] {
  return [
    says("one", "only-kind"),
    says("two", "only-kind"),
    wait(1.4),
    hop("page-door", "order-42"),
    says("door", "one-address"),
    wait(1.4),
    ...visitBoth("by-kind"),
    says("store", "back-to-8"),
    wait(1.2),
    show("by-kind"),
    says("desk", "see-the-log"),
    wait(1.8),
  ];
}

// ----- The module ----------------------------------------------------------------------------

const ALL = layout.components.map((c) => c.id);

/** The same camera in every step: all six parts. */
const scene = (beats: Beat[]) => ({ focus: ALL, frame: ALL, beats });

export const metricsModule: LearningModule = {
  id: "metrics",
  layout,
  chapters: [{ id: "counting" }, { id: "measuring-well" }, { id: "using-the-numbers" }],
  steps: [
    { id: "how-many", chapterId: "counting", scene: scene(howMany()) },
    { id: "only-fuller", chapterId: "counting", scene: scene(onlyFuller()) },
    { id: "up-and-down", chapterId: "counting", scene: scene(upAndDown()) },
    { id: "how-long", chapterId: "measuring-well", scene: scene(howLong()) },
    { id: "each-kind", chapterId: "measuring-well", scene: scene(eachKind()) },
    { id: "comes-and-counts", chapterId: "measuring-well", scene: scene(comesAndCounts()) },
    { id: "which-ones", chapterId: "using-the-numbers", scene: scene(whichOnes()) },
    { id: "when-to-ring", chapterId: "using-the-numbers", scene: scene(whenToRing()) },
  ],
  scenarios: [
    {
      id: "two-averages",
      branchesFromStepId: "how-long",
      steps: [
        { id: "the-middle", scene: scene(theMiddle()) },
        { id: "all-the-boxes", scene: scene(allTheBoxes()) },
      ],
    },
    {
      id: "a-million-jars",
      branchesFromStepId: "each-kind",
      steps: [
        { id: "one-for-everybody", scene: scene(oneForEverybody()) },
        { id: "back-to-a-few", scene: scene(backToAFew()) },
      ],
    },
  ],
};
