import type { LocaleText } from "../../types";
import { enSteps } from "./en-steps";

/**
 * Graceful Degradation module, English. SERVER ONLY.
 * Source: docs/modules/graceful-degradation.md (approved 2026-12-25).
 */
export const en: LocaleText = {
  chapters: {
    "must-stay-on": "What must stay on",
    "switching-off": "Switching off",
    "lights-back-on": "Lights back on",
  },
  scenarios: {
    "switch-in-the-dark": {
      title: "The switch was in the dark",
      summary: "The Switchboard breaks, and takes the whole shop with it.",
    },
    "on-off-on-off": {
      title: "On, off, on, off",
      summary: "One limit for both directions, so the ideas come and go all day.",
    },
  },
  steps: enSteps,
  messages: {
    "get-page": "The kettle’s page, please",
    "full-page": "The kettle, with everything",
    "popular-page": "The kettle, and what’s popular",
    "plain-page": "The kettle and the Buy button",
    "error-page": "Sorry, something went wrong",
    "press-buy": "Buy the kettle",
    paid: "Sold!",
    "get-ideas": "What else would Kai like?",
    "ok-ideas": "A teapot, and two cups",
    "wrong-ideas": "Kettles, kettles and more kettles",
    "get-reviews": "What do people think of the kettle?",
    "ok-reviews": "4.6 stars, and the reviews",
    unavailable: "Out of order right now",
    list: "What must work, and what can wait",
    "get-switches": "Which switches are on?",
    "switches-off": "Ideas are off",
    "switches-on": "Ideas are on",
  },
  components: {
    page: {
      name: "Kai’s page",
      kind: "Web page",
      beginner: {
        summary:
          "The living room on the evening of the power cut. Is there a light, or isn’t there?",
        analogy: "Like a shop window: a few empty places are fine, as long as the door opens.",
        jobs: ["Shows the kettle and its price", "Has the Buy button"],
      },
      advanced: {
        summary:
          "The kettle’s page. It has one job that must always work, which is buying, and extras that may be missing.",
        howItWorks:
          "It shows whatever the Shop API sends. If the ideas or the reviews are missing, it leaves their boxes out. If the browser can’t show 3D, it shows a photo.",
        responsibilities: [
          "Work without any of the extras",
          "Ask the browser what it can do, and choose",
        ],
        inputs: ["The page’s data, full or plain"],
        outputs: ["What Kai sees", "Kai’s order"],
        technologies: ["HTML, CSS and JavaScript"],
        examples: ["kettle and Buy ✓", "a photo, not 3D"],
        advantages: ["People can still do what they came for"],
        limitations: ["It’s a bit plainer on a bad day"],
      },
      talksTo: ["Shop API"],
    },
    shop: {
      name: "Shop API",
      kind: "Web server",
      beginner: {
        summary: "The grown-up who decides what gets plugged in.",
        analogy: "Like a cook who leaves out the parsley, and still brings you your supper.",
        jobs: ["Puts the page together", "Leaves out what can wait"],
      },
      advanced: {
        summary:
          "Puts the page together from several services. It knows which ones are optional, how long to wait for them, and when there’s too much work.",
        howItWorks:
          "It asks each service with a time limit. If an extra doesn’t answer, is switched off, or the line is too long, the page goes out without it.",
        responsibilities: [
          "Treat every extra as something that may be missing",
          "Keep a copy of the switches in memory",
          "Leave out the extras when the line gets long",
        ],
        inputs: ["Requests from the page", "The switches", "Answers from the services"],
        outputs: ["A full page or a plain one"],
        technologies: ["Node.js", "A Backend for Frontend", "An API gateway"],
        examples: ["fine without ideas", "long line: no extras"],
        advantages: ["One place decides what to leave out"],
        limitations: ["Each way of leaving something out has to be tested"],
      },
      talksTo: ["Kai’s page", "Switchboard", "Checkout", "Ideas", "Reviews"],
    },
    switches: {
      name: "Switchboard",
      kind: "Feature switches",
      beginner: {
        summary:
          "The switches on the wall, one for each thing, and anybody can see which ones are off.",
        analogy: "Like the light switches in the hall, with a little label under each one.",
        jobs: ["Turns an extra off, or on again", "Shows what’s off"],
      },
      advanced: {
        summary:
          "Holds one switch for each optional feature, which people can turn while the shop is running. The Shop API keeps a copy.",
        howItWorks:
          "Somebody changes a value, and every server reads it a few seconds later. No new release is needed.",
        responsibilities: [
          "Say who switched something off, when and why",
          "Turn features back on for a few people first",
        ],
        inputs: ["A change, made by a person"],
        outputs: ["The value of each switch"],
        technologies: ["A feature flag service", "A small table or file that every server reads"],
        examples: ["ideas: off", "10 %, 20 %, 30 %…"],
        advantages: ["Works in seconds, and without a release"],
        limitations: [
          "It can break, too, so the servers must manage without it",
          "A switch that’s off is easy to forget",
        ],
      },
      talksTo: ["Shop API"],
    },
    checkout: {
      name: "Checkout",
      kind: "Service",
      beginner: {
        summary: "The fridge. It stays on, whatever happens.",
        analogy: "Like the till in a shop: without it, nobody can take anything home.",
        jobs: ["Sells the kettle"],
      },
      advanced: {
        summary:
          "Sells the kettle. It’s on the path that must work, so it may not depend on anything optional.",
        howItWorks:
          "It takes the payment and writes down the order. Whatever isn’t needed for that has a short time limit, or comes afterwards.",
        responsibilities: [
          "Need as few other services as possible",
          "Never wait long for an extra",
        ],
        inputs: ["An order"],
        outputs: ["Sold, or not sold"],
        technologies: ["A service with its own database", "A payment provider"],
        examples: ["0.3 s, then go on", "599 of 599 sold ✓"],
        advantages: ["Works when nearly everything else is off"],
        limitations: ["If it’s down, there’s no simpler version: the shop can’t sell"],
      },
      talksTo: ["Shop API", "Ideas"],
    },
    ideas: {
      name: "Ideas",
      kind: "Service",
      beginner: {
        summary: "The TV. Lovely to have, and the first to go off.",
        analogy: "Like the music in a shop: nice, but nobody comes for it.",
        jobs: ["Finds other things that Kai may like"],
      },
      advanced: {
        summary:
          "Works out “You may also like” for each person. It’s a lot of work, and nobody comes to the shop for it.",
        howItWorks:
          "It chooses products for each person, and remembers what it has worked out. When it starts with an empty memory, every answer takes much longer.",
        responsibilities: [
          "Have a cheaper version, such as what’s popular",
          "Come back slowly after a break",
        ],
        inputs: ["The person, and the product on the page"],
        outputs: ["A few products"],
        technologies: ["A recommendation service", "A cache"],
        examples: ["chosen for Kai ✓", "off, on purpose"],
        advantages: ["Helps people to find things"],
        limitations: ["Costs a lot of work for each page"],
      },
      talksTo: ["Shop API", "Checkout"],
    },
    reviews: {
      name: "Reviews",
      kind: "Service",
      beginner: {
        summary: "The radio. You’d miss it, but you can do without it for an evening.",
        analogy: "Like a friend’s advice: good to have, and you can still decide without it.",
        jobs: ["Tells Kai what other people think"],
      },
      advanced: {
        summary:
          "Has the stars and the reviews. They help people to choose, and so they go off after the ideas.",
        howItWorks: "It sends the stars and a few reviews for one product, mostly from its cache.",
        responsibilities: ["Answer quickly, or not at all"],
        inputs: ["A product"],
        outputs: ["Stars and reviews"],
        technologies: ["A service with its own database", "A cache"],
        examples: ["should work", "off for now"],
        advantages: ["Helps people to decide"],
        limitations: ["On the page “My reviews”, it isn’t an extra any more"],
      },
      talksTo: ["Shop API"],
    },
  },
  badges: {
    down: "down ✗",
    "one-missing": "one missing: stop ✗",
    closed: "shop closed? ✗",
    "nobody-comes": "open, but nobody comes",
    "fine-without": "fine without ideas",
    "kettle-and-buy": "kettle and Buy ✓",
    "what-for": "what’s Kai here for?",
    must: "must work",
    should: "should work",
    nice: "nice to have",
    "the-list": "the list, for later",
    "no-answer": "no answer…",
    "pressed-buy": "pressed Buy",
    "waiting-ideas": "waiting for Ideas…",
    stuck: "Buy is stuck ✗",
    "short-wait": "0.3 s, then go on",
    mine: "it’s mine ✓",
    "for-kai": "chosen for Kai ✓",
    "too-slow": "too slow to choose",
    popular: "popular ones, then",
    "no-ideas": "no ideas today",
    photo: "a photo, not 3D",
    "selling-always": "selling all the time ✓",
    "nine-kettles": "kettle → 9 kettles?",
    slow: "everything’s slow",
    "ideas-off": "ideas: off",
    "ok-no-ideas": "OK, no ideas",
    "on-purpose": "off, on purpose",
    "quick-again": "quick again ✓",
    "too-much": "1.4 × too much",
    "sold-48": "48 of 599 sold ✗",
    "still-waiting": "still waiting ✗",
    "no-extras": "long line: no extras",
    "off-for-now": "off for now",
    "sold-599": "599 of 599 sold ✓",
    "got-it": "got it ✓",
    "list-gone": "list? it’s gone ✗",
    "error-page": "error page ✗",
    "one-in-100": "1 in 100, every day",
    "list-back": "list’s back ✓",
    back: "back ✓",
    "on-for-all": "ideas: on for all",
    "turned-away": "2,517 turned away ✗",
    "bit-by-bit": "10 %, 20 %, 30 %…",
    "keeping-up": "keeping up ✓",
    "ideas-back": "ideas are back ✓",
    "still-off": "still off?",
    "all-on": "all on ✓",
    "no-switches": "no switches: stop ✗",
    well: "I’m well!",
    "me-too": "me too!",
    "two-minutes": "as of 2 minutes ago",
    "new-here": "new here: no extras",
    selling: "selling ✓",
    "95-off": "95 %: ideas off",
    "60-on": "60 %: ideas on",
    "226-times": "226 times an hour ✗",
    "there-gone": "there? gone? there? ✗",
    "60-still-off": "60 %: still off",
    "45-on": "under 45 %: ideas on",
    "80-calm": "80 %, and it’s calm ✓",
    steady: "nice and steady ✓",
  },
  glossary: {
    "graceful-degradation": {
      term: "Graceful degradation",
      definition:
        "Doing less when something fails or there’s too much work, but still doing what matters most.",
    },
    dependency: {
      term: "Dependency",
      definition: "Something that a part of the system needs from somewhere else.",
    },
    "core-feature": {
      term: "Core feature",
      definition: "What people came to do. If it doesn’t work, nothing else matters.",
    },
    "hard-dependency": {
      term: "Hard dependency",
      definition: "Something you can’t work without. When it fails, you fail, too.",
    },
    "soft-dependency": {
      term: "Soft dependency",
      definition: "Something you’d like to have, but can work without.",
    },
    timeout: {
      term: "Timeout",
      definition: "The longest that you’ll wait for an answer before you go on without it.",
    },
    "degraded-mode": {
      term: "Degraded mode",
      definition: "The simpler way of working, while something is broken or switched off.",
    },
    "feature-detection": {
      term: "Feature detection",
      definition: "Asking the browser whether it can do something, before you use it.",
    },
    "progressive-enhancement": {
      term: "Progressive enhancement",
      definition:
        "Starting with a simple page that works for everybody, and adding more where the browser can do it.",
    },
    "kill-switch": {
      term: "Kill switch",
      definition: "A switch that turns a feature off while the system is running.",
    },
    "feature-flag": {
      term: "Feature flag",
      definition: "A value that turns a feature on or off without a new release.",
    },
    overload: {
      term: "Overload",
      definition: "More work is coming in than can be done in time.",
    },
    "load-shedding": {
      term: "Load shedding",
      definition: "Turning some requests away, so that the others can be finished in time.",
    },
    queue: {
      term: "Queue",
      definition: "Work that’s waiting for its turn. The line, in this module.",
    },
    "cold-cache": {
      term: "Cold cache",
      definition: "A cache that’s still empty, so that every answer has to be worked out.",
    },
    "ramp-up": {
      term: "Ramp-up",
      definition: "Letting requests back in bit by bit, instead of all at once.",
    },
    "safe-default": {
      term: "Safe default",
      definition: "The value that’s used when nobody can say what the real one is.",
    },
    threshold: {
      term: "Threshold",
      definition: "The limit at which something is switched on or off.",
    },
    hysteresis: {
      term: "Hysteresis",
      definition:
        "Two limits with a gap between them: one for off, and another for on. It stops things from flickering.",
    },
  },
};
