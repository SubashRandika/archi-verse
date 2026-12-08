import type { Beat, FlowKind, SceneLayout } from "@/lib/scene-spec";
import { badge, send, status, wait, work } from "../beats";
import type { LearningModule } from "../types";

/**
 * Secure API Communication, a postcard and a locked box: scene layout, steps and scenarios. Source
 * of truth for the content: docs/modules/secure-api-communication.md (approved 2026-12-08). The
 * text lives in ./text (server only). Playback compresses time.
 *
 * Ana's browser, the café's Wi-Fi, the shop's gateway and its Orders service stand in a line, with
 * the attacker below. Chapters 1 and 2: what does the attacker learn? Chapter 3: the journey is
 * safe, so what does the shop do with what arrives? The attacker's own way to the gateway is drawn
 * only in step 7 and the scenarios.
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
    { id: "wifi", kind: "hop", label: "Café Wi-Fi", role: "Network", position: [-2.25, 0, 2.25] },
    {
      id: "gateway",
      kind: "gateway",
      label: "Shop’s gateway",
      role: "shop.example",
      position: [2.25, 0, -2.25],
    },
    {
      id: "orders",
      kind: "service",
      label: "Orders service",
      role: "Service",
      position: [6.5, 0, -6.5],
    },
    {
      id: "attacker",
      kind: "service",
      label: "Attacker",
      role: "In the café",
      position: [5, 0, 5],
      labelPlacement: "below",
    },
  ],
  connections: [
    { id: "browser-wifi", from: "browser", to: "wifi" },
    { id: "wifi-gateway", from: "wifi", to: "gateway" },
    { id: "gateway-orders", from: "gateway", to: "orders" },
    { id: "wifi-attacker", from: "wifi", to: "attacker" },
    { id: "attacker-gateway", from: "attacker", to: "gateway", hidden: true },
  ],
};

/** Travel time over one wire (compressed). */
const HOP = 0.4;

/** A message over one wire; `back` against the wire's direction. */
const hop = (connection: string, message: string, flow: FlowKind, back = false) =>
  send(connection, flow, { message, duration: HOP, back });

/** From the browser to the gateway, through the Wi-Fi. */
const out = (message: string): Beat[] => [
  hop("browser-wifi", message, "request"),
  hop("wifi-gateway", message, "request"),
];
/** From the gateway back to the browser. */
const home = (message: string, flow: FlowKind = "response"): Beat[] => [
  hop("wifi-gateway", message, flow, true),
  hop("browser-wifi", message, flow, true),
];
/** The gateway asks the Orders service. */
const inside = (request: string, answer: string, flow: FlowKind = "response"): Beat[] => [
  hop("gateway-orders", request, "request"),
  work("orders", 0.3),
  hop("gateway-orders", answer, flow, true),
];

/** The attacker gets a copy of what the Wi-Fi carries. Red if they can read it. */
const overhears = (message: string, readable: boolean) =>
  hop("wifi-attacker", message, readable ? "error" : "request");

/** A locked request, and all that the attacker can say about it. */
const lockedPast = (shown: string): Beat[] => [
  hop("browser-wifi", "locked-request", "request"),
  overhears("locked-request", false),
  status("attacker", "info", badge(shown)),
  wait(1),
  hop("wifi-gateway", "locked-request", "request"),
];

// ----- Chapter 1: The way there --------------------------------------------------------------------

function postcard(): Beat[] {
  return [
    hop("browser-wifi", "plain-request", "request"),
    overhears("plain-request", true),
    status("attacker", "warning", badge("reads")),
    wait(1.4),
    hop("wifi-gateway", "plain-request", "request"),
    ...inside("plain-request", "plain-answer"),
    hop("wifi-gateway", "plain-answer", "response", true),
    work("attacker", 0.5, { tone: "error" }),
    status("attacker", "error", badge("changes")),
    wait(0.8),
    hop("browser-wifi", "plain-changed", "error", true),
    status("browser", "error", badge("price-99")),
    wait(1.6),
  ];
}

function lockedBox(): Beat[] {
  return [
    ...out("hello"),
    ...home("hello-back"),
    status("gateway", "info", badge("key-agreed")),
    wait(1),
    ...lockedPast("only-name"),
    ...inside("plain-request", "plain-answer"),
    ...home("locked-answer"),
    status("browser", "info", badge("price-25")),
    wait(1.6),
  ];
}

function reallyTheShop(): Beat[] {
  return [
    hop("browser-wifi", "hello", "request"),
    hop("wifi-attacker", "hello", "request"),
    status("attacker", "warning", badge("im-shop")),
    wait(0.8),
    hop("wifi-attacker", "fake-badge", "error", true),
    hop("browser-wifi", "fake-badge", "error", true),
    work("browser", 0.5, { tone: "warning" }),
    status("browser", "warning", badge("not-real")),
    wait(2),
    // The real shop answers.
    status("attacker", null),
    status("browser", null),
    ...out("hello"),
    status("gateway", "info", badge("badge-ok")),
    wait(0.4),
    ...home("real-badge"),
    status("browser", "info", badge("its-shop")),
    wait(1.6),
  ];
}

// ----- Chapter 2: Keep it locked -------------------------------------------------------------------

function alwaysTheBox(): Beat[] {
  return [
    status("browser", "warning", badge("http")),
    wait(0.8),
    ...out("http-visit"),
    ...home("redirect"),
    ...out("locked-request"),
    status("gateway", "info", badge("https-only")),
    wait(0.6),
    ...home("hsts-answer"),
    status("browser", "info", badge("remembers")),
    wait(1.6),
    // Next time.
    ...lockedPast("cant-read"),
    ...home("locked-answer"),
    wait(1.4),
  ];
}

function behindTheDoor(): Beat[] {
  return [
    ...out("locked-request"),
    status("gateway", "info", badge("unlocks")),
    wait(1),
    hop("gateway-orders", "plain-inside", "request"),
    status("orders", "warning", badge("no-lock")),
    wait(1.2),
    hop("gateway-orders", "orders-answer", "response", true),
    ...home("locked-answer"),
    wait(0.8),
    // Locked inside, too.
    ...out("locked-request"),
    status("orders", null),
    status("gateway", "info", badge("shows-badge")),
    wait(0.6),
    hop("gateway-orders", "inside-hello", "request"),
    work("orders", 0.4),
    status("orders", "info", badge("checks-badge")),
    wait(0.6),
    ...inside("locked-request", "locked-answer"),
    ...home("locked-answer"),
    wait(1.4),
  ];
}

// ----- Chapter 3: What the lock can't do -----------------------------------------------------------

function notOnTheSlip(): Beat[] {
  return [
    ...out("token-url"),
    status("gateway", "warning", badge("log-token")),
    wait(1),
    ...inside("token-url", "orders-answer"),
    ...home("orders-answer"),
    wait(1.2),
    // In a header instead.
    status("gateway", null),
    ...out("token-header"),
    status("gateway", "info", badge("log-orders")),
    wait(0.6),
    ...inside("token-header", "orders-answer"),
    ...home("orders-answer"),
    status("browser", "info", badge("orders-ok")),
    wait(1.6),
  ];
}

function checkInside(): Beat[] {
  const order: Beat[] = [
    hop("attacker-gateway", "minus-order", "error"),
    hop("gateway-orders", "minus-order", "error"),
  ];
  return [
    status("attacker", "info", badge("locked-too")),
    wait(1),
    ...order,
    work("orders", 0.4, { tone: "error" }),
    status("orders", "error", badge("minus-five")),
    wait(2),
    // With a check.
    work("orders", 0.6),
    status("orders", null),
    wait(0.4),
    ...order,
    work("orders", 0.4),
    status("orders", "info", badge("one-to-ten")),
    hop("gateway-orders", "refused", "response", true),
    hop("attacker-gateway", "refused", "response", true),
    wait(1.6),
  ];
}

function onlyWhatYouNeed(): Beat[] {
  return [
    ...out("ask-1042"),
    ...inside("ask-1042", "order-1042"),
    ...home("order-1042"),
    status("browser", "info", badge("own-order")),
    wait(1.4),
    // Somebody else's.
    ...out("ask-1043"),
    ...inside("ask-1043", "order-1043", "error"),
    ...home("order-1043", "error"),
    status("browser", "error", badge("bens-order")),
    wait(1.8),
    // Checked.
    work("orders", 0.6),
    status("orders", "info", badge("only-own")),
    status("browser", null),
    wait(0.6),
    ...out("ask-1043"),
    ...inside("ask-1043", "not-found"),
    ...home("not-found"),
    status("browser", "info", badge("nothing")),
    wait(1.6),
  ];
}

// ----- Scenarios -------------------------------------------------------------------------------

function beforeTheRule(): Beat[] {
  return [
    status("browser", "warning", badge("http")),
    wait(0.8),
    hop("browser-wifi", "http-visit", "request"),
    hop("wifi-attacker", "http-visit", "error"),
    hop("attacker-gateway", "locked-request", "request"),
    hop("attacker-gateway", "locked-answer", "response", true),
    status("attacker", "error", badge("in-middle")),
    hop("wifi-attacker", "sign-in-page", "error", true),
    hop("browser-wifi", "sign-in-page", "error", true),
    wait(1.2),
    hop("browser-wifi", "password", "error"),
    hop("wifi-attacker", "password", "error"),
    status("attacker", "error", badge("password-read")),
    wait(1.8),
    // The shop is on the list.
    work("browser", 0.5),
    status("browser", "info", badge("on-list")),
    status("attacker", null),
    wait(0.8),
    ...lockedPast("cant-read"),
    ...home("locked-answer"),
    wait(1.4),
  ];
}

function everyoneCanRead(): Beat[] {
  return [
    status("browser", "warning", badge("key-in-code")),
    wait(1.2),
    hop("attacker-gateway", "page-request", "request"),
    hop("attacker-gateway", "page-with-key", "response", true),
    status("attacker", "error", badge("found-key")),
    wait(1.4),
    hop("attacker-gateway", "key-call", "error"),
    hop("gateway-orders", "key-call", "error"),
    work("orders", 0.3),
    hop("gateway-orders", "all-orders", "error", true),
    hop("attacker-gateway", "all-orders", "error", true),
    status("attacker", "error", badge("all-orders")),
    wait(1.8),
    // Cancelled, and kept on the server.
    work("gateway", 0.6),
    status("browser", null),
    status("gateway", "info", badge("key-stays")),
    wait(0.6),
    ...inside("server-call", "orders-answer"),
    wait(0.4),
    hop("attacker-gateway", "key-call", "error"),
    hop("attacker-gateway", "old-key", "response", true),
    status("attacker", "info", badge("old-key")),
    wait(1.6),
  ];
}

// ----- The module ----------------------------------------------------------------------------

/** The whole scene: steps that light only a few parts still keep the same camera. */
const ALL = layout.components.map((component) => component.id);

const scene = (focus: string[], beats: Beat[]) => ({ focus, frame: ALL, beats });

const JOURNEY = ["browser", "wifi", "gateway", "orders"];

export const secureApiCommunicationModule: LearningModule = {
  id: "secure-api-communication",
  layout,
  chapters: [{ id: "way-there" }, { id: "keep-locked" }, { id: "lock-cant" }],
  steps: [
    { id: "postcard", chapterId: "way-there", scene: scene(ALL, postcard()) },
    { id: "locked-box", chapterId: "way-there", scene: scene(ALL, lockedBox()) },
    {
      id: "really-the-shop",
      chapterId: "way-there",
      scene: scene(["browser", "wifi", "gateway", "attacker"], reallyTheShop()),
    },
    {
      id: "always-the-box",
      chapterId: "keep-locked",
      scene: scene(["browser", "wifi", "gateway", "attacker"], alwaysTheBox()),
    },
    { id: "behind-the-door", chapterId: "keep-locked", scene: scene(JOURNEY, behindTheDoor()) },
    { id: "not-on-the-slip", chapterId: "lock-cant", scene: scene(JOURNEY, notOnTheSlip()) },
    {
      id: "check-inside",
      chapterId: "lock-cant",
      scene: scene(["attacker", "gateway", "orders"], checkInside()),
    },
    { id: "only-what-you-need", chapterId: "lock-cant", scene: scene(JOURNEY, onlyWhatYouNeed()) },
  ],
  scenarios: [
    {
      id: "first-visit",
      branchesFromStepId: "always-the-box",
      steps: [
        {
          id: "before-the-rule",
          scene: scene(["browser", "wifi", "gateway", "attacker"], beforeTheRule()),
        },
      ],
    },
    {
      id: "key-in-window",
      branchesFromStepId: "not-on-the-slip",
      steps: [
        {
          id: "everyone-can-read",
          scene: scene(["browser", "attacker", "gateway", "orders"], everyoneCanRead()),
        },
      ],
    },
  ],
};
