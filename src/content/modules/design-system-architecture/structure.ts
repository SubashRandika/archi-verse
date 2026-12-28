import type { Beat, BoardLayout, FlowKind } from "@/lib/scene-spec";
import { badge, lens, look, send, status, wait, work } from "../beats";
import type { LearningModule } from "../types";

/**
 * Design System Architecture, "A box of stamps": board, steps and scenarios. The first lesson on a
 * 2D board (ADR-0013). Source: docs/modules/design-system-architecture.md (approved 2026-12-28).
 * The text lives in ./text (server only).
 */

const layout: BoardLayout = {
  view: "board",
  components: [
    {
      id: "designs",
      kind: "document",
      drawing: "sketch",
      label: "Mia’s designs",
      role: "Design",
      box: { x: 14, y: 10, width: 190, height: 130 },
    },
    {
      id: "tokens",
      kind: "bucket",
      drawing: "inks",
      label: "Design tokens",
      role: "Named design decisions",
      box: { x: 0, y: 200, width: 218, height: 230 },
      labelPlacement: "below",
    },
    {
      id: "library",
      kind: "service",
      drawing: "kit",
      label: "Component library",
      role: "Library",
      box: { x: 260, y: 105, width: 220, height: 270 },
    },
    {
      id: "samples",
      kind: "widget",
      drawing: "book",
      label: "Sample book",
      role: "Documentation",
      box: { x: 265, y: 440, width: 210, height: 116 },
      labelPlacement: "right",
    },
    {
      id: "registry",
      kind: "cache",
      drawing: "parcel",
      label: "Package registry",
      role: "Registry",
      box: { x: 522, y: 202, width: 120, height: 120 },
      labelPlacement: "right",
    },
    {
      id: "website",
      kind: "client",
      drawing: "page",
      label: "Zoo website",
      role: "Website",
      box: { x: 692, y: 10, width: 270, height: 205 },
    },
    {
      id: "app",
      kind: "mobile",
      drawing: "phone",
      label: "Zoo app",
      role: "App",
      box: { x: 705, y: 308, width: 130, height: 240 },
      labelPlacement: "below",
    },
  ],
  connections: [
    { id: "designs-tokens", from: "designs", to: "tokens" },
    { id: "tokens-library", from: "tokens", to: "library", via: [[370, 315]] },
    { id: "library-samples", from: "library", to: "samples" },
    { id: "library-registry", from: "library", to: "registry", via: [[370, 262]] },
    {
      id: "registry-website",
      from: "registry",
      to: "website",
      via: [[582, 112]],
    },
    {
      id: "registry-app",
      from: "registry",
      to: "app",
      via: [
        [582, 390],
        [770, 390],
      ],
    },
    // Only drawn in the step that needs them.
    {
      id: "designs-website",
      from: "designs",
      to: "website",
      via: [
        [150, 40],
        [760, 40],
      ],
      hidden: true,
    },
    {
      id: "designs-app",
      from: "designs",
      to: "app",
      via: [
        [150, 64],
        [239, 64],
        [239, 410],
        [740, 410],
      ],
      hidden: true,
    },
    {
      id: "website-samples",
      from: "website",
      to: "samples",
      via: [
        [900, 170],
        [900, 606],
        [370, 606],
      ],
      hidden: true,
    },
    {
      id: "website-library",
      from: "website",
      to: "library",
      via: [
        [760, 84],
        [520, 84],
        [520, 140],
        [450, 140],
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
/** Sets off together with what comes next. */
const alongside = (connection: string, message?: string, flow: FlowKind = "request") =>
  send(connection, flow, { message, duration: HOP, next: 0 });
/** An app asks the shelf for a parcel, and gets it. */
const collect = (app: "website" | "app", ask: string, parcel: string): Beat[] => [
  send(`registry-${app}`, "request", { back: true, message: ask, duration: HOP }),
  hop(`registry-${app}`, parcel, "response"),
];

// ----- Chapter 1: Everybody makes their own -------------------------------------------------------

function fourButtons(): Beat[] {
  return [
    says("designs", "one-button"),
    wait(1),
    alongside("designs-website", "drawing"),
    hop("designs-app", "drawing"),
    work("website", 0.6),
    says("website", "square-green"),
    wait(0.8),
    says("app", "purple"),
    wait(1.4),
    warns("designs", "not-mine"),
    wait(2.2),
    warns("designs", "4-repairs"),
    wait(1.8),
  ];
}

function oneBox(): Beat[] {
  return [
    work("library", 0.8),
    look("library", "blue"),
    says("library", "one-for-all"),
    wait(1.2),
    hop("library-registry", "new-1-0"),
    look("registry", "v1-0"),
    says("registry", "version-1"),
    wait(1),
    ...collect("website", "ask-1", "parcel-1-0"),
    look("website", "blue"),
    says("website", "take-it"),
    wait(0.8),
    ...collect("app", "ask-1", "parcel-1-0"),
    look("app", "blue"),
    says("app", "me-too"),
    wait(1),
    says("designs", "my-button"),
    wait(1.4),
    says("library", "1-repair"),
    wait(1.8),
  ];
}

// ----- Chapter 2: What's in the box ---------------------------------------------------------------

function namedColours(): Beat[] {
  return [
    warns("library", "in-3-places"),
    wait(2),
    look("tokens", "blue"),
    says("tokens", "call-it-brand"),
    wait(2.2),
    says("tokens", "on-brand"),
    wait(1.4),
    hop("tokens-library", "names"),
    work("library", 0.6),
    says("library", "asks-brand"),
    wait(1.4),
    says("designs", "same-names"),
    hop("designs-tokens", "names"),
    wait(1.4),
  ];
}

function smallParts(): Beat[] {
  return [
    says("website", "just-a-page"),
    wait(1.8),
    lens([758, 145], 1),
    says("website", "one-card"),
    wait(1.8),
    lens([857, 133], 1.2),
    says("website", "a-label-in-it"),
    wait(1.8),
    lens([868, 166], 1.2),
    says("website", "two-buttons-in-it"),
    wait(1.8),
    says("library", "all-from-here"),
    work("library", 1.4),
    wait(0.6),
  ];
}

function sampleBook(): Beat[] {
  return [
    warns("website", "label-yet"),
    wait(1.6),
    hop("website-samples", "look-up"),
    look("samples", "label"),
    says("samples", "page-2"),
    wait(2.2),
    says("samples", "use-it-for"),
    wait(1.4),
    hop("library-samples", "live-label"),
    says("library", "same-parts"),
    wait(1.4),
    send("website-samples", "response", { back: true, message: "label-code", duration: HOP }),
    look("website", "blue"),
    says("website", "found-it"),
    wait(1.8),
  ];
}

// ----- Chapter 3: Out to the apps -----------------------------------------------------------------

function intoAnApp(): Beat[] {
  return [
    work("library", 0.8),
    says("library", "packed-up"),
    hop("library-registry", "new-1-0"),
    look("registry", "v1-0"),
    says("registry", "never-changes"),
    wait(1.6),
    says("website", "please-1"),
    wait(0.6),
    ...collect("website", "ask-1", "parcel-1-0"),
    wait(0.4),
    says("website", "noted-down"),
    wait(1.4),
    ...collect("app", "ask-1", "parcel-1-0"),
    says("app", "only-two"),
    wait(1.8),
  ];
}

function oneChange(): Beat[] {
  return [
    wait(0.6),
    look("designs", "orange"),
    says("designs", "orange-please"),
    wait(1.2),
    hop("designs-tokens", "new-colour"),
    look("tokens", "orange"),
    says("tokens", "brand-is-orange"),
    wait(1),
    hop("tokens-library", "new-colour"),
    look("library", "orange"),
    says("library", "every-part-has-it"),
    wait(1),
    alongside("library-samples"),
    hop("library-registry", "new-1-1"),
    look("samples", "orange"),
    look("registry", "v1-1"),
    says("registry", "new-1-1"),
    wait(1.2),
    ...collect("website", "newer", "parcel-1-1"),
    look("website", "orange"),
    says("website", "updated"),
    warns("app", "still-old"),
    wait(2.2),
    ...collect("app", "newer", "parcel-1-1"),
    look("app", "orange"),
    says("app", "updated-too"),
    wait(1.4),
  ];
}

function somethingMissing(): Beat[] {
  return [
    warns("website", "no-clock"),
    wait(2.2),
    work("website", 0.8),
    look("website", "clock"),
    says("website", "our-tokens"),
    wait(1.6),
    warns("app", "need-one-too"),
    wait(1.8),
    hop("website-library", "clock-code"),
    work("library", 1),
    look("library", "clock"),
    says("library", "checked"),
    wait(1.2),
    alongside("library-samples", "live-clock"),
    hop("library-registry", "new-1-2"),
    look("samples", "clock"),
    says("samples", "page-4"),
    look("registry", "v1-2"),
    says("registry", "new-1-2"),
    wait(1.4),
    ...collect("app", "newer", "parcel-1-2"),
    look("app", "clock"),
    says("app", "got-clock"),
    wait(1.8),
  ];
}

// ----- Scenario: a button with 20 switches --------------------------------------------------------

function oneMoreSwitch(): Beat[] {
  return [
    says("app", "with-a-fish"),
    wait(1),
    says("website", "without-text"),
    wait(1),
    work("library", 0.8, { tone: "warning" }),
    look("library", "switches"),
    warns("library", "20-switches"),
    wait(1.6),
    alongside("library-samples"),
    wait(HOP),
    warns("samples", "which-work"),
    wait(1.8),
    fails("library", "a-million"),
    wait(1.8),
  ];
}

function smallPartsInstead(): Beat[] {
  return [
    work("library", 0.8),
    look("library", "variants"),
    says("library", "3-looks"),
    wait(2.2),
    says("library", "put-in"),
    wait(1.6),
    look("website", "variants"),
    says("website", "fish-and-feed"),
    wait(1.2),
    look("app", "variants"),
    says("app", "just-map"),
    wait(1.2),
    hop("library-samples", "live-looks"),
    look("samples", "variants"),
    says("samples", "one-page"),
    wait(1.8),
  ];
}

// ----- Scenario: two boxes at once ----------------------------------------------------------------

function twoVersions(): Beat[] {
  return [
    hop("library-registry", "new-2-0"),
    look("registry", "v2-0"),
    says("registry", "new-2-0"),
    wait(1.2),
    says("website", "2-for-page"),
    ...collect("website", "ask-2", "parcel-2-0"),
    wait(0.4),
    warns("website", "map-needs-1"),
    wait(0.6),
    ...collect("website", "ask-1", "parcel-1-0"),
    look("website", "mixed"),
    wait(0.4),
    fails("website", "two-looks"),
    wait(1.4),
    says("app", "staying"),
    wait(1.8),
  ];
}

function backToOne(): Beat[] {
  return [
    warns("library", "please-move"),
    hop("library-registry", "deprecate"),
    wait(1.8),
    says("library", "how-to"),
    wait(1.4),
    says("website", "new-map"),
    wait(0.6),
    ...collect("website", "ask-2", "parcel-2-0"),
    look("website", "v2"),
    wait(0.4),
    says("website", "one-box-again"),
    wait(1.2),
    says("app", "next-week"),
    wait(1.8),
  ];
}

const ALL = ["designs", "tokens", "library", "samples", "registry", "website", "app"];
const ORANGE = {
  designs: "orange",
  tokens: "orange",
  library: "orange",
  samples: "orange",
  registry: "v1-1",
  website: "orange",
  app: "orange",
} as const;

export const designSystemArchitectureModule: LearningModule = {
  id: "design-system-architecture",
  layout,
  chapters: [{ id: "own" }, { id: "in-the-box" }, { id: "out-to-the-apps" }],
  steps: [
    {
      id: "four-buttons",
      chapterId: "own",
      scene: {
        focus: ["designs", "website", "app"],
        initial: {
          looks: {
            tokens: "empty",
            library: "empty",
            samples: "empty",
            registry: "empty",
            website: "own",
            app: "own",
          },
        },
        beats: fourButtons(),
      },
    },
    {
      id: "one-box",
      chapterId: "own",
      scene: {
        focus: ["designs", "library", "registry", "website", "app"],
        initial: {
          looks: {
            tokens: "empty",
            library: "empty",
            samples: "empty",
            registry: "empty",
            website: "own",
            app: "own",
          },
        },
        beats: oneBox(),
      },
    },
    {
      id: "named-colours",
      chapterId: "in-the-box",
      scene: {
        focus: ["designs", "tokens", "library"],
        initial: { looks: { tokens: "empty", samples: "empty" } },
        beats: namedColours(),
      },
    },
    {
      id: "small-parts",
      chapterId: "in-the-box",
      scene: {
        focus: ["library", "website"],
        initial: { looks: { samples: "empty" } },
        beats: smallParts(),
      },
    },
    {
      id: "sample-book",
      chapterId: "in-the-box",
      scene: {
        focus: ["library", "samples", "website"],
        initial: { looks: { website: "plain" } },
        beats: sampleBook(),
      },
    },
    {
      id: "into-an-app",
      chapterId: "out-to-the-apps",
      scene: {
        focus: ["library", "registry", "website", "app"],
        initial: { looks: { registry: "empty" } },
        beats: intoAnApp(),
      },
    },
    {
      id: "one-change",
      chapterId: "out-to-the-apps",
      scene: { focus: ALL, beats: oneChange() },
    },
    {
      id: "something-missing",
      chapterId: "out-to-the-apps",
      scene: {
        focus: ["library", "samples", "registry", "website", "app"],
        initial: { looks: ORANGE },
        beats: somethingMissing(),
      },
    },
  ],
  scenarios: [
    {
      id: "20-switches",
      branchesFromStepId: "small-parts",
      steps: [
        {
          id: "one-more-switch",
          scene: { focus: ["library", "samples", "website", "app"], beats: oneMoreSwitch() },
        },
        {
          id: "small-parts-instead",
          scene: {
            focus: ["library", "samples", "website", "app"],
            initial: { looks: { library: "switches" } },
            beats: smallPartsInstead(),
          },
        },
      ],
    },
    {
      id: "two-boxes",
      branchesFromStepId: "into-an-app",
      steps: [
        {
          id: "two-versions",
          scene: {
            focus: ["library", "registry", "website", "app"],
            initial: { looks: { library: "v2" } },
            beats: twoVersions(),
          },
        },
        {
          id: "back-to-one",
          scene: {
            focus: ["library", "registry", "website", "app"],
            initial: { looks: { library: "v2", registry: "v2-0", website: "mixed" } },
            beats: backToOne(),
          },
        },
      ],
    },
  ],
};
