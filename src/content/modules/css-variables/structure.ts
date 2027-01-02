import type { Beat, BoardLayout } from "@/lib/scene-spec";
import { badge, lens, look, send, status, wait, work } from "../beats";
import type { LearningModule } from "../types";

const layout: BoardLayout = {
  view: "board",
  components: [
    // The boards from the outside in, the page with its signs, and what writes on a board below.
    {
      id: "zoo",
      kind: "document",
      drawing: "zoo-board",
      label: "Zoo board",
      role: "For the whole zoo",
      box: { x: 0, y: 0, width: 290, height: 190 },
    },
    {
      id: "house",
      kind: "document",
      drawing: "house-board",
      label: "Penguin house board",
      role: "Only in there",
      box: { x: 345, y: 0, width: 280, height: 190 },
    },
    {
      id: "page",
      kind: "client",
      drawing: "sign-page",
      label: "Zoo page",
      role: "The signs that ask",
      box: { x: 680, y: 0, width: 290, height: 300 },
    },
    {
      id: "rules",
      kind: "database",
      drawing: "board-rules",
      label: "Board rules",
      role: "What may be on a board",
      box: { x: 0, y: 350, width: 290, height: 140 },
    },
    {
      id: "slider",
      kind: "service",
      drawing: "size-slider",
      label: "Slider",
      role: "Writes on a board",
      box: { x: 345, y: 360, width: 280, height: 120 },
    },
    {
      id: "rule",
      kind: "document",
      drawing: "sign-rule",
      label: "Sign rule",
      role: "Where to look",
      box: { x: 680, y: 385, width: 290, height: 130 },
    },
  ],
  connections: [
    {
      id: "page-zoo",
      from: "page",
      to: "zoo",
      via: [
        [825, 232],
        [145, 232],
      ],
    },
    { id: "page-house", from: "page", to: "house", via: [[825, 95]] },
    { id: "house-zoo", from: "house", to: "zoo" },
    { id: "rule-page", from: "rule", to: "page" },
    {
      id: "rules-zoo",
      from: "rules",
      to: "zoo",
      via: [
        [60, 420],
        [60, 95],
      ],
    },
    {
      id: "slider-zoo",
      from: "slider",
      to: "zoo",
      via: [
        [317, 420],
        [317, 150],
        [145, 150],
      ],
    },
    { id: "slider-house", from: "slider", to: "house" },
  ],
};

const says = (id: string, label: string) => status(id, "info", badge(label));
const warns = (id: string, label: string) => status(id, "warning", badge(label));
const fails = (id: string, label: string) => status(id, "error", badge(label));

const HOP = 0.8;
const along =
  (line: string, flow: "request" | "response", back = false) =>
  (message: string) =>
    send(line, flow, { message, duration: HOP, back });
/** A sign asks for a value: the nearest board first, and then further out. */
const asksZoo = along("page-zoo", "request");
const asksHouse = along("page-house", "request");
const asksOn = along("house-zoo", "request");
const saysZoo = along("page-zoo", "response", true);
const saysHouse = along("page-house", "response", true);
/** The value from the outer board, on its way to a sign in the penguin house. */
const passes = along("house-zoo", "response", true);
const applies = along("rule-page", "request");
const registers = along("rules-zoo", "request");
/** The slider writes on a board, or reads what is there. */
const writes = along("slider-zoo", "request");
const writesNear = along("slider-house", "request");
const reads = along("slider-zoo", "response", true);

function oneBoard(): Beat[] {
  return [
    says("page", "which-colour"),
    wait(1.8),
    look("zoo", "blue"),
    says("zoo", "is-blue"),
    work("zoo", 1),
    says("rule", "look-there"),
    applies("rule-reads"),
    wait(0.2),
    asksZoo("ask-sign"),
    saysZoo("say-blue"),
    look("page", "blue"),
    says("page", "all-blue"),
    wait(1.9),
    look("zoo", "orange"),
    says("zoo", "today-orange"),
    work("zoo", 1),
    saysZoo("say-orange"),
    look("page", "orange"),
    says("page", "all-orange"),
    wait(1.2),
    says("rule", "no-change"),
    wait(1.9),
  ];
}

function theNearest(): Beat[] {
  return [
    look("house", "orange"),
    says("house", "orange-here"),
    work("house", 1.4),
    says("page", "who-is-nearest"),
    asksHouse("ask-sign"),
    saysHouse("say-orange"),
    look("page", "house"),
    wait(0.3),
    says("page", "house-first"),
    wait(1.9),
    lens([825, 150], 1),
    says("page", "box-in-box"),
    wait(2.3),
    lens(null),
    asksZoo("ask-sign"),
    says("zoo", "ask-me"),
    saysZoo("say-blue"),
    says("page", "blue-outside"),
    wait(1.2),
    says("house", "only-here"),
    wait(1.9),
  ];
}

function nobodyWroteIt(): Beat[] {
  return [
    asksZoo("ask-sign"),
    warns("zoo", "never-heard"),
    wait(1.9),
    look("rule", "fallback"),
    says("rule", "take-grey"),
    work("rule", 1),
    applies("rule-fallback"),
    look("page", "grey"),
    says("page", "grey-will-do"),
    wait(1.9),
    look("zoo", "capital"),
    says("zoo", "capital-s"),
    work("zoo", 1),
    wait(0.2),
    asksZoo("ask-sign"),
    warns("zoo", "not-the-same"),
    warns("page", "stay-grey"),
    wait(2),
    look("zoo", "blue"),
    says("zoo", "small-s"),
    saysZoo("say-blue"),
    look("page", "blue"),
    says("page", "found-blue"),
    wait(1.9),
  ];
}

function alreadyFilledIn(): Beat[] {
  return [
    says("zoo", "two-steps"),
    wait(1.9),
    look("house", "step"),
    says("house", "our-steps"),
    work("house", 1.2),
    says("page", "then-20"),
    asksHouse("ask-gap"),
    says("house", "ask-further"),
    asksOn("ask-gap"),
    says("zoo", "filled-in"),
    wait(0.3),
    passes("say-gap"),
    saysHouse("say-gap"),
    warns("page", "still-8"),
    wait(2),
    look("house", "sum"),
    says("house", "do-it-here"),
    work("house", 1.4),
    saysHouse("say-gap-10"),
    look("page", "gap-house"),
    says("page", "roomy"),
    wait(1.9),
  ];
}

function aSliderWrites(): Beat[] {
  return [
    says("page", "too-small"),
    wait(1.8),
    look("slider", "medium"),
    says("slider", "i-write"),
    writes("write-24"),
    look("zoo", "medium"),
    says("zoo", "got-24"),
    wait(0.4),
    saysZoo("say-24"),
    look("page", "medium"),
    says("page", "bigger"),
    says("rule", "nothing-new"),
    wait(1.9),
    look("slider", "large"),
    writes("write-32"),
    look("zoo", "large"),
    says("zoo", "got-32"),
    wait(0.5),
    saysZoo("say-32"),
    look("page", "large"),
    says("page", "can-read"),
    wait(1.2),
    says("slider", "what-now"),
    reads("read-size"),
    says("zoo", "plain-text"),
    wait(1.9),
  ];
}

function aBoardWithRules(): Beat[] {
  return [
    look("slider", "large"),
    says("slider", "from-16"),
    writes("write-32"),
    look("zoo", "large"),
    saysZoo("say-32"),
    look("page", "large"),
    warns("page", "hop"),
    wait(1.9),
    look("slider", "small"),
    look("zoo", "small"),
    look("page", "small"),
    look("rules", "size"),
    says("rules", "a-length"),
    work("rules", 1.4),
    registers("register-size"),
    says("zoo", "good-to-know"),
    wait(1.2),
    look("slider", "large"),
    says("slider", "once-more"),
    writes("write-32"),
    look("zoo", "large"),
    saysZoo("say-32"),
    look("page", "size-20"),
    wait(0.35),
    look("page", "medium"),
    wait(0.35),
    look("page", "size-28"),
    wait(0.35),
    look("page", "large"),
    says("page", "smoothly"),
    wait(1),
    says("rules", "in-between"),
    wait(1.9),
  ];
}

function whatItCantDo(): Beat[] {
  return [
    says("zoo", "from-768"),
    wait(1.8),
    says("rule", "bigger-from"),
    work("rule", 1),
    applies("rule-media"),
    warns("page", "nothing-happens"),
    wait(1.2),
    says("zoo", "nobody-asked"),
    wait(2),
    look("zoo", "number"),
    says("zoo", "just-20"),
    look("rule", "glued"),
    says("rule", "and-then-px"),
    wait(1),
    applies("rule-glued"),
    warns("page", "not-20px"),
    wait(2),
    look("rule", "times"),
    says("rule", "times-1px"),
    work("rule", 1),
    applies("rule-times"),
    look("page", "size-20"),
    says("page", "a-real-size"),
    wait(1.9),
  ];
}

function doesItFit(): Beat[] {
  return [
    says("zoo", "what-changes"),
    wait(1.9),
    look("house", "orange"),
    look("page", "house"),
    says("house", "in-one-place"),
    wait(1.9),
    look("slider", "large"),
    look("page", "house-large"),
    says("slider", "while-open"),
    wait(1.9),
    look("rules", "sign"),
    says("rules", "catch-nonsense"),
    wait(1.9),
    look("rule", "fixed"),
    says("rule", "fixed-stays"),
    wait(1.9),
    says("page", "one-page"),
    wait(1.9),
  ];
}

function twentyPixelsOfBlue(): Beat[] {
  return [
    look("house", "nonsense"),
    says("house", "oops"),
    work("house", 1),
    asksHouse("ask-sign"),
    saysHouse("say-nonsense"),
    look("page", "bare-house"),
    fails("page", "no-colour"),
    wait(2),
    says("rule", "an-answer"),
    wait(2),
    says("zoo", "i-have-blue"),
    wait(1.9),
  ];
}

function checkedFirst(): Beat[] {
  return [
    look("rules", "sign"),
    says("rules", "a-colour"),
    work("rules", 1.4),
    registers("register-sign"),
    look("house", "crossed"),
    says("house", "doesnt-count"),
    wait(1),
    asksHouse("ask-sign"),
    asksOn("ask-sign"),
    says("zoo", "take-mine"),
    passes("say-blue"),
    saysHouse("say-blue"),
    look("page", "blue"),
    says("page", "blue-not-bare"),
    wait(1.9),
  ];
}

function everybodyLooksUp(): Beat[] {
  return [
    says("slider", "for-one-sign"),
    wait(1.2),
    writes("write-many"),
    look("zoo", "medium"),
    says("zoo", "i-tell-all"),
    saysZoo("say-many"),
    look("page", "crowd"),
    warns("page", "we-all-look"),
    wait(1.2),
    writes("write-many"),
    look("zoo", "large"),
    saysZoo("say-many"),
    warns("slider", "stutter"),
    wait(2),
  ];
}

function writeItClose(): Beat[] {
  return [
    look("house", "small"),
    says("slider", "close-by"),
    writesNear("write-near"),
    look("house", "large"),
    says("house", "just-for-us"),
    saysHouse("say-32"),
    look("page", "one"),
    says("page", "only-one"),
    wait(1.2),
    says("zoo", "quiet-at-last"),
    wait(1.2),
    writesNear("write-near"),
    says("slider", "smooth-again"),
    wait(1.9),
  ];
}

export const cssVariablesModule: LearningModule = {
  id: "css-variables",
  layout,
  chapters: [{ id: "ask" }, { id: "change" }, { id: "use" }],
  steps: [
    {
      id: "one-board",
      chapterId: "ask",
      scene: {
        focus: ["zoo", "rule", "page"],
        initial: {
          looks: {
            zoo: "blank",
            house: "empty",
            page: "bare",
            rules: "empty",
            slider: "empty",
            rule: "reads",
          },
        },
        beats: oneBoard(),
      },
    },
    {
      id: "the-nearest",
      chapterId: "ask",
      scene: {
        focus: ["zoo", "house", "rule", "page"],
        initial: {
          looks: {
            zoo: "blue",
            house: "empty",
            page: "blue",
            rules: "empty",
            slider: "empty",
            rule: "reads",
          },
        },
        beats: theNearest(),
      },
    },
    {
      id: "nobody-wrote-it",
      chapterId: "ask",
      scene: {
        focus: ["zoo", "rule", "page"],
        initial: {
          looks: {
            zoo: "blank",
            house: "empty",
            page: "bare",
            rules: "empty",
            slider: "empty",
            rule: "reads",
          },
        },
        beats: nobodyWroteIt(),
      },
    },
    {
      id: "already-filled-in",
      chapterId: "change",
      scene: {
        focus: ["zoo", "house", "rule", "page"],
        initial: {
          looks: {
            zoo: "sum",
            house: "empty",
            page: "gap",
            rules: "empty",
            slider: "empty",
            rule: "pad",
          },
        },
        beats: alreadyFilledIn(),
      },
    },
    {
      id: "a-slider-writes",
      chapterId: "change",
      scene: {
        focus: ["zoo", "rule", "slider", "page"],
        initial: {
          looks: {
            zoo: "small",
            house: "empty",
            page: "small",
            rules: "empty",
            slider: "small",
            rule: "size",
          },
        },
        beats: aSliderWrites(),
      },
    },
    {
      id: "a-board-with-rules",
      chapterId: "change",
      scene: {
        focus: ["zoo", "rules", "slider", "page"],
        initial: {
          looks: {
            zoo: "small",
            house: "empty",
            page: "small",
            rules: "empty",
            slider: "small",
            rule: "size",
          },
        },
        beats: aBoardWithRules(),
      },
    },
    {
      id: "what-it-cant-do",
      chapterId: "use",
      scene: {
        focus: ["zoo", "rule", "page"],
        initial: {
          looks: {
            zoo: "from",
            house: "empty",
            page: "small",
            rules: "empty",
            slider: "empty",
            rule: "media",
          },
        },
        beats: whatItCantDo(),
      },
    },
    {
      id: "does-it-fit",
      chapterId: "use",
      scene: {
        focus: ["zoo", "house", "rules", "slider", "rule", "page"],
        initial: {
          looks: {
            zoo: "blue",
            house: "empty",
            page: "blue",
            rules: "empty",
            slider: "small",
            rule: "reads",
          },
        },
        beats: doesItFit(),
      },
    },
  ],
  scenarios: [
    {
      id: "nonsense",
      branchesFromStepId: "nobody-wrote-it",
      steps: [
        {
          id: "twenty-pixels-of-blue",
          scene: {
            focus: ["zoo", "house", "rule", "page"],
            initial: {
              looks: {
                zoo: "blue",
                house: "orange",
                page: "house",
                rules: "empty",
                slider: "empty",
                rule: "fallback",
              },
            },
            beats: twentyPixelsOfBlue(),
          },
        },
        {
          id: "checked-first",
          scene: {
            focus: ["zoo", "house", "rules", "page"],
            initial: {
              looks: {
                zoo: "blue",
                house: "nonsense",
                page: "bare-house",
                rules: "empty",
                slider: "empty",
                rule: "fallback",
              },
            },
            beats: checkedFirst(),
          },
        },
      ],
    },
    {
      id: "all-look-up",
      branchesFromStepId: "a-slider-writes",
      steps: [
        {
          id: "everybody-looks-up",
          scene: {
            focus: ["zoo", "slider", "page"],
            initial: {
              looks: {
                zoo: "small",
                house: "empty",
                page: "quiet",
                rules: "empty",
                slider: "drag",
                rule: "size",
              },
            },
            beats: everybodyLooksUp(),
          },
        },
        {
          id: "write-it-close",
          scene: {
            focus: ["zoo", "house", "slider", "page"],
            initial: {
              looks: {
                zoo: "small",
                house: "empty",
                page: "crowd",
                rules: "empty",
                slider: "drag",
                rule: "size",
              },
            },
            beats: writeItClose(),
          },
        },
      ],
    },
  ],
};
