import type { LocaleText } from "../../types";
import { enSteps } from "./en-steps";

/**
 * Redundancy module, English. SERVER ONLY.
 * Source: docs/modules/redundancy.md (approved 2026-12-27).
 */
export const en: LocaleText = {
  chapters: {
    "how-many-spares": "How many spares?",
    "two-notebooks": "Two notebooks",
    "spares-you-can-trust": "Spares you can trust",
  },
  scenarios: {
    "copied-mistake": {
      title: "The copied mistake",
      summary: "Somebody deletes all the orders, and the copy deletes them, too.",
    },
    "stopped-notebook": {
      title: "The notebook that stopped",
      summary: "The copy stopped following three weeks ago, and nobody has noticed.",
    },
  },
  steps: enSteps,
  messages: {
    order: "One kettle, please",
    ordered: "Ordered!",
    "error-page": "Sorry, the shop doesn’t work",
    "where-order": "Where’s my order?",
    "order-6": "Order 6 is here: a cup",
    "order-7": "Order 7 is here: a kettle",
    "not-found": "We don’t know that order",
    "please-start": "It’s your turn, please start",
    "read-prices": "What does everything cost?",
    prices: "All the prices",
    "save-order": "Please write down this order",
    saved: "It’s written down",
    "read-order": "Which orders has Kai got?",
    "no-rows": "None at all",
    "in-charge": "Are you only a copy?",
    "i-am": "No, I’m in charge",
    "pass-on": "Something new: please write it down, too",
    "copy-has-it": "I’ve written it down, too",
    "take-charge": "Now you’re in charge",
    "delete-all": "Delete all the orders",
  },
  components: {
    page: {
      name: "Kai’s page",
      kind: "Client",
      beginner: {
        summary: "Watches the match. If the substitutes are good, nobody up here notices anything.",
        analogy: "Like somebody in the audience who only sees that the play goes on.",
        jobs: ["Shows the shop to Kai", "Sends Kai’s order"],
      },
      advanced: {
        summary:
          "The shop’s page in the browser. It shows whether a spare took over in time, and it can send an order again if it has a number.",
        howItWorks:
          "It sends each request to the Front door, waits for a while, and shows the answer or an error. It never learns which copy has answered.",
        responsibilities: [
          "Send the order, with its order number",
          "Give up after a while, and say so",
        ],
        inputs: ["Kai’s taps", "Answers from the shop"],
        outputs: ["Requests to the Front door"],
        technologies: ["HTML, CSS and JavaScript"],
        examples: ["still waiting… ✗", "ordered ✓"],
        advantages: ["Doesn’t need to know how many copies there are"],
        limitations: ["Without an answer, it can’t tell whether the order arrived"],
      },
      talksTo: ["Front door"],
    },
    door: {
      name: "Front door",
      kind: "Load balancer",
      beginner: {
        summary: "The coach. Says who plays, and calls the next one.",
        analogy: "Like a teacher who sends each child to a table with a free chair.",
        jobs: ["Hands each order to one of the shops", "Calls the spare when it’s needed"],
      },
      advanced: {
        summary:
          "Hands requests to the shops that work, and leaves out the one that doesn’t. It needs a spare in another place itself.",
        howItWorks:
          "It knows all the shops, and takes turns between them. When one stops answering, it shares out that shop’s part among the others.",
        responsibilities: [
          "Share out the requests",
          "Leave out a shop that has stopped",
          "Send requests to a spare that takes over",
        ],
        inputs: ["Requests from browsers", "News about which shops are well"],
        outputs: ["Each request, to one shop"],
        technologies: ["NGINX", "HAProxy", "A cloud load balancer"],
        examples: ["rush: 70 a second", "Shop 3, your turn!"],
        advantages: ["If all copies work, nothing has to be started when one stops"],
        limitations: ["If there’s only one, everything stops with it"],
      },
      talksTo: ["Kai’s page", "Shop 1", "Shop 2", "Shop 3"],
    },
    shop1: {
      name: "Shop 1",
      kind: "Web server",
      beginner: {
        summary: "A player. In this story, always the one with the tummy ache.",
        analogy: "Like the first of three cooks in a kitchen.",
        jobs: ["Takes orders, as long as it’s well"],
      },
      advanced: {
        summary:
          "One copy of the shop’s server. It keeps no orders itself, so the others can go on without it.",
        howItWorks:
          "It gets a share of the requests, and saves each order in the Orders DB. Nothing is lost when it stops, apart from what it was just doing.",
        responsibilities: ["Handle its share of the requests", "Keep nothing to itself"],
        inputs: ["Requests from the Front door"],
        outputs: ["Answers for Kai", "Orders in the Orders DB"],
        technologies: ["Node.js", "Containers"],
        examples: ["I can do 50 a second", "in the north"],
        advantages: ["Easy to replace, because it remembers nothing"],
        limitations: ["Can only do so much in a second"],
      },
      talksTo: ["Front door", "Orders DB"],
    },
    shop2: {
      name: "Shop 2",
      kind: "Web server",
      beginner: {
        summary: "Another player, who can do just the same.",
        analogy: "Like the second cook, who knows all the same recipes.",
        jobs: ["Takes orders", "Does more when Shop 1 stops"],
      },
      advanced: {
        summary:
          "The same program. Without room to spare, it’s overloaded as soon as Shop 1 is gone.",
        howItWorks:
          "It runs all the time, and gets its share. When a shop stops, its share grows at once. If that’s more than it can do, a line forms, and people give up.",
        responsibilities: ["Handle its share of the requests", "Have room for a bit more"],
        inputs: ["Requests from the Front door"],
        outputs: ["Answers for Kai", "Orders in the Orders DB"],
        technologies: ["Node.js", "Containers"],
        examples: ["70 for 50: too many ✗", "35 for me ✓"],
        advantages: ["Is at work already when it’s needed"],
        limitations: ["Two aren’t enough if both are needed"],
      },
      talksTo: ["Front door", "Orders DB"],
    },
    shop3: {
      name: "Shop 3",
      kind: "Web server",
      beginner: {
        summary: "One more than you need. That’s the whole trick.",
        analogy: "Like one more umbrella by the door, just in case.",
        jobs: ["Helps out when another shop stops", "Works along, or waits until it’s called"],
      },
      advanced: {
        summary: "The +1 in N+1. It either works all the time, or waits: cold, warm or hot.",
        howItWorks:
          "If it works along, a stop only means a bigger share. If it waits, it first has to start and read the prices, unless it has done so already.",
        responsibilities: [
          "Be ready in time",
          "Have everything it needs before it’s called",
          "Know where to write after a change-over",
        ],
        inputs: ["Requests from the Front door"],
        outputs: ["Answers for Kai", "Orders in the database that’s in charge"],
        technologies: ["Node.js", "Containers", "An auto-scaling group"],
        examples: ["one more ✓", "on, prices ready ✓"],
        advantages: ["One shop may stop, even in a rush"],
        limitations: ["Costs money on good days, too", "Isn’t tested while it only waits"],
      },
      talksTo: ["Front door", "Orders DB", "Orders copy"],
    },
    db: {
      name: "Orders DB",
      kind: "Database",
      beginner: {
        summary: "The child with the book. Everybody calls their goals to this one.",
        analogy: "Like the one family calendar that everybody writes on.",
        jobs: ["Writes down every order", "Tells the copy about it"],
      },
      advanced: {
        summary: "The primary: the only place for writing. It passes each change on to the copy.",
        howItWorks:
          "It writes each change into a log, and sends that log to the copy. It says yes at once, or waits until the copy has the change on its disk as well.",
        responsibilities: [
          "Take all the writes",
          "Pass each change on",
          "Wait for the copy, where it matters",
        ],
        inputs: ["Orders from all the shops"],
        outputs: ["Answers for the shops", "A log of all changes, for the copy"],
        technologies: ["PostgreSQL", "MySQL", "A managed cloud database"],
        examples: ["yes! I’ll pass it on", "wait for the copy…"],
        advantages: ["One place for writing, so there’s no quarrel about what’s right"],
        limitations: ["When it stops, nobody can order until the copy is in charge"],
      },
      talksTo: ["Shop 1", "Shop 2", "Shop 3", "Orders copy"],
    },
    copy: {
      name: "Orders copy",
      kind: "Database",
      beginner: {
        summary: "The child with the second book, who writes everything down as well.",
        analogy: "Like a friend who takes the same notes in class.",
        jobs: ["Writes down each order, too", "Takes over when the Orders DB stops"],
      },
      advanced: {
        summary:
          "A replica. It follows the primary, can take over, and must be measured and tried out. It isn’t a backup.",
        howItWorks:
          "It receives the primary’s log, and applies each change. When it’s promoted, it stops following, and takes the writes itself.",
        responsibilities: ["Follow closely", "Say how far it is", "Take charge when it’s told to"],
        inputs: ["The log from the Orders DB"],
        outputs: ["Every order, once it’s in charge"],
        technologies: ["PostgreSQL streaming replication", "A standby in another zone"],
        examples: ["now I’m in charge ✓", "three weeks old ✗"],
        advantages: ["The orders survive when a database stops"],
        limitations: ["Copies mistakes as well", "Can fall behind without anybody noticing"],
      },
      talksTo: ["Orders DB", "Shop 3"],
    },
  },
  badges: {
    "can-50": "I can do 50 a second",
    "rush-70": "rush: 70 a second",
    stopped: "stopped ✗",
    "too-many": "70 for 50: too many ✗",
    "still-waiting": "still waiting… ✗",
    "one-more": "one more ✓",
    "35-for-me": "35 for me ✓",
    "35-too": "35 for me, too ✓",
    ordered: "ordered ✓",
    "one-each": "one for each of you",
    working: "working ✓",
    "only-waiting": "I’m only waiting…",
    "your-turn": "Shop 3, your turn!",
    "a-moment": "just a moment…",
    "switched-off": "switched off",
    "start-read": "start, read prices…",
    "waiting-waiting": "waiting, waiting…",
    "no-prices": "on, but no prices",
    waiting: "waiting…",
    "prices-ready": "on, prices ready ✓",
    "ask-db": "I’ll ask the Orders DB",
    "write-too": "I write it down, too",
    "order-7": "order 7 ✓",
    "order-7-too": "order 7, too ✓",
    "pass-it-on": "yes! I’ll pass it on",
    "what-8": "order 8? What’s that? ✗",
    "where-kettle": "where’s my kettle? ✗",
    "wait-for-copy": "wait for the copy…",
    "got-it": "I’ve got it ✓",
    "ordered-later": "ordered, a bit later ✓",
    "in-charge-now": "now I’m in charge ✓",
    "db-hello": "Orders DB? Hello? ✗",
    "cant-buy": "can’t buy ✗",
    "who-in-charge": "who’s in charge?",
    "now-the-copy": "now I’m the copy",
    "no-power": "no power ✗",
    "nobody-there": "nobody’s there ✗",
    north: "in the north",
    south: "in the south",
    east: "in the east",
    "my-spare": "and who’s my spare?",
    "waiting-a-year": "waiting for a year…",
    "old-password": "old password ✗",
    "your-turn-today": "your turn today!",
    "in-charge": "in charge ✓",
    "did-on-tuesday": "I did that on Tuesday ✓",
    "delete-all": "delete all orders ✗",
    "deleted-too": "deleted, too ✗",
    "no-orders": "no orders at all ✗",
    "where-order": "where’s my order? ✗",
    "last-backup": "last night’s backup",
    "plus-today": "+ today, until 14:59 ✓",
    "there-it-is": "there it is ✓",
    "no-news": "no news from there…",
    "order-7-8-9": "order 7, 8, 9… ✓",
    "weeks-old": "three weeks old ✗",
    "order-gone": "my order’s gone? ✗",
    "im-at-9": "I’m at order 9",
    "im-at-7": "I’m at order 7",
    "behind-2": "2 behind: call Mia!",
    "at-9-too": "at order 9, too ✓",
  },
  glossary: {
    redundancy: {
      term: "Redundancy",
      definition: "Having more copies of something than you need on a good day.",
    },
    "n-plus-1": {
      term: "N+1",
      definition: "As many as you need, and one more as a spare.",
    },
    overprovisioning: {
      term: "Overprovisioning",
      definition: "Paying for more room than you need today, so that the rest can carry the load.",
    },
    "active-active": {
      term: "Active-active",
      definition: "All copies work all the time. If one goes, the others take its share.",
    },
    "active-passive": {
      term: "Active-passive",
      definition: "One copy works, and another one waits until it’s needed.",
    },
    standby: {
      term: "Standby",
      definition: "A copy that waits, and takes over when the working one stops.",
    },
    "load-balancer": {
      term: "Load balancer",
      definition: "A part in front of several copies that hands each request to one of them.",
    },
    "cold-standby": {
      term: "Cold standby",
      definition: "A spare that’s switched off. It’s cheap, and takes longest to get ready.",
    },
    "warm-standby": {
      term: "Warm standby",
      definition:
        "A spare that’s running, but isn’t completely ready. What’s missing depends on who’s talking.",
    },
    "hot-standby": {
      term: "Hot standby",
      definition:
        "A spare that’s completely ready. In PostgreSQL, one that also answers reading questions.",
    },
    "stateless-service": {
      term: "Stateless service",
      definition: "A service that keeps nothing important to itself, so any copy can carry on.",
    },
    primary: {
      term: "Primary",
      definition: "The database that takes all the writes.",
    },
    replica: {
      term: "Replica",
      definition: "A copy of a database that follows the primary, and can take over from it.",
    },
    replication: {
      term: "Replication",
      definition: "Passing each change on to one or more copies, all the time.",
    },
    "asynchronous-replication": {
      term: "Asynchronous replication",
      definition:
        "Saying yes first, and telling the copy afterwards. It’s fast, and the newest changes can get lost.",
    },
    "synchronous-replication": {
      term: "Synchronous replication",
      definition: "Saying yes only when the copy has the change, too. It’s safer, and slower.",
    },
    failover: {
      term: "Failover",
      definition: "Switching to another copy when one stops.",
    },
    promotion: {
      term: "Promotion",
      definition: "Making a copy the new primary, so that it takes the writes.",
    },
    "availability-zone": {
      term: "Availability zone",
      definition:
        "One or more data centres with their own power, far enough from the others that they don’t fail together.",
    },
    "correlated-failure": {
      term: "Correlated failure",
      definition: "Several parts fail together, because of the same cause.",
    },
    "single-point-of-failure": {
      term: "Single point of failure",
      definition: "One part that takes everything down with it when it stops.",
    },
    switchover: {
      term: "Switchover",
      definition: "A change-over on purpose, at a time that you choose.",
    },
    backup: {
      term: "Backup",
      definition: "The data as it was at an earlier time, kept somewhere else.",
    },
    "point-in-time-recovery": {
      term: "Point-in-time recovery",
      definition: "Loading a backup, and repeating the changes since then up to a chosen moment.",
    },
    "replication-lag": {
      term: "Replication lag",
      definition: "How far a copy is behind the primary.",
    },
  },
};
