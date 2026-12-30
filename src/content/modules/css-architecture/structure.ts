import type { Beat, BoardLayout } from "@/lib/scene-spec";
import { badge, lens, look, send, status, wait, work } from "../beats";
import type { LearningModule } from "../types";

const layout: BoardLayout = {
  view: "board",
  components: [
    // From the box that wins to the one that loses.
    {
      id: "helpers",
      kind: "document",
      drawing: "helper-rules",
      label: "Helper rules",
      role: "CSS",
      box: { x: 0, y: 0, width: 310, height: 62 },
    },
    {
      id: "parts",
      kind: "document",
      drawing: "part-rules",
      label: "Part rules",
      role: "CSS",
      box: { x: 0, y: 166, width: 310, height: 62 },
    },
    {
      id: "library",
      kind: "document",
      drawing: "library-rules",
      label: "Library rules",
      role: "CSS from a package",
      box: { x: 0, y: 332, width: 310, height: 62 },
    },
    {
      id: "base",
      kind: "document",
      drawing: "base-rules",
      label: "Base rules",
      role: "CSS",
      box: { x: 0, y: 498, width: 310, height: 62 },
    },
    {
      id: "browser",
      kind: "gateway",
      drawing: "verdict",
      label: "Browser",
      role: "Decides which rule wins",
      box: { x: 390, y: 180, width: 210, height: 200 },
    },
    {
      id: "penguins",
      kind: "client",
      drawing: "penguins-page",
      label: "Penguins page",
      role: "Website",
      box: { x: 660, y: 0, width: 300, height: 250 },
    },
    {
      id: "lions",
      kind: "client",
      drawing: "lions-page",
      label: "Lions page",
      role: "Website",
      box: { x: 695, y: 370, width: 230, height: 190 },
    },
  ],
  connections: [
    {
      id: "helpers-browser",
      from: "helpers",
      to: "browser",
      via: [
        [350, 31],
        [350, 280],
      ],
    },
    {
      id: "parts-browser",
      from: "parts",
      to: "browser",
      via: [
        [350, 197],
        [350, 280],
      ],
    },
    {
      id: "library-browser",
      from: "library",
      to: "browser",
      via: [
        [350, 363],
        [350, 280],
      ],
    },
    {
      id: "base-browser",
      from: "base",
      to: "browser",
      via: [
        [350, 529],
        [350, 280],
      ],
    },
    {
      id: "browser-penguins",
      from: "browser",
      to: "penguins",
      via: [
        [630, 280],
        [630, 125],
      ],
    },
    {
      id: "browser-lions",
      from: "browser",
      to: "lions",
      via: [
        [630, 280],
        [630, 465],
      ],
    },
  ],
};

const says = (id: string, label: string) => status(id, "info", badge(label));
const warns = (id: string, label: string) => status(id, "warning", badge(label));
const fails = (id: string, label: string) => status(id, "error", badge(label));

const HOP = 0.9;
/** A pile of rules tells the browser what it wants. */
const tells = (rules: string, message: string) =>
  send(`${rules}-browser`, "request", { message, duration: HOP });
/** The browser has decided. */
const paints = (page: string, message: string) =>
  send(`browser-${page}`, "response", { message, duration: HOP });

function bigSurprise(): Beat[] {
  return [
    says("penguins", "fish-day"),
    wait(1.6),
    look("base", "orange"),
    says("base", "orange-then"),
    work("base", 1.4),
    tells("base", "all-orange"),
    says("browser", "who-is-meant"),
    look("browser", "one-orange"),
    wait(1.4),
    paints("penguins", "paint-orange"),
    look("penguins", "orange"),
    says("penguins", "pretty"),
    wait(1.6),
    paints("lions", "paint-orange"),
    look("lions", "orange"),
    warns("lions", "why-me"),
    wait(1.8),
  ];
}

function moreExact(): Beat[] {
  return [
    look("parts", "exact"),
    says("parts", "only-penguins"),
    work("parts", 1.2),
    tells("parts", "penguins-orange"),
    tells("base", "all-blue"),
    says("browser", "two-fit"),
    wait(1.9),
    look("browser", "exact"),
    says("browser", "exact-wins"),
    wait(1),
    paints("penguins", "paint-orange"),
    look("penguins", "orange"),
    says("penguins", "orange-ok"),
    wait(0.8),
    says("lions", "still-blue"),
    wait(1.4),
    look("parts", "two"),
    says("parts", "teal-please"),
    work("parts", 1),
    tells("parts", "penguins-teal"),
    look("browser", "last"),
    says("browser", "last-wins"),
    wait(1.2),
    paints("penguins", "paint-teal"),
    look("penguins", "teal"),
    says("penguins", "teal-now"),
    wait(1.8),
  ];
}

function shouting(): Beat[] {
  return [
    look("helpers", "orange"),
    says("helpers", "quick-one"),
    work("helpers", 1),
    tells("helpers", "helper-orange"),
    look("browser", "quiet"),
    says("browser", "not-exact"),
    wait(2),
    look("helpers", "loud"),
    says("helpers", "loud-orange"),
    tells("helpers", "helper-loud"),
    look("browser", "loud"),
    says("browser", "shouting-wins"),
    wait(1.2),
    paints("penguins", "paint-orange"),
    look("penguins", "orange"),
    wait(1.4),
    look("parts", "loud"),
    says("parts", "loud-teal"),
    wait(0.6),
    tells("parts", "parts-loud"),
    look("browser", "both-loud"),
    says("browser", "both-shout"),
    wait(1.2),
    paints("penguins", "paint-teal"),
    look("penguins", "teal"),
    warns("penguins", "so-loud"),
    wait(1.8),
  ];
}

function ownNames(): Beat[] {
  return [
    look("helpers", "empty"),
    look("base", "loose"),
    look("parts", "loose"),
    says("parts", "one-name"),
    work("parts", 1.6),
    lens([850, 100], 1.2),
    says("penguins", "has-names"),
    wait(1.2),
    lens([770, 217], 1),
    wait(1.4),
    lens(null),
    tells("parts", "card-names"),
    look("browser", "names"),
    says("browser", "equal-names"),
    wait(1.4),
    paints("penguins", "paint-orange"),
    look("penguins", "orange"),
    says("penguins", "sale"),
    wait(1.2),
    paints("lions", "paint-blue"),
    look("lions", "blue"),
    says("lions", "no-sale"),
    wait(1.8),
  ];
}

function boxes(): Beat[] {
  return [
    tells("base", "base-exact"),
    look("browser", "base-wins"),
    says("browser", "base-more-exact"),
    wait(1.2),
    paints("penguins", "paint-blue"),
    look("penguins", "blue"),
    warns("penguins", "where-orange"),
    wait(2),
    look("base", "exact-boxed"),
    says("base", "box-1"),
    wait(1),
    look("library", "boxed"),
    wait(0.5),
    look("parts", "boxed"),
    says("parts", "box-3"),
    wait(1),
    look("helpers", "boxed"),
    says("helpers", "box-4"),
    wait(1.4),
    tells("parts", "in-parts"),
    tells("base", "in-base"),
    look("browser", "boxes"),
    says("browser", "which-box"),
    wait(2),
    says("browser", "then-exact"),
    wait(1.2),
    paints("penguins", "paint-orange"),
    look("penguins", "orange"),
    says("penguins", "orange-again"),
    wait(1.8),
  ];
}

function whichBox(): Beat[] {
  return [
    says("base", "for-tags"),
    work("base", 1.4),
    says("library", "from-others"),
    work("library", 1.4),
    says("parts", "for-pieces"),
    work("parts", 1.4),
    says("helpers", "one-job"),
    work("helpers", 1.4),
    wait(0.6),
    tells("parts", "in-parts"),
    tells("helpers", "wide"),
    look("browser", "helper"),
    says("browser", "nobody-shouts"),
    wait(1.2),
    paints("penguins", "paint-wide"),
    look("penguins", "wide"),
    says("penguins", "wide-here"),
    wait(1.8),
  ];
}

function atHome(): Beat[] {
  return [
    says("parts", "two-headers"),
    wait(1),
    tells("parts", "two-headers"),
    says("browser", "last-header"),
    wait(1),
    paints("lions", "paint-orange"),
    look("lions", "clash"),
    says("lions", "as-i-like"),
    wait(1),
    paints("penguins", "paint-orange"),
    look("penguins", "clash"),
    warns("penguins", "not-mine"),
    wait(2.2),
    look("parts", "fenced"),
    says("parts", "a-fence"),
    work("parts", 1.4),
    tells("parts", "scoped"),
    look("browser", "fenced"),
    says("browser", "whose-header"),
    wait(1.2),
    paints("penguins", "paint-blue"),
    look("penguins", "fenced"),
    look("lions", "fenced"),
    says("penguins", "blue-again"),
    wait(0.8),
    says("lions", "still-orange"),
    wait(1.8),
  ];
}

function oldPage(): Beat[] {
  return [
    warns("lions", "from-2015"),
    wait(1.8),
    look("base", "old"),
    says("base", "box-0"),
    work("base", 1.4),
    tells("base", "old-layer"),
    paints("lions", "paint-brown"),
    look("lions", "old"),
    says("lions", "same-as-ever"),
    wait(1.8),
    says("parts", "new-button"),
    tells("parts", "new-button"),
    look("base", "old-loud"),
    look("browser", "old-loud"),
    warns("browser", "old-shouts"),
    wait(2.2),
    look("base", "old"),
    says("base", "hush"),
    work("base", 1.2),
    tells("base", "old-layer"),
    look("browser", "old"),
    says("browser", "three-beats-zero"),
    wait(1),
    paints("lions", "paint-blue"),
    look("lions", "renewed"),
    says("lions", "first-new"),
    wait(1.2),
    look("base", "old-fewer"),
    says("base", "piece-by-piece"),
    wait(1.8),
  ];
}

function greyCalendar(): Beat[] {
  return [
    look("library", "loose"),
    says("library", "your-calendar"),
    wait(1.4),
    look("parts", "dates"),
    says("parts", "dates-orange"),
    work("parts", 1.2),
    tells("parts", "dates"),
    tells("library", "library-loose"),
    look("browser", "library"),
    says("browser", "loose-wins"),
    wait(1.6),
    paints("penguins", "paint-grey"),
    look("penguins", "calendar"),
    warns("penguins", "why-grey"),
    wait(2),
    fails("library", "no-box"),
    wait(1.8),
  ];
}

function boxForLibrary(): Beat[] {
  return [
    says("library", "into-box-2"),
    look("library", "boxed"),
    work("library", 1.6),
    tells("library", "library-layer"),
    tells("parts", "dates"),
    look("browser", "library-boxed"),
    says("browser", "three-beats-two"),
    wait(1.4),
    paints("penguins", "paint-orange"),
    look("penguins", "calendar-orange"),
    says("penguins", "fits-now"),
    wait(1.8),
  ];
}

function helpersFirst(): Beat[] {
  return [
    says("parts", "i-was-first"),
    tells("parts", "parts-file"),
    says("helpers", "i-was-second"),
    tells("helpers", "helpers-file"),
    says("browser", "later-stronger"),
    wait(1.4),
    paints("penguins", "paint-orange"),
    look("penguins", "orange"),
    says("penguins", "orange-ok"),
    wait(1.4),
    look("helpers", "reversed"),
    look("parts", "reversed"),
    says("helpers", "first-today"),
    tells("helpers", "helpers-file"),
    says("parts", "second-today"),
    tells("parts", "parts-file"),
    look("browser", "reversed"),
    says("browser", "parts-on-top"),
    wait(1.2),
    paints("lions", "paint-blue"),
    look("lions", "blue"),
    warns("lions", "not-orange"),
    wait(1.8),
  ];
}

function orderFirst(): Beat[] {
  return [
    says("browser", "tell-me-first"),
    wait(1.4),
    tells("base", "order"),
    look("helpers", "orange-boxed"),
    look("parts", "boxed"),
    says("browser", "four-is-four"),
    wait(1.4),
    says("helpers", "first-again"),
    tells("helpers", "helpers-file"),
    tells("parts", "parts-file"),
    look("browser", "in-order"),
    says("browser", "still-four"),
    wait(1.2),
    paints("lions", "paint-orange"),
    look("lions", "orange"),
    says("lions", "orange-ok"),
    wait(1.8),
  ];
}

export const cssArchitectureModule: LearningModule = {
  id: "css-architecture",
  layout,
  chapters: [{ id: "wins" }, { id: "calm" }, { id: "big" }],
  steps: [
    // Boxes stay empty until the story gets to them.
    {
      id: "big-surprise",
      chapterId: "wins",
      scene: {
        focus: ["base", "browser", "penguins", "lions"],
        initial: {
          looks: {
            helpers: "empty",
            library: "empty",
            parts: "empty",
            base: "blue",
            browser: "one",
            penguins: "blue",
          },
        },
        beats: bigSurprise(),
      },
    },
    {
      id: "more-exact",
      chapterId: "wins",
      scene: {
        focus: ["parts", "base", "browser", "penguins", "lions"],
        initial: {
          looks: {
            helpers: "empty",
            library: "empty",
            parts: "empty",
            base: "blue",
            browser: "one",
            penguins: "blue",
          },
        },
        beats: moreExact(),
      },
    },
    {
      id: "shouting",
      chapterId: "wins",
      scene: {
        focus: ["helpers", "parts", "browser", "penguins"],
        initial: {
          looks: {
            helpers: "empty",
            library: "empty",
            parts: "two",
            base: "blue",
            browser: "last",
            penguins: "teal",
          },
        },
        beats: shouting(),
      },
    },
    {
      id: "own-names",
      chapterId: "calm",
      scene: {
        focus: ["parts", "browser", "penguins", "lions"],
        initial: {
          looks: {
            library: "empty",
            parts: "loud",
            helpers: "loud",
            base: "blue",
            browser: "both-loud",
            penguins: "teal",
          },
        },
        beats: ownNames(),
      },
    },
    {
      id: "boxes",
      chapterId: "calm",
      scene: {
        focus: ["helpers", "parts", "base", "browser", "penguins"],
        initial: {
          looks: {
            helpers: "empty",
            library: "empty",
            parts: "loose",
            base: "exact",
            browser: "names",
          },
        },
        beats: boxes(),
      },
    },
    {
      id: "which-box",
      chapterId: "calm",
      scene: {
        focus: ["helpers", "parts", "library", "base", "browser", "penguins"],
        beats: whichBox(),
      },
    },
    {
      id: "at-home",
      chapterId: "big",
      scene: {
        focus: ["parts", "browser", "penguins", "lions"],
        initial: { looks: { parts: "clash", browser: "clash", penguins: "blue" } },
        beats: atHome(),
      },
    },
    {
      id: "old-page",
      chapterId: "big",
      scene: {
        focus: ["parts", "base", "browser", "penguins", "lions"],
        initial: { looks: { lions: "old", penguins: "blue", browser: "boxes" } },
        beats: oldPage(),
      },
    },
  ],
  scenarios: [
    {
      id: "library-wins",
      branchesFromStepId: "boxes",
      steps: [
        {
          id: "grey-calendar",
          scene: {
            focus: ["parts", "library", "browser", "penguins"],
            initial: { looks: { library: "empty" } },
            beats: greyCalendar(),
          },
        },
        {
          id: "box-for-library",
          scene: {
            focus: ["parts", "library", "browser", "penguins"],
            initial: {
              looks: { library: "loose", parts: "dates", browser: "library", penguins: "calendar" },
            },
            beats: boxForLibrary(),
          },
        },
      ],
    },
    {
      id: "another-order",
      branchesFromStepId: "which-box",
      steps: [
        {
          id: "helpers-first",
          scene: {
            focus: ["helpers", "parts", "browser", "penguins", "lions"],
            initial: { looks: { helpers: "orange-boxed", browser: "in-order" } },
            beats: helpersFirst(),
          },
        },
        {
          id: "order-first",
          scene: {
            focus: ["helpers", "parts", "base", "browser", "penguins", "lions"],
            initial: { looks: { helpers: "reversed", parts: "reversed", browser: "reversed" } },
            beats: orderFirst(),
          },
        },
      ],
    },
  ],
};
