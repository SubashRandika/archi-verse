import type { Beat, BoardLayout } from "@/lib/scene-spec";
import { badge, lens, look, send, status, wait, work } from "../beats";
import type { LearningModule } from "../types";

const layout: BoardLayout = {
  view: "board",
  components: [
    // What people write, the printer with its sheet, and the same page on two screens.
    {
      id: "code",
      kind: "document",
      drawing: "sticker-code",
      label: "Page code",
      role: "Names the stickers",
      box: { x: 0, y: 0, width: 250, height: 130 },
    },
    {
      id: "part",
      kind: "document",
      drawing: "button-part",
      label: "Button part",
      role: "Keeps the list",
      box: { x: 0, y: 220, width: 250, height: 110 },
    },
    {
      id: "theme",
      kind: "database",
      drawing: "sticker-theme",
      label: "Theme",
      role: "Colours and steps",
      box: { x: 0, y: 435, width: 250, height: 110 },
    },
    {
      id: "printer",
      kind: "service",
      drawing: "printer",
      label: "Tailwind CSS",
      role: "Prints what’s used",
      box: { x: 345, y: 0, width: 270, height: 190 },
    },
    {
      id: "sheet",
      kind: "document",
      drawing: "sticker-sheet",
      label: "Finished CSS",
      role: "What the browser reads",
      box: { x: 345, y: 315, width: 270, height: 230 },
    },
    {
      id: "page",
      kind: "client",
      drawing: "sticker-page",
      label: "Zoo page",
      role: "On a computer",
      box: { x: 700, y: 0, width: 270, height: 230 },
    },
    {
      id: "phone",
      kind: "mobile",
      drawing: "sticker-phone",
      label: "Zoo on a phone",
      role: "The same page",
      box: { x: 770, y: 315, width: 130, height: 230 },
    },
  ],
  connections: [
    {
      id: "code-printer",
      from: "code",
      to: "printer",
      via: [
        [297, 65],
        [297, 95],
      ],
    },
    { id: "code-part", from: "code", to: "part" },
    {
      id: "part-printer",
      from: "part",
      to: "printer",
      via: [
        [297, 275],
        [297, 95],
      ],
    },
    {
      id: "theme-printer",
      from: "theme",
      to: "printer",
      via: [
        [297, 490],
        [297, 95],
      ],
    },
    { id: "printer-sheet", from: "printer", to: "sheet" },
    {
      id: "sheet-page",
      from: "sheet",
      to: "page",
      via: [
        [657, 430],
        [657, 115],
      ],
    },
    { id: "sheet-phone", from: "sheet", to: "phone" },
  ],
};

const says = (id: string, label: string) => status(id, "info", badge(label));
const warns = (id: string, label: string) => status(id, "warning", badge(label));
const fails = (id: string, label: string) => status(id, "error", badge(label));

const HOP = 0.9;
const along = (line: string, flow: "request" | "response") => (message: string) =>
  send(line, flow, { message, duration: HOP });
/** Tailwind reads the class names: in the page's code, or in a part that keeps them. */
const scans = along("code-printer", "request");
const uses = along("part-printer", "request");
/** A list of class names moves into the part. */
const keeps = along("code-part", "request");
/** Colours and steps of the theme. */
const lists = along("theme-printer", "request");
const prints = along("printer-sheet", "request");
/** The page loads the finished CSS, on a computer or on a phone. */
const loads = along("sheet-page", "response");
const sends = along("sheet-phone", "response");

function readyMade(): Beat[] {
  return [
    says("page", "so-grey"),
    wait(1.8),
    look("code", "three"),
    says("code", "three-names"),
    work("code", 1.2),
    scans("classes"),
    look("printer", "three"),
    says("printer", "have-those"),
    work("printer", 1.6),
    prints("rules-3"),
    look("sheet", "three"),
    says("sheet", "small-rules"),
    wait(0.7),
    loads("load-css"),
    look("page", "only-blue"),
    wait(0.7),
    look("page", "blue-round"),
    wait(0.7),
    look("page", "blue"),
    says("page", "dressed"),
    wait(1.9),
    lens([881, 185], 1),
    says("page", "three-classes"),
    wait(2.2),
    lens(null),
    says("code", "no-name"),
    wait(1.8),
  ];
}

function onlyUsed(): Beat[] {
  return [
    look("code", "ten"),
    says("code", "ten-buttons"),
    work("code", 1),
    scans("classes-10"),
    says("printer", "printed-already"),
    wait(1.2),
    loads("load-css"),
    look("page", "list"),
    says("sheet", "still-three"),
    wait(1.8),
    look("code", "and-orange"),
    says("code", "one-orange"),
    scans("class-orange"),
    look("printer", "four"),
    says("printer", "one-more"),
    work("printer", 1.2),
    prints("rule-orange"),
    look("sheet", "four"),
    says("sheet", "now-four"),
    wait(0.5),
    loads("load-css"),
    look("page", "list-orange"),
    says("page", "all-there"),
    wait(1),
    says("printer", "rest-stays"),
    wait(1.8),
  ];
}

function fromAList(): Beat[] {
  return [
    says("theme", "colours-steps"),
    wait(1.8),
    says("code", "four-steps"),
    wait(1.8),
    look("code", "brand"),
    says("code", "own-orange"),
    scans("class-brand"),
    look("printer", "waiting"),
    warns("printer", "never-heard"),
    wait(1.9),
    look("theme", "brand"),
    says("theme", "this-orange"),
    work("theme", 1),
    lists("theme-brand"),
    look("printer", "three"),
    says("printer", "now-i-can"),
    work("printer", 1),
    prints("rule-brand"),
    look("sheet", "brand"),
    wait(0.3),
    loads("load-css"),
    look("page", "brand"),
    says("page", "own-colour"),
    wait(1.2),
    says("theme", "change-here"),
    wait(1.8),
  ];
}

function underTheMouse(): Beat[] {
  return [
    look("code", "hover"),
    says("code", "blue-if-mouse"),
    work("code", 1),
    scans("class-hover"),
    look("printer", "four"),
    says("printer", "waits"),
    work("printer", 1),
    prints("rule-hover"),
    look("sheet", "hover"),
    says("sheet", "only-if"),
    wait(0.5),
    loads("load-css"),
    says("page", "nobody-here"),
    wait(1.9),
    look("page", "hover"),
    says("page", "a-mouse"),
    wait(2),
    look("page", "brand"),
    look("code", "dark"),
    says("code", "black-at-night"),
    scans("class-dark"),
    look("printer", "five"),
    prints("rule-dark"),
    look("sheet", "dark"),
    says("sheet", "only-dark"),
    loads("load-css"),
    look("page", "night"),
    says("page", "good-night"),
    wait(1.9),
  ];
}

function smallAndBig(): Beat[] {
  return [
    says("phone", "fits-me"),
    wait(1.8),
    warns("page", "too-wide"),
    wait(1.9),
    look("code", "from"),
    says("code", "from-768"),
    work("code", 1),
    scans("class-md"),
    look("printer", "five"),
    says("printer", "md-means"),
    work("printer", 1),
    prints("rule-md"),
    look("sheet", "from"),
    says("sheet", "one-rule-asks"),
    wait(0.6),
    loads("load-css"),
    look("page", "brand"),
    says("page", "much-better"),
    wait(0.6),
    sends("load-css"),
    says("phone", "i-stay"),
    wait(1.9),
  ];
}

function sameList(): Beat[] {
  return [
    warns("code", "same-list"),
    wait(2),
    keeps("list"),
    look("part", "blue"),
    says("part", "keep-it"),
    work("part", 1.2),
    look("code", "uses"),
    says("code", "just-button"),
    wait(1.8),
    look("part", "brand"),
    says("part", "orange-please"),
    work("part", 1),
    uses("list-brand"),
    says("printer", "brand-again"),
    work("printer", 0.8),
    prints("rule-brand"),
    look("sheet", "brand"),
    wait(0.3),
    loads("load-css"),
    look("page", "list-brand"),
    says("page", "all-ten"),
    wait(1.9),
  ];
}

function sameSpot(): Beat[] {
  return [
    look("code", "blue-last"),
    says("code", "blue-on-top"),
    work("code", 1),
    scans("both-blue-last"),
    wait(0.2),
    loads("load-css"),
    warns("page", "still-orange"),
    wait(1.9),
    look("code", "orange-last"),
    says("code", "other-way"),
    scans("both-orange-last"),
    loads("load-css"),
    warns("page", "orange-again"),
    wait(0.8),
    says("sheet", "lower-wins"),
    wait(2.2),
    look("code", "blue-last"),
    says("code", "blue-on-top"),
    keeps("both-blue-last"),
    look("part", "tidy"),
    says("part", "one-goes"),
    work("part", 1.4),
    uses("one-left"),
    look("printer", "three"),
    prints("rules-blue"),
    look("sheet", "three"),
    says("sheet", "orange-gone"),
    wait(0.2),
    loads("load-css"),
    look("page", "blue"),
    says("page", "blue-now"),
    wait(1.9),
  ];
}

function doesItFit(): Beat[] {
  return [
    says("code", "long-but-here"),
    wait(1.9),
    says("theme", "one-list"),
    wait(1.9),
    says("part", "need-parts"),
    wait(1.9),
    says("printer", "learn-names"),
    wait(1.9),
    says("sheet", "old-and-new"),
    wait(1.9),
    warns("sheet", "old-wins"),
    warns("page", "still-grey"),
    wait(2),
    look("sheet", "three"),
    says("sheet", "old-gone"),
    wait(0.5),
    loads("load-css"),
    look("page", "blue"),
    says("page", "blue-at-last"),
    wait(1.9),
  ];
}

function putTogether(): Beat[] {
  return [
    look("code", "pieces"),
    says("code", "i-build-it"),
    work("code", 1.4),
    scans("pieces"),
    says("printer", "no-such"),
    wait(1.8),
    says("sheet", "nothing-new"),
    wait(1),
    loads("load-css"),
    fails("page", "no-blue"),
    wait(1.9),
    says("printer", "nobody-asked"),
    wait(1.8),
  ];
}

function wholeNames(): Beat[] {
  return [
    look("code", "whole"),
    says("code", "whole-list"),
    work("code", 1.4),
    scans("table"),
    look("printer", "four"),
    says("printer", "can-read"),
    work("printer", 1.2),
    prints("rules-two"),
    look("sheet", "four"),
    says("sheet", "blue-orange"),
    wait(0.6),
    loads("load-css"),
    look("page", "blue"),
    says("page", "there-it-is"),
    wait(1.9),
  ];
}

function cutYourOwn(): Beat[] {
  return [
    says("code", "purple-party"),
    wait(1.8),
    says("theme", "no-purple"),
    wait(1.6),
    look("code", "cut"),
    says("code", "in-brackets"),
    work("code", 1.2),
    scans("class-cut"),
    look("printer", "cut"),
    says("printer", "cut-to-order"),
    work("printer", 1.4),
    prints("rule-cut"),
    look("sheet", "cut"),
    wait(0.4),
    loads("load-css"),
    look("page", "party"),
    says("page", "purple"),
    wait(1.9),
  ];
}

function threePurples(): Beat[] {
  return [
    warns("page", "which-purple"),
    wait(2),
    says("code", "typed-again"),
    wait(1.9),
    look("theme", "party"),
    says("theme", "call-it-party"),
    work("theme", 1.2),
    lists("theme-party"),
    look("code", "party"),
    scans("class-party"),
    look("printer", "three"),
    says("printer", "one-will-do"),
    work("printer", 1),
    prints("rule-party"),
    look("sheet", "party"),
    wait(0.3),
    loads("load-css"),
    look("page", "list-party"),
    says("page", "one-purple"),
    wait(1.9),
  ];
}

export const tailwindCssModule: LearningModule = {
  id: "tailwind-css",
  layout,
  chapters: [{ id: "stickers" }, { id: "waiting" }, { id: "living" }],
  steps: [
    {
      id: "ready-made",
      chapterId: "stickers",
      scene: {
        focus: ["code", "printer", "sheet", "page"],
        initial: {
          looks: {
            code: "none",
            part: "empty",
            theme: "basic",
            printer: "ready",
            sheet: "none",
            page: "bare",
            phone: "blank",
          },
        },
        beats: readyMade(),
      },
    },
    {
      id: "only-used",
      chapterId: "stickers",
      scene: {
        focus: ["code", "printer", "sheet", "page"],
        initial: {
          looks: {
            code: "three",
            part: "empty",
            theme: "basic",
            printer: "three",
            sheet: "three",
            page: "blue",
            phone: "blank",
          },
        },
        beats: onlyUsed(),
      },
    },
    {
      id: "from-a-list",
      chapterId: "stickers",
      scene: {
        focus: ["code", "theme", "printer", "sheet", "page"],
        initial: {
          looks: {
            code: "three",
            part: "empty",
            theme: "basic",
            printer: "three",
            sheet: "three",
            page: "blue",
            phone: "blank",
          },
        },
        beats: fromAList(),
      },
    },
    {
      id: "under-the-mouse",
      chapterId: "waiting",
      scene: {
        focus: ["code", "printer", "sheet", "page"],
        initial: {
          looks: {
            code: "brand",
            part: "empty",
            theme: "brand",
            printer: "three",
            sheet: "brand",
            page: "brand",
            phone: "blank",
          },
        },
        beats: underTheMouse(),
      },
    },
    {
      id: "small-and-big",
      chapterId: "waiting",
      scene: {
        focus: ["code", "printer", "sheet", "page", "phone"],
        initial: {
          looks: {
            code: "full",
            part: "empty",
            theme: "brand",
            printer: "four",
            sheet: "full",
            page: "full",
            phone: "full",
          },
        },
        beats: smallAndBig(),
      },
    },
    {
      id: "same-list",
      chapterId: "waiting",
      scene: {
        focus: ["code", "part", "printer", "sheet", "page"],
        initial: {
          looks: {
            code: "ten",
            part: "empty",
            theme: "brand",
            printer: "three",
            sheet: "three",
            page: "list",
            phone: "blank",
          },
        },
        beats: sameList(),
      },
    },
    {
      id: "same-spot",
      chapterId: "living",
      scene: {
        focus: ["code", "part", "printer", "sheet", "page"],
        initial: {
          looks: {
            code: "and-orange",
            part: "brand",
            theme: "basic",
            printer: "four",
            sheet: "four",
            page: "brand",
            phone: "blank",
          },
        },
        beats: sameSpot(),
      },
    },
    {
      id: "does-it-fit",
      chapterId: "living",
      scene: {
        focus: ["code", "part", "theme", "printer", "sheet", "page"],
        initial: {
          looks: {
            code: "three",
            part: "blue",
            theme: "basic",
            printer: "three",
            sheet: "mixed",
            page: "grey",
            phone: "blank",
          },
        },
        beats: doesItFit(),
      },
    },
  ],
  scenarios: [
    {
      id: "never-printed",
      branchesFromStepId: "only-used",
      steps: [
        {
          id: "put-together",
          scene: {
            focus: ["code", "printer", "sheet", "page"],
            initial: {
              looks: {
                code: "none",
                part: "empty",
                theme: "basic",
                printer: "none",
                sheet: "bare",
                page: "grey",
                phone: "blank",
              },
            },
            beats: putTogether(),
          },
        },
        {
          id: "whole-names",
          scene: {
            focus: ["code", "printer", "sheet", "page"],
            initial: {
              looks: {
                code: "pieces",
                part: "empty",
                theme: "basic",
                printer: "none",
                sheet: "bare",
                page: "grey",
                phone: "blank",
              },
            },
            beats: wholeNames(),
          },
        },
      ],
    },
    {
      id: "no-sticker",
      branchesFromStepId: "from-a-list",
      steps: [
        {
          id: "cut-your-own",
          scene: {
            focus: ["code", "theme", "printer", "sheet", "page"],
            initial: {
              looks: {
                code: "three",
                part: "empty",
                theme: "basic",
                printer: "three",
                sheet: "three",
                page: "blue",
                phone: "blank",
              },
            },
            beats: cutYourOwn(),
          },
        },
        {
          id: "three-purples",
          scene: {
            focus: ["code", "theme", "printer", "sheet", "page"],
            initial: {
              looks: {
                code: "cuts",
                part: "empty",
                theme: "basic",
                printer: "cut",
                sheet: "cuts",
                page: "list-cuts",
                phone: "blank",
              },
            },
            beats: threePurples(),
          },
        },
      ],
    },
  ],
};
