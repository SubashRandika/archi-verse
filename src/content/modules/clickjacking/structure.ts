import type { Beat, SceneLayout } from "@/lib/scene-spec";
import { badge, send, status, wait, work } from "../beats";
import type { LearningModule } from "../types";

/**
 * Clickjacking, the paper underneath: scene layout, steps and scenarios. Source of truth for the
 * content: docs/modules/clickjacking.md (approved 2026-12-08). The text lives in ./text (server
 * only). Playback compresses time.
 *
 * The layers are shown apart, like an exploded drawing: Ana's browser on the left, the page she
 * sees, the shop's page that's framed in it, and the shop. Follow the click: does it go on to the
 * shop? Red packets are clicks that Ana didn't mean. The browser's own way to the shop is drawn
 * only when Ana visits the shop itself.
 */

const layout: SceneLayout = {
  components: [
    {
      id: "browser",
      kind: "client",
      label: "Ana’s browser",
      role: "Browser",
      position: [-6.5, 0, 6.5],
    },
    {
      id: "trick",
      kind: "document",
      label: "Trick page",
      role: "other.example",
      position: [0.5, 0, 2.5],
    },
    {
      id: "friend",
      kind: "document",
      label: "Friend’s page",
      role: "friend.example",
      position: [2.5, 0, 8.5],
      labelPlacement: "below",
    },
    {
      id: "frame",
      kind: "widget",
      label: "Shop, in a frame",
      role: "iframe",
      position: [5.75, 0, 0.25],
      labelPlacement: "below",
    },
    {
      id: "shop",
      kind: "service",
      label: "Shop",
      role: "shop.example",
      position: [7.5, 0, -6.5],
      labelPlacement: "below",
    },
  ],
  connections: [
    { id: "browser-trick", from: "browser", to: "trick" },
    { id: "browser-friend", from: "browser", to: "friend" },
    { id: "trick-frame", from: "trick", to: "frame" },
    { id: "friend-frame", from: "friend", to: "frame" },
    { id: "frame-shop", from: "frame", to: "shop" },
    { id: "browser-shop", from: "browser", to: "shop", via: [[-6.5, 0, -6.5]], hidden: true },
  ],
};

/** Travel times, one way (compressed). */
const T = { page: 0.5, frame: 0.4, shop: 0.5, visit: 0.8 } as const;

type Page = "trick" | "friend";

/** Ana opens a page. */
const opens = (page: Page) =>
  send(`browser-${page}`, "request", { message: `open-${page}`, duration: T.page });

/** That page has a frame, and the frame fetches the shop's page. */
const loads = (
  page: Page,
  answer: string,
  { tag = "frame-tag", request = "frame-request" } = {},
): Beat[] => [
  send(`${page}-frame`, "request", { message: tag, duration: T.frame }),
  send("frame-shop", "request", { message: request, duration: T.shop }),
  work("shop", 0.3),
  send("frame-shop", "response", { message: answer, duration: T.shop, back: true }),
];

/** Ana clicks on the balloon. */
const clicksBalloon = () =>
  send("browser-trick", "request", { message: "click-balloon", duration: T.page });

/** Ana clicks on the balloon, and so on the shop's hidden button. */
const clickGoesThrough = (message = "click-order"): Beat[] => [
  clicksBalloon(),
  send("trick-frame", "error", { message, duration: T.frame }),
];

const orderGoesOut = () => send("frame-shop", "error", { message: "order-post", duration: T.shop });
const ordered = () => status("shop", "error", badge("ordered"));
const staysEmpty = () => status("frame", "info", badge("stays-empty"));

/** Ana's browser and the shop, without any page between them. */
const toShop = (message: string, bad = false) =>
  send("browser-shop", bad ? "error" : "request", { message, duration: T.visit });
const fromShop = (message: string) =>
  send("browser-shop", "response", { message, duration: T.visit, back: true });

// ----- Chapter 1: The trick ------------------------------------------------------------------------

function pageInPage(): Beat[] {
  return [
    opens("friend"),
    status("friend", "info", badge("lamp-blog")),
    ...loads("friend", "page-open"),
    status("frame", "info", badge("shows-shop")),
    wait(1.6),
    status("frame", null),
    opens("trick"),
    ...loads("trick", "page-open"),
    status("frame", "info", badge("shows-shop")),
    status("trick", "warning", badge("me-too")),
    wait(1.6),
  ];
}

function paperUnderneath(): Beat[] {
  return [
    opens("trick"),
    status("trick", "info", badge("balloon")),
    ...loads("trick", "page-open"),
    status("frame", "warning", badge("invisible")),
    wait(1.4),
    ...clickGoesThrough(),
    status("frame", "error", badge("clicked-order")),
    wait(0.8),
    orderGoesOut(),
    ordered(),
    wait(1.6),
  ];
}

function believes(): Beat[] {
  const check = (shown: string): Beat[] => [
    work("shop", 0.4),
    status("shop", "info", badge(shown)),
    wait(1.4),
  ];
  return [
    ...clickGoesThrough(),
    orderGoesOut(),
    ...check("cookie-ok"),
    ...check("token-ok"),
    ...check("own-page"),
    ordered(),
    wait(1.6),
  ];
}

// ----- Chapter 2: Not in your frame ----------------------------------------------------------------

function nobodysFrame(): Beat[] {
  return [
    work("shop", 0.4),
    status("shop", "info", badge("nobody")),
    wait(0.8),
    opens("trick"),
    ...loads("trick", "page-none"),
    staysEmpty(),
    wait(1.2),
    clicksBalloon(),
    status("trick", "info", badge("just-balloon")),
    wait(1.6),
  ];
}

function onlyFriends(): Beat[] {
  return [
    work("shop", 0.4),
    status("shop", "info", badge("me-and-friend")),
    wait(0.8),
    opens("friend"),
    ...loads("friend", "page-friend"),
    status("frame", "info", badge("shows-shop")),
    wait(1.6),
    status("frame", null),
    opens("trick"),
    ...loads("trick", "page-friend"),
    staysEmpty(),
    wait(1.6),
  ];
}

function sticker(): Beat[] {
  return [
    status("shop", "warning", badge("forgotten")),
    wait(1),
    opens("trick"),
    ...loads("trick", "page-signed-out", { request: "frame-request-plain" }),
    status("frame", "info", badge("not-signed-in")),
    wait(1.2),
    ...clickGoesThrough(),
    send("frame-shop", "error", { message: "order-plain", duration: T.shop }),
    work("shop", 0.4),
    status("shop", "info", badge("who")),
    wait(1.6),
  ];
}

// ----- Chapter 3: In a real app --------------------------------------------------------------------

function hasToBe(): Beat[] {
  return [
    opens("trick"),
    ...loads("trick", "buy-button", { tag: "buy-tag", request: "buy-request" }),
    status("frame", "info", badge("buy")),
    wait(1.2),
    ...clickGoesThrough("click-buy"),
    wait(0.4),
    // It only opens the shop's own window.
    toShop("confirm-request"),
    fromShop("confirm-page"),
    status("browser", "info", badge("asks")),
    wait(1.4),
    toShop("confirm-no"),
    status("shop", "info", badge("no-order")),
    wait(1.6),
  ];
}

function nextApp(): Beat[] {
  return [
    work("shop", 0.4),
    status("shop", "info", badge("every-page")),
    wait(0.8),
    toShop("own-visit"),
    fromShop("page-none"),
    status("browser", "info", badge("works")),
    wait(1.4),
    opens("trick"),
    ...loads("trick", "page-none"),
    staysEmpty(),
    wait(1.6),
  ];
}

// ----- Scenarios -------------------------------------------------------------------------------

function guardAsleep(): Beat[] {
  return [
    work("shop", 0.4),
    status("shop", "info", badge("script-guards")),
    wait(0.8),
    opens("trick"),
    ...loads("trick", "page-script"),
    status("frame", "warning", badge("scripts-off")),
    wait(1.4),
    ...clickGoesThrough(),
    orderGoesOut(),
    ordered(),
    wait(1.6),
    // The header after all.
    work("shop", 0.6),
    status("shop", "info", badge("nobody")),
    status("frame", null),
    ...loads("trick", "page-none"),
    staysEmpty(),
    wait(1.6),
  ];
}

function twoClicks(): Beat[] {
  return [
    opens("trick"),
    status("trick", "info", badge("double-click")),
    wait(0.8),
    toShop("own-visit"),
    fromShop("page-none"),
    status("browser", "warning", badge("behind")),
    wait(1.4),
    // Click one, click two.
    send("browser-trick", "request", { message: "click-one", duration: T.page }),
    status("trick", "warning", badge("gone")),
    wait(0.3),
    toShop("order-own", true),
    ordered(),
    wait(1.8),
    work("shop", 0.6),
    status("shop", "info", badge("asks-ana")),
    wait(1.6),
  ];
}

// ----- The module ----------------------------------------------------------------------------

/** The whole scene: steps that light only a few parts still keep the same camera. */
const ALL = layout.components.map((component) => component.id);

const scene = (focus: string[], beats: Beat[]) => ({ focus, frame: ALL, beats });

const TRICK = ["browser", "trick", "frame", "shop"];

export const clickjackingModule: LearningModule = {
  id: "clickjacking",
  layout,
  chapters: [{ id: "the-trick" }, { id: "not-in-frame" }, { id: "real-app" }],
  steps: [
    { id: "page-in-page", chapterId: "the-trick", scene: scene(ALL, pageInPage()) },
    { id: "paper-underneath", chapterId: "the-trick", scene: scene(TRICK, paperUnderneath()) },
    { id: "believes", chapterId: "the-trick", scene: scene(TRICK, believes()) },
    { id: "nobodys-frame", chapterId: "not-in-frame", scene: scene(TRICK, nobodysFrame()) },
    { id: "only-friends", chapterId: "not-in-frame", scene: scene(ALL, onlyFriends()) },
    { id: "sticker", chapterId: "not-in-frame", scene: scene(TRICK, sticker()) },
    { id: "has-to-be", chapterId: "real-app", scene: scene(TRICK, hasToBe()) },
    { id: "next-app", chapterId: "real-app", scene: scene(TRICK, nextApp()) },
  ],
  scenarios: [
    {
      id: "guards-itself",
      branchesFromStepId: "nobodys-frame",
      steps: [{ id: "guard-asleep", scene: scene(TRICK, guardAsleep()) }],
    },
    {
      id: "no-frame",
      branchesFromStepId: "has-to-be",
      steps: [{ id: "two-clicks", scene: scene(["browser", "trick", "shop"], twoClicks()) }],
    },
  ],
};
