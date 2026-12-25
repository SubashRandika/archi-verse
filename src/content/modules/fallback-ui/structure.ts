import type { Beat, FlowKind, SceneLayout } from "@/lib/scene-spec";
import { badge, link, send, status, wait, work } from "../beats";
import type { LearningModule } from "../types";

/**
 * Fallback UI, the show goes on: scene layout, steps and scenarios. Source of truth for the
 * content: docs/modules/fallback-ui.md (approved 2026-12-25). The text lives in ./text (server
 * only). Playback compresses time; badges show the real values.
 *
 * Kai's page on the left, its three boxes in the middle, and the two services on the right.
 */

const layout: SceneLayout = {
  components: [
    { id: "page", kind: "mobile", label: "Kai’s page", role: "Client", position: [-9.25, 0, 5.75] },
    {
      id: "price",
      kind: "widget",
      label: "Price box",
      role: "Part of the page",
      position: [-7.25, 0, -4.75],
    },
    {
      id: "ideas",
      kind: "widget",
      label: "You may also like",
      role: "Part of the page",
      position: [0.0, 0, 0.0],
    },
    {
      id: "reviews",
      kind: "widget",
      label: "Reviews box",
      role: "Part of the page",
      position: [4.75, 0, 8.25],
      labelPlacement: "below",
    },
    { id: "api", kind: "service", label: "Shop API", role: "Web server", position: [5.0, 0, -9.5] },
    {
      id: "service",
      kind: "service",
      label: "Reviews service",
      role: "Another service",
      position: [9.5, 0, -5.0],
      labelPlacement: "below",
    },
  ],
  connections: [
    { id: "page-price", from: "page", to: "price" },
    { id: "page-ideas", from: "page", to: "ideas" },
    { id: "page-reviews", from: "page", to: "reviews" },
    { id: "price-api", from: "price", to: "api" },
    { id: "ideas-api", from: "ideas", to: "api" },
    { id: "reviews-service", from: "reviews", to: "service" },
    // Only the scenario "Nobody noticed": the box reports its fallback.
    { id: "reviews-api", from: "reviews", to: "api", hidden: true },
  ],
};

type Box = "price" | "ideas" | "reviews";

const BOXES: readonly Box[] = ["price", "ideas", "reviews"];

/** The wire from each box to the service that has its data. */
const DATA_WIRE = {
  price: "price-api",
  ideas: "ideas-api",
  reviews: "reviews-service",
} as const;

/** Travel time over one wire (compressed). */
const HOP = 0.42;

const hop = (connection: string, message: string, flow: FlowKind = "request", back = false) =>
  send(connection, flow, { message, duration: HOP, back });

/** A box asks for its data. */
const ask = (box: Box, message: string) => hop(DATA_WIRE[box], message);

/** The data (or an error) arrives in the box. */
const answer = (box: Box, message: string, flow: FlowKind = "response") =>
  hop(DATA_WIRE[box], message, flow, true);

/** The box draws something on the page. */
const draw = (box: Box, message = "drawn") => hop(`page-${box}`, message, "response", true);

/** The page opens all three boxes, and each asks for its data, close behind one another. */
const openAll = (): Beat[] => [
  ...BOXES.map((box, i) =>
    send(`page-${box}`, "request", { message: "open", duration: HOP, next: i < 2 ? 0.1 : HOP }),
  ),
  send("price-api", "request", { message: "get-price", duration: HOP, next: 0.1 }),
  send("ideas-api", "request", { message: "get-ideas", duration: HOP, next: 0.1 }),
  ask("reviews", "get-reviews"),
  work("api", 0.2),
];

/** The Reviews service is asked, and answers with an error. */
const askInVain = (message = "get-reviews"): Beat[] => [
  ask("reviews", message),
  answer("reviews", "unavailable", "error"),
];

/** Boxes that aren't on the page any more. */
const gone = (...boxes: Box[]): Beat[] => boxes.map((box) => link(`page-${box}`, "broken"));
const mended = (...boxes: Box[]): Beat[] => boxes.map((box) => link(`page-${box}`, null));

// ----- Chapter 1: While you wait ------------------------------------------------------------------

function blankPage(): Beat[] {
  return [
    // One wait for everything.
    ...openAll(),
    status("service", "warning", badge("slow-today")),
    status("page", "warning", badge("blank")),
    answer("price", "ok-price"),
    answer("ideas", "ok-ideas"),
    work("service", 1, { tone: "warning" }),
    status("page", "error", badge("bye")),
    wait(1.8),
    // Each box as soon as it's ready.
    status("page", null),
    ...openAll(),
    answer("price", "ok-price"),
    draw("price"),
    status("price", "info", badge("ready")),
    status("page", "info", badge("something")),
    answer("ideas", "ok-ideas"),
    draw("ideas"),
    work("service", 0.8, { tone: "warning" }),
    answer("reviews", "ok-reviews"),
    draw("reviews"),
    wait(1.8),
  ];
}

function saveSeat(): Beat[] {
  const reviewsArrive: Beat[] = [
    ask("reviews", "get-reviews"),
    work("service", 0.5),
    answer("reviews", "ok-reviews"),
    draw("reviews"),
  ];
  return [
    status("page", "info", badge("about-to")),
    wait(1),
    ...reviewsArrive,
    status("reviews", "error", badge("pushed")),
    wait(0.8),
    work("page", 0.3, { tone: "error" }),
    status("page", "error", badge("not-buy")),
    wait(2),
    // The place is saved.
    status("reviews", "info", badge("saved")),
    status("page", "info", badge("about-to")),
    wait(1.4),
    ...reviewsArrive,
    hop("page-price", "press-buy"),
    status("page", "info", badge("pressed-buy")),
    wait(1.8),
  ];
}

function noFlicker(): Beat[] {
  const quick: Beat[] = [
    send("reviews-service", "request", { message: "get-reviews", duration: 0.25 }),
    send("reviews-service", "response", { message: "ok-reviews", duration: 0.25, back: true }),
  ];
  return [
    hop("page-reviews", "open"),
    status("reviews", "warning", badge("flash")),
    ...quick,
    draw("reviews"),
    status("page", "warning", badge("what-was-that")),
    wait(2),
    // Wait a moment first.
    status("page", null),
    status("reviews", "info", badge("not-yet")),
    hop("page-reviews", "open"),
    wait(0.8),
    ...quick,
    draw("reviews"),
    status("page", "info", badge("no-flash")),
    wait(1.8),
    // A slow answer still gets its grey shape.
    hop("page-reviews", "open"),
    ask("reviews", "get-reviews"),
    status("reviews", "info", badge("grey-now")),
    draw("reviews", "grey"),
    work("service", 1.6, { tone: "warning" }),
    wait(0.8),
  ];
}

// ----- Chapter 2: When it doesn't come ------------------------------------------------------------

function emptyOrBroken(): Beat[] {
  const none: Beat[] = [
    status("service", "info", badge("none-yet")),
    ask("reviews", "get-reviews"),
    answer("reviews", "ok-none"),
  ];
  const broken: Beat[] = [status("service", "error", badge("unavailable")), ...askInVain()];
  return [
    // Both look the same.
    ...none,
    status("reviews", "warning", badge("nothing")),
    wait(1.4),
    ...broken,
    wait(0.6),
    status("page", "warning", badge("which")),
    wait(1.8),
    // The box says which it is.
    status("page", null),
    status("reviews", null),
    ...none,
    status("reviews", "info", badge("be-first")),
    draw("reviews"),
    wait(1.6),
    ...broken,
    status("reviews", "error", badge("couldnt-load")),
    draw("reviews"),
    wait(1.8),
  ];
}

function sayUseful(): Beat[] {
  return [
    status("service", "error", badge("unavailable")),
    ...askInVain(),
    status("reviews", "error", badge("undefined")),
    draw("reviews"),
    status("page", "error", badge("can-i")),
    wait(2.2),
    // Plain words.
    status("reviews", "info", badge("not-now")),
    draw("reviews", "words"),
    status("page", "info", badge("can-buy")),
    wait(2),
    // Try again: only this box.
    hop("page-reviews", "again"),
    ask("reviews", "get-reviews"),
    work("service", 0.4),
    status("service", null),
    answer("reviews", "ok-reviews"),
    status("reviews", "info", badge("stars")),
    draw("reviews"),
    wait(1.8),
  ];
}

function understudy(): Beat[] {
  return [
    status("service", "error", badge("down")),
    ...askInVain(),
    status("reviews", "info", badge("yesterday")),
    draw("reviews", "old-reviews"),
    wait(1.4),
    ask("ideas", "get-ideas"),
    answer("ideas", "popular"),
    status("ideas", "info", badge("popular")),
    draw("ideas"),
    wait(1.4),
    // Some things have no understudy.
    ask("price", "get-price"),
    answer("price", "unavailable", "error"),
    status("price", "error", badge("old-price")),
    wait(2),
    status("price", "info", badge("no-price")),
    draw("price", "words"),
    wait(1.8),
  ];
}

// ----- Chapter 3: The show goes on ----------------------------------------------------------------

function howBigTheHole(): Beat[] {
  return [
    ask("reviews", "get-reviews"),
    answer("reviews", "no-name"),
    work("reviews", 0.4, { tone: "error" }),
    status("reviews", "error", badge("crashed")),
    // No net: React removes everything.
    ...gone(...BOXES),
    status("page", "error", badge("all-gone")),
    wait(2),
    // One net around the whole page.
    status("page", "warning", badge("sorry")),
    wait(2),
    // A net for each box.
    ...mended("price", "ideas"),
    status("reviews", "info", badge("own-net")),
    draw("price"),
    draw("ideas"),
    status("page", "info", badge("only-reviews")),
    wait(1.8),
  ];
}

function tellEverybody(): Beat[] {
  const again: Beat[] = [hop("page-reviews", "again"), ask("reviews", "get-reviews")];
  return [
    ...again,
    status("page", "error", badge("silence")),
    work("service", 0.6),
    answer("reviews", "ok-reviews"),
    status("reviews", "info", badge("stars-quiet")),
    draw("reviews"),
    wait(2),
    // The page says what it's doing.
    status("reviews", null),
    status("page", "info", badge("says-loading")),
    ...again,
    work("service", 1),
    answer("reviews", "ok-reviews"),
    draw("reviews"),
    status("page", "info", badge("says-here")),
    status("reviews", "info", badge("mia-here")),
    wait(1.8),
  ];
}

// ----- Scenario: the understudy's ill, too --------------------------------------------------------

function sameHelp(): Beat[] {
  return [
    status("service", "error", badge("down")),
    ...askInVain(),
    status("reviews", "info", badge("plan-b")),
    wait(1.6),
    ...askInVain("get-best"),
    work("reviews", 0.4, { tone: "error" }),
    status("reviews", "error", badge("plan-b-broke")),
    wait(1),
    ...gone(...BOXES),
    status("page", "error", badge("all-gone")),
    wait(2),
  ];
}

function needsNothing(): Beat[] {
  return [
    status("service", "error", badge("down")),
    status("reviews", "info", badge("plan-c")),
    wait(1.8),
    ...askInVain(),
    ...askInVain("get-best"),
    wait(0.4),
    status("reviews", "info", badge("not-now")),
    draw("reviews", "words"),
    draw("price"),
    status("page", "info", badge("kettle")),
    wait(1.8),
  ];
}

// ----- Scenario: nobody noticed -------------------------------------------------------------------

function weekWithout(): Beat[] {
  return [
    status("service", "error", badge("since-monday")),
    ...askInVain(),
    status("reviews", "info", badge("hidden")),
    wait(1),
    draw("price"),
    draw("ideas"),
    status("page", "info", badge("looks-fine")),
    wait(1.8),
    status("api", "warning", badge("nobody-told")),
    wait(2),
  ];
}

function ringTheBell(): Beat[] {
  return [
    status("service", "error", badge("down")),
    ...askInVain(),
    status("reviews", "info", badge("reported")),
    ...Array.from({ length: 4 }, (_, i) =>
      send("reviews-api", "request", {
        message: "report",
        duration: 0.6,
        next: i < 3 ? 0.2 : 0.6,
      }),
    ),
    status("api", "warning", badge("alarm")),
    wait(1.6),
    work("service", 0.8),
    status("service", "info", badge("repaired")),
    wait(0.8),
    ask("reviews", "get-reviews"),
    answer("reviews", "ok-reviews"),
    status("reviews", null),
    draw("reviews"),
    status("page", "info", badge("stars")),
    wait(1.8),
  ];
}

// ----- The module ----------------------------------------------------------------------------

const ALL = layout.components.map((c) => c.id);
const REVIEWS = ["page", "reviews", "service"];

/** The same camera in every step: all six parts. */
const scene = (focus: string[], beats: Beat[]) => ({ focus, frame: ALL, beats });

export const fallbackUiModule: LearningModule = {
  id: "fallback-ui",
  layout,
  chapters: [{ id: "while-you-wait" }, { id: "doesnt-come" }, { id: "goes-on" }],
  steps: [
    { id: "blank-page", chapterId: "while-you-wait", scene: scene(ALL, blankPage()) },
    {
      id: "save-seat",
      chapterId: "while-you-wait",
      scene: scene([...REVIEWS, "price"], saveSeat()),
    },
    { id: "no-flicker", chapterId: "while-you-wait", scene: scene(REVIEWS, noFlicker()) },
    { id: "empty-or-broken", chapterId: "doesnt-come", scene: scene(REVIEWS, emptyOrBroken()) },
    { id: "say-useful", chapterId: "doesnt-come", scene: scene(REVIEWS, sayUseful()) },
    { id: "understudy", chapterId: "doesnt-come", scene: scene(ALL, understudy()) },
    { id: "how-big", chapterId: "goes-on", scene: scene(ALL, howBigTheHole()) },
    { id: "tell-everybody", chapterId: "goes-on", scene: scene(REVIEWS, tellEverybody()) },
  ],
  scenarios: [
    {
      id: "understudy-ill",
      branchesFromStepId: "understudy",
      steps: [
        { id: "same-help", scene: scene(ALL, sameHelp()) },
        { id: "needs-nothing", scene: scene(ALL, needsNothing()) },
      ],
    },
    {
      id: "nobody-noticed",
      branchesFromStepId: "how-big",
      steps: [
        { id: "week-without", scene: scene(ALL, weekWithout()) },
        { id: "ring-the-bell", scene: scene(ALL, ringTheBell()) },
      ],
    },
  ],
};
