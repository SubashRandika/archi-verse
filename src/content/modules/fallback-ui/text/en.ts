import type { LocaleText } from "../../types";
import { enSteps } from "./en-steps";

/**
 * Fallback UI module, English. SERVER ONLY.
 * Source: docs/modules/fallback-ui.md (approved 2026-12-25).
 */
export const en: LocaleText = {
  chapters: {
    "while-you-wait": "While you wait",
    "doesnt-come": "When it doesn’t come",
    "goes-on": "The show goes on",
  },
  scenarios: {
    "understudy-ill": {
      title: "The understudy’s ill, too",
      summary: "The fallback needs the same broken service, and the whole page disappears.",
    },
    "nobody-noticed": {
      title: "Nobody noticed",
      summary: "The fallback looks so good that the reviews stay broken for a week.",
    },
  },
  steps: enSteps,
  messages: {
    open: "Here’s your place on the page",
    drawn: "Here’s what to show",
    grey: "A grey shape, to save the place",
    words: "A few plain words",
    "old-reviews": "Yesterday’s reviews, with their date",
    "press-buy": "Buy the kettle",
    again: "Try again",
    "get-price": "What does the kettle cost?",
    "get-ideas": "What else might Kai like?",
    "get-reviews": "What do people think of the kettle?",
    "get-best": "The shop’s best reviews, please",
    report: "A box had to use its fallback",
    "ok-price": "The kettle costs €29",
    "ok-ideas": "Ideas for Kai",
    popular: "What everybody likes",
    "ok-reviews": "4.6 stars, and the reviews",
    "ok-none": "No reviews yet",
    "no-name": "A review without a name",
    unavailable: "Out of order right now",
  },
  components: {
    page: {
      name: "Kai’s page",
      kind: "Web page",
      beginner: {
        summary: "The whole stage, as the audience sees it.",
        analogy: "Like a stage where some of the actors may be late.",
        jobs: ["Shows the boxes", "Goes on when one of them is missing"],
      },
      advanced: {
        summary:
          "The kettle’s page. It decides which parts wait for each other, and how much disappears when one of them breaks.",
        howItWorks:
          "Each box gets its own Suspense for waiting, and its own error boundary for breaking. What’s outside them stays on the screen.",
        responsibilities: ["Show each part as soon as it’s ready", "Say out loud what has changed"],
        inputs: ["What each box draws"],
        outputs: ["A page that can be used, even with a box missing"],
        technologies: ["React", "Any other UI library"],
        examples: ["something to read ✓", "kettle ✓, reviews ✗"],
        advantages: ["One slow or broken part doesn’t stop the rest"],
        limitations: ["Without a net, one broken box takes everything with it"],
      },
      talksTo: ["Price box", "You may also like", "Reviews box"],
    },
    price: {
      name: "Price box",
      kind: "UI component",
      beginner: {
        summary: "The part of the play that you can’t do without.",
        analogy: "Like a doctor: nobody else should pretend to be one.",
        jobs: ["Shows the price", "Has the Buy button"],
      },
      advanced: {
        summary:
          "The price and the Buy button. It has no stand-in, because a guessed price would be a false promise.",
        howItWorks:
          "It asks the Shop API for the price. Without one, it says so, and doesn’t offer the button.",
        responsibilities: ["Show the real price, or say that there isn’t one"],
        inputs: ["The price, from the Shop API"],
        outputs: ["A price, and a Buy button"],
        technologies: ["A UI component"],
        examples: ["ready ✓", "no price: can’t buy yet"],
        advantages: ["Never promises what the shop can’t keep"],
        limitations: ["When it’s missing, nobody can buy"],
      },
      talksTo: ["Kai’s page", "Shop API"],
    },
    ideas: {
      name: "You may also like",
      kind: "UI component",
      beginner: {
        summary: "A little dance in the interval. Nice, but the play works without it.",
        analogy: "Like a song that somebody else can sing just as well.",
        jobs: ["Shows other things that Kai might like"],
      },
      advanced: {
        summary: "Ideas for Kai. If there are none for Kai, what’s popular will do.",
        howItWorks:
          "It asks the Shop API for ideas. The answer says who they’re for, so that the box can use the right heading.",
        responsibilities: ["Show ideas, or something general instead"],
        inputs: ["Ideas, from the Shop API"],
        outputs: ["A few products"],
        technologies: ["A UI component"],
        examples: ["popular today"],
        advantages: ["Easy to replace, and harmless when it’s gone"],
        limitations: ["General ideas are less useful than Kai’s own"],
      },
      talksTo: ["Kai’s page", "Shop API"],
    },
    reviews: {
      name: "Reviews box",
      kind: "UI component",
      beginner: {
        summary: "The king, who’s often late, and has a cold.",
        analogy: "Like an actor who needs an understudy.",
        jobs: ["Shows what other people think", "Says so when it can’t"],
      },
      advanced: {
        summary:
          "What other people think of the kettle. It can be loading, empty, broken or ready, and has to look different each time.",
        howItWorks:
          "While it waits, Suspense shows a placeholder of the right size. If it breaks, an error boundary shows a few plain words, and “Try again”.",
        responsibilities: ["Tell its four states apart", "Report every fallback"],
        inputs: ["Reviews, from the Reviews service"],
        outputs: ["Reviews, a stand-in, or plain words"],
        technologies: ["A UI component", "Suspense", "An error boundary"],
        examples: ["none yet: be the first!", "from yesterday: 4.6"],
        advantages: ["Can be asked for again on its own"],
        limitations: ["Depends on a service that’s often late"],
      },
      talksTo: ["Kai’s page", "Reviews service", "Shop API"],
    },
    api: {
      name: "Shop API",
      kind: "Web server",
      beginner: {
        summary: "The people behind the stage who hand out the costumes.",
        analogy: "Like somebody who also counts how often the understudy had to help.",
        jobs: ["Knows the price", "Has ideas for Kai"],
      },
      advanced: {
        summary: "Has the price and the ideas. In “Nobody noticed”, it also counts the fallbacks.",
        howItWorks:
          "It answers each box separately. If it can’t work out ideas for Kai, it sends what’s popular, and says so in the answer.",
        responsibilities: ["Answer each box on its own", "Count the fallbacks, and raise an alarm"],
        inputs: ["Requests from the boxes", "Reports of fallbacks"],
        outputs: ["The price", "Ideas"],
        technologies: ["Node.js", "Any web server"],
        examples: ["412 today: alarm!"],
        advantages: ["Can see what no single page can: how often it happens"],
        limitations: ["Knows only about the fallbacks that are reported"],
      },
      talksTo: ["Price box", "You may also like", "Reviews box"],
    },
    service: {
      name: "Reviews service",
      kind: "Web service",
      beginner: {
        summary: "The king’s family. When they’re late, so is the king.",
        analogy: "Like a friend who’s fun, but never on time.",
        jobs: ["Keeps the reviews"],
      },
      advanced: {
        summary:
          "Has the reviews. It’s a separate service, so it can be slow or broken while the shop is fine.",
        howItWorks:
          "It answers with the reviews, with an empty list if there are none, or with a 503 when it’s out of order. Those are three different answers.",
        responsibilities: ["Say clearly whether there are none, or it’s broken"],
        inputs: ["Requests from the Reviews box"],
        outputs: ["Reviews, an empty list, or an error"],
        technologies: ["Any web service"],
        examples: ["200: none yet", "503 ✗"],
        advantages: ["When it breaks, the shop can still sell"],
        limitations: ["Anything else that uses it breaks at the same time"],
      },
      talksTo: ["Reviews box"],
    },
  },
  badges: {
    "slow-today": "3 s today",
    blank: "blank…",
    bye: "broken? bye ✗",
    ready: "ready ✓",
    something: "something to read ✓",
    "about-to": "about to press Buy",
    pushed: "+300 px ✗",
    "not-buy": "that wasn’t Buy! ✗",
    saved: "saved: 300 px",
    "pressed-buy": "pressed Buy ✓",
    flash: "grey for 0.05 s",
    "what-was-that": "what was that?",
    "not-yet": "0.2 s: not yet",
    "no-flash": "no flash ✓",
    "grey-now": "slow: grey now",
    "none-yet": "200: none yet",
    nothing: "(nothing)",
    unavailable: "503 ✗",
    which: "none? or broken?",
    "be-first": "none yet: be the first!",
    "couldnt-load": "couldn’t load ✗",
    undefined: "Error: undefined ✗",
    "can-i": "can I still buy it? ✗",
    "not-now": "no reviews right now",
    "can-buy": "I can still buy it ✓",
    stars: "4.6 stars ✓",
    down: "down ✗",
    yesterday: "from yesterday: 4.6",
    popular: "popular today",
    "old-price": "€29, or was it? ✗",
    "no-price": "no price: can’t buy yet",
    crashed: "crashed ✗",
    "all-gone": "all gone ✗",
    sorry: "sorry, no page",
    "own-net": "net: just this box",
    "only-reviews": "kettle ✓, reviews ✗",
    silence: "…? ✗",
    "stars-quiet": "4.6 stars",
    "says-loading": "says: loading reviews",
    "says-here": "says: reviews are here",
    "mia-here": "Mia’s here ✓",
    "plan-b": "plan B: best reviews",
    "plan-b-broke": "plan B broke, too ✗",
    "plan-c": "plan C: plain words",
    kettle: "kettle ✓",
    "since-monday": "down since Monday ✗",
    hidden: "hidden",
    "looks-fine": "looks fine ✓",
    "nobody-told": "nobody told us",
    reported: "fallback: reported",
    alarm: "412 today: alarm!",
    repaired: "mended ✓",
  },
  glossary: {
    fallback: {
      term: "Fallback",
      definition: "What’s shown instead, when the real thing isn’t there.",
    },
    suspense: {
      term: "Suspense",
      definition: "The part of React that shows a fallback while something is still loading.",
    },
    skeleton: {
      term: "Skeleton",
      definition: "Grey shapes that show where the content will be, before it’s there.",
    },
    "layout-shift": {
      term: "Layout shift",
      definition: "When something on the page moves, although nobody asked it to.",
    },
    flicker: {
      term: "Flicker",
      definition: "Something that appears, and is gone again before you can read it.",
    },
    transition: {
      term: "Transition",
      definition:
        "In React, an update that isn’t urgent. The old content stays until the new one is ready.",
    },
    "empty-state": {
      term: "Empty state",
      definition: "What’s shown when everything worked, and there’s simply nothing there yet.",
    },
    "error-state": {
      term: "Error state",
      definition: "What’s shown when something went wrong.",
    },
    "stale-data": {
      term: "Stale data",
      definition: "Data that was right a while ago, and may not be right any more.",
    },
    "error-boundary": {
      term: "Error boundary",
      definition:
        "A React component that catches an error inside it, and shows a fallback instead of that part.",
    },
    "live-region": {
      term: "Live region",
      definition: "A place on the page whose changes a screen reader reads out loud.",
    },
    focus: {
      term: "Focus",
      definition: "The place on the page where the keyboard is right now.",
    },
  },
};
