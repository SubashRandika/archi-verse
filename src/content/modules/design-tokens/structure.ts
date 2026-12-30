import type { Beat, BoardLayout, FlowKind } from "@/lib/scene-spec";
import { badge, lens, look, send, status, wait, work } from "../beats";
import type { LearningModule } from "../types";

const layout: BoardLayout = {
  view: "board",
  components: [
    {
      id: "designs",
      kind: "client",
      drawing: "sketch",
      label: "Mia’s designs",
      role: "Design tool",
      box: { x: 0, y: 215, width: 190, height: 130 },
    },
    {
      id: "notes",
      kind: "widget",
      drawing: "notes",
      label: "Component names",
      role: "Layer 3: for one part",
      box: { x: 270, y: 0, width: 300, height: 130 },
    },
    {
      id: "names",
      kind: "document",
      drawing: "names",
      label: "Purpose names",
      role: "Layer 2: what it's for",
      box: { x: 270, y: 215, width: 300, height: 130 },
    },
    {
      id: "raw",
      kind: "cache",
      drawing: "pots",
      label: "Raw values",
      role: "Layer 1: what there is",
      box: { x: 270, y: 430, width: 300, height: 130 },
    },
    {
      id: "translator",
      kind: "gateway",
      drawing: "translator",
      label: "Translation tool",
      role: "Build step",
      box: { x: 625, y: 355, width: 160, height: 170 },
      labelPlacement: "below",
    },
    {
      id: "website",
      kind: "client",
      drawing: "pool",
      label: "Zoo website",
      role: "Website",
      box: { x: 700, y: 0, width: 270, height: 205 },
    },
    {
      id: "app",
      kind: "mobile",
      drawing: "pool-app",
      label: "Zoo app",
      role: "Native app",
      box: { x: 840, y: 320, width: 130, height: 240 },
    },
  ],
  connections: [
    { id: "designs-names", from: "designs", to: "names" },
    {
      id: "notes-names",
      from: "notes",
      to: "names",
      via: [
        [540, 65],
        [540, 280],
      ],
    },
    {
      id: "names-raw",
      from: "names",
      to: "raw",
      via: [
        [540, 280],
        [540, 495],
      ],
    },
    {
      id: "names-translator",
      from: "names",
      to: "translator",
      via: [
        [600, 280],
        [600, 440],
      ],
    },
    {
      id: "translator-website",
      from: "translator",
      to: "website",
      via: [
        [750, 440],
        [750, 102],
      ],
    },
    { id: "translator-app", from: "translator", to: "app" },
    // Only drawn in the step that needs them.
    {
      id: "designs-website",
      from: "designs",
      to: "website",
      via: [
        [95, 172],
        [835, 172],
      ],
      hidden: true,
    },
    { id: "website-notes", from: "website", to: "notes", via: [[835, 65]], hidden: true },
    {
      id: "website-names",
      from: "website",
      to: "names",
      via: [
        [635, 102],
        [635, 280],
      ],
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
const back = (connection: string, message?: string, flow: FlowKind = "response") =>
  send(connection, flow, { back: true, message, duration: HOP });

function twoBlues(): Beat[] {
  return [
    says("website", "both-same"),
    wait(2.2),
    look("designs", "orange"),
    says("designs", "orange-please"),
    wait(0.8),
    hop("designs-website", "wish"),
    wait(0.4),
    says("website", "replace-all"),
    work("website", 2),
    look("website", "flood"),
    warns("website", "orange-water"),
    wait(2.6),
    warns("website", "which-blue"),
    wait(1.8),
  ];
}

function followTheTrail(): Beat[] {
  return [
    lens([785, 160], 1.2),
    says("website", "names-only"),
    wait(1.2),
    lens([905, 160], 0.8),
    wait(1.2),
    hop("website-names", "ask-brand"),
    says("names", "see-blue"),
    wait(1.2),
    hop("names-raw", "to-the-pot"),
    says("raw", "here-you-are"),
    wait(1),
    back("names-raw", "value"),
    back("website-names", "value"),
    wait(0.4),
    says("names", "water-too"),
    wait(2.2),
    lens(null),
    look("names", "orange"),
    says("names", "other-pot"),
    work("names", 1),
    look("website", "orange"),
    says("website", "water-stays"),
    wait(1.8),
  ];
}

function aNote(): Beat[] {
  return [
    hop("website-notes", "ask-note"),
    says("notes", "asks-brand"),
    wait(1),
    hop("notes-names", "to-brand"),
    says("names", "brand-blue"),
    wait(0.6),
    back("notes-names", "value"),
    back("website-notes", "value"),
    wait(1),
    look("notes", "extra"),
    says("notes", "my-note"),
    work("notes", 1.4),
    back("website-notes", "new-value"),
    look("website", "button"),
    says("website", "just-button"),
    wait(1.4),
    lens([905, 160], 1.2),
    wait(1.4),
    says("names", "no-note"),
    wait(1.8),
  ];
}

function goodName(): Beat[] {
  return [
    warns("names", "blue-is-orange"),
    wait(2.4),
    warns("names", "what-for"),
    wait(2.4),
    look("names", "blue"),
    says("names", "say-what-for"),
    work("names", 1.4),
    wait(0.6),
    look("notes", "name-parts"),
    says("notes", "part-what-when"),
    wait(2.4),
    says("notes", "bg-hover"),
    wait(1),
    back("website-notes", "hover-value"),
    look("website", "hover"),
    says("website", "darker"),
    wait(1.8),
  ];
}

function moreThanColours(): Beat[] {
  return [
    warns("website", "thirteen"),
    wait(2.2),
    look("raw", "sizes"),
    says("raw", "three-sizes"),
    work("raw", 1.4),
    wait(0.4),
    look("names", "sizes"),
    says("names", "gap"),
    hop("names-raw", "to-the-size"),
    back("names-raw", "size"),
    wait(0.4),
    says("names", "title"),
    wait(2),
    hop("website-names", "ask-gap"),
    back("website-names", "size"),
    look("website", "blue"),
    says("website", "all-fits"),
    wait(1.8),
  ];
}

function inTheFile(): Beat[] {
  return [
    look("raw", "file"),
    says("raw", "what-and-value"),
    wait(2.4),
    look("names", "file"),
    says("names", "look-there"),
    hop("names-raw", "to-the-pot"),
    wait(1.4),
    says("names", "my-job"),
    wait(2.2),
    look("notes", "file"),
    says("notes", "same-with-me"),
    hop("notes-names", "to-brand"),
    wait(1.2),
    look("raw", "typo"),
    warns("raw", "is-big"),
    wait(1.8),
    hop("names-translator", "bad-file"),
    work("translator", 0.8, { tone: "error" }),
    look("translator", "stopped"),
    fails("translator", "not-a-colour"),
    wait(2.2),
    look("raw", "file"),
    status("raw", null),
    wait(0.6),
    hop("names-translator", "the-file"),
    work("translator", 0.8),
    look("translator", "ready"),
    says("translator", "now-it-fits"),
    wait(1.8),
  ];
}

function twoLanguages(): Beat[] {
  return [
    hop("names-translator", "the-file"),
    says("translator", "one-file"),
    work("translator", 1.8),
    says("translator", "to-the-end"),
    work("translator", 1.8),
    hop("translator-website", "css"),
    says("website", "px"),
    wait(0.8),
    hop("translator-app", "android"),
    says("app", "dp"),
    wait(1.8),
    look("names", "orange"),
    says("names", "brand-orange"),
    wait(1),
    hop("names-translator", "the-file"),
    says("translator", "again"),
    work("translator", 1.2),
    hop("translator-website", "css-orange"),
    look("website", "orange"),
    says("website", "orange"),
    wait(0.8),
    hop("translator-app", "android-orange"),
    look("app", "orange"),
    says("app", "me-too"),
    wait(1.8),
  ];
}

function aPromise(): Beat[] {
  return [
    look("names", "renamed"),
    says("names", "now-action"),
    wait(1.8),
    hop("notes-names", "to-extra"),
    warns("notes", "nobody"),
    wait(1.2),
    look("website", "lost"),
    fails("website", "my-colour"),
    wait(2),
    look("names", "both-names"),
    says("names", "points-on"),
    work("names", 1),
    status("notes", null),
    back("notes-names", "new-value"),
    back("website-notes", "new-value"),
    look("website", "button"),
    says("website", "im-back"),
    wait(1.4),
    says("names", "leaves"),
    wait(1.8),
    look("notes", "action"),
    says("notes", "ask-action"),
    hop("notes-names", "to-action"),
    wait(1.8),
  ];
}

function thirtyNotes(): Beat[] {
  return [
    look("notes", "many"),
    says("notes", "for-everything"),
    wait(2.4),
    warns("notes", "thirty"),
    wait(1.8),
    hop("website-notes", "which-name"),
    warns("website", "which-one"),
    wait(2.4),
    fails("website", "typed-it"),
    wait(1.8),
  ];
}

function onlyWhereDifferent(): Beat[] {
  return [
    says("notes", "who-needs"),
    work("notes", 1.2),
    hop("notes-names", "to-brand"),
    says("notes", "same-out"),
    work("notes", 1.4),
    look("notes", "extra"),
    says("names", "just-ask"),
    wait(1.6),
    says("notes", "one-left"),
    wait(1.4),
    hop("website-notes", "ask-note"),
    back("website-notes", "new-value"),
    says("website", "found-it"),
    wait(1.8),
  ];
}

function roundAndRound(): Beat[] {
  return [
    says("names", "two-arrows"),
    wait(1.8),
    look("names", "circle"),
    warns("names", "back-and-forth"),
    work("names", 1.8, { tone: "warning" }),
    hop("website-names", "ask-brand"),
    wait(0.8),
    look("website", "bare"),
    fails("website", "no-colour"),
    wait(2.4),
    warns("website", "no-message"),
    wait(1.8),
  ];
}

function checkAtTheDoor(): Beat[] {
  return [
    hop("names-translator", "circle-file"),
    says("translator", "every-arrow"),
    work("translator", 2),
    look("translator", "stopped"),
    fails("translator", "was-here"),
    wait(1.8),
    says("website", "keep-old"),
    wait(1.6),
    look("names", "blue"),
    says("names", "back-to-blue"),
    wait(1),
    hop("names-translator", "the-file"),
    work("translator", 1),
    look("translator", "ready"),
    says("translator", "all-end"),
    hop("translator-website", "css-blue"),
    wait(1.8),
  ];
}

export const designTokensModule: LearningModule = {
  id: "design-tokens",
  layout,
  chapters: [{ id: "point" }, { id: "good-names" }, { id: "screens" }],
  steps: [
    // The layers stay empty until the story gets to them.
    {
      id: "two-blues",
      chapterId: "point",
      scene: {
        focus: ["designs", "website"],
        initial: { looks: { notes: "empty", names: "empty", raw: "empty" } },
        beats: twoBlues(),
      },
    },
    {
      id: "follow-the-trail",
      chapterId: "point",
      scene: {
        focus: ["names", "raw", "website"],
        initial: { looks: { notes: "empty" } },
        beats: followTheTrail(),
      },
    },
    {
      id: "a-note",
      chapterId: "point",
      scene: { focus: ["notes", "names", "website"], beats: aNote() },
    },
    {
      id: "good-name",
      chapterId: "good-names",
      scene: {
        focus: ["notes", "names", "website"],
        initial: { looks: { names: "bad-names", notes: "extra", website: "button" } },
        beats: goodName(),
      },
    },
    {
      id: "more-than-colours",
      chapterId: "good-names",
      scene: {
        focus: ["names", "raw", "website"],
        initial: { looks: { website: "messy" } },
        beats: moreThanColours(),
      },
    },
    {
      id: "in-the-file",
      chapterId: "screens",
      scene: { focus: ["notes", "names", "raw", "translator"], beats: inTheFile() },
    },
    {
      id: "two-languages",
      chapterId: "screens",
      scene: { focus: ["names", "translator", "website", "app"], beats: twoLanguages() },
    },
    {
      id: "a-promise",
      chapterId: "screens",
      scene: {
        focus: ["notes", "names", "website"],
        initial: { looks: { notes: "extra", website: "button" } },
        beats: aPromise(),
      },
    },
  ],
  scenarios: [
    {
      id: "a-note-for-everything",
      branchesFromStepId: "a-note",
      steps: [
        {
          id: "thirty-notes",
          scene: {
            focus: ["notes", "website"],
            initial: { looks: { notes: "extra", website: "button" } },
            beats: thirtyNotes(),
          },
        },
        {
          id: "only-where-different",
          scene: {
            focus: ["notes", "names", "website"],
            initial: { looks: { notes: "many", website: "button" } },
            beats: onlyWhereDifferent(),
          },
        },
      ],
    },
    {
      id: "round-in-circles",
      branchesFromStepId: "in-the-file",
      steps: [
        { id: "round-and-round", scene: { focus: ["names", "website"], beats: roundAndRound() } },
        {
          id: "check-at-the-door",
          scene: {
            focus: ["names", "translator", "website"],
            initial: { looks: { names: "circle" } },
            beats: checkAtTheDoor(),
          },
        },
      ],
    },
  ],
};
