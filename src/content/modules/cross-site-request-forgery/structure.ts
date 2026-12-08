import type { Beat, FlowKind, SceneLayout } from "@/lib/scene-spec";
import { badge, send, status, wait, work } from "../beats";
import type { LearningModule } from "../types";

/**
 * Cross-site request forgery (CSRF), the dog with Ana's name on its collar: scene layout, steps
 * and scenarios. Source of truth for the content: docs/modules/cross-site-request-forgery.md
 * (approved 2026-12-08). The text lives in ./text (server only). Playback compresses time.
 *
 * Three pages stand in front: the shop's own, another site's, and the shop blog's. Ana's browser is
 * in the middle and the shop at the back. No page talks to the shop directly: every request goes
 * through the browser, which adds the cookie. Red packets are requests that Ana didn't make.
 */

const layout: SceneLayout = {
  components: [
    {
      id: "shop-page",
      kind: "document",
      label: "Shop’s page",
      role: "shop.example",
      position: [-1.5, 0, 10.5],
      labelPlacement: "below",
    },
    {
      id: "other-page",
      kind: "document",
      label: "Another site’s page",
      role: "other.example",
      position: [5.5, 0, 5.5],
      labelPlacement: "below",
    },
    {
      id: "blog-page",
      kind: "document",
      label: "Blog’s page",
      role: "blog.shop.example",
      position: [10.5, 0, -1.5],
      labelPlacement: "below",
    },
    {
      id: "browser",
      kind: "client",
      label: "Ana’s browser",
      role: "Browser",
      position: [-1, 0, -1],
      labelPlacement: "right",
    },
    { id: "shop", kind: "service", label: "Shop", role: "shop.example", position: [-8, 0, -8] },
  ],
  connections: [
    { id: "shop-page-browser", from: "shop-page", to: "browser" },
    { id: "other-page-browser", from: "other-page", to: "browser" },
    { id: "blog-page-browser", from: "blog-page", to: "browser" },
    { id: "browser-shop", from: "browser", to: "shop" },
  ],
};

type Page = "shop-page" | "other-page" | "blog-page";

/** Travel times, one way (compressed). */
const T = { page: 0.55, shop: 0.6 } as const;

/** A page makes the browser send something. */
const fromPage = (page: Page, message: string, flow: FlowKind = "request") =>
  send(`${page}-browser`, flow, { message, duration: T.page });
const toPage = (page: Page, message: string) =>
  send(`${page}-browser`, "response", { message, duration: T.page, back: true });
const toShop = (message: string, flow: FlowKind = "request") =>
  send("browser-shop", flow, { message, duration: T.shop });
const fromShop = (message: string, flow: FlowKind = "response") =>
  send("browser-shop", flow, { message, duration: T.shop, back: true });

const refused = fromShop("refused-403", "error");

/** Ana sends the shop's own form; `seen` plays when it arrives. */
const anaSends = (message: string, seen: Beat): Beat[] => [
  fromPage("shop-page", "own-submit"),
  toShop(message),
  work("shop", 0.3),
  seen,
];

interface Forgery {
  /** The request that reaches the shop. */
  message: string;
  /** Plays when it arrives. */
  seen: Beat;
  /** What the browser shows on the way. */
  via?: Beat;
  page?: Page;
  /** What the page asks the browser to send. */
  submit?: string;
}

/** Another page sends a request that Ana didn't make. */
const forged = ({
  message,
  seen,
  via,
  page = "other-page",
  submit = "other-submit",
}: Forgery): Beat[] => [
  fromPage(page, submit, "error"),
  ...(via ? [via, wait(0.8)] : []),
  toShop(message, "error"),
  work("shop", 0.3),
  seen,
];

// ----- Chapter 1: How it happens -------------------------------------------------------------------

function notAna(): Beat[] {
  return [
    ...anaSends("own-post", status("shop", "info", badge("address-ana"))),
    fromShop("saved-200"),
    toPage("shop-page", "saved-200"),
    wait(1.2),
    status("shop", null),
    ...forged({ message: "forged-post", seen: status("shop", "error", badge("address-changed")) }),
    wait(1.6),
  ];
}

function believes(): Beat[] {
  return [
    fromPage("shop-page", "own-submit"),
    status("browser", "info", badge("adds")),
    wait(0.8),
    toShop("own-post"),
    status("shop", "info", badge("found")),
    fromShop("saved-200"),
    toPage("shop-page", "saved-200"),
    wait(0.8),
    status("browser", null),
    status("shop", null),
    ...forged({
      message: "forged-post",
      via: status("browser", "warning", badge("adds-again")),
      seen: status("shop", "info", badge("found")),
    }),
    fromShop("saved-200"),
    // The answer stops at the browser.
    send("other-page-browser", "error", {
      message: "saved-200",
      duration: 0.7,
      back: true,
      lost: true,
    }),
    status("other-page", "warning", badge("cant-read")),
    wait(1.4),
  ];
}

function forgeable(): Beat[] {
  return [
    ...forged({ message: "forged-post", seen: status("shop", "error", badge("form-arrived")) }),
    wait(1.4),
    fromPage("other-page", "json-try", "error"),
    status("browser", "warning", badge("asks-first")),
    wait(0.8),
    toShop("preflight"),
    fromShop("preflight-no", "error"),
    status("other-page", "info", badge("json-never")),
    wait(1.4),
  ];
}

// ----- Chapter 2: Keeping it out -------------------------------------------------------------------

function looking(): Beat[] {
  const link = (seen: Beat) => forged({ message: "link-get", seen, submit: "other-link" });
  return [
    ...link(status("shop", "error", badge("link-changed"))),
    wait(1.6),
    // The shop fixes it.
    status("shop", null),
    work("shop", 0.6),
    ...link(status("shop", "info", badge("only-looked"))),
    fromShop("address-page"),
    wait(1.4),
  ];
}

function secretWord(): Beat[] {
  return [
    fromShop("token-page"),
    toPage("shop-page", "token-page"),
    status("shop-page", "info", badge("knows")),
    wait(1),
    ...anaSends("token-post", status("shop", "info", badge("word-ok"))),
    fromShop("saved-200"),
    wait(1.2),
    status("shop", null),
    ...forged({ message: "forged-post", seen: status("shop", "info", badge("no-word")) }),
    refused,
    wait(1.4),
  ];
}

function whereFrom(): Beat[] {
  return [
    fromPage("shop-page", "own-submit"),
    status("browser", "info", badge("from-origin")),
    wait(0.8),
    toShop("own-post"),
    work("shop", 0.3),
    status("shop", "info", badge("origin-ok")),
    fromShop("saved-200"),
    wait(1.2),
    status("browser", null),
    status("shop", null),
    ...forged({
      message: "forged-post",
      via: status("browser", "warning", badge("from-cross")),
      seen: status("shop", "info", badge("cross-refused")),
    }),
    refused,
    wait(1.4),
  ];
}

// ----- Chapter 3: In a real app --------------------------------------------------------------------

function reactApp(): Beat[] {
  return [
    ...anaSends("action-post", status("shop", "info", badge("host-ok"))),
    fromShop("action-200"),
    toPage("shop-page", "action-200"),
    wait(1.2),
    status("shop", null),
    ...forged({ message: "forged-action", seen: status("shop", "info", badge("host-refused")) }),
    fromShop("action-refused", "error"),
    wait(1.4),
    // The back door.
    status("shop", null),
    ...forged({ message: "forged-api", seen: status("shop", "warning", badge("api-unchecked")) }),
    wait(1.4),
  ];
}

function layers(): Beat[] {
  return [
    ...forged({
      message: "no-cookie-post",
      via: status("browser", "info", badge("no-cookie")),
      seen: status("shop", "info", badge("cross-refused")),
    }),
    refused,
    wait(1.4),
    // Ana really does change her address.
    status("browser", null),
    status("shop", null),
    ...anaSends("own-post", status("shop", "info", badge("password"))),
    fromShop("ask-password"),
    toPage("shop-page", "ask-password"),
    wait(1),
    fromPage("shop-page", "own-password"),
    toShop("password-post"),
    work("shop", 0.3),
    status("shop", "info", badge("address-ana")),
    fromShop("saved-200"),
    wait(1.4),
  ];
}

// ----- Scenarios -------------------------------------------------------------------------------

function wrongName(): Beat[] {
  return [
    fromPage("other-page", "other-sign-in", "error"),
    toShop("forged-sign-in", "error"),
    work("shop", 0.3),
    fromShop("wrong-cookie", "error"),
    status("browser", "error", badge("wrong-cookie")),
    wait(1.8),
    // Ana doesn't notice.
    fromPage("shop-page", "own-card"),
    toShop("card-post"),
    work("shop", 0.3),
    status("shop", "error", badge("wrong-account")),
    fromShop("card-200"),
    wait(1.6),
  ];
}

function wrongPage(): Beat[] {
  const fromBlog = (seen: Beat) =>
    forged({
      message: "same-site-post",
      via: status("browser", "warning", badge("from-same")),
      seen,
      page: "blog-page",
      submit: "blog-submit",
    });
  return [
    ...fromBlog(status("shop", "error", badge("same-accepted"))),
    wait(1.8),
    // The shop gets stricter.
    status("browser", null),
    status("shop", null),
    work("shop", 0.6),
    ...fromBlog(status("shop", "info", badge("same-refused"))),
    refused,
    wait(1.4),
  ];
}

// ----- The module ----------------------------------------------------------------------------

/** The whole scene: steps that light only a few parts still keep the same camera. */
const ALL = layout.components.map((component) => component.id);

const scene = (focus: string[], beats: Beat[]) => ({ focus, frame: ALL, beats });

const TWO_PAGES = ["shop-page", "other-page", "browser", "shop"];
const OTHER_ONLY = ["other-page", "browser", "shop"];

export const crossSiteRequestForgeryModule: LearningModule = {
  id: "cross-site-request-forgery",
  layout,
  chapters: [{ id: "happens" }, { id: "keep-out" }, { id: "real-app" }],
  steps: [
    { id: "not-ana", chapterId: "happens", scene: scene(TWO_PAGES, notAna()) },
    { id: "believes", chapterId: "happens", scene: scene(TWO_PAGES, believes()) },
    { id: "forgeable", chapterId: "happens", scene: scene(OTHER_ONLY, forgeable()) },
    { id: "looking", chapterId: "keep-out", scene: scene(OTHER_ONLY, looking()) },
    { id: "secret-word", chapterId: "keep-out", scene: scene(TWO_PAGES, secretWord()) },
    { id: "where-from", chapterId: "keep-out", scene: scene(TWO_PAGES, whereFrom()) },
    { id: "react-app", chapterId: "real-app", scene: scene(TWO_PAGES, reactApp()) },
    { id: "layers", chapterId: "real-app", scene: scene(TWO_PAGES, layers()) },
  ],
  scenarios: [
    {
      id: "signed-in-as-someone-else",
      branchesFromStepId: "secret-word",
      steps: [{ id: "wrong-name", scene: scene(TWO_PAGES, wrongName()) }],
    },
    {
      id: "blog-next-door",
      branchesFromStepId: "where-from",
      steps: [{ id: "wrong-page", scene: scene(["blog-page", "browser", "shop"], wrongPage()) }],
    },
  ],
};
