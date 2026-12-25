import type { LocaleText } from "../../types";
import { enSteps } from "./en-steps";

/**
 * Error Boundaries module, English. SERVER ONLY.
 * Source: docs/modules/error-boundaries.md (approved 2026-12-25).
 */
export const en: LocaleText = {
  chapters: {
    "the-net": "The net",
    "what-it-misses": "What it misses",
    "back-up": "Back on the trapeze",
  },
  scenarios: {
    "try-again-and-again": {
      title: "Try again, and again",
      summary: "The failed answer was kept, so another try never asks the server.",
    },
    "error-came-along": {
      title: "The error that came along",
      summary: "Kai opens another product, and the old error is still there.",
    },
  },
  steps: enSteps,
  messages: {
    fell: "An error, on its way up",
    words: "A few plain words",
    drawn: "Here’s what to show",
    open: "Start again, from the beginning",
    "open-teapot": "Show me the teapot",
    "press-buy": "Buy the kettle",
    again: "Try again",
    "get-reviews": "What do people think of the kettle?",
    "get-more": "Some more reviews, please",
    "get-teapot": "What do people think of the teapot?",
    "ok-reviews": "4.6 stars, and the reviews",
    "ok-teapot": "4.8 stars, and the reviews",
    "no-name": "A review without a name",
    unavailable: "Out of order right now",
    "first-page": "The page, drawn on the server",
    grey: "A grey shape, in place of the reviews",
    report: "Something broke, and here’s where",
  },
  components: {
    page: {
      name: "Kai’s page",
      kind: "Web page",
      beginner: {
        summary: "The ring, as the audience sees it.",
        analogy: "Like a circus that can go on without one of its acts.",
        jobs: ["Shows the kettle", "Holds all the boxes and nets"],
      },
      advanced: {
        summary:
          "The kettle’s page in Kai’s browser. React removes all of it when an error gets to the top without being caught.",
        howItWorks:
          "The page is a tree of components. An error goes up the tree, from the part that broke towards the page, until a net catches it.",
        responsibilities: ["Keep what the user typed outside the nets"],
        inputs: ["What the boxes and nets draw"],
        outputs: ["What Kai sees"],
        technologies: ["React"],
        examples: ["kettle ✓, reviews ✗", "all white ✗"],
        advantages: ["With nets, one broken part doesn’t end the show"],
        limitations: ["Without a net, one broken part takes everything with it"],
      },
      talksTo: ["Page net"],
    },
    "page-net": {
      name: "Page net",
      kind: "Error boundary",
      beginner: {
        summary: "The big net near the floor. It catches whatever the small one lets through.",
        analogy: "Like the saucer under a cup.",
        jobs: ["Catches what nobody else has caught", "Says sorry in place of the whole page"],
      },
      advanced: {
        summary:
          "An error boundary around the whole page. It’s the last one before React removes everything, so its fallback has to be very simple.",
        howItWorks:
          "It gets the errors that no closer net has caught, and those that a closer net has passed on or made itself.",
        responsibilities: ["Show something that needs no data", "Offer a way to go on"],
        inputs: ["Errors from the page that nobody has caught yet"],
        outputs: ["A message in place of the page"],
        technologies: ["An error boundary", "error.js in Next.js"],
        examples: ["not my turn", "then I’ll catch it"],
        advantages: ["There’s never an empty page while it holds"],
        limitations: ["When it’s needed, the whole page is gone", "It can’t catch its own errors"],
      },
      talksTo: ["Kai’s page", "Price box", "Reviews net"],
    },
    price: {
      name: "Price box",
      kind: "UI component",
      beginner: {
        summary: "The popcorn seller: busy, useful, and not on the trapeze.",
        analogy: "Like somebody who has to say “oops” without any help.",
        jobs: ["Shows the price", "Has the Buy button"],
      },
      advanced: {
        summary:
          "The price and the Buy button. What breaks here is a click, and no boundary catches that.",
        howItWorks:
          "The button’s code runs after the drawing is done. It catches its own errors, and shows them next to the button.",
        responsibilities: ["Catch what goes wrong in a click", "Say it where Kai is looking"],
        inputs: ["Clicks on Buy"],
        outputs: ["A message next to the button", "A report to the shop"],
        technologies: ["A UI component", "try and catch"],
        examples: ["couldn’t add it"],
        advantages: ["The rest of the page stays as it is"],
        limitations: ["Each button has to do it for itself"],
      },
      talksTo: ["Page net", "Shop server"],
    },
    "reviews-net": {
      name: "Reviews net",
      kind: "Error boundary",
      beginner: {
        summary: "The small net, right under the trapeze.",
        analogy: "Like the rails on a bunk bed.",
        jobs: ["Catches the Reviews box when it falls", "Writes down what happened"],
      },
      advanced: {
        summary:
          "An error boundary around the reviews only. It remembers the error in its state until somebody clears it.",
        howItWorks:
          "getDerivedStateFromError puts the error into its state, and it draws the fallback. componentDidCatch reports the error. Clearing the state, or a new key, draws the reviews again.",
        responsibilities: ["Show other words when the reviews break", "Report each error once"],
        inputs: ["Errors from the Reviews box"],
        outputs: ["A fallback, and a button for another try"],
        technologies: ["An error boundary", "The react-error-boundary library"],
        examples: ["caught ✓", "forgotten, go on!"],
        advantages: ["Only the reviews are missing, and the kettle stays"],
        limitations: ["Doesn’t see clicks, late code or the server"],
      },
      talksTo: ["Page net", "Reviews box", "Shop server"],
    },
    reviews: {
      name: "Reviews box",
      kind: "UI component",
      beginner: {
        summary: "The artist on the trapeze. Very good, but falls now and then.",
        analogy: "Like somebody brave, who’s glad about the net.",
        jobs: ["Shows what other people think"],
      },
      advanced: {
        summary: "The part that breaks: while it’s being drawn, later, or on the server.",
        howItWorks:
          "It reads the reviews from a promise. If that fails, or a review isn’t what it expects, it throws an error, and the closest net catches it.",
        responsibilities: [
          "Hand late errors to the net",
          "Forget a failed answer before another try",
        ],
        inputs: ["Reviews, from the Shop server"],
        outputs: ["The reviews, or an error"],
        technologies: ["A UI component", "Suspense"],
        examples: ["broke ✗", "net, catch this!"],
        advantages: ["Can be drawn again on its own"],
        limitations: ["What was typed inside it is lost when it’s drawn again"],
      },
      talksTo: ["Reviews net", "Shop server"],
    },
    server: {
      name: "Shop server",
      kind: "Web server",
      beginner: {
        summary: "The people behind the curtain. They also keep the book of who fell.",
        analogy: "Like the person who mends the ropes, once somebody has told them.",
        jobs: ["Has the reviews", "Draws the first page", "Collects the reports"],
      },
      advanced: {
        summary:
          "It has the data, draws the first version of the page, and collects the error reports.",
        howItWorks:
          "While it draws the page, error boundaries don’t work. React sends the fallback of the closest Suspense instead, and the browser tries again.",
        responsibilities: [
          "Log errors with a number that the browser gets, too",
          "Count the reports",
        ],
        inputs: ["Requests from the boxes", "Error reports"],
        outputs: ["The first page", "Reviews"],
        technologies: ["Node.js", "Any other server that runs React"],
        examples: ["broke back here ✗", "2 to repair ✓"],
        advantages: ["Sees what no single page can see"],
        limitations: ["Only knows about errors that somebody reports"],
      },
      talksTo: ["Price box", "Reviews box", "Reviews net"],
    },
  },
  badges: {
    broke: "broke ✗",
    "no-net": "no net yet",
    "all-white": "all white ✗",
    "was-fine": "but I was fine!",
    "net-up": "net’s up ✓",
    "other-words": "1. show other words",
    "write-down": "2. write it down",
    "only-reviews": "kettle ✓, reviews ✗",
    caught: "caught ✓",
    "not-mine": "not my turn",
    "my-words": "my words broke ✗",
    "catch-it": "then I’ll catch it",
    "no-page": "sorry, no page",
    "pressed-buy": "pressed Buy",
    "click-broke": "the click broke ✗",
    "nobody-fell": "nobody fell",
    "did-it-work": "did it work?",
    "couldnt-add": "couldn’t add it",
    "once-more": "ok, once more ✓",
    drawn: "drawn ✓",
    "late-error": "late error ✗",
    gone: "show’s over, gone",
    "still-loading": "still loading?",
    "catch-this": "net, catch this!",
    "no-reviews-ok": "ok, no reviews ✓",
    "back-here": "broke back here ✗",
    "grey-now": "grey for now",
    "trying-again": "trying again…",
    stars: "4.6 stars ✓",
    "not-needed": "not needed",
    "all-fine": "all fine ✓",
    "half-typed": "typed half a review",
    forgotten: "forgotten, go on!",
    "good-as-new": "good as new ✓",
    "words-gone": "my words are gone ✗",
    "got-words": "I’ve got the words",
    "words-here": "my words are here ✓",
    "looks-fine": "looks fine",
    "heard-nothing": "heard nothing",
    "caught-told": "caught, and told",
    "not-caught-told": "not caught, but told",
    "to-repair": "2 to repair ✓",
    down: "down ✗",
    kept: "kept: 503 ✗",
    sorry: "sorry, no reviews",
    back: "back ✓",
    "still-503": "still 503 ✗",
    "nobody-asked": "nobody asked me",
    "never-works": "it never works ✗",
    "thrown-away": "thrown away",
    "asked-again": "asked again ✓",
    "it-works": "it works ✓",
    "kettle-broke": "kettle: broke ✗",
    "now-teapot": "now the teapot",
    "teapot-fine": "teapot: all fine",
    "still-none": "still no reviews ✗",
    "here-too": "here, too?",
    "new-net": "new net: teapot",
    "teapot-stars": "4.8 stars ✓",
    "there-they-are": "there they are ✓",
  },
  glossary: {
    render: {
      term: "Render",
      definition: "React works out what a component looks like. This text calls it drawing.",
    },
    "uncaught-error": {
      term: "Uncaught error",
      definition: "An error that nothing in the code has caught.",
    },
    "error-boundary": {
      term: "Error boundary",
      definition:
        "A React component that catches an error from the parts inside it, and shows a fallback in their place. The net, in this module.",
    },
    fallback: {
      term: "Fallback",
      definition: "What you show in place of the real thing, when it isn’t there.",
    },
    "component-stack": {
      term: "Component stack",
      definition: "A list that says which component broke, and which ones it was inside.",
    },
    "event-handler": {
      term: "Event handler",
      definition: "Code that runs when somebody does something, such as clicking a button.",
    },
    state: {
      term: "State",
      definition: "What a component remembers from one drawing to the next.",
    },
    promise: {
      term: "Promise",
      definition: "A stand-in for an answer that comes later. It may also fail.",
    },
    transition: {
      term: "Transition",
      definition:
        "An update in React that isn’t urgent. The old content stays until the new one is ready.",
    },
    ssr: {
      term: "Server-side rendering",
      definition:
        "The server draws the page first, so that the browser has something to show at once.",
    },
    suspense: {
      term: "Suspense",
      definition: "A React component that shows a fallback while something inside it isn’t ready.",
    },
    "source-map": {
      term: "Source map",
      definition: "A file that leads from the shortened code back to the code that you wrote.",
    },
    key: {
      term: "Key",
      definition:
        "A name for a component. When it changes, React throws the old one away, and makes a new one.",
    },
  },
};
