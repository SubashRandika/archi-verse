import type { LocaleText } from "../../types";
import { enSteps } from "./en-steps";

/**
 * Distributed Tracing module, English. SERVER ONLY.
 * Source: docs/modules/distributed-tracing.md (approved 2026-12-28).
 */
export const en: LocaleText = {
  chapters: {
    strips: "Strips on the wall",
    "where-time-went": "Where did the time go?",
    "traces-that-help": "Traces that help",
  },
  scenarios: {
    "two-clocks": {
      title: "Two clocks",
      summary: "The answer seems to come before the question, because one clock is wrong.",
    },
    "small-strips": {
      title: "A staircase of small strips",
      summary: "40 quick questions, one after the other, and Kai has to wait all the same.",
    },
  },
  steps: enSteps,
  messages: {
    order: "A bouquet of roses, please",
    ordered: "Your bouquet’s ordered",
    "ask-stock": "Are there any roses left?",
    "in-stock": "Yes, 57 of them",
    "ask-payment": "Please take the money",
    paid: "It’s paid",
    "no-answer": "The bank doesn’t answer",
    "strip-order": "The strip for the whole order",
    "strip-stock": "The strip for checking the stock",
    "strip-pay": "The strip for taking the money",
    "who-asked-order": "This strip was asked for by Kai’s page",
    "who-asked-stock": "This strip was asked for by the Order service",
    "who-asked-pay": "This one was asked for by the Order service, too",
    "strip-red": "The strip for the try that failed",
    "strip-early": "A strip with a start that can’t be right",
    "strip-leaf": "A strip for a single leaf",
    "strip-number": "A strip with the order’s number as its name",
    "strip-tidy": "A strip with a good name, and the number as a detail",
    "strip-rose": "One of 40 tiny strips",
    "strip-roses": "One strip for all 40 roses",
    slip: "A bouquet to deliver, with the number of its trace",
    "three-slips": "Three orders, and the numbers of their traces",
    "strip-trip-alone": "A strip for one trip. But whose is it?",
    "strip-trip": "The strip for the trip, tied to three orders",
    "one-rose": "Is there one rose?",
    "one-yes": "Yes",
    "all-roses": "Are there 40 roses?",
    "all-yes": "Yes, there are enough",
  },
  components: {
    page: {
      name: "Kai’s page",
      kind: "Client",
      beginner: {
        summary: "That’s you, with the idea for a kite. Your strip hangs at the very top.",
        analogy: "Like the person who starts the stopwatch, and stops it again at the end.",
        jobs: ["Orders a bouquet", "Waits for the answer", "Writes the longest strip"],
      },
      advanced: {
        summary:
          "Starts the trace, and makes the root span. Only here can you see the network and the drawing as well.",
        howItWorks:
          "When Kai taps on Order, it makes a trace ID and a span, and sends both along in the traceparent header. Its span ends when the answer’s on the screen. It sends its strip to Mia’s desk, too, but there’s no wire for that in the picture.",
        responsibilities: ["Start the trace", "Pass the trace ID on", "Measure what Kai feels"],
        inputs: ["Kai’s taps", "Answers from the Order service"],
        outputs: ["Orders for the Order service", "Its own strip"],
        technologies: ["HTML, CSS and JavaScript", "OpenTelemetry for browsers"],
        examples: ["my own strip: 0.9 s ✓", "I waited 0.9 s"],
        advantages: ["Sees the whole time, from the tap to the picture"],
        limitations: ["More JavaScript to load, and its clock may be wrong"],
      },
      talksTo: ["Order service"],
    },
    order: {
      name: "Order service",
      kind: "Backend service",
      beginner: {
        summary: "Grandpa, who organizes everything, and mostly waits for the others.",
        analogy: "Like a waiter who passes your order on to the kitchen, and waits there.",
        jobs: ["Takes the order", "Asks the others", "Puts what can wait into the To-do box"],
      },
      advanced: {
        summary:
          "Takes the order, asks the Stock service and the Payment service, and puts the delivery into the To-do box. Its span is long, but its self time is short.",
        howItWorks:
          "It reads the trace ID from the request, and makes a span with the page’s span as its parent. For each question to another service, it makes one more span, and passes on that span’s ID. What decides how long Kai waits is the order in which it asks.",
        responsibilities: [
          "Take orders",
          "Ask the other services, at the same time if possible",
          "Pass the trace ID on, even into the To-do box",
        ],
        inputs: ["Orders from Kai’s page", "Answers from the two services"],
        outputs: ["Questions to both services", "Slips for the To-do box", "Strips for Mia’s desk"],
        technologies: ["Node.js", "OpenTelemetry", "Containers"],
        examples: ["both at once ✓", "I’m only waiting"],
        advantages: ["One place that knows the whole order"],
        limitations: ["Looks slow, even if it’s only waiting for others"],
      },
      talksTo: ["Kai’s page", "Stock service", "Payment service", "To-do box", "Mia’s desk"],
    },
    stock: {
      name: "Stock service",
      kind: "Backend service",
      beginner: {
        summary: "Knows what’s in the cellar: sticks, string and pegs.",
        analogy: "Like somebody with a list of everything on the shelves.",
        jobs: ["Checks if there are enough flowers", "Writes a strip each time it’s asked"],
      },
      advanced: {
        summary:
          "Knows which flowers are there. It’s quick, but if somebody asks 40 times, that adds up.",
        howItWorks:
          "It looks up the flower in its database, and answers. Its span has the caller’s span as its parent. If it can take a whole list at once, nobody has to ask in a loop.",
        responsibilities: [
          "Know what’s in stock",
          "Answer for many flowers at once",
          "Give its strips a name that stays the same",
        ],
        inputs: ["Questions from the Order service"],
        outputs: ["Answers for the Order service", "Strips for Mia’s desk"],
        technologies: ["Node.js", "PostgreSQL", "Redis"],
        examples: ["flowers there? 0.3 s", "name: check the stock ✓"],
        advantages: ["Quick for a single question"],
        limitations: ["Making it faster doesn’t help while the Payment service takes longer"],
      },
      talksTo: ["Order service", "Mia’s desk"],
    },
    pay: {
      name: "Payment service",
      kind: "Backend service",
      beginner: {
        summary: "The glue. Everybody has to wait until it’s dry.",
        analogy: "Like the slowest one in a group of hikers.",
        jobs: ["Takes the money", "Asks the bank, and that takes a while"],
      },
      advanced: {
        summary:
          "Talks to the bank, and that takes the longest. So it’s on the critical path. Sometimes the bank doesn’t answer, and it has to be asked again.",
        howItWorks:
          "It passes the payment on to a bank, and waits. Each try has its own span, with its own status. The bank belongs to somebody else, so its part of the trace usually can’t be seen.",
        responsibilities: [
          "Reserve the money, and take it",
          "Say what kind of error it was",
          "Keep card numbers out of its strips",
        ],
        inputs: ["Payments from the Order service"],
        outputs: ["“Paid” or “failed” for the Order service", "Strips for Mia’s desk"],
        technologies: ["A payment company’s API", "Node.js"],
        examples: ["0.4 s of it is mine", "second try: paid ✓"],
        advantages: ["Every millisecond that’s saved here helps Kai"],
        limitations: ["Depends on a bank that you can’t make faster"],
      },
      talksTo: ["Order service", "Mia’s desk"],
    },
    box: {
      name: "To-do box",
      kind: "Queue",
      beginner: {
        summary: "A box for notes about things that can wait until the evening.",
        analogy: "Like the basket for the washing: it doesn’t have to be done straight away.",
        jobs: ["Keeps the slips", "Hands them out when the Courier service has time"],
      },
      advanced: {
        summary:
          "A queue. It holds work that nobody has to wait for. The trace ID has to go into the message, or the trail ends here.",
        howItWorks:
          "The Order service puts a message in, and goes on at once. The message carries the content and, next to it, the trace ID and the span ID. The box itself makes no strips here, but how long a slip was in it can be worked out from the times.",
        responsibilities: ["Keep the work safe", "Carry the trace ID along with each slip"],
        inputs: ["Slips from the Order service"],
        outputs: ["Slips for the Courier service"],
        technologies: ["RabbitMQ", "Amazon SQS", "Apache Kafka"],
        examples: ["3 orders waiting", "a number on each slip ✓"],
        advantages: ["Kai doesn’t have to wait for the delivery"],
        limitations: ["Without the IDs in the message, the two halves don’t fit together"],
      },
      talksTo: ["Order service", "Courier service"],
    },
    courier: {
      name: "Courier service",
      kind: "Backend service",
      beginner: {
        summary: "Mum, who empties the box in the evening, and does everything in one trip.",
        analogy: "Like a postman with one bag for the whole street.",
        jobs: ["Empties the To-do box", "Brings several bouquets in one trip"],
      },
      advanced: {
        summary:
          "Fetches several orders from the queue at once. Its span has links to all of them, instead of one parent.",
        howItWorks:
          "It takes a batch of messages, reads the trace ID and the span ID out of each one, and adds them to its own span as links. From each order, you can then get to the trip, and back again.",
        responsibilities: ["Deliver the bouquets", "Tie its strip to every order in the trip"],
        inputs: ["Slips from the To-do box"],
        outputs: ["Delivered bouquets", "One strip for each trip"],
        technologies: ["Node.js", "A worker process", "Containers"],
        examples: ["3 bouquets, one trip", "tied to all 3 ✓"],
        advantages: ["One trip for many orders saves a lot of work"],
        limitations: ["Works long after Kai got an answer, so Kai doesn’t see its errors"],
      },
      talksTo: ["To-do box", "Mia’s desk"],
    },
    desk: {
      name: "Mia’s desk",
      kind: "Dashboard",
      beginner: {
        summary: "The wall with all the strips on it.",
        analogy: "Like a big calendar where you can see who was busy, and when.",
        jobs: ["Collects the strips", "Hangs them below each other", "Shows the red ones"],
      },
      advanced: {
        summary:
          "Collects the spans, puts them together by trace ID and parent, and draws the waterfall.",
        howItWorks:
          "The strips arrive one by one, and in any order. The trace ID says which ones belong together, and the parent’s ID says what goes below what. If a clock was wrong, it can move a strip into place. Usually, there’s a collector in between. See Observability.",
        responsibilities: [
          "Put the traces together",
          "Draw them as a waterfall",
          "Find the slow and the failed ones",
        ],
        inputs: ["Strips from all four services, and from Kai’s page"],
        outputs: ["Waterfall diagrams for Mia"],
        technologies: ["Jaeger", "Grafana Tempo", "Zipkin"],
        examples: ["now it’s a family tree ✓", "the longest one counts ✓"],
        advantages: ["One picture for a request that went through many services"],
        limitations: ["Only shows what somebody has made a strip for"],
      },
      talksTo: ["Order service", "Stock service", "Payment service", "Courier service"],
    },
  },
  badges: {
    "too-slow": "0.9 s! Why?",
    "no-idea": "no idea",
    "flowers-03": "flowers there? 0.3 s",
    "money-04": "taking the money: 0.4 s",
    "whole-07": "the whole order: 0.7 s",
    "7-strips": "7 strips for one order ✓",
    "bouquet-ordered": "bouquet ordered ✓",
    "which-where": "which one belongs where?",
    "page-asked": "Kai’s page asked me",
    "order-asked": "Order service asked me",
    "order-asked-too": "Order service asked too",
    "very-top": "I’m at the very top",
    "family-tree": "now it’s a family tree ✓",
    "waited-09": "I waited 0.9 s",
    "only-07": "I only took 0.7 s",
    "whos-right": "who’s right?",
    "own-strip": "my own strip: 0.9 s ✓",
    "network-drawing": "0.2 s: network, drawing",
    "still-waiting": "still waiting…",
    "mine-longest": "mine is the longest",
    "slow-one": "so it’s the slow one?",
    "only-waiting": "I’m only waiting",
    "mine-03": "0.3 s of it is mine",
    "mine-04": "0.4 s of it is mine",
    "own-work": "own work: almost none ✓",
    "one-then-another": "first one, then another",
    "both-at-once": "both at once ✓",
    "twice-as-fast": "twice as fast!",
    "just-as-long": "just as long…",
    "all-wait": "all wait for me",
    "longest-counts": "the longest one counts ✓",
    "faster-now": "now I’m faster ✓",
    "that-was-quick": "that was quick! ✓",
    "bank-silent": "the bank’s silent ✗",
    "once-more": "I’ll try once more",
    "second-try": "second try: paid ✓",
    "red-try": "a red try, order’s fine",
    "two-tries": "2 tries, 2 strips ✓",
    "3-waiting": "3 orders waiting",
    "thanks-ordered": "thanks, ordered ✓",
    "one-trip": "3 bouquets, one trip",
    "whose-strip": "whose strip is this?",
    "number-on-slip": "a number on each slip ✓",
    "tied-to-3": "tied to all 3 ✓",
    "trip-7": "Kai’s bouquet: trip 7 ✓",
    "every-leaf": "a strip for every leaf",
    "200-strips": "200 strips. Help!",
    "name-number": "name: order 48213",
    "10000-names": "10,000 different names",
    "only-slow": "only what can be slow ✓",
    "name-kind": "name: check the stock ✓",
    "number-detail": "number: in the details ✓",
    "7-clear": "7 strips, all clear ✓",
    "asked-50": "asked at 5.0 s",
    "started-48": "started at 4.8 s",
    "before-asked": "answered before asked? ✗",
    "clock-slow": "my clock’s 0.2 s slow",
    "length-03": "my length: 0.3 s ✓",
    "length-04": "my length: 0.4 s ✓",
    moved: "moved into place ✓",
    "a-guess": "a guess, so careful",
    "clock-set": "clock set again ✓",
    "in-order": "all in order ✓",
    "rose-1": "is there a rose? 1 of 40",
    "001-each": "0.01 s each. Quick! ✓",
    "no-slow": "no slow strip…",
    staircase: "a staircase: 0.6 s ✗",
    "40-roses": "40 roses? One question ✓",
    "one-look": "one look, one answer ✓",
    "one-strip": "one strip: 0.02 s ✓",
    "ordered-already": "ordered already? ✓",
  },
  glossary: {
    span: {
      term: "Span",
      definition: "One piece of work in a trace, with a name, a start and an end.",
    },
    trace: {
      term: "Trace",
      definition: "The way of one request through all the parts, made of spans.",
    },
    attribute: {
      term: "Attribute",
      definition: "A detail on a span, with a name and a value, such as order = 48213.",
    },
    "parent-span": {
      term: "Parent span",
      definition: "The span that asked for this one. Each span has one at most.",
    },
    "root-span": {
      term: "Root span",
      definition: "The span at the very top. It has no parent, and stands for the whole request.",
    },
    "waterfall-diagram": {
      term: "Waterfall diagram",
      definition: "Shows the spans below each other, each from its start to its end.",
    },
    "network-time": {
      term: "Network time",
      definition: "The time that a question and its answer are on their way.",
    },
    "real-user-monitoring": {
      term: "Real User Monitoring",
      definition: "Numbers that come from the pages of real visitors.",
    },
    "self-time": {
      term: "Self time",
      definition: "The part of a span that none of its children covers.",
    },
    gap: {
      term: "Gap",
      definition: "Time in a trace that no span explains.",
    },
    profiler: {
      term: "Profiler",
      definition: "A tool that shows which function of a program needs how much time.",
    },
    "critical-path": {
      term: "Critical path",
      definition: "The chain of spans that decides when everything’s finished.",
    },
    "parallel-requests": {
      term: "Parallel requests",
      definition: "Requests that are on their way at the same time.",
    },
    bottleneck: {
      term: "Bottleneck",
      definition: "The slowest place, which everybody else has to wait for.",
    },
    "span-status": {
      term: "Span status",
      definition: "Says if a span ended with an error or not.",
    },
    "span-event": {
      term: "Span event",
      definition: "A short note on a span, about one moment in it.",
    },
    retry: {
      term: "Retry",
      definition: "Another try after one that failed.",
    },
    "span-link": {
      term: "Span link",
      definition: "Ties a span to others, even in other traces, without being their child.",
    },
    "context-propagation": {
      term: "Context propagation",
      definition: "Passing the trace ID on from one part to the next.",
    },
    batch: {
      term: "Batch",
      definition: "Several pieces of work that are done in one go.",
    },
    "span-name": {
      term: "Span name",
      definition: "Says what kind of work it is, and not which order it was.",
    },
    "automatic-instrumentation": {
      term: "Automatic instrumentation",
      definition: "A library makes the spans, and you don’t have to write them yourself.",
    },
    sampling: {
      term: "Sampling",
      definition: "Keeping only some of the traces, because all of them would be too many.",
    },
    "clock-skew": {
      term: "Clock skew",
      definition: "The clocks of two computers don’t show the same time.",
    },
    ntp: {
      term: "NTP",
      definition: "The Network Time Protocol. Computers use it to set their clocks.",
    },
    "monotonic-clock": {
      term: "Monotonic clock",
      definition: "A clock that only goes forward, and is good for measuring lengths.",
    },
    "n-plus-one": {
      term: "N+1 problem",
      definition: "One question for the list, and then one more for each thing on it.",
    },
    batching: {
      term: "Batching",
      definition: "Asking about many things in one question.",
    },
  },
};
