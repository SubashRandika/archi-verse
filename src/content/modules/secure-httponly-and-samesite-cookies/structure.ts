import type { Beat, SceneLayout } from "@/lib/scene-spec";
import { badge, send, status, wait, work } from "../beats";
import type { LearningModule } from "../types";

/**
 * Secure, HttpOnly and SameSite cookies, the rules on the sticker: scene layout, steps and
 * scenarios. Source of truth for the content: docs/modules/secure-httponly-and-samesite-cookies.md
 * (approved 2026-12-07). The text lives in ./text (server only). Playback compresses time.
 *
 * Ana's browser is on the left, the shop on the right, the café Wi-Fi above and between them
 * (wired only in steps 1 and 2), another site and the shop's blog in front. Another site never
 * talks to the shop: its page arrives in the browser, and the browser sends the request.
 */

const layout: SceneLayout = {
  components: [
    {
      id: "browser",
      kind: "client",
      label: "Ana’s browser",
      role: "Browser",
      position: [-5.5, 0, 5.5],
    },
    { id: "wifi", kind: "hop", label: "Café Wi-Fi", role: "Network", position: [-5.5, 0, -5.5] },
    { id: "shop", kind: "service", label: "Shop", role: "shop.example", position: [5.5, 0, -5.5] },
    {
      id: "blog",
      kind: "service",
      label: "Shop blog",
      role: "blog.shop.example",
      position: [14, 0, 3],
      labelPlacement: "below",
    },
    {
      id: "other",
      kind: "service",
      label: "Another site",
      role: "other.example",
      position: [3, 0, 14],
      labelPlacement: "below",
    },
  ],
  connections: [
    { id: "browser-shop", from: "browser", to: "shop" },
    { id: "browser-blog", from: "browser", to: "blog" },
    { id: "browser-other", from: "browser", to: "other" },
    // The way through the café, only where somebody may be listening (steps 1 and 2).
    { id: "browser-wifi", from: "browser", to: "wifi", hidden: true },
    { id: "wifi-shop", from: "wifi", to: "shop", hidden: true },
  ],
};

/** Travel times, one way (compressed). */
const T = { shop: 0.65, blog: 0.7, other: 0.5, wifi: 0.45 } as const;

const ask = (connection: string, message: string, duration: number) =>
  send(connection, "request", { message, duration });
const answer = (connection: string, message: string, duration: number) =>
  send(connection, "response", { message, duration, back: true });
const refuse = (connection: string, message: string, duration: number) =>
  send(connection, "error", { message, duration, back: true });

const toShop = (message: string) => ask("browser-shop", message, T.shop);
const fromShop = (message: string) => answer("browser-shop", message, T.shop);
/** A page from another site arrives in the browser. */
const fromOther = (message: string) => answer("browser-other", message, T.other);

/** All the way through the café Wi-Fi; `seen` plays as the packet passes it. */
const throughCafe = (message: string, seen: Beat): Beat[] => [
  ask("browser-wifi", message, T.wifi),
  seen,
  ask("wifi-shop", message, T.wifi),
];
const backThroughCafe = (message: string): Beat[] => [
  answer("wifi-shop", message, T.wifi),
  answer("browser-wifi", message, T.wifi),
];

// ----- Chapter 1: Keeping it secret ----------------------------------------------------------------

function noRules(): Beat[] {
  return [
    // Overheard…
    ...throughCafe("http-cookie", status("wifi", "error", badge("overheard"))),
    wait(1),
    // …read by a script…
    work("browser", 0.4, { tone: "error" }),
    send("browser-other", "error", { message: "stolen-cookie", duration: T.other }),
    status("other", "error", badge("read")),
    wait(1),
    // …and sent because of another site.
    fromOther("bad-page"),
    toShop("forced-request"),
    status("shop", "error", badge("for-someone")),
    wait(1.4),
  ];
}

function secure(): Beat[] {
  return [
    status("browser", "info", badge("stays-http")),
    wait(0.6),
    ...throughCafe("http-no-cookie", status("wifi", "info", badge("nothing-heard"))),
    wait(0.4),
    ...backThroughCafe("to-https"),
    wait(0.6),
    // The same again, over HTTPS.
    status("browser", null),
    ...throughCafe("https-cookie", status("wifi", "info", badge("scramble"))),
    status("shop", "info", badge("found")),
    ...backThroughCafe("orders-200"),
    wait(1.2),
  ];
}

/** A script in the page looks for the cookie and can't see it. */
const scriptReadsNothing: Beat[] = [
  work("browser", 0.5, { tone: "warning" }),
  status("browser", "warning", badge("script-nothing")),
  wait(0.8),
];

function httpOnly(): Beat[] {
  return [
    ...scriptReadsNothing,
    send("browser-other", "error", { message: "empty-copy", duration: T.other }),
    status("other", "info", badge("got-none")),
    wait(1),
    status("browser", null),
    toShop("orders-cookie"),
    work("shop", 0.3),
    status("shop", "info", badge("found")),
    fromShop("orders-200"),
    wait(1.2),
  ];
}

// ----- Chapter 2: When another site asks -----------------------------------------------------------

function sameSite(): Beat[] {
  return [
    ask("browser-blog", "blog-request", T.blog),
    answer("browser-blog", "blog-page", T.blog),
    status("blog", "info", badge("same-site")),
    wait(0.4),
    toShop("picture-cookie"),
    status("shop", "info", badge("with")),
    fromShop("picture"),
    wait(1),
    ask("browser-other", "other-request", T.other),
    fromOther("other-page"),
    status("other", "info", badge("another-site")),
    wait(0.4),
    status("shop", null),
    toShop("picture-no-cookie"),
    status("shop", "info", badge("without")),
    fromShop("picture"),
    wait(1.2),
  ];
}

function strict(): Beat[] {
  return [
    fromOther("link-page"),
    status("browser", "info", badge("strict-stays")),
    wait(0.8),
    toShop("order-no-cookie"),
    status("shop", "warning", badge("who")),
    wait(0.6),
    refuse("browser-shop", "sign-in-page", T.shop),
    wait(1.2),
    // The next click, inside the shop.
    status("browser", null),
    toShop("orders-cookie"),
    status("shop", "info", badge("found")),
    fromShop("orders-200"),
    wait(1.2),
  ];
}

function lax(): Beat[] {
  return [
    fromOther("link-page"),
    toShop("order-cookie"),
    status("shop", "info", badge("link-with")),
    fromShop("order-200"),
    wait(1.2),
    send("browser-other", "error", { message: "form-page", duration: T.other, back: true }),
    work("browser", 0.4, { tone: "warning" }),
    status("shop", null),
    toShop("form-no-cookie"),
    status("shop", "info", badge("form-without")),
    refuse("browser-shop", "refused", T.shop),
    wait(1.4),
  ];
}

// ----- Chapter 3: Where it belongs -----------------------------------------------------------------

/** The chat box in the shop's page calls home; `shown` is what the chat's own site makes of it. */
const chat = (request: string, shown: Beat): Beat[] => [
  ask("browser-other", request, T.other),
  shown,
  answer("browser-other", "chat-answer", T.other),
  wait(0.9),
];

function none(): Beat[] {
  return [
    toShop("page-request"),
    fromShop("page-with-chat"),
    // Lax: held back, because the page is the shop's.
    ...chat("chat-no-cookie", status("other", "warning", badge("chat-who"))),
    // None: sent.
    ...chat("chat-cookie", status("other", "info", badge("none-hello"))),
    // Another browser blocks it.
    status("browser", "warning", badge("blocked")),
    wait(0.6),
    ...chat("chat-no-cookie", status("other", "warning", badge("chat-who"))),
    // Partitioned: a jar for this shop only.
    status("browser", null),
    ...chat("chat-partitioned", status("other", "info", badge("own-jar"))),
    wait(0.5),
  ];
}

function oneHome(): Beat[] {
  return [
    // With a Domain, every subdomain gets it.
    fromShop("set-domain"),
    ask("browser-blog", "blog-with-cookie", T.blog),
    status("blog", "warning", badge("gets-too")),
    answer("browser-blog", "blog-page", T.blog),
    wait(1.2),
    // With __Host-, only the shop does.
    fromShop("set-host"),
    ask("browser-blog", "blog-request", T.blog),
    status("blog", "info", badge("no-cookie")),
    answer("browser-blog", "blog-page", T.blog),
    toShop("orders-host-cookie"),
    status("shop", "info", badge("only-here")),
    fromShop("orders-200"),
    status("browser", "info", badge("all-rules")),
    wait(1.4),
  ];
}

// ----- Scenarios -------------------------------------------------------------------------------

function scriptStayed(): Beat[] {
  return [
    ...scriptReadsNothing,
    // It can't take the cookie, so it uses it on the spot.
    send("browser-shop", "error", { message: "email-change", duration: T.shop }),
    work("shop", 0.4, { tone: "error" }),
    status("shop", "error", badge("email-changed")),
    fromShop("email-200"),
    wait(1.4),
    status("browser", "info", badge("page-closed")),
    wait(0.8),
    status("other", "info", badge("got-none")),
    wait(1.4),
  ];
}

function afterPaying(): Beat[] {
  return [
    ask("browser-other", "pay", T.other),
    work("other", 0.4),
    fromOther("return-form"),
    status("browser", "info", badge("post-stays")),
    wait(1),
    toShop("paid-post"),
    work("shop", 0.3, { tone: "warning" }),
    status("shop", "warning", badge("who")),
    wait(1),
    // The shop starts a new session, and its cookie replaces Ana's.
    send("browser-shop", "error", { message: "guest-cookie", duration: T.shop, back: true }),
    status("browser", "error", badge("guest")),
    wait(1.4),
  ];
}

// ----- The module ----------------------------------------------------------------------------

/** The whole scene: steps that light only a few parts still keep the same camera. */
const ALL = layout.components.map((component) => component.id);

const scene = (focus: string[], beats: Beat[]) => ({ focus, frame: ALL, beats });

const THREE = ["browser", "shop", "other"];

export const secureHttponlyAndSamesiteCookiesModule: LearningModule = {
  id: "secure-httponly-and-samesite-cookies",
  layout,
  chapters: [{ id: "secret" }, { id: "asks" }, { id: "belongs" }],
  steps: [
    { id: "no-rules", chapterId: "secret", scene: scene([...THREE, "wifi"], noRules()) },
    { id: "secure", chapterId: "secret", scene: scene(["browser", "wifi", "shop"], secure()) },
    { id: "http-only", chapterId: "secret", scene: scene(THREE, httpOnly()) },
    { id: "same-site", chapterId: "asks", scene: scene([...THREE, "blog"], sameSite()) },
    { id: "strict", chapterId: "asks", scene: scene(THREE, strict()) },
    { id: "lax", chapterId: "asks", scene: scene(THREE, lax()) },
    { id: "none", chapterId: "belongs", scene: scene(THREE, none()) },
    { id: "one-home", chapterId: "belongs", scene: scene(["browser", "shop", "blog"], oneHome()) },
  ],
  scenarios: [
    {
      id: "script-that-stayed",
      branchesFromStepId: "http-only",
      steps: [{ id: "no-need-to-read", scene: scene(THREE, scriptStayed()) }],
    },
    {
      id: "signed-out-after-paying",
      branchesFromStepId: "lax",
      steps: [{ id: "way-back", scene: scene(THREE, afterPaying()) }],
    },
  ],
};
