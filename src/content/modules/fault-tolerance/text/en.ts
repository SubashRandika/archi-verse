import type { LocaleText } from "../../types";
import { enSteps } from "./en-steps";

/**
 * Fault Tolerance module, English. SERVER ONLY.
 * Source: docs/modules/fault-tolerance.md (approved 2026-12-26).
 */
export const en: LocaleText = {
  chapters: {
    "something-breaks": "Something always breaks",
    "keep-it-small": "Keep it small",
    "ready-for-the-next-one": "Ready for the next one",
  },
  scenarios: {
    "two-captains": {
      title: "Two captains",
      summary: "Shop 1 was only slow, and now both shops do the same job.",
    },
    "poison-order": {
      title: "The poison order",
      summary: "One strange order crashes every copy that touches it.",
    },
  },
  steps: enSteps,
  messages: {
    "two-kettles": "Two kettles: how much is that?",
    "total-nan": "The total: not a number",
    "total-60": "The total: 60 euros",
    order: "One kettle, please",
    ordered: "Ordered!",
    "ordered-no-stars": "Ordered! And there are no stars today",
    "error-page": "Sorry, the shop doesn’t work",
    "how-much": "How much is the kettle?",
    "three-euros": "3 euros",
    "thirty-euros": "30 euros",
    "one-parcel": "Your kettle is on its way",
    "two-parcels": "Your kettle is on its way, twice",
    "get-stars": "How many stars has the kettle?",
    "save-order": "Please write down this order",
    saved: "It’s written down",
    "save-paid": "Order 7: paid",
    "save-packed": "Order 7: packed as well",
    "save-sent": "Order 7: sent as well",
    "read-order": "How far is order 7?",
    "already-paid": "It’s paid already",
    "are-you-there": "Are you there?",
    "im-here": "Yes, I’m here",
    "start-again": "Start again",
    stop: "Please stop",
    "take-over": "Order 7 is your job now",
    "turn-2": "Order 7 is your job now. Your number is 2",
    "send-kettle": "Send Kai’s kettle",
    "send-1": "Send Kai’s kettle. My number is 1",
    "send-2": "Send Kai’s kettle. My number is 2",
    refused: "No, that number’s too old",
    "order-4": "Order 4, without an item",
    "next-orders": "The next order, please",
  },
  components: {
    page: {
      name: "Kai’s page",
      kind: "Client",
      beginner: {
        summary: "A passenger on the ship. If all goes well, they don’t notice anything.",
        analogy: "Like somebody asleep on a night train while the driver changes.",
        jobs: ["Shows the shop to Kai", "Sends Kai’s order"],
      },
      advanced: {
        summary:
          "The shop’s page in the browser. A fault becomes a failure only when it shows up here.",
        howItWorks:
          "It sends each request to the Front door, and never learns which copy of the shop has answered.",
        responsibilities: ["Send the order, with its order number", "Show what came back"],
        inputs: ["Kai’s taps", "Answers from the shop"],
        outputs: ["Requests to the Front door"],
        technologies: ["HTML, CSS and JavaScript"],
        examples: ["total: 60 ✓", "didn’t notice ✓"],
        advantages: ["Doesn’t need to know how many copies there are"],
        limitations: ["Without an answer, it can’t tell whether the order arrived"],
      },
      talksTo: ["Front door"],
    },
    door: {
      name: "Front door",
      kind: "Load balancer",
      beginner: {
        summary: "Shows everybody the way to a room that’s open.",
        analogy: "Like the person at a restaurant’s door who takes you to a free table.",
        jobs: ["Hands each order to one of the shops"],
      },
      advanced: {
        summary:
          "Hands each request to one of the copies, and leaves out the ones that don’t answer. It’s a single point of failure itself, unless there are two.",
        howItWorks:
          "It has a list of the copies, and takes turns between them. When one doesn’t answer, it takes it off the list, or tries the other one.",
        responsibilities: [
          "Share out the requests",
          "Leave out copies that don’t answer",
          "Try another copy, if that’s safe",
        ],
        inputs: ["Requests from browsers", "News about which copies are well"],
        outputs: ["Each request, to one copy"],
        technologies: ["NGINX", "HAProxy", "A cloud load balancer"],
        examples: ["then I’ll ask Shop 2", "no answer? ask Shop 2"],
        advantages: ["Copies can come and go, and nobody notices"],
        limitations: ["If there’s only one, everything stops with it"],
      },
      talksTo: ["Kai’s page", "Shop 1", "Shop 2", "Lookout"],
    },
    shop1: {
      name: "Shop 1",
      kind: "Web server",
      beginner: {
        summary: "The first engine.",
        analogy: "Like the first of two cashiers in a supermarket.",
        jobs: ["Works out the total", "Takes orders: pay, pack and send"],
      },
      advanced: {
        summary:
          "A copy of the shop’s server. It keeps nothing important to itself, so it can stop at any time.",
        howItWorks:
          "It works through an order step by step, and writes each step into the Orders DB. For the stars it asks Reviews, with a few connections only.",
        responsibilities: [
          "Check what comes in",
          "Write down each step",
          "Limit how much each service may use up",
        ],
        inputs: ["Requests from the Front door"],
        outputs: ["Answers for Kai", "Orders in the Orders DB"],
        technologies: ["Node.js", "Containers"],
        examples: ["comma? that means 30", "3 lines for Reviews"],
        advantages: ["Can be stopped and started without losing an order"],
        limitations: ["Has the same bugs as Shop 2"],
      },
      talksTo: ["Front door", "Lookout", "Reviews", "Orders DB"],
    },
    shop2: {
      name: "Shop 2",
      kind: "Web server",
      beginner: {
        summary: "The second engine, for when the first one stops.",
        analogy: "Like the second cashier, who opens when the first one goes home.",
        jobs: ["Does the same as Shop 1", "Carries on when Shop 1 stops"],
      },
      advanced: {
        summary:
          "The same program as Shop 1. It helps against everything that hits only one copy, and not against a bug that both have.",
        howItWorks:
          "It runs all the time, and takes its share of the orders. When it gets an order that somebody has begun, it first reads how far it is.",
        responsibilities: [
          "Have enough room to do all the work alone",
          "Read the logbook before it carries on",
        ],
        inputs: ["Requests from the Front door"],
        outputs: ["Answers for Kai", "Orders in the Orders DB"],
        technologies: ["Node.js", "Containers"],
        examples: ["open, too ✓", "what’s done already?"],
        advantages: ["The shop stays open when one copy stops"],
        limitations: ["Costs as much as the first one", "Needs the same database"],
      },
      talksTo: ["Front door", "Lookout", "Orders DB"],
    },
    lookout: {
      name: "Lookout",
      kind: "Supervisor",
      beginner: {
        summary: "Sits up on the mast, looks around, and rings the bell.",
        analogy: "Like a lifeguard on a high chair at the pool.",
        jobs: ["Asks the shops whether they’re well", "Starts them again", "Calls Mia"],
      },
      advanced: {
        summary:
          "Checks whether the copies are alive, starts them again with growing pauses, and calls a person when that doesn’t help.",
        howItWorks:
          "It sends each copy a small request every few seconds. After several missing answers in a row, it takes the copy for dead, and starts it again.",
        responsibilities: [
          "Notice when a copy stops or goes silent",
          "Start it again, and wait longer each time",
          "Know when to give up",
        ],
        inputs: ["Answers from the shops", "The news that a process has ended"],
        outputs: ["Restarts", "News for the Front door", "A call to a person"],
        technologies: ["Kubernetes", "systemd", "Erlang supervisors"],
        examples: ["3 calls, no answer", "10 s, 20 s, 40 s…"],
        advantages: ["Works at three in the morning, too"],
        limitations: ["Can’t tell slow from dead", "Doesn’t notice wrong answers"],
      },
      talksTo: ["Front door", "Shop 1", "Shop 2"],
    },
    reviews: {
      name: "Reviews",
      kind: "Service",
      beginner: {
        summary: "The flag. Pretty, but the ship sails without it.",
        analogy: "Like the cherry on top of an ice cream.",
        jobs: ["Says how many stars the kettle has"],
      },
      advanced: {
        summary:
          "A service of its own for the stars. When it’s slow, it may use up only its own share of the connections.",
        howItWorks:
          "The shop asks it for each page. If too many questions are waiting already, the shop doesn’t ask, and shows the page without stars.",
        responsibilities: ["Give the stars for a product"],
        inputs: ["Questions from the shops"],
        outputs: ["Stars and reviews"],
        technologies: ["A service with its own database"],
        examples: ["without me: fine", "no answer…"],
        advantages: ["Can stop without closing the shop"],
        limitations: ["Without a wall, it can hold up everything else"],
      },
      talksTo: ["Shop 1"],
    },
    db: {
      name: "Orders DB",
      kind: "Database",
      beginner: {
        summary: "The logbook.",
        analogy: "Like a bookmark that shows everybody where to read on.",
        jobs: ["Remembers every order, and how far it is"],
      },
      advanced: {
        summary:
          "Holds each order and how far it is, so that any copy can carry on. Both shops share it, and that makes it the next part to double.",
        howItWorks:
          "The shops write each step of an order here as soon as it’s done. It also counts the tries, and refuses changes from an old turn.",
        responsibilities: [
          "Keep each order’s steps",
          "Refuse an old turn",
          "Put an order aside after a few tries",
        ],
        inputs: ["Orders and steps from both shops"],
        outputs: ["How far an order is", "The next order"],
        technologies: ["PostgreSQL", "MySQL", "A managed cloud database"],
        examples: ["1. paid", "1 is too old: no ✓"],
        advantages: ["An order survives when a shop stops"],
        limitations: ["While there’s only one, both shops stop with it"],
      },
      talksTo: ["Shop 1", "Shop 2"],
    },
  },
  badges: {
    "price-comma": "price: 30,00",
    nan: "2 × price = NaN",
    "total-nan": "total: NaN ✗",
    "comma-means": "comma? that means 30",
    "total-60": "total: 60 ✓",
    "fine-without": "without me: fine",
    "no-shop": "without me: no shop",
    "no-orders": "without me: no orders",
    "no-way-in": "without me: no way in",
    stopped: "stopped ✗",
    "error-page": "error page ✗",
    "open-too": "open, too ✓",
    "ask-shop2": "then I’ll ask Shop 2",
    ordered: "ordered ✓",
    "cant-sell": "can’t sell ✗",
    "no-answer": "no answer…",
    "ten-busy": "10 of 10 lines busy ✗",
    "cant-buy": "can’t buy ✗",
    "three-lines": "3 lines for Reviews",
    "no-stars": "no stars, but bought ✓",
    crashed: "crashed ✗",
    "saw-that": "I saw that ✓",
    stuck: "stuck…",
    "three-calls": "3 calls, no answer",
    "three-euros": "kettle: 3 euros",
    "thirty-euros": "kettle: 30 euros",
    "both-answer": "both answer ✓",
    "three-or-thirty": "3 or 30?",
    "mixed-up": "all mixed up ✗",
    "start-clean": "start again, clean",
    "like-new": "like new ✓",
    longer: "10 s, 20 s, 40 s…",
    enough: "that’s enough: Mia!",
    paid: "1. paid",
    "whats-done": "what’s done already?",
    "then-pack": "then I’ll pack it",
    "all-done": "paid, packed, sent ✓",
    "paid-once": "one kettle, paid once ✓",
    drill: "drill: stop Shop 1",
    "on-purpose": "stopped on purpose",
    "still-asking": "still asking Shop 1",
    "stop-drill": "stop the drill!",
    "ask-other": "no answer? ask Shop 2",
    "didnt-notice": "didn’t notice ✓",
    frozen: "frozen…",
    "one-gone": "Shop 1 is gone",
    "sent-it": "sent it ✓",
    "where-was-i": "where was I? Sending!",
    "sent-twice": "sent twice ✗",
    "two-kettles": "two kettles? ✗",
    "number-1": "number 1, frozen…",
    "number-2": "I’m number 2 ✓",
    "newest-2": "newest: 2",
    "too-old": "1 is too old: no ✓",
    "one-kettle": "one kettle ✓",
    "crash-4": "order 4: crash ✗",
    "four-first": "4 first, then 5 to 10",
    again: "again, and again…",
    "where-kettle": "where’s my kettle? ✗",
    "try-3": "order 4: try 3 of 3",
    aside: "order 4: put aside",
    "five-to-ten": "5 to 10: done ✓",
    "there-it-is": "there it is ✓",
    "mia-four": "Mia, see order 4",
  },
  glossary: {
    fault: {
      term: "Fault",
      definition: "The cause of a problem, such as a bug, a broken disk or a typing mistake.",
    },
    error: {
      term: "Error",
      definition:
        "Something wrong inside the system, because of a fault. Nobody may have seen it yet.",
    },
    failure: {
      term: "Failure",
      definition: "The system doesn’t do its job, and people notice.",
    },
    "fault-tolerance": {
      term: "Fault tolerance",
      definition: "Doing the job correctly although some parts are broken.",
    },
    "single-point-of-failure": {
      term: "Single point of failure",
      definition: "One part that takes everything down with it when it stops.",
    },
    "load-balancer": {
      term: "Load balancer",
      definition: "A part in front of several copies that hands each request to one of them.",
    },
    redundancy: {
      term: "Redundancy",
      definition: "Having more copies of something than you need on a good day.",
    },
    failover: {
      term: "Failover",
      definition: "Switching to another copy when one stops.",
    },
    "correlated-failure": {
      term: "Correlated failure",
      definition: "Several parts fail together, because of the same cause.",
    },
    bulkhead: {
      term: "Bulkhead",
      definition:
        "A wall between parts of a system, so that trouble in one can’t use up what the others need.",
    },
    "connection-pool": {
      term: "Connection pool",
      definition: "A fixed number of open connections that are lent out and given back.",
    },
    "failure-detection": {
      term: "Failure detection",
      definition: "Finding out that a part has stopped, is silent or answers wrongly.",
    },
    "health-check": {
      term: "Health check",
      definition: "A small question, asked again and again, to see whether a part is well.",
    },
    "majority-vote": {
      term: "Majority vote",
      definition: "Several copies answer, and the answer that more than half of them give wins.",
    },
    supervisor: {
      term: "Supervisor",
      definition: "A program that watches other programs, and starts them again when they end.",
    },
    "crash-loop": {
      term: "Crash loop",
      definition: "A program that’s started again and again, and crashes each time.",
    },
    "exponential-backoff": {
      term: "Exponential backoff",
      definition: "Waiting twice as long before each new try, up to a limit.",
    },
    checkpoint: {
      term: "Checkpoint",
      definition: "Saved progress, from which the work can go on after a crash.",
    },
    "stateless-service": {
      term: "Stateless service",
      definition: "A service that keeps nothing important to itself, so any copy can carry on.",
    },
    "idempotency-key": {
      term: "Idempotency key",
      definition:
        "A number that stays the same when an order is sent again, so that it’s only done once.",
    },
    "chaos-engineering": {
      term: "Chaos engineering",
      definition:
        "Careful experiments that break something on purpose, to see whether the system stands up to it.",
    },
    "steady-state": {
      term: "Steady state",
      definition: "What normal looks like, in numbers, such as 99 of 100 orders that work.",
    },
    "blast-radius": {
      term: "Blast radius",
      definition: "How much is hit when something goes wrong.",
    },
    "split-brain": {
      term: "Split brain",
      definition: "Two copies both think that they’re in charge.",
    },
    lease: {
      term: "Lease",
      definition: "The right to do a job for a limited time. After that, somebody else may get it.",
    },
    "fencing-token": {
      term: "Fencing token",
      definition:
        "A number that grows with each turn, so that work from an old turn can be refused.",
    },
    "query-of-death": {
      term: "Query of death",
      definition: "A request whose content crashes every server that handles it.",
    },
    "dead-letter-queue": {
      term: "Dead-letter queue",
      definition:
        "A separate place for work that failed several times, so that a person can look at it.",
    },
  },
};
