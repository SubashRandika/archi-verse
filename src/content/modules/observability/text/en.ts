import type { LocaleText } from "../../types";
import { enSteps } from "./en-steps";

/**
 * Observability module, English. SERVER ONLY.
 * Source: docs/modules/observability.md (approved 2026-12-27).
 */
export const en: LocaleText = {
  chapters: {
    "seeing-inside": "Seeing inside",
    "good-clues": "Leaving good clues",
    "finding-the-answer": "Finding the answer",
  },
  scenarios: {
    "broken-trail": {
      title: "The trail breaks off",
      summary: "One service forgets to pass the number on, and the slow part disappears.",
    },
    "one-in-a-hundred": {
      title: "One in a hundred",
      summary: "Keeping only a few trails is cheaper. But what if the important one is gone?",
    },
  },
  steps: enSteps,
  messages: {
    order: "One ticket, please",
    "order-voucher": "One ticket, and I’ve got a voucher",
    pay: "One ticket, and here’s my card",
    ticket: "Here’s your ticket",
    failed: "Sorry, that didn’t work",
    check: "Is this voucher all right?",
    valid: "Yes, it’s all right",
    "traced-order": "An order with the number 4bf9",
    "traced-check": "A question with the number 4bf9",
    "not-sampled": "An order whose trail isn’t kept",
    health: "Are you all right?",
    healthy: "Yes, I’m fine",
    metric: "One more slow order",
    errors: "Lots of orders are failing",
    busy: "Very busy, but nobody’s waiting",
    span: "One piece of the trail 4bf9",
    "other-trail": "A piece with another number",
    "whole-trail": "The whole trail 4bf9",
    log: "What the Ticket service was doing",
    "mixed-lines": "Notes from lots of orders",
    "six-lines": "The six notes with 4bf9",
    vague: "Something was slow",
    details: "A clue with all the details",
    "disk-full": "There’s no room on the disk",
    "two-heaps": "The slow orders, and the good ones",
    secret: "A clue with a card number in it",
    slipped: "A clue with a password in it",
    clean: "The same clue, without the password",
    receipt: "Your clue has arrived",
    batch: "Lots of clues in one go",
  },
  components: {
    page: {
      name: "Kai’s page",
      kind: "Client",
      beginner: {
        summary: "The child who’s looking forward to the cake. Is it there, or isn’t it?",
        analogy: "Like somebody who’s hungry, and doesn’t care why the cake’s gone.",
        jobs: ["Sends Kai’s order", "Shows the ticket when it’s there"],
      },
      advanced: {
        summary:
          "The shop’s page on Kai’s phone. What Kai feels here is the symptom, and everything else is a clue.",
        howItWorks:
          "It sends the order to the Front door and waits for the ticket. If something goes wrong, it can show the trace ID, so that Kai can tell the shop which order it was.",
        responsibilities: ["Send the order", "Show honestly how it went"],
        inputs: ["Kai’s taps", "Answers from the shop"],
        outputs: ["Orders to the Front door"],
        technologies: ["HTML, CSS and JavaScript"],
        examples: ["still waiting…", "here’s your ticket ✓"],
        advantages: ["Shows what really matters: what a customer feels"],
        limitations: ["Doesn’t know why it’s slow"],
      },
      talksTo: ["Front door"],
    },
    door: {
      name: "Front door",
      kind: "Gateway",
      beginner: {
        summary: "It puts a stamp under everybody’s shoes.",
        analogy: "Like the desk at the pool where everybody gets a wristband with a number.",
        jobs: ["Gives every order a number", "Counts the slow ones"],
      },
      advanced: {
        summary:
          "Starts a trace for every order, and counts orders, errors and time. So it’s the best place for the first metric.",
        howItWorks:
          "It makes up a trace ID for each new order, writes it in the traceparent header, and passes the order on. It sees every order from start to end, so it knows how long the whole trip took.",
        responsibilities: [
          "Start a trace, and pass its ID on",
          "Count orders, errors and slow answers",
          "Decide if numbers from strangers are accepted",
        ],
        inputs: ["Orders from browsers"],
        outputs: ["Orders with a trace ID", "Clues for the Collector"],
        technologies: ["NGINX", "Envoy", "An API gateway"],
        examples: ["you’re number 4bf9", "slow orders: one more"],
        advantages: ["Sees every order, so its numbers are complete"],
        limitations: ["Only sees that it’s slow behind it, and not why"],
      },
      talksTo: ["Kai’s page", "Ticket service", "Collector"],
    },
    tickets: {
      name: "Ticket service",
      kind: "Backend service",
      beginner: {
        summary: "Looks for a seat for you, and writes in the diary what it’s doing.",
        analogy: "Like a friend who books the seats, and keeps notes.",
        jobs: ["Books a seat", "Writes down what it does", "Passes the number on"],
      },
      advanced: {
        summary:
          "Books the seat, and asks the Voucher service if there’s a voucher. It has to pass the trace ID on, or the trail breaks off here.",
        howItWorks:
          "It reads the trace ID from the header, does its work in a span of its own, and puts the same trace ID with its own span ID into every call that it makes. Its clues go out in the background.",
        responsibilities: [
          "Book the seat",
          "Pass the trace ID on with every call",
          "Write down only what’s on the allow list",
        ],
        inputs: ["Orders from the Front door"],
        outputs: ["Tickets", "Questions about vouchers", "Clues for the Collector"],
        technologies: ["Node.js", "Containers"],
        examples: ["4bf9: passed on ✓", "only app and cinema ✓"],
        advantages: ["Knows the details that nobody else knows"],
        limitations: ["One forgotten header, and the trail is broken"],
      },
      talksTo: ["Front door", "Voucher service", "Collector"],
    },
    vouchers: {
      name: "Voucher service",
      kind: "Backend service",
      beginner: {
        summary:
          "Checks if your voucher’s real. Hardly anybody has one, so hardly anybody notices when it’s slow.",
        analogy: "Like a room at the end of the corridor that nobody goes into.",
        jobs: ["Checks vouchers", "Writes down how long it took"],
      },
      advanced: {
        summary:
          "Only 3 orders in 100 come here. That’s why the average looks fine, although every one of them is slow.",
        howItWorks:
          "It looks for the voucher and says if it’s valid. In the example, it reads through the whole list each time, and that takes about 800 ms. After the repair, it looks the voucher up directly.",
        responsibilities: ["Say if a voucher is valid", "Join the trace of whoever calls"],
        inputs: ["Questions from the Ticket service"],
        outputs: ["Yes or no", "Clues for the Collector"],
        technologies: ["Node.js", "Containers"],
        examples: ["took 812 ms", "reads the whole list ✗"],
        advantages: ["Can be repaired without touching the rest"],
        limitations: ["Its problems disappear in the average"],
      },
      talksTo: ["Ticket service", "Collector"],
    },
    collector: {
      name: "Collector",
      kind: "Telemetry",
      beginner: {
        summary:
          "The letterbox for clues. Somebody empties it, sorts everything, and takes it to the detective.",
        analogy: "Like a lost property office: everything that’s found goes there first.",
        jobs: ["Takes in all the clues", "Takes out what’s private", "Passes the rest on"],
      },
      advanced: {
        summary:
          "Takes telemetry from all the parts, removes what’s private, chooses what to keep, and passes it on in bundles.",
        howItWorks:
          "The parts send their metrics, spans and log lines here. It keeps them for a moment, cleans them, and can wait for a whole trace before it decides if the trace is worth keeping.",
        responsibilities: [
          "Accept clues quickly, so nobody waits",
          "Remove secrets that slipped through",
          "Choose which traces to keep",
        ],
        inputs: ["Clues from the three services"],
        outputs: ["Bundles of clues for Mia’s desk"],
        technologies: ["OpenTelemetry Collector", "Fluent Bit", "Vector"],
        examples: ["50 at a time ✓", "password removed ✓"],
        advantages: ["One place to clean, choose and pass on"],
        limitations: ["Needs memory, and has to be watched itself"],
      },
      talksTo: ["Front door", "Ticket service", "Voucher service", "Mia’s desk"],
    },
    desk: {
      name: "Mia’s desk",
      kind: "Dashboard",
      beginner: {
        summary: "The detective’s table, with all the clues on it.",
        analogy: "Like a pinboard with notes, and strings between the ones that belong together.",
        jobs: ["Shows all the clues", "Rings when customers notice something"],
      },
      advanced: {
        summary:
          "Shows metrics, traces and logs next to each other, and leads from one to the next by trace ID. This is where the alarm goes off.",
        howItWorks:
          "Prepared charts show the golden signals. For everything else, Mia asks questions: only slow orders, only app 2.3, only with a voucher. One click on a trace ID shows its log lines.",
        responsibilities: [
          "Raise the alarm for symptoms",
          "Lead from a metric to a trace, and on to its logs",
          "Answer questions that nobody prepared",
        ],
        inputs: ["Bundles of clues from the Collector"],
        outputs: ["Alarms for Mia", "Answers to Mia’s questions"],
        technologies: ["Grafana", "Jaeger", "A cloud’s monitoring service"],
        examples: ["alarm: orders fail ✗", "voucher? All of them! ✓"],
        advantages: ["All the clues in one place"],
        limitations: ["Can’t show what nobody wrote down"],
      },
      talksTo: ["Collector"],
    },
  },
  badges: {
    fine: "fine ✓",
    "all-green": "all green ✓",
    "still-waiting": "still waiting…",
    "average-45": "average: 45 ms",
    "but-why": "but why?",
    "your-ticket": "here’s your ticket ✓",
    "one-more-slow": "slow orders: one more",
    "815-ms": "815 ms in here",
    "old-plan": "loading an old plan…",
    "metric-slow": "metric: it’s slow",
    "trace-tickets": "trace: Ticket service",
    "log-plan": "log: old seating plan",
    "new-plan": "new plan ✓",
    "677-lines": "677 lines. Which ones?",
    "number-4bf9": "you’re number 4bf9",
    "passed-on": "4bf9: passed on ✓",
    "here-too": "4bf9: here, too ✓",
    "6-lines": "4bf9: only 6 lines ✓",
    "something-slow": "something was slow",
    "what-for-whom": "what? For whom?",
    "app-cinema": "app 2.3, cinema 14",
    "card-voucher": "card, with a voucher",
    "took-812": "took 812 ms",
    "now-i-can-ask": "now I can ask! ✓",
    paying: "paying by card…",
    "card-noted": "card number noted ✗",
    "copied-3": "already copied 3 times ✗",
    "all-read": "everybody can read it ✗",
    "only-app-cinema": "only app and cinema ✓",
    "password-removed": "password removed ✓",
    "nothing-private": "nothing private ✓",
    paid: "paid ✓",
    "slow-500": "slow today: 500 ms",
    "waiting-receipt": "waiting for a receipt",
    "in-background": "sent in the background ✓",
    "50-at-a-time": "50 at a time ✓",
    "few-lost": "a few got lost",
    "92-busy": "92% busy",
    "till-morning": "can wait till morning",
    "order-failed": "order failed ✗",
    alarm: "alarm: orders fail ✗",
    "5-ms": "5 ms ✓",
    "stops-here": "it stops here ✗",
    "log-disk": "log: the disk is full",
    "room-again": "room again ✓",
    "48-slow": "48 slow, 1,952 good",
    "not-app": "the app? No",
    "not-cinema": "the cinema? No",
    "voucher-all": "voucher? All of them! ✓",
    "whole-list": "reads the whole list ✗",
    "looks-up": "looks it up at once ✓",
    "and-then": "4bf9… and then?",
    "new-c07e": "new number: c07e",
    "two-halves": "two halves of a trail ✗",
    "one-trail": "one trail, 3 parts ✓",
    "812-of-830": "812 ms of 830",
    "so-many": "so many trails…",
    "keep-1": "keep 1 in 100",
    "not-this-one": "4bf9: not this one",
    "trails-none": "slow trails: none ✗",
    "wait-and-see": "let’s wait and see…",
    "slow-keep": "slow? Keep it! ✓",
    "good-1-in-100": "good ones: 1 in 100",
    "here-it-is": "4bf9: here it is ✓",
  },
  glossary: {
    observability: {
      term: "Observability",
      definition: "Being able to understand a system from the outside, by asking it questions.",
    },
    monitoring: {
      term: "Monitoring",
      definition: "Collecting numbers about a system, and showing them, so that you see how it is.",
    },
    instrumentation: {
      term: "Instrumentation",
      definition: "The code in a program that sends out metrics, traces and logs.",
    },
    metric: {
      term: "Metric",
      definition: "A number over time, such as how many orders failed each minute.",
    },
    log: {
      term: "Log",
      definition: "A message with a time, about something that a program did.",
    },
    trace: {
      term: "Trace",
      definition: "The way of one request through all the parts, from start to end.",
    },
    span: {
      term: "Span",
      definition: "One piece of work in a trace, with its name and how long it took.",
    },
    telemetry: {
      term: "Telemetry",
      definition: "Everything that a system says about itself: metrics, traces and logs.",
    },
    "trace-id": {
      term: "Trace ID",
      definition: "One number for the whole trip of a request. All its clues carry it.",
    },
    "trace-context": {
      term: "Trace context",
      definition: "The standard for passing the trace ID on, in a header called traceparent.",
    },
    "structured-log": {
      term: "Structured log",
      definition: "A log line made of named details, so that a machine can search and compare.",
    },
    attribute: {
      term: "Attribute",
      definition: "A detail with a name, such as cinema = 14.",
    },
    cardinality: {
      term: "Cardinality",
      definition: "How many different values a detail can have. Too many make metrics expensive.",
    },
    redaction: {
      term: "Redaction",
      definition: "Removing or masking what’s private before it’s stored.",
    },
    "allow-list": {
      term: "Allow list",
      definition: "A list of what’s allowed. Everything that isn’t on it stays out.",
    },
    "log-injection": {
      term: "Log injection",
      definition: "Text from a stranger that looks like a log line of its own.",
    },
    collector: {
      term: "Collector",
      definition: "A program that takes in telemetry, cleans it, and passes it on.",
    },
    opentelemetry: {
      term: "OpenTelemetry",
      definition: "An open standard, with tools, for making and sending telemetry.",
    },
    buffer: {
      term: "Buffer",
      definition: "A place with limited room where things wait until somebody picks them up.",
    },
    symptom: {
      term: "Symptom",
      definition: "What’s broken, seen from the outside. The cause is why.",
    },
    "golden-signals": {
      term: "Golden signals",
      definition: "Four numbers to watch first: latency, traffic, errors and saturation.",
    },
    alert: {
      term: "Alert",
      definition: "A message that asks a person to do something.",
    },
    correlation: {
      term: "Correlation",
      definition: "Two things happen together. One needn’t be the reason for the other.",
    },
    "unknown-unknowns": {
      term: "Unknown unknowns",
      definition: "Problems that nobody had thought of, so nobody prepared a check for them.",
    },
    "context-propagation": {
      term: "Context propagation",
      definition: "Passing the trace ID on from one part to the next.",
    },
    "automatic-instrumentation": {
      term: "Automatic instrumentation",
      definition: "A library makes spans and passes the trace ID on, without code of your own.",
    },
    sampling: {
      term: "Sampling",
      definition: "Keeping only a part of the traces, because all of them would be too many.",
    },
    "head-sampling": {
      term: "Head sampling",
      definition: "Deciding at the start of a trace if it’s kept.",
    },
    "tail-sampling": {
      term: "Tail sampling",
      definition: "Deciding at the end of a trace if it’s kept, when you know how it went.",
    },
  },
};
