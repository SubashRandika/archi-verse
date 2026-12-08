import type { Beat, FlowKind, SceneLayout } from "@/lib/scene-spec";
import { badge, send, status, wait, work } from "../beats";
import type { LearningModule } from "../types";

/**
 * Content Security Policy (CSP), the guest list at the party: scene layout, steps and scenarios.
 * Source of truth for the content: docs/modules/content-security-policy.md (approved
 * 2026-12-08). The text lives in ./text (server only). Playback compresses time.
 *
 * The shop is at the back and Ana's browser in the middle. In front: the attacker's site, the
 * product page where scripts run, and the helper site with the chat box. Watch whether the browser
 * even goes to fetch a script, and whether it then runs in the page. Red packets carry bad code.
 */

const layout: SceneLayout = {
  components: [
    {
      id: "attacker",
      kind: "service",
      label: "Attacker’s site",
      role: "bad.example",
      position: [-1.5, 0, 10.5],
      labelPlacement: "below",
    },
    {
      id: "page",
      kind: "document",
      label: "Product page",
      role: "What Ana sees",
      position: [5.5, 0, 5.5],
      labelPlacement: "below",
    },
    {
      id: "helper",
      kind: "service",
      label: "Helper site",
      role: "helper.example",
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
    { id: "browser-shop", from: "browser", to: "shop" },
    { id: "browser-page", from: "browser", to: "page" },
    { id: "browser-helper", from: "browser", to: "helper" },
    { id: "browser-attacker", from: "browser", to: "attacker" },
  ],
};

/** Travel times, one way (compressed). */
const T = { shop: 0.55, page: 0.45, site: 0.55 } as const;

type Site = "helper" | "attacker";

const toShop = (message: string) => send("browser-shop", "request", { message, duration: T.shop });
const fromShop = (message: string) =>
  send("browser-shop", "response", { message, duration: T.shop, back: true });
/** The browser puts something into the page. */
const toPage = (message: string, flow: FlowKind = "response") =>
  send("browser-page", flow, { message, duration: T.page });
/** A script in the page asks the browser for something. */
const fromPage = (message: string, flow: FlowKind = "request") =>
  send("browser-page", flow, { message, duration: T.page, back: true });

/** The browser fetches something from a site; it doesn't reach the page yet. */
const fetchFrom = (site: Site, request: string, answer: string, bad = false): Beat[] => [
  send(`browser-${site}`, bad ? "error" : "request", { message: request, duration: T.site }),
  send(`browser-${site}`, bad ? "error" : "response", {
    message: answer,
    duration: T.site,
    back: true,
  }),
];

/** Ana opens the lamp's page; `shown` plays when the browser has read the policy. */
const opens = (html: string, shown?: Beat): Beat[] => [
  toShop("page-request"),
  fromShop(html),
  ...(shown ? [shown, wait(0.5)] : []),
  toPage(html),
];

const chat: Beat[] = [...fetchFrom("helper", "chat-request", "chat-script"), toPage("chat-script")];
const chatRuns: Beat[] = [...chat, status("page", "info", badge("chat-runs"))];

const badRuns = (shown = "bad-ran"): Beat[] => [
  work("page", 0.3, { tone: "error" }),
  status("page", "error", badge(shown)),
];

/** The browser looks at the bad script, and doesn't even go there. */
const stops = (shown: string): Beat[] => [
  work("browser", 0.4, { tone: "warning" }),
  status("attacker", "info", badge(shown)),
];

// ----- Chapter 1: The guest list -------------------------------------------------------------------

function everyone(): Beat[] {
  return [
    ...opens("page-open"),
    ...chatRuns,
    wait(1),
    ...fetchFrom("attacker", "bad-request", "bad-script", true),
    toPage("bad-script", "error"),
    ...badRuns(),
    wait(1.6),
  ];
}

function theList(): Beat[] {
  return [
    ...opens("page-list", status("browser", "info", badge("list"))),
    ...chatRuns,
    wait(1),
    ...stops("not-on-list"),
    wait(1.6),
  ];
}

function moreThanScripts(): Beat[] {
  return [
    ...badRuns("one-in"),
    wait(1.2),
    fromPage("stolen-data", "error"),
    status("browser", "info", badge("may-not-send")),
    wait(1.4),
    ...fetchFrom("helper", "picture-request", "picture"),
    toPage("picture"),
    status("helper", "info", badge("picture-ok")),
    wait(1.4),
  ];
}

// ----- Chapter 2: Who's on the list? ---------------------------------------------------------------

function addresses(): Beat[] {
  return [
    ...opens("page-upload", status("browser", "info", badge("list"))),
    wait(0.6),
    status("helper", "warning", badge("address-ok")),
    wait(0.8),
    ...fetchFrom("helper", "upload-request", "upload-script", true),
    toPage("upload-script", "error"),
    ...badRuns(),
    wait(1.6),
  ];
}

function wristband(): Beat[] {
  return [
    ...opens("page-nonce", status("browser", "info", badge("band-one"))),
    ...chatRuns,
    wait(0.8),
    ...stops("no-band"),
    wait(1.4),
    // The next visit.
    ...opens("page-nonce-next", status("browser", "info", badge("band-two"))),
    wait(1.4),
  ];
}

function bringGuests(): Beat[] {
  return [
    ...opens("page-nonce"),
    ...chat,
    fromPage("wants-more"),
    status("helper", "warning", badge("second-stopped")),
    wait(1.6),
    // One more word in the policy.
    status("helper", null),
    ...opens("page-dynamic", status("browser", "info", badge("may-bring"))),
    ...chat,
    fromPage("wants-more"),
    ...fetchFrom("helper", "more-request", "more-script"),
    toPage("more-script"),
    status("page", "info", badge("chat-works")),
    ...stops("no-band"),
    wait(1.4),
  ];
}

// ----- Chapter 3: In a real app --------------------------------------------------------------------

function tryFirst(): Beat[] {
  return [
    ...opens("page-report", status("browser", "info", badge("test"))),
    ...chatRuns,
    toShop("report"),
    status("shop", "warning", badge("would-stop")),
    wait(1.6),
    // Fixed, and switched on.
    work("shop", 0.6),
    status("shop", null),
    status("page", null),
    ...opens("page-nonce", status("browser", "info", badge("for-real"))),
    ...chatRuns,
    ...stops("no-band"),
    wait(1.4),
  ];
}

function nextApp(): Beat[] {
  const visit = (html: string, made: string, matches: string): Beat[] => [
    toShop("page-request"),
    work("shop", 0.5),
    status("shop", "info", badge(made)),
    wait(0.6),
    fromShop(html),
    status("browser", "info", badge(matches)),
    toPage(html),
    wait(1.4),
  ];
  return [
    ...visit("page-dynamic", "built-now", "nonce-ok"),
    status("shop", null),
    status("browser", null),
    ...visit("page-hash", "ready-made", "hash-ok"),
    ...stops("no-match"),
    wait(1.4),
  ];
}

// ----- Scenarios -------------------------------------------------------------------------------

function justMakeItWork(): Beat[] {
  return [
    ...opens("page-inline-chat", status("browser", "info", badge("list"))),
    ...chat,
    status("page", "warning", badge("chat-broken")),
    wait(1.6),
    // Somebody looks it up.
    work("shop", 0.6),
    status("page", null),
    ...opens("page-unsafe", status("browser", "warning", badge("inline-all"))),
    ...chat,
    status("page", "info", badge("chat-works")),
    wait(1.4),
    ...badRuns("bad-code-ran"),
    wait(1.6),
  ];
}

function sameWord(): Beat[] {
  return [
    work("shop", 0.5, { tone: "warning" }),
    status("shop", "warning", badge("always")),
    wait(1.2),
    work("attacker", 0.5, { tone: "error" }),
    status("attacker", "warning", badge("copied")),
    wait(1.4),
    ...opens("page-copied", status("browser", "error", badge("band-copied"))),
    ...fetchFrom("attacker", "bad-request", "bad-script", true),
    toPage("bad-script", "error"),
    ...badRuns(),
    wait(1.6),
  ];
}

// ----- The module ----------------------------------------------------------------------------

/** The whole scene: steps that light only a few parts still keep the same camera. */
const ALL = layout.components.map((component) => component.id);

const scene = (focus: string[], beats: Beat[]) => ({ focus, frame: ALL, beats });

const WITH_HELPER = ["shop", "browser", "page", "helper"];
const WITH_ATTACKER = ["shop", "browser", "page", "attacker"];

export const contentSecurityPolicyModule: LearningModule = {
  id: "content-security-policy",
  layout,
  chapters: [{ id: "list" }, { id: "who" }, { id: "real-app" }],
  steps: [
    { id: "everyone", chapterId: "list", scene: scene(ALL, everyone()) },
    { id: "the-list", chapterId: "list", scene: scene(ALL, theList()) },
    { id: "more-than-scripts", chapterId: "list", scene: scene(ALL, moreThanScripts()) },
    { id: "addresses", chapterId: "who", scene: scene(WITH_HELPER, addresses()) },
    { id: "wristband", chapterId: "who", scene: scene(ALL, wristband()) },
    { id: "bring-guests", chapterId: "who", scene: scene(ALL, bringGuests()) },
    { id: "try-first", chapterId: "real-app", scene: scene(ALL, tryFirst()) },
    { id: "next-app", chapterId: "real-app", scene: scene(WITH_ATTACKER, nextApp()) },
  ],
  scenarios: [
    {
      id: "quick-fix",
      branchesFromStepId: "the-list",
      steps: [{ id: "just-make-it-work", scene: scene(WITH_HELPER, justMakeItWork()) }],
    },
    {
      id: "wristband-never-changed",
      branchesFromStepId: "wristband",
      steps: [{ id: "same-word", scene: scene(WITH_ATTACKER, sameWord()) }],
    },
  ],
};
