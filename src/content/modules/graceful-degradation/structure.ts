import type { Beat, FlowKind, SceneLayout } from "@/lib/scene-spec";
import { badge, burst, send, status, wait, work } from "../beats";
import type { LearningModule } from "../types";

/**
 * Graceful Degradation, the fridge before the TV: scene layout, steps and scenarios. Source of
 * truth for the content: docs/modules/graceful-degradation.md (approved 2026-12-25). The text
 * lives in ./text (server only). Playback compresses time.
 *
 * Kai's page is on the left, and the Shop API puts it together from the services on the right.
 * A part that's switched off on purpose has a plain badge; red means broken.
 */

const layout: SceneLayout = {
  components: [
    { id: "page", kind: "mobile", label: "Kai’s page", role: "Client", position: [-7.5, 0, 6.5] },
    { id: "shop", kind: "gateway", label: "Shop API", role: "Web server", position: [-3, 0, 0] },
    {
      id: "switches",
      kind: "breaker",
      label: "Switchboard",
      role: "Feature switches",
      position: [3, 0, 8],
      labelPlacement: "below",
    },
    {
      id: "checkout",
      kind: "service",
      label: "Checkout",
      role: "Service",
      position: [-2.5, 0, -10.5],
    },
    { id: "ideas", kind: "service", label: "Ideas", role: "Service", position: [7, 0, -7] },
    {
      id: "reviews",
      kind: "service",
      label: "Reviews",
      role: "Service",
      position: [10, 0, 2],
      labelPlacement: "below",
    },
  ],
  connections: [
    { id: "page-shop", from: "page", to: "shop" },
    { id: "shop-switches", from: "shop", to: "switches" },
    { id: "shop-checkout", from: "shop", to: "checkout" },
    { id: "shop-ideas", from: "shop", to: "ideas" },
    { id: "shop-reviews", from: "shop", to: "reviews" },
    // Only step 3: the wire that nobody knew about.
    { id: "checkout-ideas", from: "checkout", to: "ideas", hidden: true },
  ],
};

/** Travel time over one wire (compressed). */
const HOP = 0.42;

const hop = (connection: string, message: string, flow: FlowKind = "request", back = false) =>
  send(connection, flow, { message, duration: HOP, back });

/** Kai opens the kettle's page, and gets something back. */
const open = () => hop("page-shop", "get-page");
const page = (message: string, flow: FlowKind = "response") =>
  hop("page-shop", message, flow, true);

/** The Shop API asks for an extra, and gets an answer. */
const askIdeas = () => hop("shop-ideas", "get-ideas");
const ideasAnswer = (message: string, flow: FlowKind = "response") =>
  hop("shop-ideas", message, flow, true);
const askReviews = () => hop("shop-reviews", "get-reviews");
const reviewsAnswer = () => hop("shop-reviews", "ok-reviews", "response", true);

/** The Shop API looks at the switches. */
const readSwitches = (message: string): Beat[] => [
  hop("shop-switches", "get-switches"),
  hop("shop-switches", message, "response", true),
];

/** Kai buys the kettle: there, and back. */
const pressBuy = (): Beat[] => [hop("page-shop", "press-buy"), hop("shop-checkout", "press-buy")];
const sold = (): Beat[] => [hop("shop-checkout", "paid", "response", true), page("paid")];

const ideasDown = () => status("ideas", "error", badge("down"));

/** Many people at once. */
const crowd = (connection: string, message: string) =>
  burst({ connection, count: 5, every: 0.16, travel: 0.6, message });

// ----- Chapter 1: What must stay on ---------------------------------------------------------------

function allOrNothing(): Beat[] {
  return [
    ideasDown(),
    open(),
    askReviews(),
    reviewsAnswer(),
    askIdeas(),
    ideasAnswer("unavailable", "error"),
    status("shop", "error", badge("one-missing")),
    page("error-page", "error"),
    status("page", "error", badge("closed")),
    wait(0.6),
    status("checkout", "warning", badge("nobody-comes")),
    wait(1.8),
    // The shop goes on without the ideas.
    status("page", null),
    status("shop", null),
    status("checkout", null),
    open(),
    askIdeas(),
    ideasAnswer("unavailable", "error"),
    status("shop", "info", badge("fine-without")),
    page("plain-page"),
    status("page", "info", badge("kettle-and-buy")),
    wait(1.8),
  ];
}

function fridgeBeforeTv(): Beat[] {
  const think = (id: string, label: string) => [
    status(id, "info", badge(label)),
    work(id, 0.4),
    wait(0.6),
  ];
  return [
    status("page", "info", badge("what-for")),
    wait(1.4),
    ...think("shop", "must"),
    ...think("checkout", "must"),
    ...think("reviews", "should"),
    ...think("ideas", "nice"),
    hop("shop-switches", "list"),
    status("switches", "info", badge("the-list")),
    wait(1.8),
  ];
}

function hiddenWire(): Beat[] {
  return [
    status("ideas", "warning", badge("no-answer")),
    wait(1),
    status("page", "info", badge("pressed-buy")),
    ...pressBuy(),
    hop("checkout-ideas", "get-ideas"),
    status("checkout", "warning", badge("waiting-ideas")),
    work("checkout", 1.6, { tone: "warning" }),
    status("page", "error", badge("stuck")),
    wait(1.8),
    // Checkout waits for a moment only.
    status("checkout", null),
    status("page", "info", badge("pressed-buy")),
    ...pressBuy(),
    hop("checkout-ideas", "get-ideas"),
    status("checkout", "info", badge("short-wait")),
    work("checkout", 0.3),
    ...sold(),
    status("page", "info", badge("mine")),
    wait(1.8),
  ];
}

// ----- Chapter 2: Switching off -------------------------------------------------------------------

function oneStepDown(): Beat[] {
  return [
    askIdeas(),
    status("ideas", "info", badge("for-kai")),
    ideasAnswer("ok-ideas"),
    page("full-page"),
    wait(1),
    // Slow: something simpler.
    askIdeas(),
    status("ideas", "warning", badge("too-slow")),
    work("ideas", 0.6, { tone: "warning" }),
    status("shop", "info", badge("popular")),
    page("popular-page"),
    wait(1.4),
    // Down: nothing in its place.
    ideasDown(),
    askIdeas(),
    ideasAnswer("unavailable", "error"),
    status("shop", "info", badge("no-ideas")),
    page("plain-page"),
    wait(1),
    status("page", "info", badge("photo")),
    wait(1),
    status("checkout", "info", badge("selling-always")),
    wait(1.8),
  ];
}

function switchOnTheWall(): Beat[] {
  return [
    askIdeas(),
    status("ideas", "warning", badge("nine-kettles")),
    work("ideas", 0.6, { tone: "warning" }),
    status("shop", "warning", badge("slow")),
    ideasAnswer("wrong-ideas"),
    wait(1.6),
    // Somebody turns the switch.
    work("switches", 0.5),
    status("switches", "info", badge("ideas-off")),
    wait(1),
    ...readSwitches("switches-off"),
    status("shop", "info", badge("ok-no-ideas")),
    status("ideas", "info", badge("on-purpose")),
    wait(0.8),
    open(),
    page("plain-page"),
    status("page", "info", badge("quick-again")),
    wait(1.8),
  ];
}

function tooMuch(): Beat[] {
  return [
    ...crowd("page-shop", "get-page"),
    status("shop", "warning", badge("too-much")),
    askIdeas(),
    askReviews(),
    work("shop", 1, { tone: "warning" }),
    status("checkout", "error", badge("sold-48")),
    status("page", "error", badge("still-waiting")),
    wait(2),
    // A long line: no extras.
    status("checkout", null),
    status("page", null),
    ...crowd("page-shop", "get-page"),
    status("shop", "info", badge("no-extras")),
    status("ideas", "info", badge("off-for-now")),
    status("reviews", "info", badge("off-for-now")),
    wait(0.8),
    ...crowd("shop-checkout", "press-buy"),
    status("checkout", "info", badge("sold-599")),
    ...sold(),
    status("page", "info", badge("got-it")),
    wait(1.8),
  ];
}

// ----- Chapter 3: Lights back on ------------------------------------------------------------------

function practise(): Beat[] {
  return [
    ideasDown(),
    open(),
    askIdeas(),
    ideasAnswer("unavailable", "error"),
    work("shop", 0.4, { tone: "error" }),
    status("shop", "error", badge("list-gone")),
    page("error-page", "error"),
    status("page", "error", badge("error-page")),
    wait(1.8),
    // From now on, the plan is used every day.
    status("ideas", null),
    status("page", null),
    status("shop", "info", badge("one-in-100")),
    open(),
    work("shop", 0.6),
    wait(0.6),
    status("shop", "info", badge("list-back")),
    wait(1.2),
    ideasDown(),
    open(),
    askIdeas(),
    ideasAnswer("unavailable", "error"),
    page("popular-page"),
    status("page", "info", badge("kettle-and-buy")),
    wait(1.8),
  ];
}

function oneLamp(): Beat[] {
  return [
    status("ideas", "info", badge("back")),
    wait(1),
    work("switches", 0.4),
    status("switches", "info", badge("on-for-all")),
    ...readSwitches("switches-on"),
    ...crowd("shop-ideas", "get-ideas"),
    work("ideas", 0.5, { tone: "error" }),
    status("ideas", "error", badge("turned-away")),
    wait(1.8),
    // Bit by bit.
    work("switches", 0.4),
    status("switches", "info", badge("bit-by-bit")),
    askIdeas(),
    ideasAnswer("ok-ideas"),
    status("ideas", "info", badge("keeping-up")),
    page("full-page"),
    status("page", "info", badge("ideas-back")),
    wait(1.2),
    status("reviews", "warning", badge("still-off")),
    wait(1.4),
    work("switches", 0.4),
    status("switches", "info", badge("all-on")),
    askReviews(),
    status("reviews", null),
    reviewsAnswer(),
    wait(1.6),
  ];
}

// ----- Scenario: the switch was in the dark -------------------------------------------------------

function noSwitch(): Beat[] {
  return [
    status("switches", "error", badge("down")),
    open(),
    hop("shop-switches", "get-switches"),
    hop("shop-switches", "unavailable", "error", true),
    status("shop", "error", badge("no-switches")),
    page("error-page", "error"),
    status("page", "error", badge("error-page")),
    wait(1.4),
    status("checkout", "info", badge("well")),
    wait(0.8),
    status("ideas", "info", badge("me-too")),
    wait(1.8),
  ];
}

function rememberThem(): Beat[] {
  return [
    status("switches", "error", badge("down")),
    hop("shop-switches", "get-switches"),
    hop("shop-switches", "unavailable", "error", true),
    status("shop", "info", badge("two-minutes")),
    open(),
    page("plain-page"),
    status("page", "info", badge("kettle-and-buy")),
    wait(1.8),
    // A new copy, with nothing to remember.
    work("shop", 0.6),
    status("shop", "info", badge("new-here")),
    wait(1),
    ...pressBuy(),
    status("checkout", "info", badge("selling")),
    ...sold(),
    wait(1.8),
  ];
}

// ----- Scenario: on, off, on, off -----------------------------------------------------------------

function oneLimit(): Beat[] {
  const off = [
    work("shop", 0.4, { tone: "warning" }),
    status("shop", "warning", badge("95-off")),
    page("plain-page"),
    wait(1),
  ];
  const on = [
    status("shop", "info", badge("60-on")),
    askIdeas(),
    ideasAnswer("ok-ideas"),
    page("full-page"),
    wait(0.6),
  ];
  return [
    ...off,
    ...on,
    ...off,
    ...on,
    status("shop", "error", badge("226-times")),
    status("page", "error", badge("there-gone")),
    wait(2),
  ];
}

function twoLimits(): Beat[] {
  return [
    work("shop", 0.4, { tone: "warning" }),
    status("shop", "warning", badge("95-off")),
    page("plain-page"),
    wait(1.4),
    status("shop", "info", badge("60-still-off")),
    page("plain-page"),
    wait(1.6),
    status("shop", "info", badge("45-on")),
    askIdeas(),
    ideasAnswer("ok-ideas"),
    wait(0.8),
    status("shop", "info", badge("80-calm")),
    page("full-page"),
    status("page", "info", badge("steady")),
    wait(1.8),
  ];
}

// ----- The module ----------------------------------------------------------------------------

const ALL = layout.components.map((c) => c.id);
const without = (...left: string[]) => ALL.filter((id) => !left.includes(id));

/** The same camera in every step: all six parts. */
const scene = (focus: string[], beats: Beat[]) => ({ focus, frame: ALL, beats });

export const gracefulDegradationModule: LearningModule = {
  id: "graceful-degradation",
  layout,
  chapters: [{ id: "must-stay-on" }, { id: "switching-off" }, { id: "lights-back-on" }],
  steps: [
    {
      id: "all-or-nothing",
      chapterId: "must-stay-on",
      scene: scene(without("switches"), allOrNothing()),
    },
    { id: "fridge-before-tv", chapterId: "must-stay-on", scene: scene(ALL, fridgeBeforeTv()) },
    {
      id: "hidden-wire",
      chapterId: "must-stay-on",
      scene: scene(without("switches", "reviews"), hiddenWire()),
    },
    {
      id: "one-step-down",
      chapterId: "switching-off",
      scene: scene(without("switches", "reviews"), oneStepDown()),
    },
    {
      id: "switch-on-the-wall",
      chapterId: "switching-off",
      scene: scene(without("checkout", "reviews"), switchOnTheWall()),
    },
    { id: "too-much", chapterId: "switching-off", scene: scene(without("switches"), tooMuch()) },
    {
      id: "practise-in-the-dark",
      chapterId: "lights-back-on",
      scene: scene(["page", "shop", "ideas"], practise()),
    },
    {
      id: "one-lamp-at-a-time",
      chapterId: "lights-back-on",
      scene: scene(without("checkout"), oneLamp()),
    },
  ],
  scenarios: [
    {
      id: "switch-in-the-dark",
      branchesFromStepId: "switch-on-the-wall",
      steps: [
        { id: "no-switch", scene: scene(without("reviews"), noSwitch()) },
        { id: "remember-them", scene: scene(without("reviews", "ideas"), rememberThem()) },
      ],
    },
    {
      id: "on-off-on-off",
      branchesFromStepId: "one-lamp-at-a-time",
      steps: [
        { id: "one-limit", scene: scene(["page", "shop", "ideas"], oneLimit()) },
        { id: "two-limits", scene: scene(["page", "shop", "ideas"], twoLimits()) },
      ],
    },
  ],
};
