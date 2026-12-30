import type { LocaleText } from "../../types";
import { enSteps } from "./en-steps";

/**
 * Design Tokens module, English. SERVER ONLY.
 * Source: docs/modules/design-tokens.md (approved 2026-12-30).
 */
export const en: LocaleText = {
  chapters: {
    point: "Names that point",
    "good-names": "Good names, and more than colours",
    screens: "From the file to the screens",
  },
  scenarios: {
    "a-note-for-everything": {
      title: "A note for everything",
      summary: "If one note helps, do thirty help more? Kai can’t find the right name any more.",
    },
    "round-in-circles": {
      title: "Going round in circles",
      summary: "Two names point to each other, and all the colours are gone.",
    },
  },
  steps: enSteps,
  messages: {
    wish: "What Mia would like",
    "ask-note": "The button asks its note",
    "ask-brand": "A part asks for a purpose",
    "ask-gap": "How much space, please?",
    "to-brand": "The note points to brand",
    "to-extra": "The note points to extra",
    "to-action": "The note points to action",
    "to-the-pot": "The purpose points to a pot",
    "to-the-size": "The purpose points to a size",
    "which-name": "Names that all sound right",
    value: "The real value",
    "new-value": "The new value",
    "hover-value": "The value for “under the mouse”",
    size: "The real size",
    "the-file": "The token file",
    "bad-file": "A pot with the wrong thing in it",
    "circle-file": "Two names that point to each other",
    css: "For the website: CSS",
    android: "For the app: Kotlin",
    "css-orange": "The new line for the website",
    "android-orange": "The new line for the app",
    "css-blue": "Back to blue",
  },
  components: {
    designs: {
      name: "Mia’s designs",
      kind: "Design tool",
      beginner: {
        summary: "Here, Mia draws what the zoo should look like.",
        analogy:
          "Like a drawing of your dream room: nothing’s painted yet, but everybody can see it.",
        jobs: ["Shows what it should look like"],
      },
      advanced: {
        summary: "The design tool. It uses the same names as the code.",
        howItWorks:
          "Designs and code share one list of names. So a wish such as “brand turns orange” is clear to everybody, and nobody has to compare numbers.",
        responsibilities: ["Decides what the names should stand for"],
        inputs: ["Ideas, and the wishes of the zoo"],
        outputs: ["Wishes with a name, such as “brand: orange”"],
        technologies: ["Figma", "Penpot", "Sketch"],
        examples: ["orange buttons, please!"],
        advantages: ["You can try a colour before anybody builds it"],
        limitations: ["A picture alone doesn’t say why something is blue"],
      },
      talksTo: ["Purpose names"],
    },
    notes: {
      name: "Component names",
      kind: "Component tokens",
      beginner: {
        summary: "Little notes for single things. “I take the ball’s colour.”",
        analogy:
          "Like the note on Nila’s plate: “No cheese, please.” The other plates don’t need one.",
        jobs: ["Says what’s different about one part"],
      },
      advanced: {
        summary: "The third layer: names for one part, such as button-bg.",
        howItWorks:
          "They point to names with a purpose, and only the CSS of that part uses them. They’re for exceptions, and many systems do without them.",
        responsibilities: ["Keep the look of one part changeable, on its own"],
        inputs: ["A question from one part"],
        outputs: ["The purpose name to ask for"],
        technologies: ["CSS variables", "JSON", "Sass"],
        examples: ["button-bg points to extra"],
        advantages: ["You can change one part, and nothing else"],
        limitations: ["Each one has to be found, explained and looked after"],
      },
      talksTo: ["Purpose names", "Zoo website"],
    },
    names: {
      name: "Purpose names",
      kind: "Semantic tokens",
      beginner: {
        summary: "The list on the wall. It says which pot is for what.",
        analogy:
          "Like “Grandma” in the phone: the number can change, and you still press “Grandma”.",
        jobs: ["Says what each colour is for"],
      },
      advanced: {
        summary: "The second layer, also called semantic or functional tokens.",
        howItWorks:
          "Pages and parts ask for these names, and each name points to a raw value. If a decision changes, an arrow gets turned here, and everything that asks for the name follows.",
        responsibilities: ["Keep the reason for a value"],
        inputs: ["Decisions, such as “our main colour is blue”"],
        outputs: ["The raw value a name points to"],
        technologies: ["JSON", "CSS variables", "Tailwind CSS"],
        examples: ["brand points to blue-600"],
        advantages: ["One arrow changes every place with the same purpose"],
        limitations: ["Only helps if nobody takes values straight from the pots"],
      },
      talksTo: ["Raw values", "Component names", "Translation tool"],
    },
    raw: {
      name: "Raw values",
      kind: "Primitive tokens",
      beginner: {
        summary: "The ink pots on the shelf, each with a number.",
        analogy: "Like a box of crayons: all the colours are in there, but not what you’ll draw.",
        jobs: ["Keeps all the colours and sizes"],
      },
      advanced: {
        summary: "The first layer, also called primitive or base tokens: all the values there are.",
        howItWorks:
          "Colours, sizes and fonts get a name that says what they are, such as blue-600. They don’t say what they’re for. That’s the job of the purpose names.",
        responsibilities: ["Limit the choice to values that go together"],
        inputs: ["Colours, sizes and fonts that somebody has picked"],
        outputs: ["A value, such as #2563eb or 16px"],
        technologies: ["JSON", "Figma", "CSS colours"],
        examples: ["blue-600 is #2563eb"],
        advantages: ["Nobody has to choose between 13 and 14"],
        limitations: ["A change here hits every purpose that points to it"],
      },
      talksTo: ["Purpose names"],
    },
    translator: {
      name: "Translation tool",
      kind: "Build step",
      beginner: {
        summary: "It reads your list, and writes it down again in two languages.",
        analogy: "Like somebody who tells Grandpa’s story again, for the cousin from far away.",
        jobs: ["Translates the list", "Stops if something’s wrong"],
      },
      advanced: {
        summary: "A step in the build that turns the token file into code.",
        howItWorks:
          "It reads the token file, follows every alias, checks the values, and writes code for each platform. If something doesn’t fit, it stops, and nothing goes out.",
        responsibilities: ["Follow aliases", "Check types, missing names and circles"],
        inputs: ["The token file"],
        outputs: ["CSS for the website", "Code for the app"],
        technologies: ["Style Dictionary", "Terrazzo", "CI pipelines"],
        examples: ["16px turns into 16dp"],
        advantages: ["All platforms get the same decisions"],
        limitations: ["One more tool to set up and look after"],
      },
      talksTo: ["Purpose names", "Zoo website", "Zoo app"],
    },
    website: {
      name: "Zoo website",
      kind: "Website",
      beginner: {
        summary: "The page with the penguin in its pool.",
        analogy:
          "Like your picture on the fridge: everybody sees it, and nobody sees the ink pots.",
        jobs: ["Shows the penguin in the right colours"],
      },
      advanced: {
        summary: "Kai’s page. It only knows names, and gets the values as CSS variables.",
        howItWorks:
          "The browser looks up each name when it draws the page. If a name leads nowhere, it doesn’t complain. The colour is just missing. Through the lens, you can see the names.",
        responsibilities: ["Ask for names, and not for numbers"],
        inputs: ["CSS variables from the translation tool"],
        outputs: ["The page people see"],
        technologies: ["CSS", "React", "Next.js"],
        examples: ["The button asks for button-bg"],
        advantages: ["Gets a new colour without any change to the page"],
        limitations: ["The browser stays quiet when a name is missing"],
      },
      talksTo: ["Component names", "Purpose names", "Translation tool"],
    },
    app: {
      name: "Zoo app",
      kind: "Native app",
      beginner: {
        summary: "The same penguin, on the phone.",
        analogy: "Like the same picture book in another language: the story’s the same.",
        jobs: ["Shows the penguin on the phone"],
      },
      advanced: {
        summary: "A native app, written in another language than the website.",
        howItWorks:
          "It can’t use the website’s components, but it can use the same tokens. The translation tool writes them in the app’s language, with its own units.",
        responsibilities: ["Look like the same zoo"],
        inputs: ["Code from the translation tool"],
        outputs: ["The app people install"],
        technologies: ["Kotlin", "Swift", "React Native"],
        examples: ["A gap of 16dp"],
        advantages: ["Shares the decisions, without sharing the code"],
        limitations: ["People only see a change after an update"],
      },
      talksTo: ["Translation tool"],
    },
  },
  badges: {
    "both-same": "both are #2563eb",
    "orange-please": "orange buttons, please!",
    "replace-all": "replace all!",
    "orange-water": "orange water?!",
    "which-blue": "which blue was which?",
    "names-only": "names, no numbers!",
    "see-blue": "brand? take blue-600",
    "here-you-are": "#2563eb, here you are",
    "water-too": "water: also blue-600",
    "other-pot": "brand → orange-400",
    "water-stays": "the water stays blue ✓",
    "asks-brand": "button-bg asks brand",
    "brand-blue": "brand is blue",
    "my-note": "I’ll ask for extra now",
    "just-button": "just the button ✓",
    "no-note": "no note? then ask me",
    "blue-is-orange": "blue is orange now?!",
    "what-for": "kai-new? what for?",
    "say-what-for": "brand, extra, water ✓",
    "part-what-when": "which part, what, when",
    "bg-hover": "button-bg-hover",
    darker: "darker under the mouse ✓",
    thirteen: "13 here, 17 there",
    "three-sizes": "8, 16, 24: that’s all",
    gap: "gap is space-4",
    title: "title: font and size",
    "all-fits": "now it all fits ✓",
    "what-and-value": "what it is, its value",
    "look-there": "{ } means: look there",
    "my-job": "my job: main colour",
    "same-with-me": "same with me ✓",
    "is-big": "is big a colour?",
    "not-a-colour": "big isn’t a colour ✗",
    "now-it-fits": "now it fits ✓",
    "one-file": "one file in",
    "to-the-end": "brand, blue-600, done",
    px: "16px, thank you ✓",
    dp: "16dp for me ✓",
    "brand-orange": "brand is orange now",
    again: "once more, please",
    orange: "orange ✓",
    "me-too": "me too, next update ✓",
    "now-action": "extra is action now",
    nobody: "extra? nobody’s there",
    "my-colour": "where’s my colour? ✗",
    "points-on": "extra → action",
    "im-back": "I’m back ✓",
    leaves: "extra leaves in 3.0",
    "ask-action": "I ask for action now ✓",
    "for-everything": "one for everything!",
    thirty: "30 for one button",
    "which-one": "which one do I take?",
    "typed-it": "#2563eb, and done ✗",
    "who-needs": "who needs this one?",
    "same-out": "same as the list? out!",
    "just-ask": "just ask me",
    "one-left": "1 note left ✓",
    "found-it": "found it ✓",
    "two-arrows": "just two arrows",
    "back-and-forth": "brand? extra? brand?",
    "no-colour": "no colour at all ✗",
    "no-message": "and no message",
    "every-arrow": "I follow every arrow",
    "was-here": "brand? I was here! ✗",
    "keep-old": "I keep the old one ✓",
    "back-to-blue": "brand → blue-600 ✓",
    "all-end": "every arrow ends ✓",
  },
  glossary: {
    "design-token": {
      term: "Design token",
      definition: "A design decision with a name, such as “brand” for the zoo’s main colour.",
    },
    "hex-colour": {
      term: "Hex colour",
      definition: "A colour written as # and six characters: two each for red, green and blue.",
    },
    alias: {
      term: "Alias",
      definition: "A token that points to another token, and not to a value.",
    },
    "primitive-token": {
      term: "Primitive token",
      definition: "A token that says what a value is, such as “blue-600”, but not what it’s for.",
    },
    "semantic-token": {
      term: "Semantic token",
      definition: "A token that says what a value is for, such as “brand”.",
    },
    "component-token": {
      term: "Component token",
      definition: "A token for one part only, such as “button-bg”.",
    },
    contrast: {
      term: "Contrast",
      definition:
        "How far apart two colours are in brightness. With too little, text is hard to read.",
    },
    "naming-convention": {
      term: "Naming convention",
      definition: "A rule for how names are built, so that people can guess them.",
    },
    state: {
      term: "State",
      definition:
        "What’s going on with a part right now, such as “under the mouse” or “switched off”.",
    },
    "spacing-scale": {
      term: "Spacing scale",
      definition: "A few fixed sizes for gaps, instead of any number you like.",
    },
    "composite-token": {
      term: "Composite token",
      definition:
        "One token with several values that belong together, such as a font and its size.",
    },
    rem: {
      term: "rem",
      definition:
        "A size in CSS that grows with the page’s base font size. Often, 1rem is 16 pixels.",
    },
    json: {
      term: "JSON",
      definition: "A simple text format for data that nearly every program can read.",
    },
    "token-type": {
      term: "Token type",
      definition: "Says what kind of value a token has, such as a colour or a size.",
    },
    "translation-tool": {
      term: "Translation tool",
      definition: "A program that turns a token file into code for each platform.",
    },
    platform: {
      term: "Platform",
      definition: "What a program runs on, such as the web, Android or iOS.",
    },
    dp: {
      term: "dp",
      definition: "A unit for sizes on Android. It looks about the same size on every screen.",
    },
    "breaking-change": {
      term: "Breaking change",
      definition: "A change that stops old code from working. It needs a new big version.",
    },
    deprecated: {
      term: "Deprecated",
      definition: "It still works, but it’s going away. Better use something else.",
    },
    "circular-reference": {
      term: "Circular reference",
      definition: "Names that point to each other, so that you never get to a value.",
    },
    build: {
      term: "Build",
      definition: "The step that turns source files into what’s delivered.",
    },
  },
};
