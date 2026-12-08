import type { Beat, FlowKind, SceneLayout, StepScene } from "@/lib/scene-spec";
import { badge, send, status, wait, work } from "../beats";
import type { LearningModule } from "../types";

/**
 * Cross-site scripting (XSS), the robot that obeys notes: scene layout, steps and scenarios.
 * Source of truth for the content: docs/modules/cross-site-scripting.md (approved 2026-12-08).
 * The text lives in ./text (server only). Playback compresses time.
 *
 * The attacker is on the left, the shop and its Reviews DB above, Ana's browser and the product
 * page below. The page is a part of its own, because that's where text turns into code. The
 * attacker gets no badges: it's close to the edge. Red packets carry the bad text.
 */

const layout: SceneLayout = {
  components: [
    {
      id: "attacker",
      kind: "service",
      label: "Attacker",
      role: "Sends bad text",
      position: [-6.5, 0, 6.5],
    },
    { id: "shop", kind: "service", label: "Shop", role: "shop.example", position: [-5, 0, -5] },
    {
      id: "reviews",
      kind: "database",
      label: "Reviews DB",
      role: "Saved reviews",
      position: [2, 0, -12],
    },
    {
      id: "browser",
      kind: "client",
      label: "Ana’s browser",
      role: "Browser",
      position: [5, 0, 5],
      labelPlacement: "below",
    },
    {
      id: "page",
      kind: "document",
      label: "Product page",
      role: "What Ana sees",
      position: [12, 0, -2],
      labelPlacement: "below",
    },
  ],
  connections: [
    { id: "attacker-shop", from: "attacker", to: "shop" },
    { id: "shop-reviews", from: "shop", to: "reviews" },
    { id: "browser-shop", from: "browser", to: "shop" },
    { id: "browser-page", from: "browser", to: "page" },
    // The attacker's link to Ana, only where one is sent (steps 4 and 5).
    { id: "attacker-browser", from: "attacker", to: "browser", hidden: true },
  ],
};

/** Travel times, one way (compressed). */
const T = { shop: 0.65, reviews: 0.45, page: 0.45, attacker: 0.65 } as const;

const toShop = (message: string, flow: FlowKind = "request") =>
  send("browser-shop", flow, { message, duration: T.shop });
const fromShop = (message: string, flow: FlowKind = "response") =>
  send("browser-shop", flow, { message, duration: T.shop, back: true });
const toReviews = (message: string, flow: FlowKind = "request") =>
  send("shop-reviews", flow, { message, duration: T.reviews });
const fromReviews = (message: string, flow: FlowKind = "response") =>
  send("shop-reviews", flow, { message, duration: T.reviews, back: true });
/** The browser builds the page out of what it got. */
const toPage = (message: string, flow: FlowKind = "response") =>
  send("browser-page", flow, { message, duration: T.page });

/** The attacker sends something to the shop, or a link to Ana. */
const attack = (connection: "attacker-shop" | "attacker-browser", message: string) =>
  send(connection, "error", { message, duration: T.attacker });

/** Ana opens the lamp's page: the shop reads the reviews and answers. */
const fetchPage = (rows: string, html: string, flow: FlowKind = "response"): Beat[] => [
  toShop("page-request"),
  toReviews("reviews-query"),
  fromReviews(rows, flow),
  fromShop(html, flow),
];

/** The same, with a bad review that runs in the page; `shown` is the page's badge. */
const opensBadPage = (shown: string, rows = "bad-rows", html = "bad-page"): Beat[] => [
  ...fetchPage(rows, html, "error"),
  toPage(html, "error"),
  work("page", 0.3, { tone: "error" }),
  status("page", "error", badge(shown)),
];

// ----- Chapter 1: How it happens -------------------------------------------------------------------

function textBecomesCode(): Beat[] {
  return [
    ...fetchPage("good-rows", "good-page"),
    toPage("good-page"),
    status("page", "info", badge("nice")),
    wait(1.4),
    // Later, with one more "review".
    status("page", null),
    ...opensBadPage("ran"),
    wait(1.4),
  ];
}

function sameRights(): Beat[] {
  return [
    work("page", 0.5, { tone: "warning" }),
    status("page", "warning", badge("reads-page")),
    wait(1.2),
    send("browser-page", "error", { message: "script-request", duration: T.page, back: true }),
    toShop("script-request", "error"),
    status("shop", "error", badge("looks-like-ana")),
    fromShop("script-200"),
    wait(1),
    work("page", 0.4, { tone: "error" }),
    status("page", "error", badge("fake-box")),
    wait(1.4),
  ];
}

// ----- Chapter 2: Three ways in --------------------------------------------------------------------

function stored(): Beat[] {
  return [
    attack("attacker-shop", "bad-review"),
    toReviews("insert-review", "error"),
    status("reviews", "warning", badge("saved")),
    wait(1),
    ...opensBadPage("ran"),
    wait(1.4),
    // The next day.
    status("page", null),
    ...opensBadPage("ran-again"),
    wait(1.4),
  ];
}

function reflected(): Beat[] {
  return [
    attack("attacker-browser", "bad-link"),
    wait(0.4),
    toShop("search-request", "error"),
    work("shop", 0.3, { tone: "warning" }),
    status("shop", "warning", badge("repeats")),
    wait(0.6),
    fromShop("search-page", "error"),
    toPage("search-page", "error"),
    work("page", 0.3, { tone: "error" }),
    status("page", "error", badge("ran")),
    wait(1),
    status("reviews", "info", badge("nothing-saved")),
    wait(1.4),
  ];
}

function inTheBrowser(): Beat[] {
  return [
    attack("attacker-browser", "hash-link"),
    wait(0.4),
    // The part after # stays in the browser.
    toShop("lamp-request"),
    status("shop", "info", badge("sees-lamp")),
    wait(0.6),
    fromShop("lamp-page"),
    toPage("lamp-page"),
    wait(0.4),
    // Now the shop's own front-end code reads it.
    work("page", 0.5, { tone: "warning" }),
    status("page", "warning", badge("own-code")),
    wait(1.4),
    work("page", 0.3, { tone: "error" }),
    status("page", "error", badge("ran")),
    wait(1.4),
  ];
}

// ----- Chapter 3: Keeping it out -------------------------------------------------------------------

const BAD_REVIEW_SAVED: StepScene["initial"] = {
  status: { reviews: { tone: "warning", badge: badge("bad-review") } },
};

function showAsText(): Beat[] {
  return [
    wait(0.5),
    toShop("page-request"),
    toReviews("reviews-query"),
    fromReviews("bad-rows", "error"),
    work("shop", 0.5),
    fromShop("escaped-page"),
    toPage("escaped-page"),
    status("page", "info", badge("just-text")),
    wait(1.6),
  ];
}

/** The review's HTML arrives, and the front end cleans it before it goes into the page. */
const cleansFirst = (shown: string): Beat[] => [
  ...fetchPage("html-rows", "html-page", "error"),
  work("browser", 0.6),
  toPage("clean-html"),
  status("page", "info", badge(shown)),
];

function reactGaps(): Beat[] {
  return [
    ...opensBadPage("raw-ran", "html-rows", "html-page"),
    wait(1.6),
    status("page", null),
    ...cleansFirst("cleaned"),
    wait(1.6),
    // A link that turns out to be code.
    send("browser-page", "error", { message: "bad-address", duration: 0.6, lost: true }),
    status("page", "info", badge("link-refused")),
    wait(1.4),
  ];
}

function secondLock(): Beat[] {
  const lock = (shown: string): Beat[] => [
    work("browser", 0.4),
    status("browser", "info", badge(shown)),
    wait(1.4),
  ];
  return [
    toShop("page-request"),
    fromShop("csp-page", "error"),
    toPage("csp-page", "error"),
    status("page", "warning", badge("slipped")),
    wait(0.8),
    ...lock("not-on-list"),
    ...lock("unchecked"),
    ...lock("cookie-hidden"),
    status("page", "info", badge("nothing-ran")),
    wait(1.4),
  ];
}

// ----- Scenarios -------------------------------------------------------------------------------

function cleanedTooEarly(): Beat[] {
  return [
    attack("attacker-shop", "bad-review"),
    work("shop", 0.4),
    toReviews("insert-escaped"),
    status("reviews", "info", badge("new-escaped")),
    wait(1.2),
    // An older one was never cleaned.
    ...opensBadPage("old-ran", "old-rows"),
    wait(1.8),
    // And a good name is escaped twice.
    toPage("name-twice"),
    status("page", "warning", badge("ben")),
    wait(1.6),
  ];
}

function oneMissed(): Beat[] {
  return [
    attack("attacker-shop", "html-review"),
    work("shop", 0.4),
    status("shop", "info", badge("removes")),
    wait(0.8),
    toReviews("insert-html", "error"),
    wait(0.3),
    ...opensBadPage("ran", "html-rows", "html-page"),
    wait(1.6),
    // A tested library instead.
    status("shop", null),
    status("page", null),
    ...cleansFirst("code-removed"),
    wait(1.6),
  ];
}

// ----- The module ----------------------------------------------------------------------------

/** The whole scene: steps that light only a few parts still keep the same camera. */
const ALL = layout.components.map((component) => component.id);

const scene = (focus: string[], beats: Beat[], initial?: StepScene["initial"]): StepScene => ({
  focus,
  frame: ALL,
  beats,
  ...(initial ? { initial } : {}),
});

const READING = ["browser", "shop", "reviews", "page"];

export const crossSiteScriptingModule: LearningModule = {
  id: "cross-site-scripting",
  layout,
  chapters: [{ id: "happens" }, { id: "ways-in" }, { id: "keep-out" }],
  steps: [
    { id: "text-becomes-code", chapterId: "happens", scene: scene(READING, textBecomesCode()) },
    {
      id: "same-rights",
      chapterId: "happens",
      scene: scene(["browser", "shop", "page"], sameRights()),
    },
    { id: "stored", chapterId: "ways-in", scene: scene(ALL, stored()) },
    { id: "reflected", chapterId: "ways-in", scene: scene(ALL, reflected()) },
    {
      id: "in-the-browser",
      chapterId: "ways-in",
      scene: scene(["attacker", "browser", "shop", "page"], inTheBrowser()),
    },
    {
      id: "show-as-text",
      chapterId: "keep-out",
      scene: scene(READING, showAsText(), BAD_REVIEW_SAVED),
    },
    { id: "react-gaps", chapterId: "keep-out", scene: scene(READING, reactGaps()) },
    {
      id: "second-lock",
      chapterId: "keep-out",
      scene: scene(["browser", "shop", "page"], secondLock()),
    },
  ],
  scenarios: [
    {
      id: "cleaned-on-the-way-in",
      branchesFromStepId: "show-as-text",
      steps: [{ id: "too-early", scene: scene(ALL, cleanedTooEarly()) }],
    },
    {
      id: "home-made-filter",
      branchesFromStepId: "react-gaps",
      steps: [{ id: "one-missed", scene: scene(ALL, oneMissed()) }],
    },
  ],
};
