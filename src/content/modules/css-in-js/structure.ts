import type { Beat, BoardLayout } from "@/lib/scene-spec";
import { badge, lens, look, send, status, wait, work } from "../beats";
import type { LearningModule } from "../types";

const layout: BoardLayout = {
  view: "board",
  components: [
    // The code and its data, the two tailors, and the page.
    {
      id: "code",
      kind: "document",
      drawing: "button-code",
      label: "Button code",
      role: "Code and look",
      box: { x: 0, y: 0, width: 250, height: 110 },
    },
    {
      id: "data",
      kind: "database",
      drawing: "ticket-count",
      label: "Ticket data",
      role: "Changes all the time",
      box: { x: 0, y: 220, width: 250, height: 90 },
    },
    {
      id: "server",
      kind: "service",
      drawing: "first-page",
      label: "Server",
      role: "Sends the first page",
      box: { x: 0, y: 435, width: 250, height: 110 },
    },
    {
      id: "tailor",
      kind: "service",
      drawing: "tailor",
      label: "Style library",
      role: "Sews while you wait",
      box: { x: 345, y: 0, width: 270, height: 230 },
    },
    {
      id: "night",
      kind: "gateway",
      drawing: "night-tailor",
      label: "Build tool",
      role: "Sews the night before",
      box: { x: 345, y: 345, width: 270, height: 200 },
    },
    {
      id: "page",
      kind: "client",
      drawing: "ticket-page",
      label: "Zoo page",
      role: "Website",
      box: { x: 700, y: 0, width: 270, height: 230 },
    },
    {
      id: "styles",
      kind: "document",
      drawing: "page-styles",
      label: "Styles in the page",
      role: "What the browser reads",
      box: { x: 700, y: 330, width: 270, height: 230 },
    },
  ],
  connections: [
    {
      id: "code-tailor",
      from: "code",
      to: "tailor",
      via: [
        [297, 55],
        [297, 115],
      ],
    },
    {
      id: "data-tailor",
      from: "data",
      to: "tailor",
      via: [
        [297, 265],
        [297, 115],
      ],
    },
    {
      id: "code-night",
      from: "code",
      to: "night",
      via: [
        [297, 55],
        [297, 445],
      ],
    },
    {
      id: "tailor-styles",
      from: "tailor",
      to: "styles",
      via: [
        [657, 115],
        [657, 445],
      ],
    },
    { id: "tailor-page", from: "tailor", to: "page" },
    { id: "night-styles", from: "night", to: "styles" },
    { id: "styles-page", from: "styles", to: "page" },
    {
      id: "server-styles",
      from: "server",
      to: "styles",
      via: [
        [297, 490],
        [297, 295],
        [685, 295],
        [685, 445],
      ],
    },
    {
      id: "server-page",
      from: "server",
      to: "page",
      via: [
        [297, 490],
        [297, 295],
        [685, 295],
        [685, 115],
      ],
    },
    // A number that goes straight to the page, without a new rule.
    {
      id: "data-page",
      from: "data",
      to: "page",
      via: [
        [297, 265],
        [297, 295],
        [685, 295],
        [685, 115],
      ],
      hidden: true,
    },
  ],
};

const says = (id: string, label: string) => status(id, "info", badge(label));
const warns = (id: string, label: string) => status(id, "warning", badge(label));
const fails = (id: string, label: string) => status(id, "error", badge(label));

const HOP = 0.9;
const along = (line: string, flow: "request" | "response") => (message: string) =>
  send(line, flow, { message, duration: HOP });
/** The code goes to a tailor: to the one in the browser, or to the one of the night before. */
const tells = along("code-tailor", "request");
const hands = along("code-night", "request");
/** The number of tickets, for the library, or straight for the page. */
const counts = along("data-tailor", "request");
const moves = along("data-page", "request");
/** A new rule for the page. */
const sews = along("tailor-styles", "request");
const files = along("night-styles", "request");
/** The page gets a class name, or loads its styles. */
const names = along("tailor-page", "response");
const loads = along("styles-page", "response");
/** What the server sends along: the styles, and the page. */
const packs = along("server-styles", "response");
const ships = along("server-page", "response");

function ownClothes(): Beat[] {
  return [
    says("code", "a-button"),
    wait(1.8),
    look("code", "blue"),
    says("code", "and-blue"),
    work("code", 1.2),
    tells("own-look"),
    says("tailor", "sew-it"),
    look("tailor", "blue"),
    work("tailor", 1.8),
    sews("rule-blue"),
    look("styles", "blue"),
    says("styles", "one-rule"),
    wait(0.8),
    names("name-k7"),
    look("page", "blue"),
    says("page", "blue-round"),
    wait(1.2),
    says("code", "all-in-one"),
    wait(1.8),
  ];
}

function threeLeft(): Beat[] {
  return [
    says("page", "no-hurry"),
    wait(1),
    look("code", "few"),
    says("code", "under-5"),
    work("code", 1),
    tells("rule-few"),
    wait(0.4),
    look("data", "left-3"),
    says("data", "only-3"),
    counts("count-3"),
    look("tailor", "both"),
    says("tailor", "one-more"),
    work("tailor", 1.2),
    sews("rule-orange"),
    look("styles", "both"),
    says("styles", "two-rules"),
    wait(0.8),
    names("name-m4"),
    look("page", "orange"),
    says("page", "hurry"),
    wait(1.8),
  ];
}

function sameClothes(): Beat[] {
  return [
    look("data", "left-50"),
    says("data", "new-tickets"),
    counts("count-50"),
    says("tailor", "got-that"),
    wait(1.2),
    names("name-k7"),
    look("page", "blue"),
    says("page", "blue-again"),
    wait(0.9),
    look("data", "left-40"),
    says("data", "forty"),
    counts("count-40"),
    says("tailor", "as-ever"),
    wait(0.8),
    names("name-k7"),
    look("page", "blue-40"),
    lens([881, 190], 1),
    says("page", "i-am-k7"),
    wait(2.2),
    lens(null),
    says("styles", "still-two"),
    wait(1.8),
  ];
}

function whileYouWait(): Beat[] {
  return [
    warns("page", "hello"),
    wait(1.8),
    says("code", "on-my-way"),
    work("code", 1.8),
    tells("first-code"),
    says("tailor", "bring-11"),
    wait(1.9),
    look("tailor", "blue"),
    says("tailor", "can-start"),
    work("tailor", 1.6),
    sews("rule-blue"),
    look("styles", "blue"),
    says("styles", "first-rule"),
    wait(0.7),
    names("name-k7"),
    look("page", "blue"),
    says("page", "there-you-are"),
    wait(1.8),
  ];
}

function firstVisit(): Beat[] {
  return [
    look("server", "bag"),
    says("server", "beforehand"),
    work("server", 1.8),
    packs("bag-styles"),
    look("styles", "blue"),
    says("styles", "came-along"),
    wait(0.6),
    ships("bag-html"),
    look("page", "blue"),
    says("page", "from-the-start"),
    wait(1.6),
    says("code", "late"),
    work("code", 1),
    tells("first-code"),
    look("tailor", "blue"),
    says("tailor", "already-here"),
    wait(1.8),
  ];
}

function everyNumber(): Beat[] {
  return [
    says("page", "a-bar"),
    wait(1.8),
    look("data", "left-40"),
    says("data", "forty"),
    counts("count-40"),
    look("tailor", "bar-2"),
    says("tailor", "new-width"),
    wait(0.6),
    sews("rule-w40"),
    look("styles", "bar-2"),
    names("name-w40"),
    look("page", "bar-40"),
    look("data", "left-30"),
    says("data", "thirty"),
    counts("count-30"),
    look("tailor", "bar-3"),
    warns("tailor", "another-one"),
    wait(0.6),
    sews("rule-w30"),
    look("styles", "bar-3"),
    warns("styles", "each-number"),
    names("name-w30"),
    look("page", "bar-30"),
    wait(1.3),
    look("code", "belt"),
    says("code", "with-belt"),
    tells("rule-belt"),
    look("tailor", "belt"),
    says("tailor", "better"),
    sews("rule-v1"),
    look("styles", "belt"),
    says("styles", "one-is-enough"),
    look("data", "left-40"),
    says("data", "forty-again"),
    moves("set-n"),
    look("page", "bar-40"),
    says("page", "belt-moves"),
    wait(1.8),
  ];
}

function nightBefore(): Beat[] {
  return [
    look("code", "fixed"),
    says("code", "only-two"),
    work("code", 1),
    hands("two-looks"),
    look("night", "both"),
    says("night", "night-before"),
    work("night", 1.8),
    files("css-file"),
    look("styles", "both"),
    says("styles", "normal-file"),
    wait(0.6),
    loads("load-file"),
    look("page", "blue"),
    says("page", "no-sewing"),
    wait(1.4),
    look("code", "bar"),
    says("code", "and-the-bar"),
    hands("ask-width"),
    look("night", "unknown"),
    warns("night", "how-wide"),
    wait(1.8),
    look("code", "belt"),
    says("code", "then-a-belt"),
    hands("night-belt"),
    look("night", "belt"),
    says("night", "can-do"),
    files("css-file-belt"),
    look("styles", "belt"),
    loads("load-file"),
    look("page", "bar-50"),
    wait(1.8),
  ];
}

function whichOne(): Beat[] {
  return [
    says("code", "which-tailor"),
    wait(2),
    says("tailor", "surprises"),
    wait(1.8),
    says("night", "known-looks"),
    wait(1.8),
    warns("server", "no-theme"),
    wait(1.8),
    says("code", "button-moves"),
    work("code", 1),
    hands("two-looks"),
    look("night", "both"),
    look("tailor", "only-belt"),
    files("css-file"),
    look("styles", "mixed"),
    says("styles", "together"),
    wait(0.8),
    loads("load-file"),
    says("page", "looks-same"),
    wait(1.2),
    says("tailor", "bar-stays"),
    wait(1.8),
  ];
}

function forgottenClothes(): Beat[] {
  return [
    look("server", "html"),
    says("server", "quick-page"),
    work("server", 1.2),
    ships("html-only"),
    look("page", "bare"),
    warns("page", "not-dressed"),
    wait(2),
    says("code", "coming"),
    tells("first-code"),
    look("tailor", "blue"),
    says("tailor", "quick-blue"),
    work("tailor", 1.2),
    sews("rule-blue"),
    look("styles", "blue"),
    names("name-k7"),
    look("page", "blue"),
    fails("page", "saw-that"),
    wait(1.8),
  ];
}

function oneBag(): Beat[] {
  return [
    warns("server", "forgot"),
    wait(2),
    look("server", "bag"),
    says("server", "into-the-bag"),
    work("server", 1.4),
    packs("bag-styles"),
    look("styles", "blue"),
    says("styles", "came-along"),
    ships("bag-html"),
    look("page", "blue"),
    says("page", "from-the-start"),
    wait(1.4),
    says("code", "take-my-time"),
    wait(1.8),
  ];
}

function newField(): Beat[] {
  return [
    says("code", "in-here"),
    wait(1.8),
    look("page", "typed"),
    says("page", "tom"),
    wait(1.9),
    tells("made-inside"),
    look("tailor", "fields"),
    warns("tailor", "another-field"),
    work("tailor", 1.2),
    sews("rule-fields"),
    look("styles", "fields"),
    names("name-f3"),
    look("page", "field"),
    fails("page", "name-gone"),
    wait(1.9),
  ];
}

function makeItOnce(): Beat[] {
  return [
    look("code", "outside"),
    says("code", "field-first"),
    work("code", 1.4),
    tells("made-outside"),
    look("tailor", "field"),
    says("tailor", "one-field"),
    sews("rule-field"),
    look("styles", "field"),
    look("page", "typed"),
    says("page", "tom"),
    wait(1),
    names("name-f1"),
    wait(0.3),
    says("page", "still-tom"),
    wait(1.8),
  ];
}

export const cssInJsModule: LearningModule = {
  id: "css-in-js",
  layout,
  chapters: [{ id: "data" }, { id: "cost" }, { id: "big" }],
  steps: [
    // The class names are short, made-up ones; real ones are in the advanced text.
    {
      id: "own-clothes",
      chapterId: "data",
      scene: {
        focus: ["code", "tailor", "page", "styles"],
        initial: {
          looks: {
            code: "plain",
            data: "left-50",
            server: "empty",
            tailor: "empty",
            night: "empty",
            page: "bare",
            styles: "none",
          },
        },
        beats: ownClothes(),
      },
    },
    {
      id: "three-left",
      chapterId: "data",
      scene: {
        focus: ["code", "data", "tailor", "page", "styles"],
        initial: {
          looks: {
            code: "blue",
            data: "left-50",
            server: "empty",
            tailor: "blue",
            night: "empty",
            page: "blue",
            styles: "blue",
          },
        },
        beats: threeLeft(),
      },
    },
    {
      id: "same-clothes",
      chapterId: "data",
      scene: {
        focus: ["code", "data", "tailor", "page", "styles"],
        initial: {
          looks: {
            code: "few",
            data: "left-3",
            server: "empty",
            tailor: "both",
            night: "empty",
            page: "orange",
            styles: "both",
          },
        },
        beats: sameClothes(),
      },
    },
    {
      id: "while-you-wait",
      chapterId: "cost",
      scene: {
        focus: ["code", "tailor", "page", "styles"],
        initial: {
          looks: {
            code: "few",
            data: "left-50",
            server: "empty",
            tailor: "empty",
            night: "empty",
            page: "blank",
            styles: "none",
          },
        },
        beats: whileYouWait(),
      },
    },
    {
      id: "first-visit",
      chapterId: "cost",
      scene: {
        focus: ["code", "server", "tailor", "page", "styles"],
        initial: {
          looks: {
            code: "few",
            data: "left-50",
            server: "empty",
            tailor: "empty",
            night: "empty",
            page: "blank",
            styles: "none",
          },
        },
        beats: firstVisit(),
      },
    },
    {
      id: "every-number",
      chapterId: "cost",
      scene: {
        focus: ["code", "data", "tailor", "page", "styles"],
        initial: {
          looks: {
            code: "bar",
            data: "left-50",
            server: "empty",
            tailor: "bar-1",
            night: "empty",
            page: "bar-50",
            styles: "bar-1",
          },
        },
        beats: everyNumber(),
      },
    },
    {
      id: "night-before",
      chapterId: "big",
      scene: {
        focus: ["code", "night", "page", "styles"],
        initial: {
          looks: {
            code: "few",
            data: "left-50",
            server: "empty",
            tailor: "empty",
            night: "empty",
            page: "blank",
            styles: "none",
          },
        },
        beats: nightBefore(),
      },
    },
    {
      id: "which-one",
      chapterId: "big",
      scene: {
        focus: ["code", "server", "tailor", "night", "page", "styles"],
        initial: {
          looks: {
            code: "belt",
            data: "left-50",
            server: "bag",
            tailor: "belt",
            night: "empty",
            page: "bar-50",
            styles: "belt",
          },
        },
        beats: whichOne(),
      },
    },
  ],
  scenarios: [
    {
      id: "undressed",
      branchesFromStepId: "first-visit",
      steps: [
        {
          id: "forgotten-clothes",
          scene: {
            focus: ["code", "server", "tailor", "page", "styles"],
            initial: {
              looks: {
                code: "few",
                data: "left-50",
                server: "empty",
                tailor: "empty",
                night: "empty",
                page: "blank",
                styles: "none",
              },
            },
            beats: forgottenClothes(),
          },
        },
        {
          id: "one-bag",
          scene: {
            focus: ["code", "server", "page", "styles"],
            initial: {
              looks: {
                code: "few",
                data: "left-50",
                server: "html",
                tailor: "empty",
                night: "empty",
                page: "bare",
                styles: "none",
              },
            },
            beats: oneBag(),
          },
        },
      ],
    },
    {
      id: "lost-name",
      branchesFromStepId: "same-clothes",
      steps: [
        {
          id: "new-field",
          scene: {
            focus: ["code", "tailor", "page", "styles"],
            initial: {
              looks: {
                code: "inside",
                data: "left-50",
                server: "empty",
                tailor: "field",
                night: "empty",
                page: "field",
                styles: "field",
              },
            },
            beats: newField(),
          },
        },
        {
          id: "make-it-once",
          scene: {
            focus: ["code", "tailor", "page", "styles"],
            initial: {
              looks: {
                code: "inside",
                data: "left-50",
                server: "empty",
                tailor: "fields",
                night: "empty",
                page: "field",
                styles: "fields",
              },
            },
            beats: makeItOnce(),
          },
        },
      ],
    },
  ],
};
