import type { LocaleText } from "../../types";
import { enSteps } from "./en-steps";

/**
 * Timeout Handling module, English. SERVER ONLY.
 * Source: docs/modules/timeout-handling.md (approved 2026-12-25).
 */
export const en: LocaleText = {
  chapters: {
    "how-long": "How long to wait",
    "fit-together": "Limits that fit together",
    "runs-out": "When time runs out",
  },
  scenarios: {
    "door-shut": {
      title: "The door that shut too soon",
      summary: "A quiet connection is shut just as it’s used again, and Kai sees an error.",
    },
    "slow-day": {
      title: "The day everything was a bit slow",
      summary: "The shop works harder than ever, and every answer comes too late.",
    },
  },
  steps: enSteps,
  messages: {
    buy: "Buy the kettle",
    find: "Find my old order",
    gone: "Kai has gone",
    "ask-stock": "How many kettles are left?",
    pay: "Take the money for order 42",
    "ask-42": "What happened to order 42?",
    "save-order": "Write order 42 down",
    search: "A big search through every order",
    cancel: "Stop searching",
    "ok-stock": "Seven left",
    "ok-saved": "Written down",
    "ok-paid": "Paid",
    "ok-42": "Order 42 is paid",
    "ok-bought": "The kettle is Kai’s",
    "a-bit": "A bit of the answer",
    sorry: "Sorry, try again later",
    "gateway-timeout": "Time ran out, and here’s why",
    "still-checking": "We’re checking",
    accepted: "I’ve got it. Ask here how it’s going",
    "bad-gateway": "The Proxy couldn’t get an answer",
  },
  components: {
    page: {
      name: "Kai’s page",
      kind: "Web page",
      beginner: {
        summary: "Kai, who’s hungry, and has rung the pizza shop.",
        analogy: "Like someone who decides how many times to let it ring.",
        jobs: ["Waits the longest", "Tells Kai what’s going on"],
      },
      advanced: {
        summary:
          "The shop’s page. It’s on the outside, so it waits longest, and it’s the only part that can tell Kai what’s going on.",
        howItWorks:
          "It sends the order with a time limit. If the time runs out, it doesn’t guess: it says that it’s checking, and asks again.",
        responsibilities: ["Have the longest limit", "Say what’s happening while Kai waits"],
        inputs: ["Kai’s taps", "Answers from the shop"],
        outputs: ["Requests, each with a limit"],
        technologies: ["Any modern browser"],
        examples: ["1 s: working on it…", "we’re checking…"],
        advantages: ["Can offer Kai a way out"],
        limitations: ["Can’t tell a slow server from a broken one"],
      },
      talksTo: ["Proxy"],
    },
    proxy: {
      name: "Proxy",
      kind: "In front of the Shop API",
      beginner: {
        summary: "Dad, who’s holding the phone for you.",
        analogy: "Like someone who asks for you, and passes the answer back.",
        jobs: ["Passes requests on", "Says so when no answer comes"],
      },
      advanced: {
        summary:
          "Passes requests on to the Shop API, and answers 504 or 502 when that goes wrong. It has time limits of its own, even if nobody chose them.",
        howItWorks:
          "It keeps connections to the Shop API open, and uses them again. If an answer takes too long, it stops waiting and answers for itself.",
        responsibilities: ["Pass requests on", "Shut quiet connections before the Shop API does"],
        inputs: ["Requests from Kai’s page"],
        outputs: ["Requests to the Shop API", "504 and 502 errors"],
        technologies: ["nginx", "A load balancer", "A CDN"],
        examples: ["my limit: 8 s", "502 ✗"],
        advantages: ["One place to set limits for the whole site"],
        limitations: ["Its default limits can surprise you"],
      },
      talksTo: ["Kai’s page", "Shop API"],
    },
    api: {
      name: "Shop API",
      kind: "Web server",
      beginner: {
        summary: "The person who takes your order, and shouts it to the kitchen.",
        analogy: "Like a waiter who keeps an eye on the clock.",
        jobs: ["Asks the others for help", "Decides how long to wait for each"],
      },
      advanced: {
        summary:
          "Does the job. It calls the other services, and decides how much of the time budget each one gets.",
        howItWorks:
          "It works out a deadline when an order arrives, and gives each call only what’s left. If Kai goes, it stops the work, too.",
        responsibilities: ["Share out the time budget", "Stop work that nobody’s waiting for"],
        inputs: ["Orders, through the Proxy"],
        outputs: ["Calls to the other services", "An answer, in time"],
        technologies: ["Node.js", "Any web server"],
        examples: ["8 s for everything", "too old: skip it"],
        advantages: ["Knows why something’s late, and can say so"],
        limitations: ["Only as quick as the services it asks"],
      },
      talksTo: ["Proxy", "Stock service", "Payments", "Shop database"],
    },
    stock: {
      name: "Stock service",
      kind: "Web service",
      beginner: {
        summary: "The person who looks whether there’s any cheese left.",
        analogy: "Like a friend who’s usually quick, but not always.",
        jobs: ["Counts what’s left"],
      },
      advanced: {
        summary:
          "Says how many kettles are left. It’s usually quick, and now and then it isn’t, which is why its limit has to come from real answer times.",
        howItWorks:
          "Most answers take about 120 ms. A few take ten times as long, for reasons the caller can’t see.",
        responsibilities: ["Say how many are left"],
        inputs: ["Questions from the Shop API"],
        outputs: ["A number"],
        technologies: ["Any web service"],
        examples: ["usually 0.12 s", "stuck ✗"],
        advantages: ["Can be asked again safely"],
        limitations: ["When it’s stuck, its callers can get stuck too"],
      },
      talksTo: ["Shop API"],
    },
    payments: {
      name: "Payments",
      kind: "Web service",
      beginner: {
        summary: "The person at the till.",
        analogy: "Like a till that may ring after you’ve walked away.",
        jobs: ["Takes the money", "Remembers what’s been paid"],
      },
      advanced: {
        summary:
          "Takes the money. It can finish after everybody has stopped waiting, so a timeout here means “don’t know”, and not “no”.",
        howItWorks:
          "Each payment has an ID, so the Shop API can ask later what happened to it, and won’t pay twice if it tries again.",
        responsibilities: ["Take each payment once", "Answer questions about it later"],
        inputs: ["Payments, each with an ID"],
        outputs: ["Paid, or not"],
        technologies: ["A payment provider’s API"],
        examples: ["paid ✓", "42? Paid, once ✓"],
        advantages: ["Can be asked what happened"],
        limitations: ["Often slow, and out of the shop’s control"],
      },
      talksTo: ["Shop API"],
    },
    db: {
      name: "Shop database",
      kind: "Database",
      beginner: {
        summary: "The big book with everybody’s orders in it.",
        analogy: "Like someone who goes on looking until you tell them to stop.",
        jobs: ["Keeps the orders", "Finds old ones"],
      },
      advanced: {
        summary:
          "Keeps the orders. It goes on with a query until it’s done, unless it has a limit, or somebody cancels it.",
        howItWorks:
          "It doesn’t know that the person who asked has gone. A statement timeout stops a query that takes too long, whoever asked.",
        responsibilities: ["Keep the orders", "Stop when told to"],
        inputs: ["Queries from the Shop API"],
        outputs: ["Orders"],
        technologies: ["PostgreSQL", "Any SQL database"],
        examples: ["still searching…", "stopped ✓"],
        advantages: ["Can have limits of its own"],
        limitations: ["No limit by default, in PostgreSQL"],
      },
      talksTo: ["Shop API"],
    },
  },
  badges: {
    buying: "buying…",
    stuck: "stuck ✗",
    fifty: "50 waiting, no limit ✗",
    enough: "2 s, and that’s enough",
    sorry: "sorry, try later",
    nobody: "nobody there",
    connect: "connect: up to 1 s",
    thinking: "thinking…",
    "first-answer": "first answer: up to 4 s",
    halfway: "stopped halfway",
    silence: "silence: up to 2 s",
    "all-of-it": "all of it: up to 6 s",
    usually: "usually 0.12 s",
    "too-short": "0.16 s: too short ✗",
    "too-long": "30 s: too long",
    "just-right": "1.2 s: just right ✓",
    fourteen: "14 seconds…",
    eight: "8 s for everything",
    left: "3.5 s left",
    "eight-answer": "an answer after 8 s",
    "gave-up": "gave up: no idea why ✗",
    "still-waiting": "still waiting…",
    "limit-10": "my limit: 10 s",
    "limit-8": "my limit: 8 s",
    "limit-6": "my limit: 6 s",
    slow: "Payments is slow",
    "know-why": "now I know why ✓",
    "never-mind": "never mind",
    "still-searching": "still searching…",
    busy: "busy for nobody ✗",
    "kai-gone": "Kai’s gone: stop",
    stopped: "stopped ✓",
    "no-answer": "no answer in time",
    paid: "paid ✓",
    checking: "we’re checking…",
    "paid-once": "42? Paid, once ✓",
    yours: "it’s yours ✓",
    pressed: "0.1 s: pressed",
    "one-second": "1 s: working on it…",
    "five-seconds": "5 s: still going. Stop?",
    paying: "order 42: paying",
    accepted: "202: I’m on it",
    "let-know": "we’ll let you know ✓",
    kept: "kept, to use again",
    shutting: "5 s quiet: shutting",
    "bad-gateway": "502 ✗",
    "just-once": "an error, just once ✗",
    "quiet-fine": "65 s quiet is fine",
    "i-shut": "60 s quiet: I’ll shut it",
    "no-surprises": "no more surprises ✓",
    slower: "a bit slower today",
    "one-gave-up": "1 s: gave up ✗",
    "busy-late": "busy, but too late ✗",
    "too-old": "too old: skip it",
    "two-in-three": "2 in 3 in time ✓",
  },
  glossary: {
    timeout: {
      term: "Timeout",
      definition: "A limit on how long to wait for something before giving up.",
    },
    "connect-timeout": {
      term: "Connect timeout",
      definition: "How long to wait for the other side to pick up at all.",
    },
    "idle-timeout": {
      term: "Idle timeout",
      definition: "How long a connection may stay silent before somebody closes it.",
    },
    percentile: {
      term: "Percentile",
      definition:
        "A way to describe times: if p99 is 700 ms, then 99 answers in 100 are at least that quick.",
    },
    "false-timeout": {
      term: "False timeout",
      definition: "Giving up on an answer that was fine, and would have come.",
    },
    deadline: {
      term: "Deadline",
      definition: "A moment by which something has to be finished.",
    },
    "time-budget": {
      term: "Time budget",
      definition: "The time for a whole job, which all of its parts have to share.",
    },
    "gateway-timeout": {
      term: "504 Gateway Timeout",
      definition: "A server in the middle says that the one behind it didn’t answer in time.",
    },
    "statement-timeout": {
      term: "Statement timeout",
      definition: "A database’s own limit on how long one query may run.",
    },
    "unknown-outcome": {
      term: "Unknown outcome",
      definition: "Not knowing whether something happened, because no answer came.",
    },
    accepted: {
      term: "202 Accepted",
      definition: "An answer that means: I’ve got your request, but it isn’t finished yet.",
    },
    "keep-alive": {
      term: "Keep-alive",
      definition: "Leaving a connection open after an answer, so that the next request can use it.",
    },
    "bad-gateway": {
      term: "502 Bad Gateway",
      definition:
        "A server in the middle says that it got no proper answer from the one behind it.",
    },
    goodput: {
      term: "Goodput",
      definition: "The work that was useful to somebody, and not only the work that was done.",
    },
    "load-shedding": {
      term: "Load shedding",
      definition: "Leaving some work out on purpose, so that the rest can be done in time.",
    },
  },
};
