import type { Beat, FlowKind, SceneLayout } from "@/lib/scene-spec";
import { badge, link, send, status, wait, work } from "../beats";
import type { LearningModule } from "../types";

/**
 * Error Boundaries, the net under the trapeze: scene layout, steps and scenarios. Source of truth
 * for the content: docs/modules/error-boundaries.md (approved 2026-12-25). The text lives in
 * ./text (server only). Playback compresses time.
 *
 * The left half is the page's component tree, from Kai's page to the boxes: errors go up it, from
 * right to left. The shop's server is on the right.
 */

const layout: SceneLayout = {
  components: [
    { id: "page", kind: "mobile", label: "Kai’s page", role: "Client", position: [-9.0, 0, 4.0] },
    {
      id: "page-net",
      kind: "breaker",
      label: "Page net",
      role: "Error boundary",
      position: [-3.75, 0, 1.75],
    },
    {
      id: "price",
      kind: "widget",
      label: "Price box",
      role: "Part of the page",
      position: [-6.0, 0, -7.0],
    },
    {
      id: "reviews-net",
      kind: "breaker",
      label: "Reviews net",
      role: "Error boundary",
      position: [4.5, 0, 5.5],
      labelPlacement: "below",
    },
    {
      id: "reviews",
      kind: "widget",
      label: "Reviews box",
      role: "Part of the page",
      position: [9.25, 0, 1.75],
      labelPlacement: "below",
    },
    {
      id: "server",
      kind: "service",
      label: "Shop server",
      role: "Web server",
      position: [5.5, 0, -8.5],
    },
  ],
  connections: [
    { id: "page-wire", from: "page", to: "page-net" },
    { id: "price-wire", from: "page-net", to: "price" },
    { id: "net-wire", from: "page-net", to: "reviews-net" },
    { id: "reviews-wire", from: "reviews-net", to: "reviews" },
    { id: "price-server", from: "price", to: "server" },
    { id: "reviews-server", from: "reviews", to: "server" },
    // Only step 8: the net reports what it has caught.
    { id: "net-server", from: "reviews-net", to: "server", hidden: true },
  ],
};

/** Travel time over one wire (compressed). */
const HOP = 0.42;

const hop = (connection: string, message: string, flow: FlowKind = "request", back = false) =>
  send(connection, flow, { message, duration: HOP, back });

/** An error goes up to the next part of the tree. */
const fall = (connection: string) => hop(connection, "fell", "error", true);

/** Something new is drawn on the page, passed up over these wires. */
const show = (message: string, ...wires: string[]): Beat[] =>
  wires.map((wire) => hop(wire, message, "response", true));

const NET_TO_PAGE = ["net-wire", "page-wire"];
const REVIEWS_TO_PAGE = ["reviews-wire", ...NET_TO_PAGE];

const askServer = (message = "get-reviews") => hop("reviews-server", message);
const answer = (message: string, flow: FlowKind = "response") =>
  hop("reviews-server", message, flow, true);

/** The Reviews box breaks while it's being drawn. */
const breaks = (id = "broke"): Beat[] => [
  work("reviews", 0.4, { tone: "error" }),
  status("reviews", "error", badge(id)),
];

/** Kai asks for another try, as far as the Reviews net. */
const again = (): Beat[] => [hop("page-wire", "again"), hop("net-wire", "again")];

/** Kai presses Buy. */
const pressBuy = (): Beat[] => [hop("page-wire", "press-buy"), hop("price-wire", "press-buy")];

// ----- Chapter 1: The net -------------------------------------------------------------------------

function oneFall(): Beat[] {
  return [
    askServer(),
    answer("no-name"),
    ...breaks(),
    fall("reviews-wire"),
    status("reviews-net", "warning", badge("no-net")),
    fall("net-wire"),
    status("page-net", "warning", badge("no-net")),
    fall("page-wire"),
    // React takes everything off the screen.
    ...["page-wire", "price-wire", "net-wire", "reviews-wire"].map((id) => link(id, "broken")),
    status("page", "error", badge("all-white")),
    wait(1.4),
    status("price", "info", badge("was-fine")),
    wait(2),
  ];
}

function hangUpANet(): Beat[] {
  return [
    status("reviews-net", "info", badge("net-up")),
    wait(1.2),
    askServer(),
    answer("no-name"),
    ...breaks(),
    fall("reviews-wire"),
    status("reviews-net", "info", badge("other-words")),
    ...show("words", ...NET_TO_PAGE),
    wait(1.2),
    status("reviews-net", "info", badge("write-down")),
    wait(1.2),
    status("page", "info", badge("only-reviews")),
    wait(1.8),
  ];
}

function closestNet(): Beat[] {
  return [
    ...breaks(),
    fall("reviews-wire"),
    status("reviews-net", "info", badge("caught")),
    status("page-net", "info", badge("not-mine")),
    ...show("words", ...NET_TO_PAGE),
    wait(1.8),
    // The net's own words break.
    status("page-net", null),
    status("reviews-net", null),
    ...breaks(),
    fall("reviews-wire"),
    work("reviews-net", 0.4, { tone: "error" }),
    status("reviews-net", "error", badge("my-words")),
    wait(0.8),
    fall("net-wire"),
    status("page-net", "info", badge("catch-it")),
    link("net-wire", "broken"),
    link("price-wire", "broken"),
    ...show("words", "page-wire"),
    status("page", "warning", badge("no-page")),
    wait(1.8),
  ];
}

// ----- Chapter 2: What it misses ------------------------------------------------------------------

function popcornSeller(): Beat[] {
  return [
    status("page", "info", badge("pressed-buy")),
    ...pressBuy(),
    work("price", 0.4, { tone: "error" }),
    status("price", "error", badge("click-broke")),
    wait(0.8),
    status("page-net", "info", badge("nobody-fell")),
    wait(0.8),
    status("page", "warning", badge("did-it-work")),
    wait(2),
    // The button catches its own error.
    status("price", null),
    status("page", "info", badge("pressed-buy")),
    ...pressBuy(),
    work("price", 0.4),
    status("price", "info", badge("couldnt-add")),
    ...show("words", "price-wire", "page-wire"),
    status("page", "info", badge("once-more")),
    wait(1.8),
  ];
}

function afterTheShow(): Beat[] {
  return [
    ...show("drawn", ...REVIEWS_TO_PAGE),
    status("reviews", "info", badge("drawn")),
    askServer("get-more"),
    answer("unavailable", "error"),
    status("reviews", "error", badge("late-error")),
    wait(0.6),
    status("reviews-net", "info", badge("gone")),
    wait(0.6),
    status("page", "warning", badge("still-loading")),
    wait(1.8),
    // The box hands the late error to its net.
    status("reviews", null),
    status("reviews-net", null),
    askServer("get-more"),
    answer("unavailable", "error"),
    status("reviews", "info", badge("catch-this")),
    wait(0.6),
    fall("reviews-wire"),
    status("reviews-net", "info", badge("caught")),
    ...show("words", ...NET_TO_PAGE),
    status("page", "info", badge("no-reviews-ok")),
    wait(1.8),
  ];
}

function behindTheCurtain(): Beat[] {
  return [
    work("server", 0.6, { tone: "error" }),
    status("server", "error", badge("back-here")),
    wait(1),
    hop("price-server", "first-page", "response", true),
    ...show("first-page", "price-wire", "page-wire"),
    answer("grey"),
    status("reviews", "info", badge("grey-now")),
    wait(1.4),
    // The browser tries again.
    status("reviews", "info", badge("trying-again")),
    askServer(),
    status("server", null),
    answer("ok-reviews"),
    status("reviews", "info", badge("stars")),
    ...show("drawn", ...REVIEWS_TO_PAGE),
    status("reviews-net", "info", badge("not-needed")),
    status("page", "info", badge("all-fine")),
    wait(1.8),
  ];
}

// ----- Chapter 3: Back on the trapeze -------------------------------------------------------------

function climbUpAgain(): Beat[] {
  const fallAndClimb: Beat[] = [
    ...breaks(),
    fall("reviews-wire"),
    ...show("words", ...NET_TO_PAGE),
    ...again(),
    status("reviews-net", "info", badge("forgotten")),
    hop("reviews-wire", "open"),
    status("reviews", "info", badge("good-as-new")),
  ];
  return [
    status("page", "info", badge("half-typed")),
    wait(1.2),
    ...fallAndClimb,
    status("page", "error", badge("words-gone")),
    wait(1.8),
    // The page keeps the words outside the net.
    status("reviews-net", null),
    status("page", "info", badge("half-typed")),
    status("page-net", "info", badge("got-words")),
    wait(1.2),
    ...fallAndClimb,
    status("page", "info", badge("words-here")),
    wait(1.8),
  ];
}

function whoSawIt(): Beat[] {
  return [
    ...breaks(),
    fall("reviews-wire"),
    status("reviews-net", "info", badge("caught")),
    ...show("words", ...NET_TO_PAGE),
    status("page", "info", badge("looks-fine")),
    wait(0.8),
    status("server", "warning", badge("heard-nothing")),
    wait(1.8),
    // Every error is reported.
    status("page", null),
    ...breaks(),
    fall("reviews-wire"),
    status("reviews-net", "info", badge("caught-told")),
    hop("net-server", "report"),
    wait(0.6),
    ...pressBuy(),
    work("price", 0.4, { tone: "error" }),
    status("price", "info", badge("not-caught-told")),
    hop("price-server", "report"),
    status("server", "info", badge("to-repair")),
    wait(1.8),
  ];
}

// ----- Scenario: try again, and again -------------------------------------------------------------

function remembersTheFall(): Beat[] {
  return [
    status("server", "error", badge("down")),
    askServer(),
    answer("unavailable", "error"),
    status("reviews", "error", badge("kept")),
    fall("reviews-wire"),
    status("reviews-net", "info", badge("sorry")),
    ...show("words", ...NET_TO_PAGE),
    wait(0.6),
    status("server", "info", badge("back")),
    wait(1.2),
    ...again(),
    hop("reviews-wire", "again"),
    ...breaks("still-503"),
    fall("reviews-wire"),
    status("server", "info", badge("nobody-asked")),
    wait(0.8),
    status("page", "error", badge("never-works")),
    wait(1.8),
  ];
}

function forgetItFirst(): Beat[] {
  return [
    status("reviews", "error", badge("kept")),
    wait(1.4),
    ...again(),
    hop("reviews-wire", "again"),
    status("reviews", "info", badge("thrown-away")),
    wait(1),
    askServer(),
    status("server", "info", badge("asked-again")),
    answer("ok-reviews"),
    status("reviews", "info", badge("stars")),
    ...show("drawn", ...REVIEWS_TO_PAGE),
    status("page", "info", badge("it-works")),
    wait(1.8),
  ];
}

// ----- Scenario: the error that came along --------------------------------------------------------

/** The kettle's reviews break, and Kai goes on to the teapot's page. */
const kettleThenTeapot = (...net: Beat[]): Beat[] => [
  ...breaks("kettle-broke"),
  fall("reviews-wire"),
  ...net,
  ...show("words", ...NET_TO_PAGE),
  wait(1.2),
  status("page", "info", badge("now-teapot")),
  hop("page-wire", "open-teapot"),
  hop("net-wire", "open-teapot"),
];

function sameError(): Beat[] {
  return [
    ...kettleThenTeapot(status("reviews-net", "info", badge("sorry"))),
    status("server", "info", badge("teapot-fine")),
    wait(1),
    status("reviews-net", "error", badge("still-none")),
    ...show("words", ...NET_TO_PAGE),
    wait(0.6),
    status("page", "warning", badge("here-too")),
    wait(1.8),
  ];
}

function newNet(): Beat[] {
  return [
    ...kettleThenTeapot(),
    status("reviews-net", "info", badge("new-net")),
    status("reviews", null),
    hop("reviews-wire", "open-teapot"),
    askServer("get-teapot"),
    answer("ok-teapot"),
    status("reviews", "info", badge("teapot-stars")),
    ...show("drawn", ...REVIEWS_TO_PAGE),
    status("page", "info", badge("there-they-are")),
    wait(1.8),
  ];
}

// ----- The module ----------------------------------------------------------------------------

const ALL = layout.components.map((c) => c.id);
const TREE = ALL.filter((id) => id !== "server");
const REVIEWS = ["page", "reviews-net", "reviews", "server"];

/** The same camera in every step: all six parts. */
const scene = (focus: string[], beats: Beat[]) => ({ focus, frame: ALL, beats });

export const errorBoundariesModule: LearningModule = {
  id: "error-boundaries",
  layout,
  chapters: [{ id: "the-net" }, { id: "what-it-misses" }, { id: "back-up" }],
  steps: [
    { id: "one-fall", chapterId: "the-net", scene: scene(ALL, oneFall()) },
    { id: "hang-up-a-net", chapterId: "the-net", scene: scene(REVIEWS, hangUpANet()) },
    { id: "closest-net", chapterId: "the-net", scene: scene(TREE, closestNet()) },
    {
      id: "popcorn-seller",
      chapterId: "what-it-misses",
      scene: scene(["page", "page-net", "price"], popcornSeller()),
    },
    { id: "after-the-show", chapterId: "what-it-misses", scene: scene(REVIEWS, afterTheShow()) },
    {
      id: "behind-the-curtain",
      chapterId: "what-it-misses",
      scene: scene(ALL, behindTheCurtain()),
    },
    {
      id: "climb-up-again",
      chapterId: "back-up",
      scene: scene(["page", "page-net", "reviews-net", "reviews"], climbUpAgain()),
    },
    { id: "who-saw-it", chapterId: "back-up", scene: scene(ALL, whoSawIt()) },
  ],
  scenarios: [
    {
      id: "try-again-and-again",
      branchesFromStepId: "climb-up-again",
      steps: [
        { id: "remembers-the-fall", scene: scene(REVIEWS, remembersTheFall()) },
        { id: "forget-it-first", scene: scene(REVIEWS, forgetItFirst()) },
      ],
    },
    {
      id: "error-came-along",
      branchesFromStepId: "climb-up-again",
      steps: [
        { id: "same-error", scene: scene(REVIEWS, sameError()) },
        { id: "new-net", scene: scene(REVIEWS, newNet()) },
      ],
    },
  ],
};
