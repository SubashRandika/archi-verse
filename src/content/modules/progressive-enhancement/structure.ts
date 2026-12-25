import type { Beat, FlowKind, SceneLayout } from "@/lib/scene-spec";
import { badge, send, status, wait, work } from "../beats";
import type { LearningModule } from "../types";

/**
 * Progressive Enhancement, bake the cake first: scene layout, steps and scenarios. Source of
 * truth for the content: docs/modules/progressive-enhancement.md (approved 2026-12-25). The text
 * lives in ./text (server only). Playback compresses time.
 *
 * Two devices are on the left, the page's three layers are in the middle, and the server that
 * sends them is on the right. An order has two ways to it: from the HTML, or through JavaScript.
 */

const layout: SceneLayout = {
  components: [
    { id: "phone", kind: "mobile", label: "Kai’s phone", role: "Client", position: [-11, 0, 4] },
    {
      id: "tablet",
      kind: "mobile",
      label: "Old tablet",
      role: "Client",
      position: [-4, 0, 11],
      labelPlacement: "below",
    },
    { id: "html", kind: "document", label: "HTML", role: "Page", position: [-2, 0, 3] },
    { id: "css", kind: "widget", label: "CSS", role: "Styles", position: [-4, 0, -8] },
    {
      id: "js",
      kind: "widget",
      label: "JavaScript",
      role: "Script",
      position: [7, 0, 5],
      labelPlacement: "below",
    },
    {
      id: "server",
      kind: "service",
      label: "Shop server",
      role: "Web server",
      position: [5.5, 0, -5.5],
    },
  ],
  connections: [
    { id: "phone-html", from: "phone", to: "html" },
    { id: "tablet-html", from: "tablet", to: "html" },
    { id: "html-css", from: "html", to: "css" },
    { id: "html-js", from: "html", to: "js" },
    { id: "html-server", from: "html", to: "server" },
    { id: "css-server", from: "css", to: "server" },
    { id: "js-server", from: "js", to: "server" },
  ],
};

/** Travel time over one wire (compressed). */
const HOP = 0.42;

const hop = (connection: string, message: string, flow: FlowKind = "request", back = false) =>
  send(connection, flow, { message, duration: HOP, back });
const answer = (connection: string, message: string, flow: FlowKind = "response") =>
  hop(connection, message, flow, true);

type Device = "phone" | "tablet";

/** A device asks for the page, and the server sends the HTML. */
const askPage = (device: Device): Beat[] => [
  hop(`${device}-html`, "get-page"),
  hop("html-server", "get-page"),
];
/** The HTML names the script, and the script's file comes from the server. */
const askScript = (): Beat[] => [hop("html-js", "script-tag"), hop("js-server", "get-script")];

/** The browser sends the form by itself, and a new page comes back. */
const sendForm = (device: Device): Beat[] => [
  hop(`${device}-html`, "tap-buy"),
  hop("html-server", "order-form"),
];
const thankYou = (device: Device): Beat[] => [
  answer("html-server", "thanks-page"),
  answer(`${device}-html`, "thanks-page"),
];

/** The script sends the order. */
const sendByScript = (message: string): Beat[] => [
  hop("phone-html", "tap-buy"),
  hop("html-js", "submit-event"),
  hop("js-server", message),
];
const answerToScript = (): Beat[] => [
  answer("js-server", "ok-json"),
  answer("html-js", "ordered-note"),
  answer("phone-html", "ordered-note"),
];

// ----- Chapter 1: Bake the cake -------------------------------------------------------------------

function onlyCandles(): Beat[] {
  return [
    ...askPage("phone"),
    answer("html-server", "empty-page"),
    status("html", "info", badge("nothing-yet")),
    ...askScript(),
    answer("js-server", "script"),
    status("js", "info", badge("draw")),
    work("js", 0.5),
    answer("html-js", "drawn"),
    answer("phone-html", "drawn"),
    status("phone", "info", badge("kettle")),
    wait(1.4),
    // The same page in the garden.
    ...askPage("tablet"),
    answer("html-server", "empty-page"),
    ...askScript(),
    status("js", "error", badge("lost")),
    answer("tablet-html", "empty-page", "error"),
    status("tablet", "error", badge("blank")),
    wait(1.8),
  ];
}

function plainCake(): Beat[] {
  return [
    ...askPage("tablet"),
    answer("html-server", "full-html"),
    status("html", "info", badge("has-content")),
    hop("html-js", "script-tag"),
    status("js", "warning", badge("not-here")),
    answer("tablet-html", "full-html"),
    status("tablet", "info", badge("can-read")),
    wait(1.8),
    hop("tablet-html", "tap-link"),
    hop("html-server", "get-reviews"),
    answer("html-server", "reviews-page"),
    answer("tablet-html", "reviews-page"),
    status("tablet", "info", badge("reviews")),
    wait(1.8),
  ];
}

function realButton(): Beat[] {
  return [
    status("html", "info", badge("real-form")),
    wait(0.8),
    status("js", "info", badge("not-needed")),
    wait(1),
    hop("tablet-html", "tap-buy"),
    answer("tablet-html", "fill-it-in", "error"),
    status("tablet", "warning", badge("how-many")),
    wait(1.8),
    status("tablet", null),
    ...sendForm("tablet"),
    work("server", 0.4),
    status("server", "info", badge("sold")),
    ...thankYou("tablet"),
    status("tablet", "info", badge("thank-you")),
    wait(1.8),
  ];
}

// ----- Chapter 2: Icing and candles ---------------------------------------------------------------

function icing(): Beat[] {
  return [
    hop("html-css", "style-tag"),
    hop("css-server", "get-css"),
    answer("css-server", "css"),
    status("css", "info", badge("two-if-you-can")),
    wait(0.8),
    answer("html-css", "css"),
    answer("phone-html", "css"),
    status("phone", "info", badge("two-columns")),
    wait(1.6),
    answer("html-css", "css"),
    answer("tablet-html", "css"),
    status("css", "info", badge("skip")),
    work("tablet", 0.6),
    status("tablet", "info", badge("one-under")),
    wait(1.8),
  ];
}

function askDontGuess(): Beat[] {
  const ask = (device: Device, message: string) => [
    answer("html-js", message, "request"),
    answer(`${device}-html`, message, "request"),
  ];
  return [
    status("js", "info", badge("which-browser")),
    ...ask("tablet", "ask-browser"),
    status("tablet", "warning", badge("im-new")),
    wait(1),
    hop("tablet-html", "user-agent", "response"),
    hop("html-js", "user-agent", "response"),
    ...ask("tablet", "show-3d"),
    status("tablet", "error", badge("empty-box")),
    wait(1.8),
    // A better question.
    status("tablet", null),
    status("js", "info", badge("can-3d")),
    ...ask("tablet", "ask-3d"),
    status("tablet", "info", badge("no-photo")),
    wait(1),
    ...ask("phone", "ask-3d"),
    status("phone", "info", badge("yes-3d")),
    wait(1.8),
  ];
}

function lendAHand(): Beat[] {
  return [
    status("js", "info", badge("take-it")),
    wait(0.8),
    ...sendByScript("order-fetch"),
    work("server", 0.4),
    ...answerToScript(),
    status("phone", "info", badge("no-new-page")),
    wait(1.4),
    // The plain way.
    ...sendForm("tablet"),
    work("server", 0.4),
    status("server", "info", badge("same-order")),
    ...thankYou("tablet"),
    status("tablet", "info", badge("thank-you")),
    wait(1.8),
  ];
}

// ----- Chapter 3: A slice for everybody -----------------------------------------------------------

function tooSoon(): Beat[] {
  return [
    ...askPage("phone"),
    answer("html-server", "button-page"),
    answer("phone-html", "button-page"),
    hop("html-js", "script-tag"),
    status("js", "warning", badge("on-the-way")),
    wait(0.8),
    hop("phone-html", "tap-buy"),
    status("phone", "error", badge("hello")),
    wait(2),
    // The same page, with a real form.
    status("phone", null),
    ...askPage("phone"),
    answer("html-server", "form-page"),
    status("html", "info", badge("real-form")),
    answer("phone-html", "form-page"),
    ...sendForm("phone"),
    work("server", 0.4),
    ...thankYou("phone"),
    status("phone", "info", badge("bought")),
    wait(1.8),
  ];
}

function blowOut(): Beat[] {
  return [
    status("js", "info", badge("off-to-try")),
    wait(1),
    ...askPage("tablet"),
    answer("html-server", "form-page"),
    answer("tablet-html", "form-page"),
    ...sendForm("tablet"),
    ...thankYou("tablet"),
    status("html", "info", badge("read-look-buy")),
    wait(1),
    status("tablet", "warning", badge("no-3d")),
    wait(1.6),
    status("tablet", "info", badge("photo-words")),
    wait(1),
    work("server", 0.4),
    status("server", "info", badge("a-test")),
    wait(1.8),
  ];
}

// ----- Scenario: half a script --------------------------------------------------------------------

function takenOver(): Beat[] {
  return [
    answer("js-server", "script"),
    status("js", "info", badge("mine")),
    answer("html-js", "listen"),
    wait(1.4),
    work("js", 0.4, { tone: "error" }),
    status("js", "error", badge("crashed")),
    wait(0.8),
    hop("phone-html", "tap-buy"),
    status("html", "error", badge("not-allowed")),
    hop("html-js", "submit-event", "error"),
    wait(0.8),
    status("phone", "error", badge("buy-nothing")),
    wait(1.8),
  ];
}

function takeOverLast(): Beat[] {
  return [
    answer("js-server", "script"),
    status("js", "info", badge("get-ready")),
    work("js", 0.8),
    wait(0.8),
    status("js", "error", badge("crashed")),
    wait(0.8),
    hop("phone-html", "tap-buy"),
    status("html", "info", badge("ill-send")),
    hop("html-server", "order-form"),
    work("server", 0.4),
    ...thankYou("phone"),
    status("phone", "info", badge("bought")),
    wait(1.8),
  ];
}

// ----- Scenario: nobody tried the plain way -------------------------------------------------------

function oneLanguage(): Beat[] {
  return [
    status("server", "info", badge("only-json")),
    wait(0.8),
    ...sendByScript("order-json"),
    ...answerToScript(),
    status("phone", "info", badge("ordered")),
    wait(1.2),
    ...sendForm("tablet"),
    answer("html-server", "unsupported", "error"),
    answer("tablet-html", "unsupported", "error"),
    status("tablet", "error", badge("error-415")),
    wait(1),
    status("html", "info", badge("looks-fine")),
    wait(1.8),
  ];
}

function oneDoor(): Beat[] {
  return [
    status("server", "info", badge("both-kinds")),
    wait(0.8),
    ...sendByScript("order-json"),
    ...answerToScript(),
    status("phone", "info", badge("ordered")),
    wait(0.8),
    ...sendForm("tablet"),
    ...thankYou("tablet"),
    status("tablet", "info", badge("thank-you")),
    wait(1),
    status("html", "info", badge("tested-both")),
    wait(1.8),
  ];
}

// ----- The module ----------------------------------------------------------------------------

const ALL = layout.components.map((c) => c.id);
const without = (...left: string[]) => ALL.filter((id) => !left.includes(id));

/** The same camera in every step: all six parts. */
const scene = (focus: string[], beats: Beat[]) => ({ focus, frame: ALL, beats });

export const progressiveEnhancementModule: LearningModule = {
  id: "progressive-enhancement",
  layout,
  chapters: [{ id: "bake-the-cake" }, { id: "icing-and-candles" }, { id: "a-slice-for-everybody" }],
  steps: [
    {
      id: "only-candles",
      chapterId: "bake-the-cake",
      scene: scene(without("css"), onlyCandles()),
    },
    {
      id: "plain-cake",
      chapterId: "bake-the-cake",
      scene: scene(without("css", "phone"), plainCake()),
    },
    {
      id: "real-button",
      chapterId: "bake-the-cake",
      scene: scene(without("css", "phone"), realButton()),
    },
    {
      id: "icing-on-top",
      chapterId: "icing-and-candles",
      scene: scene(without("js"), icing()),
    },
    {
      id: "ask-dont-guess",
      chapterId: "icing-and-candles",
      scene: scene(without("css", "server"), askDontGuess()),
    },
    {
      id: "script-lends-a-hand",
      chapterId: "icing-and-candles",
      scene: scene(without("css"), lendAHand()),
    },
    {
      id: "tapped-too-soon",
      chapterId: "a-slice-for-everybody",
      scene: scene(without("css", "tablet"), tooSoon()),
    },
    {
      id: "blow-out-the-candles",
      chapterId: "a-slice-for-everybody",
      scene: scene(without("css", "phone"), blowOut()),
    },
  ],
  scenarios: [
    {
      id: "half-a-script",
      branchesFromStepId: "script-lends-a-hand",
      steps: [
        { id: "taken-over", scene: scene(without("css", "tablet"), takenOver()) },
        { id: "take-over-last", scene: scene(without("css", "tablet"), takeOverLast()) },
      ],
    },
    {
      id: "nobody-tried",
      branchesFromStepId: "blow-out-the-candles",
      steps: [
        { id: "one-language", scene: scene(without("css"), oneLanguage()) },
        { id: "one-door", scene: scene(without("css"), oneDoor()) },
      ],
    },
  ],
};
