import type { LocaleText } from "../../types";
import { enSteps } from "./en-steps";

/**
 * CSS Variables module, English. SERVER ONLY.
 * Source: docs/modules/css-variables.md (approved 2027-01-02).
 */
export const en: LocaleText = {
  chapters: { ask: "Who do you ask?", change: "Boards that change", use: "Using them well" },
  scenarios: {
    nonsense: {
      title: "Nonsense on the board",
      summary:
        "Somebody writes a size where a colour should be. The sign is left with no colour at all.",
    },
    "all-look-up": {
      title: "The whole zoo looks up",
      summary: "A slider is meant for one sign. But 10,000 have to check, again and again.",
    },
  },
  steps: enSteps,
  messages: {
    "ask-sign": "A sign asks for its colour",
    "say-blue": "The answer: blue",
    "say-orange": "The answer: orange",
    "rule-reads": "The rule for the signs",
    "rule-fallback": "The rule, with a plan B",
    "ask-gap": "A sign asks for its gap",
    "say-gap": "The sum, with the 4 filled in",
    "say-gap-10": "The sum, with the 10 filled in",
    "write-24": "The slider writes 24 pixels",
    "write-32": "The slider writes 32 pixels",
    "say-24": "The new size: 24 pixels",
    "say-32": "The new size: 32 pixels",
    "read-size": "The slider reads the board",
    "register-size": "A rule: the size is a length",
    "register-sign": "A rule: the sign is a colour",
    "rule-media": "A media query that asks the board",
    "rule-glued": "A number with the unit stuck on",
    "rule-times": "A number, times one pixel",
    "say-nonsense": "The answer: 20 pixels",
    "write-many": "The slider writes, again and again",
    "say-many": "A new size, again and again",
    "write-near": "The slider writes close to the sign",
  },
  components: {
    zoo: {
      name: "Zoo board",
      kind: "For the whole zoo",
      beginner: {
        summary: "The big board at the entrance. What’s on it counts for the whole zoo.",
        analogy: "Like the board in the kitchen: everybody in the family can read it.",
        jobs: ["Says which colour the signs have", "Answers everybody who has no board closer by"],
      },
      advanced: {
        summary:
          "The variables on :root. Every element inherits them, unless there’s a value closer by.",
        howItWorks:
          "An element without a value of its own takes the one from the element around it, and so on, up to :root. When a value has var() in it, that’s filled in right here, before it’s passed on. That’s what step 4 is about.",
        responsibilities: [
          "Keep the values for the whole page",
          "Pass them on to everything inside",
        ],
        inputs: ["Values from the CSS file", "Values from a program"],
        outputs: ["Values for the signs"],
        technologies: ["CSS custom properties", ":root"],
        examples: ["--sign: blue"],
        advantages: ["One line changes the whole page"],
        limitations: ["A change that comes again and again makes everybody check"],
      },
      talksTo: ["Zoo page", "Penguin house board"],
    },
    house: {
      name: "Penguin house board",
      kind: "Only in there",
      beginner: {
        summary: "A small board on the penguins’ house. It only counts in there.",
        analogy: "Like bedtime at Grandma’s: in her house, her rules count.",
        jobs: ["Has its own colour for the penguins", "Passes a question on when it has no answer"],
      },
      advanced: {
        summary:
          "The same variables with other values, on an element further in. They count for that element, and for everything inside it.",
        howItWorks:
          "It only needs the values that are different. For all the others, the value from further out counts. Signs outside the house don’t see this board.",
        responsibilities: ["Keep what’s different in here"],
        inputs: ["Values from the CSS file", "Values from a program"],
        outputs: ["Values for the signs in the house"],
        technologies: ["CSS custom properties", "Inheritance"],
        examples: [".house { --sign: orange }"],
        advantages: ["One place can look different, and the rules stay the same"],
        limitations: ["A sum from further out doesn’t notice the new number in here"],
      },
      talksTo: ["Zoo page", "Zoo board"],
    },
    page: {
      name: "Zoo page",
      kind: "The signs that ask",
      beginner: {
        summary: "The page with the signs. Each one looks at the nearest board.",
        analogy: "Like children who first ask at home, and only then next door.",
        jobs: ["Shows the signs", "Asks the nearest board"],
      },
      advanced: {
        summary:
          "The elements of the page. Which box is inside which decides where a value comes from.",
        howItWorks:
          "Through the lens in step 2, you can see the boxes: the page, the penguin house and the sign in it. Where something is on the screen doesn’t matter.",
        responsibilities: ["Show the signs with their look"],
        inputs: ["The rule for the signs", "Values from the nearest board"],
        outputs: ["What visitors see"],
        technologies: ["HTML", "CSS"],
        examples: ['<section class="house">'],
        advantages: ["Can change its look while it’s open"],
        limitations: ["Doesn’t say anything when a value is wrong"],
      },
      talksTo: ["Zoo board", "Penguin house board"],
    },
    rules: {
      name: "Board rules",
      kind: "What may be on a board",
      beginner: {
        summary: "A note that says what may be written on a board.",
        analogy: "Like a form that says “cm” next to the box for your height.",
        jobs: ["Says what kind of thing a value is", "Keeps nonsense away"],
      },
      advanced: {
        summary:
          "An @property rule. It gives a variable a type and a first value, and says whether it’s inherited.",
        howItWorks:
          "Without it, a value is only a row of characters. With a type, the browser can check a value, work it out, and glide from one to the next.",
        responsibilities: ["Give the type", "Give the first value", "Say whether it’s inherited"],
        inputs: ["A decision by the people who build the page"],
        outputs: ["Checked values"],
        technologies: ["@property", "CSS.registerProperty()"],
        examples: ['syntax: "<length>"'],
        advantages: ["Nonsense doesn’t count any more", "Values can change smoothly"],
        limitations: ["Older browsers skip it", "A fallback in var() isn’t used any more"],
      },
      talksTo: ["Zoo board"],
    },
    slider: {
      name: "Slider",
      kind: "Writes on a board",
      beginner: {
        summary: "You push it, and it writes a new number on a board.",
        analogy: "Like the knob on the radio: you turn it, and everybody hears it.",
        jobs: ["Writes a new size on a board", "Can read what’s on it"],
      },
      advanced: {
        summary:
          "A little JavaScript that sets a variable while the page is open, and can read it back.",
        howItWorks:
          "It calls setProperty on the element with the board. The rules in the CSS file stay as they are. Which element it chooses decides how many others have to check.",
        responsibilities: ["Set a value", "Read a value"],
        inputs: ["What somebody does with the mouse or a finger"],
        outputs: ["A new value on a board"],
        technologies: ["setProperty()", "getComputedStyle()", "React’s style"],
        examples: ['setProperty("--size", "24px")'],
        advantages: ["The look stays in the CSS"],
        limitations: ["Nobody checks what it writes"],
      },
      talksTo: ["Zoo board", "Penguin house board"],
    },
    rule: {
      name: "Sign rule",
      kind: "Where to look",
      beginner: {
        summary: "The sentence for all signs: “Look at the board!”",
        analogy:
          "Like “wear what fits the weather”: the sentence stays the same, and the weather changes.",
        jobs: ["Tells the signs where to look", "Can have a plan B"],
      },
      advanced: {
        summary: "A normal CSS rule with var(). It names a variable, and can give a fallback.",
        howItWorks:
          "The browser only fills in the value when it knows which element it’s for. So one rule can give every sign another colour. If the value doesn’t fit then, the whole line is lost for that sign.",
        responsibilities: ["Name the variable", "Give a fallback", "Do the sum, if there is one"],
        inputs: ["Values from the boards"],
        outputs: ["The look of the signs"],
        technologies: ["var()", "calc()"],
        examples: ["background: var(--sign, gray)"],
        advantages: ["Stays the same when the colours change"],
        limitations: [
          "You can’t see the colour in the rule itself",
          "Doesn’t work in the condition of a media query",
        ],
      },
      talksTo: ["Zoo page"],
    },
  },
  badges: {
    "which-colour": "which colour am I?",
    "is-blue": "--sign is blue",
    "look-there": "look at the board",
    "all-blue": "blue, all of us ✓",
    "today-orange": "today, it’s orange",
    "all-orange": "one line, all orange ✓",
    "no-change": "I didn’t change at all",
    "orange-here": "orange in here, please",
    "who-is-nearest": "who’s nearest?",
    "house-first": "our own house first ✓",
    "box-in-box": "a box inside a box",
    "ask-me": "out here, ask me",
    "blue-outside": "still blue out here ✓",
    "only-here": "I only count in here",
    "never-heard": "--sign? never heard",
    "take-grey": "if not, take grey",
    "grey-will-do": "grey will do ✓",
    "capital-s": "here: --Sign is blue",
    "not-the-same": "Sign isn’t sign",
    "stay-grey": "then I’ll stay grey",
    "small-s": "a small s, got it",
    "found-blue": "there it is: blue ✓",
    "two-steps": "one gap is two steps",
    "our-steps": "our steps are 10",
    "then-20": "so my gap is 20 now?",
    "ask-further": "gap? ask further out",
    "filled-in": "I’ve put in my 4",
    "still-8": "still 8?!",
    "do-it-here": "then the sum goes here",
    roomy: "20, nice and roomy ✓",
    "too-small": "too small for me",
    "i-write": "I’ll write 24 up there",
    "got-24": "24px, all right",
    bigger: "that’s bigger",
    "nothing-new": "nothing new for me ✓",
    "got-32": "and now 32px",
    "can-read": "now I can read it ✓",
    "what-now": "what does it say now?",
    "plain-text": "32px, as plain text",
    "from-16": "from 16 to 32, please",
    hop: "hop! that was sudden",
    "a-length": "--size is a length",
    "good-to-know": "a length? good to know",
    "once-more": "once more, please",
    smoothly: "nice and smooth ✓",
    "in-between": "I know what’s in between",
    "from-768": "--from is 768px",
    "bigger-from": "bigger from --from on?",
    "nothing-happens": "nothing happens here",
    "nobody-asked": "nobody asked me",
    "just-20": "--size is 20",
    "and-then-px": "20, and then px",
    "not-20px": "20 px isn’t 20px",
    "times-1px": "then 20 times 1px",
    "a-real-size": "now that’s a size ✓",
    "what-changes": "I’m for what changes",
    "in-one-place": "or differs in one place",
    "while-open": "even while it’s open",
    "catch-nonsense": "I catch the nonsense",
    "fixed-stays": "fixed things stay fixed",
    "one-page": "one page, many looks ✓",
    oops: "--sign is 20px. oops!",
    "no-colour": "that’s no colour! ✗",
    "an-answer": "an answer? then no grey",
    "i-have-blue": "nobody asks for my blue",
    "a-colour": "--sign must be a colour",
    "doesnt-count": "20px? doesn’t count",
    "take-mine": "then take my blue",
    "blue-not-bare": "blue, and not bare ✓",
    "for-one-sign": "it’s just for one sign",
    "i-tell-all": "then I tell everybody",
    "we-all-look": "10,000 of us look up!",
    stutter: "so I’m stuttering",
    "close-by": "I’ll write it close by",
    "just-for-us": "just for us in here",
    "only-one": "only one looks up ✓",
    "quiet-at-last": "nice and quiet up here",
    "smooth-again": "no more stutter ✓",
  },
  glossary: {
    "build-time": {
      term: "Build time",
      definition:
        "The moment when your code is turned into the finished website, before anybody visits it.",
    },
    cascade: {
      term: "Cascade",
      definition: "How the browser decides which rule wins when several want the same thing.",
    },
    "computed-value": {
      term: "Computed value",
      definition:
        "What’s left of a value once the browser has filled everything in for one element. That’s what gets passed on.",
    },
    "css-variable": {
      term: "CSS variable",
      definition:
        "A value with a name, such as --sign. Rules read it with var(). It’s also called a custom property.",
    },
    "custom-property-api": {
      term: "Custom property API",
      definition:
        "The JavaScript functions that write and read CSS variables, such as setProperty and getPropertyValue.",
    },
    "design-token": {
      term: "Design token",
      definition: "A design decision with a name, such as the brand colour.",
    },
    "fallback-value": {
      term: "Fallback value",
      definition: "The value after the comma in var(). It’s used when the variable has no value.",
    },
    frame: {
      term: "Frame",
      definition:
        "One of the many still pictures that make up a movement on the screen. Often, there are 60 a second.",
    },
    inheritance: {
      term: "Inheritance",
      definition:
        "An element takes over a value from the element around it, if it has none of its own.",
    },
    "inline-style": {
      term: "Inline style",
      definition: "CSS that’s written right on one element, in its style attribute.",
    },
    "media-query": {
      term: "Media query",
      definition:
        "A question in CSS, such as: is the screen wide enough? The rules inside only count if the answer is yes.",
    },
    "registered-custom-property": {
      term: "Registered custom property",
      definition: "A CSS variable with a type and a first value, made with @property.",
    },
    "root-element": {
      term: "Root element",
      definition: "The outermost element of a page. In CSS, it’s called :root.",
    },
    theme: {
      term: "Theme",
      definition:
        "A set of colours and other values that gives the whole page its look, such as light or dark.",
    },
    transition: {
      term: "Transition",
      definition:
        "A change from one value to the next that takes a little time, instead of happening at once.",
    },
  },
};
