import type { Beat, BoardLayout, FlowKind } from "@/lib/scene-spec";
import { badge, lens, look, send, status, wait, work } from "../beats";
import type { LearningModule } from "../types";

/**
 * Component Libraries, "The puppet and its clothes": board, steps and scenarios. One interface
 * part on a 2D board, pulled apart (ADR-0013). Source: docs/modules/component-libraries.md
 * (approved 2026-12-28). The text lives in ./text (server only).
 */

const layout: BoardLayout = {
  view: "board",
  components: [
    {
      id: "visitors",
      kind: "client",
      drawing: "visitors",
      label: "Visitors",
      role: "Mouse, keys, screen reader",
      box: { x: 0, y: 170, width: 120, height: 270 },
    },
    {
      id: "look",
      kind: "widget",
      drawing: "clothes",
      label: "The look",
      role: "Styles",
      box: { x: 190, y: 0, width: 260, height: 120 },
    },
    {
      id: "behaviour",
      kind: "service",
      drawing: "body",
      label: "The behaviour",
      role: "State, keys and focus",
      box: { x: 190, y: 210, width: 260, height: 190 },
    },
    {
      id: "words",
      kind: "document",
      drawing: "words",
      label: "The words",
      role: "Name, role and state",
      box: { x: 190, y: 445, width: 260, height: 110 },
      labelPlacement: "below",
    },
    {
      id: "shelf",
      kind: "cache",
      drawing: "shelf",
      label: "Library shelf",
      role: "Component libraries",
      box: { x: 560, y: 370, width: 210, height: 160 },
      labelPlacement: "below",
    },
    {
      id: "tests",
      kind: "gateway",
      drawing: "checks",
      label: "Test table",
      role: "Tests",
      box: { x: 830, y: 360, width: 140, height: 175 },
      labelPlacement: "below",
    },
    {
      id: "website",
      kind: "client",
      drawing: "visit",
      label: "Zoo website",
      role: "Website",
      box: { x: 700, y: 0, width: 270, height: 215 },
    },
  ],
  connections: [
    { id: "visitors-look", from: "visitors", to: "look", via: [[60, 60]] },
    { id: "visitors-behaviour", from: "visitors", to: "behaviour" },
    { id: "visitors-words", from: "visitors", to: "words", via: [[60, 500]] },
    {
      id: "behaviour-look",
      from: "behaviour",
      to: "look",
      via: [
        [410, 305],
        [410, 60],
      ],
    },
    {
      id: "behaviour-words",
      from: "behaviour",
      to: "words",
      via: [
        [410, 305],
        [410, 500],
      ],
    },
    {
      id: "behaviour-website",
      from: "behaviour",
      to: "website",
      via: [
        [590, 305],
        [590, 107],
      ],
    },
    {
      id: "shelf-behaviour",
      from: "shelf",
      to: "behaviour",
      via: [
        [500, 450],
        [500, 360],
        [430, 360],
      ],
    },
    {
      id: "website-tests",
      from: "website",
      to: "tests",
      via: [[900, 107]],
    },
    {
      id: "shelf-website",
      from: "shelf",
      to: "website",
      via: [
        [740, 450],
        [740, 107],
      ],
    },
    // Only drawn in the step that needs them.
    {
      id: "visitors-website",
      from: "visitors",
      to: "website",
      via: [
        [150, 305],
        [150, 160],
        [590, 160],
        [590, 107],
      ],
      hidden: true,
    },
    {
      id: "website-look",
      from: "website",
      to: "look",
      via: [[835, 60]],
      hidden: true,
    },
  ],
};

const says = (id: string, label: string) => status(id, "info", badge(label));
const warns = (id: string, label: string) => status(id, "warning", badge(label));
const fails = (id: string, label: string) => status(id, "error", badge(label));

const HOP = 0.9;
const hop = (connection: string, message?: string, flow: FlowKind = "request") =>
  send(connection, flow, { message, duration: HOP });
/** Along a line, but from its end to its start. */
const back = (connection: string, message: string, flow: FlowKind = "request") =>
  send(connection, flow, { back: true, message, duration: HOP });

// ----- Chapter 1: More than it looks --------------------------------------------------------------

function soEasy(): Beat[] {
  return [
    work("website", 0.8),
    says("website", "ten-minutes"),
    wait(1.2),
    look("visitors", "hand"),
    hop("visitors-website", "a-click"),
    says("visitors", "works-for-me"),
    wait(1.8),
    look("visitors", "keys"),
    hop("visitors-website", "tab"),
    warns("visitors", "skips-me"),
    wait(1.8),
    look("visitors", "ears"),
    hop("visitors-website", "just-text"),
    warns("visitors", "a-button"),
    wait(1.8),
    warns("website", "not-so-easy"),
    wait(1.8),
  ];
}

function whatsInside(): Beat[] {
  return [
    says("website", "one-thing"),
    wait(1.8),
    lens([835, 107], 1.2),
    says("website", "three-things"),
    wait(1.4),
    look("look", "blue"),
    says("look", "colours-corners"),
    work("look", 1.6),
    look("behaviour", "closed"),
    says("behaviour", "opens-closes"),
    work("behaviour", 1.6),
    look("words", "name"),
    says("words", "says-what"),
    work("words", 1.6),
    wait(1),
  ];
}

function everybody(): Beat[] {
  return [
    look("visitors", "hand"),
    says("visitors", "click"),
    hop("visitors-behaviour", "a-click"),
    look("behaviour", "first"),
    says("behaviour", "open"),
    wait(1.4),
    look("visitors", "keys"),
    says("visitors", "arrow-keys"),
    hop("visitors-behaviour", "arrow-down"),
    look("behaviour", "second"),
    hop("visitors-behaviour", "arrow-down"),
    look("behaviour", "third"),
    says("behaviour", "next-one"),
    wait(1.4),
    look("visitors", "ears"),
    hop("behaviour-words", "marked"),
    look("words", "item"),
    says("words", "reads-it"),
    back("visitors-words", "spoken", "response"),
    says("visitors", "i-know"),
    wait(1.8),
    look("visitors", "keys"),
    says("visitors", "enter"),
    hop("visitors-behaviour", "enter-key"),
    look("behaviour", "closed"),
    says("behaviour", "picked"),
    hop("behaviour-look"),
    look("look", "picked"),
    look("words", "picked"),
    look("website", "picked"),
    status("words", null),
    wait(1.8),
  ];
}

// ----- Chapter 2: Where do parts come from? --------------------------------------------------------

function threeKinds(): Beat[] {
  return [
    look("shelf", "dressed"),
    says("shelf", "with-a-look"),
    wait(0.8),
    hop("shelf-behaviour", "with-look"),
    look("look", "blue"),
    look("behaviour", "closed"),
    look("words", "name"),
    warns("look", "their-look"),
    wait(2),
    look("shelf", "bare"),
    says("shelf", "without-a-look"),
    wait(0.8),
    hop("shelf-behaviour", "bare-parts"),
    look("look", "empty"),
    says("look", "you-make-it"),
    wait(2),
    look("shelf", "pattern"),
    says("shelf", "a-pattern"),
    wait(0.8),
    hop("shelf-behaviour", "copied"),
    look("look", "plain"),
    says("behaviour", "your-code"),
    wait(2),
  ];
}

function ownClothes(): Beat[] {
  return [
    hop("shelf-behaviour", "bare-parts"),
    look("behaviour", "closed"),
    look("words", "name"),
    look("look", "plain"),
    look("website", "plain"),
    says("look", "no-colours"),
    wait(2.2),
    work("look", 0.8),
    look("look", "blue"),
    says("look", "from-tokens"),
    wait(1),
    says("behaviour", "didnt-change"),
    wait(1.6),
    hop("behaviour-website", "wrapper"),
    look("website", "blue"),
    says("website", "our-picker"),
    wait(2),
    says("website", "one-door"),
    wait(1.8),
  ];
}

function fromOutside(): Beat[] {
  return [
    says("website", "three-animals"),
    back("behaviour-website", "animals"),
    wait(1),
    says("website", "start-lion"),
    back("behaviour-website", "start-at"),
    look("behaviour", "second"),
    look("look", "lion"),
    look("words", "lion"),
    look("website", "lion"),
    says("behaviour", "lion-it-is"),
    wait(1.8),
    look("behaviour", "third"),
    hop("visitors-behaviour", "enter-key"),
    look("behaviour", "closed"),
    look("look", "picked"),
    look("words", "picked"),
    says("behaviour", "they-picked"),
    wait(0.6),
    hop("behaviour-website", "reported", "response"),
    look("website", "picked"),
    says("website", "here-are-penguins"),
    wait(1.8),
  ];
}

// ----- Chapter 3: Ready for real apps -------------------------------------------------------------

function testIt(): Beat[] {
  return [
    hop("website-tests", "home-made"),
    says("tests", "machine-looks"),
    work("tests", 1.8),
    look("tests", "machine"),
    says("tests", "no-problems"),
    wait(2.2),
    work("tests", 0.8),
    look("tests", "failing"),
    warns("tests", "tab-skips"),
    wait(2.2),
    look("tests", "empty"),
    look("website", "blue"),
    hop("website-tests", "new-picker"),
    work("tests", 1.2),
    look("tests", "done"),
    says("tests", "keys-words-look"),
    wait(1.2),
    says("website", "for-everybody"),
    wait(1.8),
  ];
}

function theParcel(): Beat[] {
  return [
    back("shelf-behaviour", "packed"),
    look("shelf", "parcel"),
    says("shelf", "whats-in-it"),
    wait(2),
    says("shelf", "stays-here"),
    wait(1),
    says("website", "just-the-picker"),
    back("shelf-website", "front-door"),
    says("shelf", "one-front-door"),
    hop("shelf-website", "the-picker", "response"),
    look("website", "blue"),
    wait(1.2),
    back("shelf-website", "inside"),
    hop("shelf-website", "not-exported", "error"),
    warns("website", "locked"),
    wait(1.8),
    says("behaviour", "can-change"),
    work("behaviour", 1),
    wait(1.2),
  ];
}

// ----- Scenario: pulling at the inside ------------------------------------------------------------

function quickTrick(): Beat[] {
  return [
    says("website", "orange-party"),
    wait(1),
    hop("website-look", "paint-first"),
    look("look", "orange"),
    look("website", "orange"),
    says("website", "first-thing"),
    wait(1.4),
    says("shelf", "small-repair"),
    wait(0.8),
    hop("shelf-behaviour", "parcel-1-0-1"),
    says("behaviour", "picture-first"),
    wait(0.8),
    hop("behaviour-website"),
    look("look", "blue"),
    look("website", "mixed"),
    fails("website", "blue-again"),
    wait(1.8),
  ];
}

function askAtTheDoor(): Beat[] {
  return [
    work("behaviour", 0.8),
    says("behaviour", "names"),
    wait(1.4),
    hop("website-look", "paint-by-name"),
    look("look", "orange"),
    look("website", "named"),
    says("website", "field-in-orange"),
    wait(1.6),
    says("shelf", "new-inside"),
    hop("shelf-behaviour", "parcel-1-0-2"),
    work("behaviour", 0.8),
    hop("behaviour-website"),
    says("website", "still-orange"),
    wait(1.8),
  ];
}

// ----- Scenario: nobody looks after it any more ---------------------------------------------------

function dustOnTheBox(): Beat[] {
  return [
    look("shelf", "dusty"),
    warns("shelf", "last-repair"),
    wait(2),
    back("behaviour-website", "which-react"),
    work("behaviour", 0.8, { tone: "warning" }),
    warns("behaviour", "dont-know"),
    wait(2),
    fails("website", "on-12-pages"),
    wait(1.8),
  ];
}

function oneDoor(): Beat[] {
  return [
    says("website", "we-ask-for"),
    wait(1.8),
    look("shelf", "bare"),
    says("shelf", "a-new-one"),
    wait(0.6),
    hop("shelf-behaviour", "other-parts"),
    look("behaviour", "closed"),
    says("behaviour", "new-body"),
    wait(1),
    hop("behaviour-website", "same-name"),
    hop("website-tests", "same-name"),
    work("tests", 1.2),
    look("tests", "done"),
    status("shelf", null),
    says("tests", "same-tests"),
    wait(1.4),
    says("website", "one-change"),
    wait(1.8),
  ];
}

const PICKER = ["visitors", "look", "behaviour", "words"];
const NOTHING_YET = { look: "empty", behaviour: "empty", words: "empty" } as const;

export const componentLibrariesModule: LearningModule = {
  id: "component-libraries",
  layout,
  chapters: [{ id: "more" }, { id: "where-from" }, { id: "real-apps" }],
  steps: [
    {
      id: "so-easy",
      chapterId: "more",
      scene: {
        focus: ["visitors", "website"],
        initial: { looks: { ...NOTHING_YET, tests: "empty", website: "own" } },
        beats: soEasy(),
      },
    },
    {
      id: "whats-inside",
      chapterId: "more",
      scene: {
        focus: ["look", "behaviour", "words", "website"],
        initial: { looks: NOTHING_YET },
        beats: whatsInside(),
      },
    },
    {
      id: "everybody",
      chapterId: "more",
      scene: { focus: PICKER, beats: everybody() },
    },
    {
      id: "three-kinds",
      chapterId: "where-from",
      scene: {
        focus: ["look", "behaviour", "words", "shelf"],
        initial: { looks: NOTHING_YET },
        beats: threeKinds(),
      },
    },
    {
      id: "own-clothes",
      chapterId: "where-from",
      scene: {
        focus: ["look", "behaviour", "words", "shelf", "website"],
        initial: { looks: { ...NOTHING_YET, shelf: "bare", website: "own" } },
        beats: ownClothes(),
      },
    },
    {
      id: "from-outside",
      chapterId: "where-from",
      scene: { focus: [...PICKER, "website"], beats: fromOutside() },
    },
    {
      id: "test-it",
      chapterId: "real-apps",
      scene: {
        focus: ["tests", "website"],
        initial: { looks: { tests: "empty", website: "own" } },
        beats: testIt(),
      },
    },
    {
      id: "the-parcel",
      chapterId: "real-apps",
      scene: {
        focus: ["behaviour", "shelf", "website"],
        initial: { looks: { website: "plain" } },
        beats: theParcel(),
      },
    },
  ],
  scenarios: [
    {
      id: "pulling-inside",
      branchesFromStepId: "from-outside",
      steps: [
        {
          id: "quick-trick",
          scene: {
            focus: ["look", "behaviour", "shelf", "website"],
            initial: { looks: { shelf: "parcel" } },
            beats: quickTrick(),
          },
        },
        {
          id: "ask-at-the-door",
          scene: {
            focus: ["look", "behaviour", "shelf", "website"],
            initial: { looks: { shelf: "parcel", website: "mixed" } },
            beats: askAtTheDoor(),
          },
        },
      ],
    },
    {
      id: "nobody-looks",
      branchesFromStepId: "own-clothes",
      steps: [
        {
          id: "dust-on-the-box",
          scene: {
            focus: ["behaviour", "shelf", "website"],
            initial: { looks: { shelf: "bare" } },
            beats: dustOnTheBox(),
          },
        },
        {
          id: "one-door",
          scene: {
            focus: ["behaviour", "shelf", "tests", "website"],
            initial: { looks: { shelf: "dusty", behaviour: "empty", tests: "empty" } },
            beats: oneDoor(),
          },
        },
      ],
    },
  ],
};
