import type { LocaleText } from "../../types";
import { enSteps } from "./en-steps";

/**
 * Health Checks module, English. SERVER ONLY.
 * Source: docs/modules/health-checks.md (approved 2026-12-27).
 */
export const en: LocaleText = {
  chapters: {
    "what-to-ask": "What to ask",
    "what-to-do": "What to do with the answer",
    "checks-you-can-trust": "Checks you can trust",
  },
  scenarios: {
    "fastest-shop": {
      title: "The fastest shop",
      summary: "A broken shop is done so quickly that it gets nearly all the customers.",
    },
    "polite-goodbye": {
      title: "The polite goodbye",
      summary: "A shop has to stop for an update, and nobody should lose an order.",
    },
  },
  steps: enSteps,
  messages: {
    look: "What’s a raincoat, and what does it cost?",
    price: "A raincoat, 25 euros",
    order: "One raincoat, please",
    ordered: "Bought!",
    "error-page": "Sorry, something went wrong",
    "try-later": "Too many people, please try again later",
    "are-you-okay": "Are you okay?",
    yes: "Yes!",
    no: "No, I can’t",
    awake: "Are you awake?",
    "awake-yes": "Yes, I’m awake",
    ready: "Are you ready for customers?",
    "not-yet": "Not now",
    "cant-read": "I can’t read my prices",
    typo: "What’s a raincot?",
    "dont-know": "I’ve never heard of that",
    restart: "Stop, and start again",
    "save-order": "Please write down this order",
    saved: "It’s written down",
    "db-there": "Are you there?",
    "old-password": "That password is wrong",
  },
  components: {
    page: {
      name: "Kai’s page",
      kind: "Client",
      beginner: {
        summary: "Wants a raincoat. If the asking works well, Kai doesn’t notice any of it.",
        analogy: "Like a parent at home who only wants to know if the trip went well.",
        jobs: ["Shows the shop to Kai", "Sends Kai’s order"],
      },
      advanced: {
        summary:
          "The shop’s page in the browser. What happens here is what counts in the end, whatever the checks say.",
        howItWorks:
          "It sends each request to the Front door, waits for a while, and shows the answer or an error. It doesn’t know which shop has answered, or that anybody asks them how they are.",
        responsibilities: [
          "Send the order, with its order number",
          "Give up after a while, and say so",
        ],
        inputs: ["Kai’s taps", "Answers from the shop"],
        outputs: ["Requests to the Front door"],
        technologies: ["HTML, CSS and JavaScript"],
        examples: ["no answer ✗", "bought ✓"],
        advantages: ["Shows what customers really get"],
        limitations: ["Can’t tell which shop is in trouble"],
      },
      talksTo: ["Front door"],
    },
    door: {
      name: "Front door",
      kind: "Load balancer",
      beginner: {
        summary: "The teacher. Asks everybody, and looks as well.",
        analogy: "Like a teacher who counts the children at every corner.",
        jobs: ["Asks the shops if they’re okay", "Sends people only to a shop that’s ready"],
      },
      advanced: {
        summary:
          "Sends requests only to shops that are ready. It asks regularly, watches real requests, and stays open if all of them seem ill.",
        howItWorks:
          "It sends each shop a small request at a fixed interval, and counts the misses in a row. After enough of them, it leaves the shop out, but goes on asking until it’s well again.",
        responsibilities: [
          "Ask each shop regularly",
          "Leave out a shop after enough misses, and let it back in",
          "Count the errors of real requests",
          "Stay open if all checks fail at once",
        ],
        inputs: ["Requests from browsers", "Answers to the health checks"],
        outputs: ["Each request, to one shop", "Health checks to every shop"],
        technologies: ["NGINX", "HAProxy", "A cloud load balancer"],
        examples: ["are you okay?", "a break for Shop 1"],
        advantages: ["Customers don’t notice when one shop is in trouble"],
        limitations: ["Only finds what it asks for", "Needs some time until it’s sure"],
      },
      talksTo: ["Kai’s page", "Shop 1", "Shop 2"],
    },
    shop1: {
      name: "Shop 1",
      kind: "Web server",
      beginner: {
        summary: "A child on the trip. In this story, always the one with the stone in the shoe.",
        analogy: "Like a friend who doesn’t say that something hurts, unless you ask.",
        jobs: ["Shows raincoats, and sells them", "Says how it is when somebody asks"],
      },
      advanced: {
        summary:
          "One copy of the shop’s server. It answers whether it’s alive and whether it’s ready, and speaks only for itself.",
        howItWorks:
          "It has two small addresses for checks. One only says that the program answers. The other one says whether it can serve customers now. Both are quick, and don’t wait in line.",
        responsibilities: [
          "Answer the checks quickly, even in a rush",
          "Say it’s ready only when it is",
          "Say so before it stops, and finish its work",
        ],
        inputs: ["Requests from the Front door", "Health checks"],
        outputs: ["Answers for Kai", "Yes or no to a check"],
        technologies: ["Node.js", "Containers"],
        examples: ["awake, not ready yet", "can’t read prices ✗"],
        advantages: ["Can tell others about trouble that nobody sees from outside"],
        limitations: ["May not know that it’s broken", "Can’t answer when it’s stuck"],
      },
      talksTo: ["Front door", "Caretaker", "Orders DB"],
    },
    shop2: {
      name: "Shop 2",
      kind: "Web server",
      beginner: {
        summary: "The other child, who has to carry more if the first one sits down.",
        analogy: "Like a friend who takes your bag for a while.",
        jobs: ["Shows raincoats, and sells them", "Does more when Shop 1 has a break"],
      },
      advanced: {
        summary:
          "The same program. It takes over the work when Shop 1 is left out, so every false alarm costs it something.",
        howItWorks:
          "It gets half of the requests, and all of them when Shop 1 is out. If the line gets too long, it says no at once instead of letting everybody wait.",
        responsibilities: [
          "Handle its share of the requests",
          "Let only a few people wait in line",
          "Answer the checks for itself",
        ],
        inputs: ["Requests from the Front door", "Health checks"],
        outputs: ["Answers for Kai", "Yes or no to a check"],
        technologies: ["Node.js", "Containers"],
        examples: ["all of them? Phew!", "20 in line, no more ✓"],
        advantages: ["Keeps the shop open while the other one recovers"],
        limitations: ["Can be next if it gets too much"],
      },
      talksTo: ["Front door", "Caretaker", "Orders DB"],
    },
    caretaker: {
      name: "Caretaker",
      kind: "Orchestrator",
      beginner: {
        summary:
          "The helper, who wakes up whoever has fallen asleep. But not somebody who’s only tying their shoes!",
        analogy: "Like somebody who turns a stuck toy off and on again.",
        jobs: ["Asks each shop if it’s awake", "Restarts a shop that’s stuck"],
      },
      advanced: {
        summary:
          "Asks each shop if it’s alive, and restarts it if it isn’t. In Kubernetes, that’s the kubelet’s job.",
        howItWorks:
          "It asks regularly, and counts the misses. A new shop first gets time to start. After too many misses, it stops the program and starts it again.",
        responsibilities: [
          "Give a new shop time to start",
          "Restart a shop that’s stuck for good",
          "Leave a shop alone that’s only busy or waiting",
        ],
        inputs: ["Answers to the liveness checks"],
        outputs: ["Restarts"],
        technologies: ["Kubernetes", "systemd", "A cloud’s auto-scaling group"],
        examples: ["are you awake?", "I’ll restart you!"],
        advantages: ["Repairs a stuck program without waking anybody at night"],
        limitations: [
          "Can’t repair something that all shops share",
          "Makes things worse if it asks the wrong question",
        ],
      },
      talksTo: ["Shop 1", "Shop 2"],
    },
    db: {
      name: "Orders DB",
      kind: "Database",
      beginner: {
        summary:
          "The bus that everybody is waiting for. If it’s late, that isn’t the children’s fault.",
        analogy: "Like the one water tap that the whole class drinks from.",
        jobs: ["Writes down every order"],
      },
      advanced: {
        summary: "Something that both shops share. If their checks ask for it, both fail together.",
        howItWorks:
          "Both shops save their orders here. They need it for buying, but not for showing a raincoat. So when it stops, the shops can still do a part of their work.",
        responsibilities: ["Keep the orders", "Have its own health check"],
        inputs: ["Orders from both shops"],
        outputs: ["A yes for each saved order"],
        technologies: ["PostgreSQL", "MySQL", "A managed cloud database"],
        examples: ["stopped ✗"],
        advantages: ["One place where all the orders are"],
        limitations: ["When it’s gone, no shop can sell anything"],
      },
      talksTo: ["Shop 1", "Shop 2"],
    },
  },
  badges: {
    "stuck-dots": "stuck…",
    "no-answer": "no answer ✗",
    "are-you-okay": "are you okay?",
    "im-okay": "I’m okay ✓",
    "break-shop1": "a break for Shop 1",
    bought: "bought ✓",
    "error-page": "error page ✗",
    "what-raincoat": "what’s a raincoat?",
    "25-euros": "25 euros ✓",
    "cant-read": "can’t read prices ✗",
    "are-you-awake": "are you awake?",
    "are-you-ready": "are you ready?",
    "awake-not-ready": "awake, not ready yet",
    ready: "ready ✓",
    stuck: "stuck ✗",
    "restart-you": "I’ll restart you!",
    "short-pause": "a short pause…",
    "one-miss-out": "one miss: out! ✗",
    "all-of-them": "all of them? Phew!",
    "only-sneezed": "I only sneezed!",
    "one-miss-wait": "one miss… I’ll wait",
    "here-i-am": "here I am ✓",
    stopped: "stopped ✗",
    "three-misses": "three misses: out",
    "no-db": "no Orders DB ✗",
    "shop-closed": "shop closed ✗",
    "buy-later": "25 euros, buy later ✓",
    "what-raincot": "what’s a raincot?",
    "dont-know": "I don’t know that ✗",
    "nobody-left": "nobody left: closed ✗",
    "all-ill": "all ill? I doubt that",
    "mia-look": "Mia, please look!",
    everybody: "everybody at once!",
    "40-before": "40 before you…",
    "no-answer-out": "no answer: out ✗",
    "80-in-line": "80 in line ✗",
    "still-waiting": "still waiting… ✗",
    "okay-busy": "I’m okay, just busy ✓",
    "20-in-line": "20 in line, no more ✓",
    "both-okay": "both okay ✓",
    "3-errors": "3 errors at Shop 1!",
    "having-break": "having a break…",
    "who-least": "who has the least?",
    "one-moment": "one moment, please",
    "error-next": "error! Next! Error! ✗",
    "so-quick": "Shop 1 is so quick!",
    "error-slowly": "error… slowly…",
    "kais-order": "Kai’s order…",
    "switched-off": "switched off ✗",
    "shop1-hello": "Shop 1? Hello?",
    "no-new": "no new ones, please",
    "to-shop2": "then to Shop 2",
    "all-done": "all done, bye!",
    "new-ready": "new, and ready ✓",
  },
  glossary: {
    "health-check": {
      term: "Health check",
      definition: "A small question, asked regularly, to find out if a server can do its work.",
    },
    "health-endpoint": {
      term: "Health endpoint",
      definition: "The address where a server answers health checks, such as /health.",
    },
    "load-balancer": {
      term: "Load balancer",
      definition: "A part in front of several copies that hands each request to one of them.",
    },
    liveness: {
      term: "Liveness",
      definition: "Is the program there, and does it answer? If not, a restart may help.",
    },
    "local-health-check": {
      term: "Local health check",
      definition: "A check of what belongs to one server alone, such as its disk.",
    },
    dependency: {
      term: "Dependency",
      definition: "Something else that a service needs for its work, such as a database.",
    },
    readiness: {
      term: "Readiness",
      definition: "Can the server take requests right now? If not, it’s left out for a while.",
    },
    "startup-probe": {
      term: "Startup probe",
      definition: "A check that gives a program time to start before the other checks begin.",
    },
    interval: {
      term: "Interval",
      definition: "The time from one check to the next.",
    },
    timeout: {
      term: "Timeout",
      definition: "How long you wait for an answer before it counts as a miss.",
    },
    "failure-threshold": {
      term: "Failure threshold",
      definition: "How many misses in a row it takes until something is done about it.",
    },
    "false-alarm": {
      term: "False alarm",
      definition:
        "A check says that something’s broken, but it isn’t. Also called a false positive.",
    },
    "deep-check": {
      term: "Deep check",
      definition: "A check that also asks the parts a server depends on, such as its database.",
    },
    "cascading-failure": {
      term: "Cascading failure",
      definition: "One failure causes the next one, until much more is down than at the start.",
    },
    "fail-open": {
      term: "Fail open",
      definition: "If the check can’t be trusted, let everything through.",
    },
    "fail-closed": {
      term: "Fail closed",
      definition: "If the check can’t be trusted, let nothing through.",
    },
    overload: {
      term: "Overload",
      definition: "More work arrives than a server can do in the same time.",
    },
    "load-shedding": {
      term: "Load shedding",
      definition: "Saying no to some requests at once, so that the others get an answer in time.",
    },
    "active-health-check": {
      term: "Active health check",
      definition: "Asking a server on purpose, even if no customer is there.",
    },
    "passive-health-check": {
      term: "Passive health check",
      definition: "Watching how real requests go, and drawing conclusions from that.",
    },
    "anomaly-detection": {
      term: "Anomaly detection",
      definition: "Comparing servers with each other, to find the one that behaves strangely.",
    },
    "least-requests": {
      term: "Least requests",
      definition: "Sending each request to the server with the fewest unfinished ones.",
    },
    "black-hole": {
      term: "Black hole",
      definition: "A broken server that attracts more and more requests, because it fails so fast.",
    },
    deployment: {
      term: "Deployment",
      definition: "Bringing a new version of a program to the servers.",
    },
    "connection-draining": {
      term: "Connection draining",
      definition: "Sending a server nothing new, and letting it finish what it has started.",
    },
    "graceful-shutdown": {
      term: "Graceful shutdown",
      definition: "Stopping in a way that no work is lost: finish first, and then stop.",
    },
  },
};
