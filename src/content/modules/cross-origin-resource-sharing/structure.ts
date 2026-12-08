import type { Beat, FlowKind, SceneLayout } from "@/lib/scene-spec";
import { badge, send, status, wait, work } from "../beats";
import type { LearningModule } from "../types";

/**
 * Cross-Origin Resource Sharing (CORS), the letters that Mum opens: scene layout, steps and
 * scenarios. Source of truth for the content: docs/modules/cross-origin-resource-sharing.md
 * (approved 2026-12-08). The text lives in ./text (server only). Playback compresses time.
 *
 * Two pages on the left, Ana's browser in the middle, the shop's API on the right. The answer
 * always reaches the browser: watch whether it goes on to the page. The CDN's wires are drawn only
 * in step 8 and in the scenario "The mixed-up copy".
 */

const layout: SceneLayout = {
  components: [
    {
      id: "shop-page",
      kind: "document",
      label: "Shop’s page",
      role: "shop.example",
      position: [-10.5, 0, 1.5],
    },
    {
      id: "other-page",
      kind: "document",
      label: "Another site’s page",
      role: "other.example",
      position: [-1.5, 0, 10.5],
      labelPlacement: "below",
    },
    { id: "browser", kind: "client", label: "Ana’s browser", role: "Browser", position: [0, 0, 0] },
    {
      id: "api",
      kind: "service",
      label: "Shop API",
      role: "api.shop.example",
      position: [7, 0, -7],
    },
    {
      id: "cdn",
      kind: "cache",
      label: "CDN",
      role: "Cache",
      position: [9.5, 0, 2.5],
      labelPlacement: "below",
    },
  ],
  connections: [
    { id: "shop-page-browser", from: "shop-page", to: "browser" },
    { id: "other-page-browser", from: "other-page", to: "browser" },
    { id: "browser-api", from: "browser", to: "api" },
    { id: "browser-cdn", from: "browser", to: "cdn", hidden: true },
    { id: "cdn-api", from: "cdn", to: "api", hidden: true },
  ],
};

/** Travel times, one way (compressed). */
const T = { page: 0.5, api: 0.55, cdn: 0.45 } as const;

type Page = "shop-page" | "other-page";

/** A script in a page asks the browser to fetch something. */
const fromPage = (page: Page, message: string) =>
  send(`${page}-browser`, "request", { message, duration: T.page });
/** The browser hands something over to a page. */
const toPage = (page: Page, message: string, flow: FlowKind = "response") =>
  send(`${page}-browser`, flow, { message, duration: T.page, back: true });
const toApi = (message: string) => send("browser-api", "request", { message, duration: T.api });
const fromApi = (message: string, flow: FlowKind = "response") =>
  send("browser-api", flow, { message, duration: T.api, back: true });
const toCdn = (message: string) => send("browser-cdn", "request", { message, duration: T.cdn });
const fromCdn = (message: string) =>
  send("browser-cdn", "response", { message, duration: T.cdn, back: true });
/** The CDN doesn't have it, so it asks the API. */
const throughApi = (request: string, answer: string): Beat[] => [
  send("cdn-api", "request", { message: request, duration: T.cdn }),
  work("api", 0.3),
  send("cdn-api", "response", { message: answer, duration: T.cdn, back: true }),
];

/** The shop's page asks for the lamp's price, and gets it. */
const getsPrice = (shown?: Beat): Beat[] => [
  fromPage("shop-page", "lamp-fetch"),
  toApi("lamp-request"),
  work("api", 0.4),
  ...(shown ? [shown, wait(0.6)] : []),
  fromApi("lamp-allowed"),
  toPage("shop-page", "lamp-allowed"),
  status("shop-page", "info", badge("price")),
];

/** The browser looks at an answer and keeps it; the page hears only that something failed. */
const keepsBack = (page: Page): Beat[] => [
  work("browser", 0.5, { tone: "warning" }),
  toPage(page, "cors-failed", "error"),
  status(page, "error", badge("cors-error")),
];

// ----- Chapter 1: Why the browser says no ----------------------------------------------------------

function sameHouse(): Beat[] {
  return [
    status("shop-page", "info", badge("at-shop")),
    wait(0.8),
    status("api", "info", badge("at-api")),
    wait(0.8),
    status("other-page", "info", badge("at-other")),
    wait(1.2),
    fromPage("shop-page", "lamp-fetch"),
    work("browser", 0.6, { tone: "warning" }),
    status("browser", "warning", badge("two-origins")),
    wait(1.6),
  ];
}

function keptBack(): Beat[] {
  return [
    fromPage("shop-page", "lamp-fetch"),
    toApi("lamp-request"),
    work("api", 0.5),
    status("api", "info", badge("answered")),
    wait(0.6),
    fromApi("lamp-plain"),
    status("browser", "warning", badge("keeps-back")),
    wait(0.6),
    ...keepsBack("shop-page"),
    wait(1.6),
  ];
}

function permissionSlip(): Beat[] {
  return [
    ...getsPrice(status("api", "info", badge("may-read"))),
    wait(1.4),
    // Somebody else asks, and isn't on the slip.
    fromPage("other-page", "lamp-fetch"),
    toApi("lamp-request-other"),
    work("api", 0.4),
    fromApi("lamp-allowed"),
    ...keepsBack("other-page"),
    wait(1.6),
  ];
}

// ----- Chapter 2: Asking first ---------------------------------------------------------------------

const preflight = (): Beat[] => [
  toApi("preflight"),
  work("api", 0.4),
  status("api", "info", badge("json-yes")),
  wait(0.5),
  fromApi("preflight-yes"),
];

const savesReview = (): Beat[] => [
  toApi("review-post"),
  work("api", 0.4),
  fromApi("review-created"),
  toPage("shop-page", "review-created"),
  status("shop-page", "info", badge("review-saved")),
];

function phonesFirst(): Beat[] {
  return [
    fromPage("shop-page", "review-fetch"),
    status("browser", "warning", badge("asks-first")),
    wait(0.8),
    ...preflight(),
    status("browser", null),
    wait(0.8),
    ...savesReview(),
    wait(1.6),
  ];
}

function remembers(): Beat[] {
  return [
    status("browser", "info", badge("remembers-yes")),
    wait(0.8),
    fromPage("shop-page", "review-fetch"),
    ...savesReview(),
    wait(1.6),
    // Ten minutes later.
    status("shop-page", null),
    status("browser", null),
    wait(0.8),
    fromPage("shop-page", "review-fetch"),
    status("browser", "warning", badge("asks-again")),
    wait(0.6),
    ...preflight(),
    ...savesReview(),
    wait(1.4),
  ];
}

function bringingKey(): Beat[] {
  return [
    // Without the cookie.
    fromPage("shop-page", "orders-fetch"),
    toApi("orders-request"),
    work("api", 0.4, { tone: "warning" }),
    status("api", "warning", badge("who")),
    wait(0.8),
    fromApi("orders-401", "error"),
    toPage("shop-page", "orders-401", "error"),
    wait(0.8),
    // With the cookie, but "everyone may read".
    status("api", null),
    fromPage("shop-page", "orders-fetch-cookie"),
    toApi("orders-request-cookie"),
    work("api", 0.4),
    fromApi("orders-star"),
    work("browser", 0.4, { tone: "warning" }),
    status("browser", "warning", badge("not-everyone")),
    wait(0.6),
    toPage("shop-page", "cors-failed", "error"),
    wait(1),
    // The API names the page.
    work("api", 0.5),
    status("browser", null),
    status("api", "info", badge("named")),
    wait(0.4),
    fromPage("shop-page", "orders-fetch-cookie"),
    toApi("orders-request-cookie"),
    work("api", 0.4),
    fromApi("orders-allowed"),
    toPage("shop-page", "orders-allowed"),
    status("shop-page", "info", badge("orders")),
    wait(1.4),
  ];
}

// ----- Chapter 3: In a real app --------------------------------------------------------------------

function readingError(): Beat[] {
  return [
    fromPage("shop-page", "lamp-fetch"),
    toApi("lamp-request"),
    work("api", 0.5, { tone: "error" }),
    status("api", "error", badge("crashed")),
    fromApi("lamp-500", "error"),
    ...keepsBack("shop-page"),
    wait(1.2),
    status("browser", "info", badge("network")),
    wait(1.8),
    // Repaired.
    work("api", 0.6),
    status("browser", null),
    status("shop-page", null),
    status("api", "info", badge("slip-always")),
    wait(0.6),
    ...getsPrice(),
    wait(1.4),
  ];
}

function noNeed(): Beat[] {
  return [
    fromPage("shop-page", "own-fetch"),
    work("browser", 0.4),
    status("browser", "info", badge("same-origin")),
    wait(0.8),
    toCdn("own-request"),
    status("cdn", "info", badge("passes-on")),
    wait(0.8),
    ...throughApi("passed-request", "lamp-plain"),
    fromCdn("lamp-plain"),
    toPage("shop-page", "lamp-plain"),
    status("shop-page", "info", badge("price")),
    wait(1.6),
  ];
}

// ----- Scenarios -------------------------------------------------------------------------------

function somebodyElsesSlip(): Beat[] {
  return [
    fromPage("shop-page", "lamp-fetch"),
    toCdn("lamp-request"),
    ...throughApi("lamp-request", "lamp-for-shop"),
    status("cdn", "warning", badge("copy-shop")),
    fromCdn("lamp-for-shop"),
    toPage("shop-page", "lamp-for-shop"),
    status("shop-page", "info", badge("price")),
    wait(1.2),
    // The other page gets the copy.
    fromPage("other-page", "lamp-fetch"),
    toCdn("lamp-request-other"),
    fromCdn("lamp-for-shop"),
    ...keepsBack("other-page"),
    wait(1.8),
    // Vary: Origin.
    work("api", 0.5),
    status("other-page", null),
    fromPage("other-page", "lamp-fetch"),
    toCdn("lamp-request-other"),
    ...throughApi("lamp-request-other", "lamp-for-other"),
    status("cdn", "info", badge("copy-each")),
    fromCdn("lamp-for-other"),
    toPage("other-page", "lamp-for-other"),
    status("other-page", "info", badge("price")),
    wait(1.4),
  ];
}

function anyName(): Beat[] {
  return [
    work("api", 0.5, { tone: "warning" }),
    status("api", "warning", badge("any-name")),
    wait(1.4),
    fromPage("other-page", "orders-other"),
    toApi("orders-request-other"),
    work("api", 0.4, { tone: "warning" }),
    fromApi("orders-any-name"),
    work("browser", 0.4),
    toPage("other-page", "orders-any-name", "error"),
    status("other-page", "error", badge("reads-orders")),
    wait(2),
    // A short list again.
    work("api", 0.6),
    status("api", "info", badge("only-shop")),
    wait(1.6),
  ];
}

// ----- The module ----------------------------------------------------------------------------

/** The whole scene: steps that light only a few parts still keep the same camera. */
const ALL = layout.components.map((component) => component.id);

const scene = (focus: string[], beats: Beat[]) => ({ focus, frame: ALL, beats });

const ONE_PAGE = ["shop-page", "browser", "api"];
const BOTH_PAGES = [...ONE_PAGE, "other-page"];

export const crossOriginResourceSharingModule: LearningModule = {
  id: "cross-origin-resource-sharing",
  layout,
  chapters: [{ id: "why-no" }, { id: "asking" }, { id: "real-app" }],
  steps: [
    { id: "same-house", chapterId: "why-no", scene: scene(BOTH_PAGES, sameHouse()) },
    { id: "kept-back", chapterId: "why-no", scene: scene(ONE_PAGE, keptBack()) },
    { id: "permission-slip", chapterId: "why-no", scene: scene(BOTH_PAGES, permissionSlip()) },
    { id: "phones-first", chapterId: "asking", scene: scene(ONE_PAGE, phonesFirst()) },
    { id: "remembers", chapterId: "asking", scene: scene(ONE_PAGE, remembers()) },
    { id: "bringing-key", chapterId: "asking", scene: scene(ONE_PAGE, bringingKey()) },
    { id: "reading-error", chapterId: "real-app", scene: scene(ONE_PAGE, readingError()) },
    { id: "no-need", chapterId: "real-app", scene: scene([...ONE_PAGE, "cdn"], noNeed()) },
  ],
  scenarios: [
    {
      id: "mixed-up-copy",
      branchesFromStepId: "permission-slip",
      steps: [{ id: "somebody-elses-slip", scene: scene(ALL, somebodyElsesSlip()) }],
    },
    {
      id: "everyone-may-read",
      branchesFromStepId: "bringing-key",
      steps: [{ id: "any-name", scene: scene(["other-page", "browser", "api"], anyName()) }],
    },
  ],
};
