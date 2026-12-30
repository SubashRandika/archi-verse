import type { Beat, BoardLayout, FlowKind } from "@/lib/scene-spec";
import { badge, lens, look, send, status, wait, work } from "../beats";
import type { LearningModule } from "../types";

const layout: BoardLayout = {
  view: "board",
  components: [
    {
      id: "device",
      kind: "mobile",
      drawing: "tablet",
      label: "Nila’s device",
      role: "Setting of the device",
      box: { x: 0, y: 60, width: 170, height: 150 },
    },
    {
      id: "choice",
      kind: "widget",
      drawing: "theme-menu",
      label: "Nila’s choice",
      role: "Saved in the browser",
      box: { x: 0, y: 350, width: 170, height: 150 },
    },
    {
      id: "day",
      kind: "document",
      drawing: "day-list",
      label: "Day list",
      role: "Values for the light theme",
      box: { x: 250, y: 0, width: 300, height: 130 },
    },
    {
      id: "script",
      kind: "gateway",
      drawing: "start-script",
      label: "Start script",
      role: "Runs before the page",
      box: { x: 300, y: 230, width: 200, height: 100 },
    },
    {
      id: "night",
      kind: "document",
      drawing: "night-list",
      label: "Night list",
      role: "Values for the dark theme",
      box: { x: 250, y: 430, width: 300, height: 130 },
    },
    {
      id: "website",
      kind: "client",
      drawing: "zoo-page",
      label: "Zoo website",
      role: "Website",
      box: { x: 650, y: 0, width: 310, height: 270 },
    },
    {
      id: "lions",
      kind: "client",
      drawing: "lions",
      label: "Second zoo",
      role: "Website",
      box: { x: 690, y: 370, width: 230, height: 190 },
    },
  ],
  connections: [
    {
      id: "device-script",
      from: "device",
      to: "script",
      via: [
        [215, 135],
        [215, 280],
      ],
    },
    {
      id: "choice-script",
      from: "choice",
      to: "script",
      via: [
        [215, 425],
        [215, 280],
      ],
    },
    {
      id: "script-website",
      from: "script",
      to: "website",
      via: [
        [592, 280],
        [592, 135],
      ],
    },
    { id: "website-day", from: "website", to: "day", via: [[805, 65]] },
    {
      id: "website-night",
      from: "website",
      to: "night",
      via: [
        [805, 235],
        [620, 235],
        [620, 495],
      ],
    },
    // Only drawn in the step that needs them.
    {
      id: "lions-day",
      from: "lions",
      to: "day",
      via: [
        [805, 440],
        [570, 440],
        [570, 65],
      ],
      hidden: true,
    },
    { id: "lions-night", from: "lions", to: "night", via: [[805, 495]], hidden: true },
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

function tooBright(): Beat[] {
  return [
    says("device", "its-night"),
    wait(1.2),
    hop("website-day", "ask-page"),
    back("website-day", "white"),
    warns("website", "so-bright"),
    wait(2.2),
    says("website", "flip"),
    work("website", 2),
    look("website", "inverted"),
    warns("website", "ghost-penguin"),
    wait(2.4),
    warns("website", "mustard-water"),
    wait(1.8),
  ];
}

function secondList(): Beat[] {
  return [
    lens([725, 110], 1.2),
    says("website", "only-names"),
    wait(0.8),
    lens([880, 150], 1),
    wait(1),
    lens(null),
    hop("website-day", "ask-page"),
    says("day", "page-white"),
    wait(0.8),
    back("website-day", "white"),
    wait(0.6),
    status("day", null),
    look("night", "first"),
    says("night", "same-names"),
    work("night", 1.6),
    wait(0.4),
    says("website", "one-mark"),
    wait(1.4),
    hop("website-night", "ask-page"),
    says("night", "page-dark"),
    wait(0.8),
    back("website-night", "dark-green"),
    look("website", "first"),
    says("website", "soft"),
    wait(1.8),
  ];
}

function notTurnedAround(): Beat[] {
  return [
    warns("website", "cant-read"),
    wait(2.2),
    warns("website", "wheres-penguin"),
    wait(2.4),
    warns("website", "no-shadow"),
    wait(1.8),
    look("night", "night"),
    says("night", "lighter-blue"),
    work("night", 1.8),
    wait(0.4),
    says("night", "lighter-card"),
    wait(0.8),
    hop("website-night", "ask-brand"),
    back("website-night", "light-blue"),
    look("website", "bright-parts"),
    says("website", "there-you-are"),
    wait(1.8),
  ];
}

function whoDecides(): Beat[] {
  return [
    look("device", "night"),
    says("device", "night-now"),
    wait(0.8),
    hop("device-script", "device-dark"),
    says("script", "night-then"),
    wait(0.4),
    hop("script-website", "mark-dark"),
    look("website", "bright-parts"),
    wait(1.4),
    look("choice", "device"),
    says("choice", "three-choices"),
    wait(2.2),
    look("choice", "light"),
    says("choice", "bright-please"),
    wait(0.8),
    hop("choice-script", "choice-light"),
    says("script", "choice-wins"),
    wait(0.6),
    hop("script-website", "mark-light"),
    look("website", "day"),
    says("website", "as-you-wish"),
    wait(1.8),
    look("choice", "device"),
    says("choice", "like-device"),
    wait(0.8),
    hop("choice-script", "choice-device"),
    status("script", null),
    hop("script-website", "mark-dark"),
    look("website", "bright-parts"),
    says("website", "night-again"),
    wait(1.8),
  ];
}

function whiteFlash(): Beat[] {
  return [
    says("script", "paint-first"),
    wait(1.2),
    hop("script-website", "no-mark"),
    look("website", "day"),
    warns("website", "white"),
    wait(2),
    hop("choice-script", "choice-dark"),
    says("script", "oh-dark"),
    wait(0.4),
    hop("script-website", "mark-dark"),
    look("website", "bright-parts"),
    says("website", "too-late"),
    wait(2),
    look("website", "empty"),
    status("website", null),
    look("script", "first"),
    says("script", "choose-first"),
    wait(1),
    hop("choice-script", "choice-dark"),
    work("script", 0.8),
    hop("script-website", "mark-dark"),
    look("website", "bright-parts"),
    says("website", "right-away"),
    wait(1.8),
  ];
}

function browsersOwnParts(): Beat[] {
  return [
    warns("website", "white-field"),
    wait(2.4),
    warns("website", "white-bar"),
    wait(2.4),
    warns("website", "nobody-told"),
    wait(2),
    says("night", "one-more-line"),
    work("night", 1.4),
    back("website-night", "browser-dark"),
    look("website", "night"),
    says("website", "dark-too"),
    wait(1.8),
  ];
}

function darkCorner(): Beat[] {
  return [
    says("website", "one-corner"),
    wait(1),
    hop("website-night", "ask-card"),
    back("website-night", "dark-card"),
    look("website", "corner-wrong"),
    wait(0.8),
    warns("website", "where-splash"),
    wait(1.8),
    lens([730, 180], 1.2),
    wait(1),
    hop("website-day", "ask-card-text"),
    says("day", "ask-text"),
    wait(2),
    says("day", "ink-here"),
    wait(1.2),
    back("website-day", "dark-ink"),
    wait(0.6),
    lens(null),
    look("night", "alias"),
    says("night", "ask-me"),
    work("night", 1.4),
    back("website-night", "light-ink"),
    look("website", "corner"),
    says("website", "splash"),
    wait(1.8),
  ];
}

function secondZoo(): Beat[] {
  return [
    look("lions", "weak"),
    says("lions", "new-here"),
    look("day", "weak-brand"),
    hop("lions-day", "ask-brand"),
    says("day", "bring-brand"),
    wait(1),
    back("lions-day", "orange"),
    warns("lions", "orange-on-white"),
    wait(1.8),
    look("day", "brands"),
    says("day", "darker"),
    work("day", 1),
    back("lions-day", "dark-orange"),
    look("lions", "day"),
    says("lions", "better"),
    wait(1.4),
    look("device", "night"),
    look("night", "brands"),
    says("night", "both-zoos"),
    wait(1),
    hop("website-night", "ask-page"),
    hop("lions-night", "ask-brand"),
    back("lions-night", "orange"),
    look("website", "night"),
    look("lions", "night"),
    says("lions", "at-night-too"),
    wait(1.2),
    says("website", "four"),
    wait(1.8),
  ];
}

function invisibleWords(): Beat[] {
  return [
    says("website", "all-readable"),
    wait(1.8),
    look("device", "night"),
    says("device", "its-night"),
    wait(1),
    hop("website-night", "ask-page"),
    back("website-night", "dark-green"),
    look("website", "forgotten"),
    warns("website", "when-open"),
    wait(2.2),
    lens([880, 90], 1.2),
    says("website", "a-number"),
    wait(2.2),
    fails("website", "dark-on-dark"),
    wait(1.8),
  ];
}

function findThemAll(): Beat[] {
  return [
    says("website", "read-every"),
    wait(1),
    hop("website-day", "ask-text"),
    says("day", "by-day"),
    wait(1),
    back("website-day", "dark-ink"),
    look("website", "forgotten"),
    hop("website-night", "ask-text"),
    fails("night", "by-night"),
    wait(2),
    says("website", "a-name"),
    work("website", 2),
    back("website-night", "light-ink"),
    look("website", "night"),
    says("website", "open"),
    wait(1.2),
    hop("website-day", "ask-text"),
    hop("website-night", "ask-text"),
    says("night", "both-checked"),
    wait(1.8),
  ];
}

function askedOnce(): Beat[] {
  return [
    says("device", "its-day"),
    wait(0.8),
    hop("device-script", "device-light"),
    says("script", "day-list"),
    wait(0.6),
    hop("script-website", "mark-light"),
    look("website", "day"),
    wait(2),
    look("device", "night"),
    says("device", "evening-now"),
    wait(2.2),
    warns("website", "still-bright"),
    wait(2.2),
    warns("script", "this-afternoon"),
    wait(1.8),
  ];
}

function tellMe(): Beat[] {
  return [
    says("script", "tell-me"),
    back("device-script", "listen", "request"),
    wait(1.6),
    look("device", "night"),
    says("device", "evening-now"),
    wait(0.8),
    hop("device-script", "it-changed"),
    says("script", "thanks"),
    wait(0.6),
    hop("script-website", "mark-dark"),
    look("website", "night"),
    says("website", "by-itself"),
    wait(1.8),
  ];
}

export const themingModule: LearningModule = {
  id: "theming",
  layout,
  chapters: [{ id: "lists" }, { id: "decides" }, { id: "more" }],
  steps: [
    // Parts stay empty until the story gets to them.
    {
      id: "too-bright",
      chapterId: "lists",
      scene: {
        focus: ["device", "day", "website"],
        initial: {
          looks: {
            choice: "empty",
            script: "empty",
            lions: "empty",
            device: "night",
            night: "empty",
          },
        },
        beats: tooBright(),
      },
    },
    {
      id: "second-list",
      chapterId: "lists",
      scene: {
        focus: ["day", "night", "website"],
        initial: {
          looks: {
            choice: "empty",
            script: "empty",
            lions: "empty",
            device: "night",
            night: "empty",
          },
        },
        beats: secondList(),
      },
    },
    {
      id: "not-turned-around",
      chapterId: "lists",
      scene: {
        focus: ["night", "website"],
        initial: {
          looks: {
            choice: "empty",
            script: "empty",
            lions: "empty",
            device: "night",
            night: "first",
            website: "first",
          },
        },
        beats: notTurnedAround(),
      },
    },
    {
      id: "who-decides",
      chapterId: "decides",
      scene: {
        focus: ["device", "choice", "script", "website"],
        initial: { looks: { lions: "empty", choice: "empty" } },
        beats: whoDecides(),
      },
    },
    {
      id: "white-flash",
      chapterId: "decides",
      scene: {
        focus: ["choice", "script", "website"],
        initial: {
          looks: {
            lions: "empty",
            device: "night",
            choice: "dark",
            script: "late",
            website: "empty",
          },
        },
        beats: whiteFlash(),
      },
    },
    {
      id: "browsers-own-parts",
      chapterId: "decides",
      scene: {
        focus: ["night", "website"],
        initial: {
          looks: { lions: "empty", device: "night", choice: "dark", website: "bright-parts" },
        },
        beats: browsersOwnParts(),
      },
    },
    {
      id: "dark-corner",
      chapterId: "more",
      scene: {
        focus: ["day", "night", "website"],
        initial: { looks: { lions: "empty", day: "alias" } },
        beats: darkCorner(),
      },
    },
    {
      id: "second-zoo",
      chapterId: "more",
      scene: {
        focus: ["day", "night", "website", "lions"],
        initial: { looks: { lions: "empty" } },
        beats: secondZoo(),
      },
    },
  ],
  scenarios: [
    {
      id: "forgotten-colour",
      branchesFromStepId: "second-list",
      steps: [
        {
          id: "invisible-words",
          scene: {
            focus: ["device", "night", "website"],
            initial: { looks: { choice: "empty", script: "empty", lions: "empty" } },
            beats: invisibleWords(),
          },
        },
        {
          id: "find-them-all",
          scene: {
            focus: ["day", "night", "website"],
            initial: {
              looks: { choice: "empty", script: "empty", lions: "empty", device: "night" },
            },
            beats: findThemAll(),
          },
        },
      ],
    },
    {
      id: "evening-comes",
      branchesFromStepId: "who-decides",
      steps: [
        {
          id: "asked-once",
          scene: {
            focus: ["device", "script", "website"],
            initial: { looks: { lions: "empty", website: "empty" } },
            beats: askedOnce(),
          },
        },
        {
          id: "tell-me",
          scene: {
            focus: ["device", "script", "website"],
            initial: { looks: { lions: "empty" } },
            beats: tellMe(),
          },
        },
      ],
    },
  ],
};
