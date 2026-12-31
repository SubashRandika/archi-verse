import type { Beat, BoardLayout } from "@/lib/scene-spec";
import { badge, lens, look, send, status, wait, work } from "../beats";
import type { LearningModule } from "../types";

const layout: BoardLayout = {
  view: "board",
  components: [
    // The files, what the build tool makes of them, and the pages.
    {
      id: "penguins-css",
      kind: "document",
      drawing: "penguins-file",
      label: "Penguins CSS",
      role: "Module file",
      box: { x: 0, y: 0, width: 250, height: 100 },
    },
    {
      id: "lions-css",
      kind: "document",
      drawing: "lions-file",
      label: "Lions CSS",
      role: "Module file",
      box: { x: 0, y: 230, width: 250, height: 100 },
    },
    {
      id: "shared-css",
      kind: "document",
      drawing: "shared-file",
      label: "Shared CSS",
      role: "For both pages",
      box: { x: 0, y: 460, width: 250, height: 100 },
    },
    {
      id: "tool",
      kind: "gateway",
      drawing: "cloakroom",
      label: "Build tool",
      role: "Gives out numbers",
      box: { x: 345, y: 0, width: 270, height: 230 },
    },
    {
      id: "finished",
      kind: "document",
      drawing: "finished-css",
      label: "Finished CSS",
      role: "What the browser loads",
      box: { x: 345, y: 330, width: 270, height: 230 },
    },
    {
      id: "penguins",
      kind: "client",
      drawing: "fish-page",
      label: "Penguins page",
      role: "Website",
      box: { x: 700, y: 0, width: 270, height: 230 },
    },
    {
      id: "lions",
      kind: "client",
      drawing: "roar-page",
      label: "Lions page",
      role: "Website",
      box: { x: 700, y: 330, width: 270, height: 230 },
    },
  ],
  connections: [
    {
      id: "penguins-css-tool",
      from: "penguins-css",
      to: "tool",
      via: [
        [297, 50],
        [297, 115],
      ],
    },
    {
      id: "lions-css-tool",
      from: "lions-css",
      to: "tool",
      via: [
        [297, 280],
        [297, 115],
      ],
    },
    {
      id: "shared-css-tool",
      from: "shared-css",
      to: "tool",
      via: [
        [297, 510],
        [297, 115],
      ],
    },
    { id: "tool-finished", from: "tool", to: "finished" },
    {
      id: "finished-penguins",
      from: "finished",
      to: "penguins",
      via: [
        [672, 445],
        [672, 115],
      ],
    },
    { id: "finished-lions", from: "finished", to: "lions" },
    // Tickets, only while a page asks for one.
    { id: "tool-penguins", from: "tool", to: "penguins", hidden: true },
    {
      id: "tool-lions",
      from: "tool",
      to: "lions",
      via: [
        [643, 115],
        [643, 445],
      ],
      hidden: true,
    },
  ],
};

const says = (id: string, label: string) => status(id, "info", badge(label));
const warns = (id: string, label: string) => status(id, "warning", badge(label));
const fails = (id: string, label: string) => status(id, "error", badge(label));

const HOP = 0.9;
/** A file goes through the build tool. */
const tells = (file: string, message: string) =>
  send(`${file}-tool`, "request", { message, duration: HOP });
/** The build tool writes the CSS that the browser gets. */
const writes = (to: string, message: string) =>
  send(`tool-${to}`, "request", { message, duration: HOP });
/** A page's code asks what a name is called now, and gets a ticket. */
const asks = (page: string, message: string) =>
  send(`tool-${page}`, "request", { message, duration: HOP, back: true });
const answers = (page: string, message: string) =>
  send(`tool-${page}`, "response", { message, duration: HOP });
/** The browser loads the finished CSS for a page. */
const paints = (page: string, message: string) =>
  send(`finished-${page}`, "response", { message, duration: HOP });

function twoTitles(): Beat[] {
  return [
    says("penguins", "my-title"),
    wait(1.8),
    look("lions-css", "title"),
    says("lions-css", "title-orange"),
    work("lions-css", 1.2),
    tells("lions-css", "plain-orange"),
    look("tool", "open"),
    says("tool", "pass-on"),
    wait(1),
    writes("finished", "both-plain"),
    look("finished", "clash"),
    says("finished", "last-wins"),
    wait(1.6),
    paints("lions", "paint-orange"),
    look("lions", "orange"),
    says("lions", "pretty"),
    wait(1),
    paints("penguins", "paint-orange"),
    look("penguins", "orange"),
    warns("penguins", "where-blue"),
    wait(1.8),
  ];
}

function aNumber(): Beat[] {
  return [
    look("tool", "empty"),
    says("tool", "cloakroom"),
    work("tool", 1.8),
    says("penguins-css", "one-title"),
    tells("penguins-css", "local-blue"),
    look("tool", "first"),
    says("tool", "is-17"),
    wait(1.8),
    says("lions-css", "title-too"),
    tells("lions-css", "local-orange"),
    look("tool", "numbers"),
    says("tool", "is-42"),
    wait(1.6),
    writes("finished", "numbered"),
    look("finished", "numbers"),
    says("finished", "no-fight"),
    wait(1.6),
    paints("penguins", "numbered"),
    look("penguins", "plain"),
    paints("lions", "numbered"),
    look("lions", "plain"),
    warns("penguins", "who-am-i"),
    wait(1.8),
  ];
}

function theTicket(): Beat[] {
  return [
    says("penguins", "ask-title"),
    asks("penguins", "ask-penguins"),
    work("tool", 1),
    says("tool", "your-ticket"),
    answers("penguins", "ticket-17"),
    lens([775, 89], 1),
    says("penguins", "i-am-17"),
    wait(2.2),
    lens(null),
    paints("penguins", "paint-blue"),
    look("penguins", "blue"),
    says("penguins", "blue-again"),
    wait(1.4),
    says("lions", "mine-too"),
    asks("lions", "ask-lions"),
    says("tool", "ticket-42"),
    answers("lions", "ticket-42"),
    wait(0.4),
    paints("lions", "paint-orange"),
    look("lions", "orange"),
    says("lions", "still-orange"),
    wait(1.8),
  ];
}

function twoNumbers(): Beat[] {
  return [
    look("shared-css", "button"),
    says("shared-css", "for-all"),
    work("shared-css", 1.4),
    look("penguins-css", "sale"),
    says("penguins-css", "but-orange"),
    work("penguins-css", 1.2),
    tells("shared-css", "shared-button"),
    tells("penguins-css", "composes"),
    look("tool", "shared"),
    says("tool", "both-numbers"),
    wait(1.4),
    writes("finished", "shared-out"),
    look("finished", "shared"),
    asks("penguins", "ask-sale"),
    answers("penguins", "ticket-two"),
    paints("penguins", "paint-sale"),
    look("penguins", "sale"),
    lens([881, 195], 1),
    says("penguins", "two-names"),
    wait(2.4),
    lens(null),
    says("penguins", "round-orange"),
    wait(1),
    asks("lions", "ask-button"),
    answers("lions", "ticket-90"),
    paints("lions", "paint-round"),
    look("lions", "button"),
    says("lions", "round-blue"),
    wait(1.8),
  ];
}

function noNumber(): Beat[] {
  return [
    look("penguins-css", "tag"),
    says("penguins-css", "every-p"),
    work("penguins-css", 1.2),
    tells("penguins-css", "tag-rule"),
    look("tool", "tag"),
    says("tool", "not-a-name"),
    wait(1.4),
    writes("finished", "tag-out"),
    look("finished", "tag"),
    says("finished", "p-stays"),
    wait(1),
    paints("penguins", "paint-teal"),
    look("penguins", "teal-text"),
    says("penguins", "nice-green"),
    wait(1),
    paints("lions", "paint-teal"),
    look("lions", "teal-text"),
    warns("lions", "why-green"),
    wait(2.2),
    look("penguins-css", "text"),
    says("penguins-css", "call-it-text"),
    tells("penguins-css", "text-rule"),
    look("tool", "text"),
    says("tool", "is-19"),
    wait(0.9),
    writes("finished", "text-out"),
    look("finished", "text"),
    says("finished", "text-19"),
    wait(0.6),
    paints("lions", "paint-ink"),
    look("lions", "orange"),
    says("lions", "mine-again"),
    wait(1.8),
  ];
}

function fromOutside(): Beat[] {
  return [
    says("lions", "want-orange"),
    wait(2),
    look("shared-css", "setting"),
    says("shared-css", "you-choose"),
    work("shared-css", 1.4),
    tells("shared-css", "setting-use"),
    look("lions-css", "setting"),
    says("lions-css", "choose-orange"),
    work("lions-css", 1),
    tells("lions-css", "setting-set"),
    writes("finished", "setting-out"),
    look("finished", "setting"),
    says("finished", "asks-first"),
    wait(1.8),
    paints("lions", "paint-orange"),
    look("lions", "party"),
    says("lions", "as-i-like"),
    wait(1.2),
    says("penguins", "not-touched"),
    wait(1.8),
  ];
}

function inTheBrowser(): Beat[] {
  return [
    says("tool", "done-early"),
    work("tool", 1.6),
    writes("finished", "split"),
    look("finished", "pages"),
    says("finished", "own-file"),
    wait(1.8),
    paints("penguins", "file-penguins"),
    look("penguins", "sale"),
    says("penguins", "only-mine"),
    wait(1),
    paints("lions", "file-lions"),
    look("lions", "button"),
    says("lions", "me-too"),
    wait(1.6),
    warns("finished", "who-needs"),
    wait(1.8),
    says("tool", "might-need"),
    wait(1.9),
    look("penguins-css", "sale"),
    says("penguins-css", "out-it-goes"),
    work("penguins-css", 1),
    tells("penguins-css", "without-banner"),
    look("tool", "shared"),
    writes("finished", "split-clean"),
    look("finished", "clean"),
    says("finished", "one-less"),
    wait(1.8),
  ];
}

function movingIn(): Beat[] {
  return [
    says("shared-css", "old-file"),
    wait(1.6),
    says("tool", "old-no-numbers"),
    wait(1),
    look("lions-css", "title"),
    says("lions-css", "moving-in"),
    work("lions-css", 1.2),
    tells("lions-css", "local-orange"),
    look("tool", "half"),
    writes("finished", "half-out"),
    look("finished", "half"),
    asks("lions", "ask-lions"),
    answers("lions", "ticket-both"),
    paints("lions", "paint-orange"),
    look("lions", "half"),
    warns("lions", "still-wide"),
    wait(2.2),
    says("lions", "both-names"),
    wait(1.9),
    look("shared-css", "old-fewer"),
    says("shared-css", "title-gone"),
    work("shared-css", 1.2),
    tells("shared-css", "old-rest"),
    look("tool", "moved"),
    writes("finished", "moved-out"),
    look("finished", "moved"),
    paints("lions", "paint-orange"),
    look("lions", "orange"),
    says("lions", "all-mine"),
    wait(1),
    says("shared-css", "menu-next"),
    wait(1.8),
  ];
}

function oneLetter(): Beat[] {
  return [
    says("penguins", "ask-titel"),
    asks("penguins", "ask-titel"),
    work("tool", 1.2),
    says("tool", "not-here"),
    answers("penguins", "ticket-nothing"),
    paints("penguins", "numbered"),
    look("penguins", "plain"),
    warns("penguins", "no-ticket"),
    wait(2),
    fails("penguins", "no-class"),
    wait(1.8),
  ];
}

function nameList(): Beat[] {
  return [
    says("tool", "a-list"),
    work("tool", 1.4),
    answers("penguins", "types"),
    fails("penguins", "not-listed"),
    wait(2.2),
    says("penguins", "oh-title"),
    asks("penguins", "ask-penguins"),
    says("tool", "gladly"),
    answers("penguins", "ticket-17"),
    paints("penguins", "paint-blue"),
    look("penguins", "blue"),
    says("penguins", "blue-ok"),
    wait(1.8),
  ];
}

function copiedNumber(): Beat[] {
  return [
    look("lions-css", "copied"),
    says("lions-css", "line-for-17"),
    work("lions-css", 1.2),
    tells("lions-css", "copied"),
    look("tool", "copied"),
    writes("finished", "copied-out"),
    look("finished", "copied"),
    paints("penguins", "paint-line"),
    look("penguins", "lined"),
    says("penguins", "party-line"),
    wait(1.8),
    look("penguins-css", "teal"),
    says("penguins-css", "now-green"),
    work("penguins-css", 1.2),
    tells("penguins-css", "local-teal"),
    look("tool", "new-number"),
    says("tool", "is-23"),
    wait(1.4),
    writes("finished", "new-out"),
    look("finished", "new-number"),
    asks("penguins", "ask-penguins"),
    answers("penguins", "ticket-23"),
    paints("penguins", "paint-teal-title"),
    look("penguins", "teal"),
    warns("penguins", "where-line"),
    wait(1.8),
    fails("lions-css", "no-17"),
    wait(1.8),
  ];
}

function stableName(): Beat[] {
  return [
    says("penguins", "a-sign"),
    wait(2),
    look("lions-css", "hook"),
    says("lions-css", "by-sign"),
    work("lions-css", 1.2),
    tells("lions-css", "hook"),
    look("penguins-css", "title"),
    says("penguins-css", "blue-after-all"),
    tells("penguins-css", "local-blue"),
    look("tool", "hook"),
    says("tool", "is-31"),
    wait(1.4),
    writes("finished", "hook-out"),
    look("finished", "hook"),
    asks("penguins", "ask-penguins"),
    answers("penguins", "ticket-31"),
    paints("penguins", "paint-line"),
    look("penguins", "lined"),
    says("penguins", "line-stays"),
    wait(1.8),
  ];
}

export const cssModulesModule: LearningModule = {
  id: "css-modules",
  layout,
  chapters: [{ id: "names" }, { id: "daily" }, { id: "big" }],
  steps: [
    // The numbers are short, made-up ones; real names are in the advanced text.
    {
      id: "two-titles",
      chapterId: "names",
      scene: {
        focus: ["penguins-css", "lions-css", "tool", "finished", "penguins", "lions"],
        initial: {
          looks: {
            "penguins-css": "title",
            "lions-css": "empty",
            "shared-css": "empty",
            tool: "alone",
            finished: "title",
            penguins: "blue",
            lions: "plain",
          },
        },
        beats: twoTitles(),
      },
    },
    {
      id: "a-number",
      chapterId: "names",
      scene: {
        focus: ["penguins-css", "lions-css", "tool", "finished", "penguins", "lions"],
        initial: {
          looks: {
            "penguins-css": "title",
            "lions-css": "title",
            "shared-css": "empty",
            tool: "open",
            finished: "clash",
            penguins: "orange",
            lions: "orange",
          },
        },
        beats: aNumber(),
      },
    },
    {
      id: "the-ticket",
      chapterId: "names",
      scene: {
        focus: ["penguins-css", "lions-css", "tool", "finished", "penguins", "lions"],
        initial: {
          looks: {
            "penguins-css": "title",
            "lions-css": "title",
            "shared-css": "empty",
            tool: "numbers",
            finished: "numbers",
            penguins: "plain",
            lions: "plain",
          },
        },
        beats: theTicket(),
      },
    },
    {
      id: "two-numbers",
      chapterId: "daily",
      scene: {
        focus: ["penguins-css", "shared-css", "tool", "finished", "penguins", "lions"],
        initial: {
          looks: {
            "penguins-css": "title",
            "lions-css": "title",
            "shared-css": "empty",
            tool: "numbers",
            finished: "numbers",
            penguins: "blue",
            lions: "orange",
          },
        },
        beats: twoNumbers(),
      },
    },
    {
      id: "no-number",
      chapterId: "daily",
      scene: {
        focus: ["penguins-css", "tool", "finished", "penguins", "lions"],
        initial: {
          looks: {
            "penguins-css": "title",
            "lions-css": "title",
            "shared-css": "empty",
            tool: "numbers",
            finished: "numbers",
            penguins: "blue",
            lions: "orange",
          },
        },
        beats: noNumber(),
      },
    },
    {
      id: "from-outside",
      chapterId: "daily",
      scene: {
        focus: ["lions-css", "shared-css", "tool", "finished", "penguins", "lions"],
        initial: {
          looks: {
            "penguins-css": "sale",
            "lions-css": "title",
            "shared-css": "button",
            tool: "shared",
            finished: "shared",
            penguins: "sale",
            lions: "button",
          },
        },
        beats: fromOutside(),
      },
    },
    {
      id: "in-the-browser",
      chapterId: "big",
      scene: {
        focus: ["penguins-css", "tool", "finished", "penguins", "lions"],
        initial: {
          looks: {
            "penguins-css": "banner",
            "lions-css": "title",
            "shared-css": "button",
            tool: "banner",
            finished: "shared",
            penguins: "sale",
            lions: "button",
          },
        },
        beats: inTheBrowser(),
      },
    },
    {
      id: "moving-in",
      chapterId: "big",
      scene: {
        focus: ["lions-css", "shared-css", "tool", "finished", "lions"],
        initial: {
          looks: {
            "penguins-css": "title",
            "lions-css": "empty",
            "shared-css": "old",
            tool: "old",
            finished: "old",
            penguins: "blue",
            lions: "old",
          },
        },
        beats: movingIn(),
      },
    },
  ],
  scenarios: [
    {
      id: "ticket-for-nothing",
      branchesFromStepId: "the-ticket",
      steps: [
        {
          id: "one-letter",
          scene: {
            focus: ["penguins-css", "tool", "finished", "penguins"],
            initial: {
              looks: {
                "penguins-css": "title",
                "lions-css": "title",
                "shared-css": "empty",
                tool: "numbers",
                finished: "numbers",
                penguins: "blue",
                lions: "orange",
              },
            },
            beats: oneLetter(),
          },
        },
        {
          id: "name-list",
          scene: {
            focus: ["penguins-css", "tool", "finished", "penguins"],
            initial: {
              looks: {
                "penguins-css": "title",
                "lions-css": "title",
                "shared-css": "empty",
                tool: "numbers",
                finished: "numbers",
                penguins: "plain",
                lions: "orange",
              },
            },
            beats: nameList(),
          },
        },
      ],
    },
    {
      id: "copied-name",
      branchesFromStepId: "from-outside",
      steps: [
        {
          id: "copied-number",
          scene: {
            focus: ["penguins-css", "lions-css", "tool", "finished", "penguins"],
            initial: {
              looks: {
                "penguins-css": "title",
                "lions-css": "title",
                "shared-css": "empty",
                tool: "numbers",
                finished: "numbers",
                penguins: "blue",
                lions: "orange",
              },
            },
            beats: copiedNumber(),
          },
        },
        {
          id: "stable-name",
          scene: {
            focus: ["penguins-css", "lions-css", "tool", "finished", "penguins"],
            initial: {
              looks: {
                "penguins-css": "teal",
                "lions-css": "copied",
                "shared-css": "empty",
                tool: "new-number",
                finished: "new-number",
                penguins: "teal",
                lions: "orange",
              },
            },
            beats: stableName(),
          },
        },
      ],
    },
  ],
};
