import type { LocaleText } from "../../types";
import { enSteps } from "./en-steps";

/**
 * Design System Architecture module, English. SERVER ONLY.
 * Source: docs/modules/design-system-architecture.md (approved 2026-12-28).
 */
export const en: LocaleText = {
  chapters: {
    own: "Everybody makes their own",
    "in-the-box": "What’s in the box",
    "out-to-the-apps": "Out to the apps",
  },
  scenarios: {
    "20-switches": {
      title: "A button with 20 switches",
      summary: "Everybody gets their wish, and in the end, nobody can test the button any more.",
    },
    "two-boxes": {
      title: "Two boxes at once",
      summary: "One page with two versions of the library: twice as heavy, and nothing matches.",
    },
  },
  steps: enSteps,
  messages: {
    drawing: "Mia’s drawing of the button",
    names: "Colours with names",
    "new-colour": "The zoo’s new colour",
    "new-1-0": "The first parcel for the shelf",
    "new-1-1": "A new parcel, in orange",
    "new-1-2": "A new parcel, with a clock",
    "new-2-0": "The next big version",
    deprecate: "A note on all the old parcels",
    "ask-1": "Any version from 1.0.0 on, but not 2.0.0",
    "ask-2": "Any version from 2.0.0 on, but not 3.0.0",
    newer: "Is there anything newer that fits?",
    "parcel-1-0": "The parcel with version 1.0.0",
    "parcel-1-1": "The parcel with version 1.1.0",
    "parcel-1-2": "The parcel with version 1.2.0",
    "parcel-2-0": "The parcel with version 2.0.0",
    "look-up": "Kai looks something up",
    "label-code": "The code to copy",
    "live-label": "The real label, not a photo",
    "live-clock": "The real clock, not a photo",
    "live-looks": "One button, three looks",
    "clock-code": "Kai’s clock, with a colour by its name",
  },
  components: {
    designs: {
      name: "Mia’s designs",
      kind: "Design",
      beginner: {
        summary: "The picture that shows how the cards for the party should look.",
        analogy: "Like the picture on the lid of a box of building bricks.",
        jobs: ["Shows how things should look"],
      },
      advanced: {
        summary:
          "The agreed look, before anybody writes code. It uses the same names as the tokens.",
        howItWorks:
          "The design tool knows the tokens by the same names as the code. So if Mia says “brand”, everybody knows which colour that is.",
        responsibilities: ["Decide how things look"],
        inputs: ["Ideas"],
        outputs: ["Colours, sizes and shapes"],
        technologies: ["Figma", "Penpot"],
        examples: ["orange, please!"],
        advantages: ["Quick to change"],
        limitations: ["A picture isn’t a finished button"],
      },
      talksTo: ["Design tokens"],
    },
    tokens: {
      name: "Design tokens",
      kind: "Named design decisions",
      beginner: {
        summary: "Pots of ink with names on them. “brand” is the party colour.",
        analogy: "Like the paint pots at nursery: you say “the red one”, not a number.",
        jobs: ["Gives every colour a name"],
      },
      advanced: {
        summary:
          "Design decisions with a name, kept in one place: colours, spacing, font sizes and corners.",
        howItWorks:
          "A part doesn’t ask for #ff8f45. It asks for color.brand, so one change reaches every part that uses the name.",
        responsibilities: ["Hold the values"],
        inputs: ["Decisions from the designs"],
        outputs: ["Names and values for the library"],
        technologies: ["JSON", "CSS variables", "Style Dictionary"],
        examples: ["brand is orange now"],
        advantages: ["One place to change"],
        limitations: ["Too many names are hard to remember"],
      },
      talksTo: ["Mia’s designs", "Component library"],
    },
    library: {
      name: "Component library",
      kind: "Library",
      beginner: {
        summary: "The box of stamps. A button, a label, and a card made of both.",
        analogy: "Like a box of stamps: everybody’s star looks the same.",
        jobs: ["Holds the parts for everybody"],
      },
      advanced: {
        summary: "Tested interface parts that take their colours from the tokens.",
        howItWorks:
          "Small parts are put together to make bigger ones: the card uses the label and the button. If the button changes, the card changes, too. No part knows anything about penguins, so they all fit everywhere.",
        responsibilities: ["Offer parts that work well"],
        inputs: ["Token names"],
        outputs: ["Parts for the apps"],
        technologies: ["React", "Web Components", "TypeScript"],
        examples: ["every part has it"],
        advantages: ["Built once, used often"],
        limitations: ["Somebody has to look after it"],
      },
      talksTo: ["Design tokens", "Sample book", "Package registry"],
    },
    samples: {
      name: "Sample book",
      kind: "Documentation",
      beginner: {
        summary:
          "A little book where every stamp has been pressed once, with a note about what it’s for.",
        analogy: "Like the sticker album that shows which stickers there are.",
        jobs: ["Shows what’s in the box"],
      },
      advanced: {
        summary: "The real parts with all their looks, and when to use them, and when not to.",
        howItWorks: "It’s made from the same parts as the apps, so it can’t show an old button.",
        responsibilities: ["Show and explain"],
        inputs: ["Parts from the library"],
        outputs: ["Examples"],
        technologies: ["Storybook", "A website of your own"],
        examples: ["a page for each part"],
        advantages: ["Easy to find things"],
        limitations: ["Has to be kept up to date"],
      },
      talksTo: ["Component library"],
    },
    registry: {
      name: "Package registry",
      kind: "Registry",
      beginner: {
        summary: "The shelf with the parcels. Each parcel has a number.",
        analogy: "Like the shelf at the post office, where you collect your parcel.",
        jobs: ["Keeps every version"],
      },
      advanced: {
        summary: "Keeps the published versions of the library.",
        howItWorks:
          "A version never changes once it’s there. Each app says which versions would be fine, and collects one that suits it.",
        responsibilities: ["Keep versions"],
        inputs: ["A new version of the library"],
        outputs: ["Versions for the apps"],
        technologies: ["npm", "GitHub Packages", "Verdaccio"],
        examples: ["version 1.1.0"],
        advantages: ["Every app updates when it’s ready"],
        limitations: ["Old versions stay in use for a long time"],
      },
      talksTo: ["Component library", "Zoo website", "Zoo app"],
    },
    website: {
      name: "Zoo website",
      kind: "Website",
      beginner: {
        summary: "Your picture, made with the stamps from the box.",
        analogy: "Like a birthday card you made yourself, with stamps that everybody has.",
        jobs: ["Shows the animals"],
      },
      advanced: {
        summary: "Kai’s website. It uses one version of the library.",
        howItWorks:
          "It’s built with one version of the library, and adds what only the zoo needs. Through the lens, you can see which parts it’s made of.",
        responsibilities: ["Use the parts"],
        inputs: ["Parts from the parcel"],
        outputs: ["Pages for the visitors"],
        technologies: ["React", "Next.js", "Vite"],
        examples: ["updated ✓"],
        advantages: ["No need to build a button"],
        limitations: ["Has to update to get what’s new"],
      },
      talksTo: ["Package registry"],
    },
    app: {
      name: "Zoo app",
      kind: "App",
      beginner: {
        summary: "Your friend’s picture, made with the same stamps.",
        analogy:
          "Like a friend with the same box of building bricks, who builds in their own time.",
        jobs: ["Shows the animals on a phone"],
      },
      advanced: {
        summary: "A second app with the same library, and its own pace.",
        howItWorks:
          "It can stay on an older version until its team has time to update. It’s a web app, so it can use the same parts. A native app could only share the tokens.",
        responsibilities: ["Use the parts"],
        inputs: ["Parts from the parcel"],
        outputs: ["Screens for the visitors"],
        technologies: ["React", "A web app that can be installed"],
        examples: ["still on 1.0.0"],
        advantages: ["Looks like the website, with no extra work"],
        limitations: ["May look different until it updates"],
      },
      talksTo: ["Package registry"],
    },
  },
  badges: {
    "one-button": "one blue button",
    "square-green": "square and green",
    purple: "purple, for us",
    "not-mine": "that’s not my button!",
    "4-repairs": "4 buttons, 4 repairs",
    "one-for-all": "one button for all",
    "version-1": "version 1.0.0",
    "take-it": "I’ll take it!",
    "me-too": "me, too!",
    "my-button": "that’s my button ✓",
    "1-repair": "4 buttons, 1 repair ✓",
    "in-3-places": "#2563eb in 3 places",
    "call-it-brand": "I’ll call it brand",
    "on-brand": "text on it: on-brand",
    "asks-brand": "button asks for brand ✓",
    "same-names": "same names here ✓",
    "just-a-page": "looks like one page",
    "one-card": "one card",
    "a-label-in-it": "with a label",
    "two-buttons-in-it": "and two buttons",
    "all-from-here": "they all live here",
    "label-yet": "is there a label yet?",
    "page-2": "page 2: the label",
    "use-it-for": "use it for what’s new",
    "same-parts": "same parts as the apps ✓",
    "found-it": "found it ✓",
    "packed-up": "packed up: 1.0.0",
    "never-changes": "1.0.0 never changes",
    "please-1": "^1.0.0, please",
    "noted-down": "noted down: 1.0.0 ✓",
    "only-two": "only button and label ✓",
    "orange-please": "orange, please!",
    "brand-is-orange": "brand is orange now",
    "every-part-has-it": "every part has it ✓",
    "new-1-1": "new version: 1.1.0",
    updated: "updated ✓",
    "still-old": "still on 1.0.0",
    "updated-too": "updated, too ✓",
    "no-clock": "no clock in the box!",
    "our-tokens": "made with our tokens ✓",
    "need-one-too": "we need one, too!",
    checked: "checked, and in ✓",
    "page-4": "page 4: the clock",
    "new-1-2": "new version: 1.2.0",
    "got-clock": "got the clock ✓",
    "with-a-fish": "with a fish, please",
    "without-text": "and one without text",
    "20-switches": "20 switches now",
    "which-work": "which ones work?",
    "a-million": "1,048,576 buttons ✗",
    "3-looks": "3 looks, no more",
    "put-in": "put in what you like ✓",
    "fish-and-feed": "a fish and Feed ✓",
    "just-map": "just Map, quiet look ✓",
    "one-page": "3 looks on one page ✓",
    "new-2-0": "new version: 2.0.0",
    "2-for-page": "2.0.0 for the page",
    "map-needs-1": "the map still needs 1.x",
    "two-looks": "two boxes, two looks ✗",
    staying: "I’m staying on 1.0.0",
    "please-move": "1.x: please move on",
    "how-to": "here’s how to change ✓",
    "new-map": "new map, wants 2.x ✓",
    "one-box-again": "one box again ✓",
    "next-week": "our turn next week",
  },
  glossary: {
    "design-system": {
      term: "Design system",
      definition:
        "Decisions, parts and explanations that several teams share, and the people who look after them.",
    },
    component: {
      term: "Component",
      definition: "A part of an interface that can be used again and again, such as a button.",
    },
    "component-library": {
      term: "Component library",
      definition: "The parts of a design system as code, ready for the apps.",
    },
    "interface-inventory": {
      term: "Interface inventory",
      definition:
        "A collection of everything there is, such as all the buttons of all the apps, next to each other.",
    },
    "design-token": {
      term: "Design token",
      definition: "A design decision with a name, such as “color.brand” for the zoo’s colour.",
    },
    "css-variable": {
      term: "CSS variable",
      definition:
        "A value with a name in CSS. If it changes, everything that uses the name changes, too.",
    },
    contrast: {
      term: "Contrast",
      definition:
        "How much brighter one colour is than the other. Text needs enough of it, or nobody can read it.",
    },
    composition: {
      term: "Composition",
      definition: "Making something big by putting small parts together.",
    },
    prop: {
      term: "Prop",
      definition: "A setting that a component gets from outside, such as its look.",
    },
    "sample-page": {
      term: "Sample page",
      definition: "A page that shows one part, live, and says when to use it.",
    },
    contribution: {
      term: "Contribution",
      definition: "Something that an app’s team gives to the design system, for everybody.",
    },
    package: {
      term: "Package",
      definition: "Code that’s packed up with a name and a version, so others can use it.",
    },
    "package-registry": {
      term: "Package registry",
      definition: "A place that keeps all the published versions of packages.",
    },
    "version-range": {
      term: "Version range",
      definition: "Says which versions are fine, such as ^1.0.0: from 1.0.0 on, but not 2.0.0.",
    },
    "lock-file": {
      term: "Lock file",
      definition:
        "Writes down exactly which versions were installed, so that everybody gets the same ones.",
    },
    "peer-dependency": {
      term: "Peer dependency",
      definition:
        "Something a package needs, but doesn’t bring along, because the app has it already.",
    },
    "breaking-change": {
      term: "Breaking change",
      definition: "A change that makes old code stop working. It needs a new big version.",
    },
    deprecation: {
      term: "Deprecation",
      definition: "A note that something still works, but is going away.",
    },
  },
};
