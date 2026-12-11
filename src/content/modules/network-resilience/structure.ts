import type { Beat, FlowKind, SceneLayout } from "@/lib/scene-spec";
import { badge, link, send, status, wait, work } from "../beats";
import type { LearningModule } from "../types";

/**
 * Network Resilience, the long and bumpy road: scene layout, steps and scenarios. Source of truth
 * for the content: docs/modules/network-resilience.md (approved 2026-12-11). The text lives in
 * ./text (server only). Playback compresses time.
 *
 * Kai's page is on the left, the two networks are in the middle, and the three servers on the
 * right. The wires to the Reviews site and through the mobile network appear only when a step
 * uses them; they cross, so no step uses both.
 */

const layout: SceneLayout = {
  components: [
    {
      id: "page",
      kind: "mobile",
      label: "Kai’s page",
      role: "On Kai’s phone",
      position: [-9.25, 0, 6.25],
    },
    { id: "wifi", kind: "hop", label: "Bus Wi-Fi", role: "Network", position: [-4.25, 0, 0.25] },
    {
      id: "mobile",
      kind: "hop",
      label: "Mobile network",
      role: "Network",
      position: [2.75, 0, 7.75],
      labelPlacement: "below",
    },
    {
      id: "photos",
      kind: "cache",
      label: "Photo server",
      role: "Pictures only",
      position: [-3.25, 0, -9.25],
    },
    {
      id: "server",
      kind: "service",
      label: "Shop server",
      role: "Web server",
      position: [6.25, 0, -9.25],
    },
    {
      id: "reviews",
      kind: "service",
      label: "Reviews site",
      role: "Another company",
      position: [8.5, 0, -1.0],
      labelPlacement: "below",
    },
  ],
  connections: [
    { id: "page-wifi", from: "page", to: "wifi" },
    { id: "wifi-photos", from: "wifi", to: "photos" },
    { id: "wifi-server", from: "wifi", to: "server" },
    { id: "wifi-reviews", from: "wifi", to: "reviews", hidden: true },
    { id: "page-mobile", from: "page", to: "mobile", hidden: true },
    { id: "mobile-server", from: "mobile", to: "server", hidden: true },
  ],
};

type Server = "photos" | "server" | "reviews";

/** Travel time over one wire (compressed). */
const HOP = 0.45;

/** A message over one wire; `back` against the wire's direction. */
const hop = (connection: string, message: string, flow: FlowKind = "request", back = false) =>
  send(connection, flow, { message, duration: HOP, back });

/** A message over one wire, on a good day (0.2) or a bad one (0.8). */
const pace = (connection: string, message: string, duration: number, back = false) =>
  send(connection, back ? "response" : "request", { message, duration, back });

/** Messages close behind one another on the same wire. */
const convoy = (
  connection: string,
  messages: readonly string[],
  flow: FlowKind = "request",
  back = false,
): Beat[] =>
  messages.map((message, i) =>
    send(connection, flow, {
      message,
      back,
      duration: HOP,
      next: i < messages.length - 1 ? 0.13 : HOP,
    }),
  );

/** Something heavy on a narrow road: it comes in little bits, one after another. */
const crawl = (connection: string, message: string, bits: number): Beat[] =>
  Array.from({ length: bits }, (_, i) =>
    send(connection, "response", {
      message,
      back: true,
      duration: 0.9,
      next: i < bits - 1 ? 0.3 : 0.9,
    }),
  );

/** Kai's page asks a server, over the bus Wi-Fi. */
const ask = (server: Server, message: string): Beat[] => [
  hop("page-wifi", message),
  hop(`wifi-${server}`, message),
  work(server, 0.2),
];

/** A server's answer, over the bus Wi-Fi. */
const answer = (server: Server, message: string): Beat[] => [
  hop(`wifi-${server}`, message, "response", true),
  hop("page-wifi", message, "response", true),
];

/** A photo, all the way from the Photo server, on the narrow road. */
const heavyPhoto = (message: string, bits: number): Beat[] => [
  ...crawl("wifi-photos", message, bits),
  ...crawl("page-wifi", message, bits),
];

/** Kai's page asks all three servers at once. */
const askAll = (): Beat[] => [
  ...convoy("page-wifi", ["get-kettle", "get-photo", "get-reviews"]),
  send("wifi-server", "request", { message: "get-kettle", duration: HOP, next: 0 }),
  send("wifi-photos", "request", { message: "get-photo", duration: HOP, next: 0 }),
  hop("wifi-reviews", "get-reviews"),
  work("reviews", 0.3, { tone: "error" }),
];

/** Two answers come back, and the Reviews site's an error. */
const answerAll = (): Beat[] => [
  send("wifi-server", "response", { message: "ok-kettle", duration: HOP, back: true, next: 0 }),
  send("wifi-photos", "response", { message: "ok-photo", duration: HOP, back: true, next: 0 }),
  hop("wifi-reviews", "broken", "error", true),
  status("reviews", "error", badge("broken")),
  hop("page-wifi", "broken", "error", true),
  ...convoy("page-wifi", ["ok-kettle", "ok-photo"], "response", true),
];

/** The kettle's page arrives from the Shop server. */
const getPage = (): Beat[] => [
  ...ask("server", "get-kettle"),
  status("server", "info", badge("heres-page")),
  ...answer("server", "ok-page"),
];

// ----- Chapter 1: The road ------------------------------------------------------------------------

function connected(): Beat[] {
  return [
    status("wifi", "info", badge("connected")),
    wait(0.8),
    work("page", 0.3),
    hop("page-wifi", "get-kettle"),
    send("wifi-server", "request", { message: "get-kettle", duration: 0.8, lost: true }),
    status("page", "info", badge("waiting")),
    wait(1.2),
    status("server", "info", badge("heard-nothing")),
    wait(1),
    // A tiny question, with a limit.
    work("page", 0.3),
    hop("page-wifi", "ping"),
    send("wifi-server", "request", { message: "ping", duration: 0.8, lost: true }),
    wait(0.8),
    status("page", "warning", badge("cant-reach")),
    wait(1.8),
  ];
}

function threeRoads(): Beat[] {
  return [
    status("wifi", "info", badge("long")),
    wait(0.4),
    pace("page-wifi", "get-stock", 0.8),
    pace("wifi-server", "get-stock", 0.8),
    pace("wifi-server", "ok-stock", 0.8, true),
    pace("page-wifi", "ok-stock", 0.8, true),
    wait(0.4),
    status("wifi", "info", badge("narrow")),
    ...ask("photos", "get-photo"),
    ...heavyPhoto("ok-photo", 4),
    wait(0.4),
    ...ask("server", "get-price"),
    hop("wifi-server", "ok-price", "response", true),
    send("page-wifi", "response", { message: "ok-price", duration: 0.7, back: true, lost: true }),
    status("wifi", "warning", badge("bumpy")),
    wait(1),
    ...answer("server", "ok-price"),
    status("page", "info", badge("at-last")),
    wait(1.8),
  ];
}

// ----- Chapter 2: Ask for less --------------------------------------------------------------------

const FOUR = ["kettle", "price", "stock", "delivery"] as const;

function fewerTrips(): Beat[] {
  const oneByOne = FOUR.flatMap((thing) => [
    pace("page-wifi", `get-${thing}`, 0.28),
    pace("wifi-server", `get-${thing}`, 0.28),
    pace("wifi-server", `ok-${thing}`, 0.28, true),
    pace("page-wifi", `ok-${thing}`, 0.28, true),
  ]);
  const gets = FOUR.map((thing) => `get-${thing}`);
  const oks = FOUR.map((thing) => `ok-${thing}`);
  return [
    work("page", 0.3),
    ...oneByOne,
    status("page", "warning", badge("one-by-one")),
    wait(1.8),
    status("page", null),
    ...convoy("page-wifi", gets),
    ...convoy("wifi-server", gets),
    work("server", 0.3),
    status("server", "info", badge("four-at-once")),
    ...convoy("wifi-server", oks, "response", true),
    ...convoy("page-wifi", oks, "response", true),
    status("page", "info", badge("together")),
    wait(1.8),
  ];
}

function packLight(): Beat[] {
  return [
    ...ask("photos", "get-photo"),
    status("photos", "info", badge("photo-400")),
    ...heavyPhoto("ok-photo", 6),
    status("page", "warning", badge("three-secs")),
    wait(2),
    status("page", null),
    ...ask("photos", "get-small"),
    status("photos", "info", badge("photo-60")),
    ...answer("photos", "ok-small"),
    status("page", "info", badge("half-sec")),
    wait(1.8),
  ];
}

function breadFirst(): Beat[] {
  return [
    // Everything at once, with the price behind it all.
    ...convoy("page-wifi", ["get-photo", "get-reviews", "get-price"]),
    send("wifi-photos", "request", { message: "get-photo", duration: HOP, next: 0 }),
    send("wifi-reviews", "request", { message: "get-reviews", duration: HOP, next: 0 }),
    hop("wifi-server", "get-price"),
    status("page", "warning", badge("stuck-behind")),
    ...heavyPhoto("ok-photo", 4),
    wait(0.8),
    // What matters most, first.
    status("page", null),
    ...ask("server", "get-price"),
    status("server", "info", badge("first")),
    ...answer("server", "ok-price"),
    status("page", "info", badge("ready")),
    wait(0.6),
    ...ask("photos", "get-photo"),
    status("photos", "info", badge("second")),
    ...answer("photos", "ok-photo"),
    ...ask("reviews", "get-reviews"),
    status("reviews", "info", badge("last")),
    ...answer("reviews", "ok-reviews"),
    wait(1.8),
  ];
}

// ----- Chapter 3: Expect bumps --------------------------------------------------------------------

function lostBag(): Beat[] {
  return [
    ...askAll(),
    ...answerAll(),
    work("page", 0.4, { tone: "error" }),
    status("page", "error", badge("nothing")),
    wait(2),
    // Again, with each part on its own.
    status("page", null),
    ...askAll(),
    ...answerAll(),
    status("page", "info", badge("kettle-ok")),
    wait(1.8),
  ];
}

/** Pieces of Kai's video, one after another. */
const pieces = (count: number): Beat[] =>
  Array.from({ length: count }, () => [
    pace("page-wifi", "piece", 0.3),
    pace("wifi-server", "piece", 0.3),
  ]).flat();

function carryOn(): Beat[] {
  return [
    work("page", 0.3),
    status("page", "info", badge("video")),
    wait(0.8),
    ...pieces(3),
    pace("page-wifi", "piece", 0.3),
    link("wifi-server", "broken"),
    status("wifi", "error", badge("tunnel")),
    send("wifi-server", "request", { message: "piece", duration: 0.6, lost: true }),
    wait(2),
    link("wifi-server", null),
    status("wifi", null),
    wait(0.4),
    ...ask("server", "how-much"),
    status("server", "info", badge("so-far")),
    ...answer("server", "so-far"),
    status("page", "info", badge("to-go")),
    wait(1),
    ...pieces(2),
    work("server", 0.3),
    status("server", "info", badge("got-video")),
    status("page", null),
    wait(1.8),
  ];
}

function roadChanges(): Beat[] {
  return [
    work("page", 0.3),
    hop("page-wifi", "get-another"),
    link("page-wifi", "broken"),
    link("wifi-server", "broken"),
    status("wifi", "error", badge("gone")),
    send("wifi-server", "request", { message: "get-another", duration: 0.8, lost: true }),
    status("page", "warning", badge("lost")),
    wait(1.6),
    work("mobile", 0.5),
    status("mobile", "info", badge("connected")),
    wait(0.8),
    hop("page-mobile", "get-another"),
    hop("mobile-server", "get-another"),
    work("server", 0.3),
    status("server", "info", badge("heres-kettle")),
    hop("mobile-server", "ok-kettle", "response", true),
    hop("page-mobile", "ok-kettle", "response", true),
    status("page", "info", badge("got-kettle")),
    wait(1.8),
  ];
}

// ----- Scenario: fast at the office ---------------------------------------------------------------

function fastForUs(): Beat[] {
  return [
    work("page", 0.3),
    pace("page-wifi", "get-kettle", 0.2),
    pace("wifi-server", "get-kettle", 0.2),
    pace("wifi-server", "ok-page", 0.2, true),
    pace("page-wifi", "ok-page", 0.2, true),
    pace("page-wifi", "get-photo", 0.2),
    pace("wifi-photos", "get-photo", 0.2),
    pace("wifi-photos", "ok-photo", 0.2, true),
    pace("page-wifi", "ok-photo", 0.2, true),
    status("page", "info", badge("office")),
    wait(2),
    // On the bus.
    status("page", null),
    status("wifi", "warning", badge("long-narrow")),
    wait(0.6),
    pace("page-wifi", "get-photo", 0.8),
    pace("wifi-photos", "get-photo", 0.8),
    ...heavyPhoto("ok-photo", 4),
    work("page", 0.3, { tone: "error" }),
    status("page", "error", badge("seventeen-bad")),
    wait(2),
  ];
}

function inTheRain(): Beat[] {
  return [
    status("wifi", "info", badge("on-purpose")),
    wait(0.8),
    pace("page-wifi", "get-photo", 0.8),
    pace("wifi-photos", "get-photo", 0.8),
    ...heavyPhoto("ok-photo", 4),
    status("page", "warning", badge("seventeen")),
    wait(1.6),
    work("photos", 0.4),
    status("photos", "info", badge("lighter")),
    wait(0.8),
    status("page", null),
    pace("page-wifi", "get-small", 0.8),
    pace("wifi-photos", "get-small", 0.8),
    pace("wifi-photos", "ok-small", 0.8, true),
    pace("page-wifi", "ok-small", 0.8, true),
    status("page", "info", badge("three")),
    wait(1.8),
  ];
}

// ----- Scenario: the script that stopped the shop -------------------------------------------------

function waitingFor(): Beat[] {
  return [
    ...getPage(),
    wait(0.4),
    hop("page-wifi", "get-script"),
    hop("wifi-reviews", "get-script"),
    work("reviews", 0.8, { tone: "error" }),
    status("reviews", "error", badge("no-answer")),
    wait(0.8),
    work("page", 0.6, { tone: "error" }),
    status("page", "error", badge("blank")),
    wait(2),
  ];
}

function startWithout(): Beat[] {
  return [
    ...getPage(),
    send("page-wifi", "request", { message: "get-script", duration: HOP, next: 0.1 }),
    status("page", "info", badge("kettle-buy")),
    wait(0.35),
    hop("wifi-reviews", "get-script"),
    work("reviews", 1.2, { tone: "warning" }),
    status("reviews", "warning", badge("still-none")),
    wait(1.8),
  ];
}

// ----- The module ----------------------------------------------------------------------------

const ALL = layout.components.map((c) => c.id);
const SHOP = ["page", "wifi", "server"];
const PHOTOS = ["page", "wifi", "photos"];
const SHOP_AND_PHOTOS = [...SHOP, "photos"];
const SHOP_AND_REVIEWS = [...SHOP, "reviews"];
const WHOLE_PAGE = [...SHOP_AND_PHOTOS, "reviews"];

/** The same camera in every step: all six parts. */
const scene = (focus: string[], beats: Beat[]) => ({ focus, frame: ALL, beats });

export const networkResilienceModule: LearningModule = {
  id: "network-resilience",
  layout,
  chapters: [{ id: "the-road" }, { id: "ask-less" }, { id: "expect-bumps" }],
  steps: [
    { id: "connected", chapterId: "the-road", scene: scene(SHOP, connected()) },
    { id: "three-roads", chapterId: "the-road", scene: scene(SHOP_AND_PHOTOS, threeRoads()) },
    { id: "fewer-trips", chapterId: "ask-less", scene: scene(SHOP, fewerTrips()) },
    { id: "pack-light", chapterId: "ask-less", scene: scene(PHOTOS, packLight()) },
    { id: "bread-first", chapterId: "ask-less", scene: scene(WHOLE_PAGE, breadFirst()) },
    { id: "lost-bag", chapterId: "expect-bumps", scene: scene(WHOLE_PAGE, lostBag()) },
    { id: "carry-on", chapterId: "expect-bumps", scene: scene(SHOP, carryOn()) },
    {
      id: "road-changes",
      chapterId: "expect-bumps",
      scene: scene([...SHOP, "mobile"], roadChanges()),
    },
  ],
  scenarios: [
    {
      id: "at-the-office",
      branchesFromStepId: "three-roads",
      steps: [
        { id: "fast-for-us", scene: scene(SHOP_AND_PHOTOS, fastForUs()) },
        { id: "in-the-rain", scene: scene(PHOTOS, inTheRain()) },
      ],
    },
    {
      id: "stopped-shop",
      branchesFromStepId: "lost-bag",
      steps: [
        { id: "waiting-for", scene: scene(SHOP_AND_REVIEWS, waitingFor()) },
        { id: "start-without", scene: scene(SHOP_AND_REVIEWS, startWithout()) },
      ],
    },
  ],
};
