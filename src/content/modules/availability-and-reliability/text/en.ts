import type { LocaleText } from "../../types";
import { enSteps } from "./en-steps";

/**
 * Availability and Reliability module, English. SERVER ONLY.
 * Source: docs/modules/availability-and-reliability.md (approved 2026-12-27).
 */
export const en: LocaleText = {
  chapters: {
    "what-the-words-mean": "What the words mean",
    "making-a-promise": "Making a promise",
    "changing-the-number": "Changing the number",
  },
  scenarios: {
    "same-outage": {
      title: "Same outage, different hour",
      summary: "Twenty minutes at night, and twenty minutes in the morning rush.",
    },
    "budget-runs-out": {
      title: "The budget runs out",
      summary: "A new version has a mistake in it. How much does it cost?",
    },
  },
  steps: enSteps,
  messages: {
    order: "One rye bread, please",
    ordered: "Ordered!",
    "rye-bread": "Here’s your rye bread",
    "white-bread": "Here’s your… white bread",
    "order-cake": "One birthday cake, please",
    cake: "Here’s your birthday cake",
    "pay-later": "Ordered, and you pay at the counter",
    error: "Sorry, something went wrong",
    photo: "A photo of the cake, please",
    "no-photo": "No photo right now",
    charge: "Please take the money for one bread",
    paid: "It’s paid",
    "cant-charge": "I can’t take any money now",
    "save-order": "Please write down this order",
    saved: "It’s written down",
    "are-you-open": "Are you open?",
    "yes-open": "Yes, I’m open",
    "went-well": "This order went well",
    "went-wrong": "This order went wrong",
    "too-slow": "This order took 4 seconds",
  },
  components: {
    page: {
      name: "Kai’s page",
      kind: "Client",
      beginner: {
        summary: "The child at the counter. Is the right bread in the bag? That’s what counts.",
        analogy: "Like somebody who looks into the bag before going home.",
        jobs: ["Sends Kai’s order", "Shows what Kai really gets"],
      },
      advanced: {
        summary: "The shop’s page on Kai’s phone. Good or bad is decided here, not on the server.",
        howItWorks:
          "It sends the order to the Front door, and shows the answer. For Kai, a wrong answer, a late one and none at all are all bad, whatever the server thinks.",
        responsibilities: [
          "Send the order, with its order number",
          "Show clearly if it went well or not",
        ],
        inputs: ["Kai’s taps", "Answers from the bakery"],
        outputs: ["Orders to the Front door"],
        technologies: ["HTML, CSS and JavaScript"],
        examples: ["white bread?! ✗", "ordered ✓"],
        advantages: ["The closest you can get to what people feel"],
        limitations: ["Its own network can be worse than the bakery"],
      },
      talksTo: ["Front door"],
    },
    door: {
      name: "Front door",
      kind: "Load balancer",
      beginner: {
        summary:
          "The door that goes ding! It sees everybody who comes in, and how they go out again.",
        analogy: "Like a neighbour who always knows who’s been to the shop.",
        jobs: ["Lets every order in", "Tells the Scoreboard how it went"],
      },
      advanced: {
        summary:
          "Every order comes through here, so it’s a good place to count good and bad answers. It doesn’t see orders that got lost on the way to it.",
        howItWorks:
          "It passes each order on, and notes the status and the time of each answer. It sends that to the Scoreboard. It can’t see if the bread is the right one: somebody has to check that behind it.",
        responsibilities: ["Pass on every order", "Report the status and the time of each answer"],
        inputs: ["Orders from browsers", "Answers from the Order service"],
        outputs: ["Orders to the Order service", "A line for the Scoreboard for each order"],
        technologies: ["NGINX", "HAProxy", "A cloud load balancer"],
        examples: ["I’m open ✓", "cake photos: 99%"],
        advantages: ["Counts every order, whichever part made the mistake"],
        limitations: ["Doesn’t see what never arrives", "An open door doesn’t mean fresh bread"],
      },
      talksTo: ["Kai’s page", "Scoreboard", "Order service"],
    },
    board: {
      name: "Scoreboard",
      kind: "Monitoring",
      beginner: {
        summary:
          "The board on the wall, with a line for each child who went home with the right bread.",
        analogy: "Like the board at a football match, that shows everybody how it stands.",
        jobs: ["Counts good orders, and all orders", "Shows how many mistakes are left"],
      },
      advanced: {
        summary:
          "Counts good orders and all orders, compares them with the goal, and shows how much of the error budget is left.",
        howItWorks:
          "It adds up the reports of the last 30 days. Good orders divided by all orders is the SLI. Next to it stands the goal, the SLO. What’s left between the goal and 100% is the budget.",
        responsibilities: [
          "Work out the SLI all the time",
          "Compare it with the SLO",
          "Call somebody when the budget is going too fast",
        ],
        inputs: ["Reports from the Front door", "The goal that the team has chosen"],
        outputs: ["The SLI", "The rest of the error budget", "Alarms"],
        technologies: ["Prometheus", "Grafana", "A cloud’s monitoring service"],
        examples: ["good orders: 70%", "800 mistakes left"],
        advantages: ["One number that everybody can talk about"],
        limitations: ["Only as good as the rule for what counts as good"],
      },
      talksTo: ["Front door"],
    },
    orders: {
      name: "Order service",
      kind: "Backend service",
      beginner: {
        summary: "The baker, who puts everything together.",
        analogy: "Like a cook who needs flour, water and an oven.",
        jobs: ["Takes the order", "Asks for the money, and writes the order down"],
      },
      advanced: {
        summary:
          "Needs the Orders DB and a way to pay. Everything it can’t do without lowers its own number.",
        howItWorks:
          "For each order, it asks the Payment service for the money, and saves the order in the Orders DB. If there’s a second way to pay, a failed payment doesn’t have to stop the order.",
        responsibilities: [
          "Give the right answer, and in time",
          "Get around failures where that’s possible",
          "Go back quickly to the last good version",
        ],
        inputs: ["Orders from the Front door"],
        outputs: ["Answers for Kai", "Payments", "Saved orders"],
        technologies: ["Node.js", "Containers"],
        examples: ["or pay at the counter", "back to yesterday’s"],
        advantages: ["Decides itself what’s really needed for an order"],
        limitations: ["Can’t be better than the parts it can’t do without"],
      },
      talksTo: ["Front door", "Payment service", "Orders DB"],
    },
    pay: {
      name: "Payment service",
      kind: "Other company",
      beginner: {
        summary: "The machine for paying by card. The bakery can’t repair it.",
        analogy: "Like a toy that you’ve borrowed. If it breaks, you have to ask its owner.",
        jobs: ["Takes the money for the bread"],
      },
      advanced: {
        summary:
          "Belongs to another company, which has its own SLA. Customers don’t care whose fault it is.",
        howItWorks:
          "The Order service calls it over the internet. If it’s down, all you can do is wait, try again, or have another way to pay. Its SLA may give you some money back, but not your customers.",
        responsibilities: ["Take each payment exactly once", "Say clearly if it can’t"],
        inputs: ["Payments from the Order service"],
        outputs: ["Paid, or not"],
        technologies: ["A payment provider’s API over HTTPS"],
        examples: ["can’t take money ✗", "not now ✗"],
        advantages: ["You don’t have to build and guard it yourself"],
        limitations: ["Its bad days become yours, unless there’s another way"],
      },
      talksTo: ["Order service"],
    },
    db: {
      name: "Orders DB",
      kind: "Database",
      beginner: {
        summary: "The big book with all the orders.",
        analogy: "Like the only book of its kind in the house. Without it, everybody waits.",
        jobs: ["Keeps every order"],
      },
      advanced: {
        summary:
          "Without it, nobody can order. That makes it part of every row, so a spare is worth the most here.",
        howItWorks:
          "The Order service saves every order here before it says yes. There’s no way around that, so it’s a hard dependency.",
        responsibilities: ["Keep the orders safe", "Be there for every order"],
        inputs: ["Orders to save"],
        outputs: ["A yes for each saved order"],
        technologies: ["PostgreSQL", "MySQL", "A managed cloud database"],
        examples: ["99%", "a spare, please"],
        advantages: ["One place where all the orders are"],
        limitations: ["When it’s down, every order fails"],
      },
      talksTo: ["Order service"],
    },
  },
  badges: {
    "here-you-are": "here you are! ✓",
    "white-bread": "white bread?! ✗",
    "answered-100": "answered: 100%",
    "right-95": "right bread: 95%",
    "rye-bread": "rye bread ✓",
    "two-nines": "99%: 7 hours",
    "three-nines": "99.9%: 43 minutes",
    "four-nines": "99.99%: 4 minutes",
    stopped: "stopped ✗",
    "how-long": "closed? How long?",
    "back-10": "back after 10 min ✓",
    "this-month": "99.98% this month",
    "im-open": "I’m open ✓",
    "open-100": "open: 100%",
    "cant-take-money": "can’t take money ✗",
    "order-failed": "order failed ✗",
    "good-70": "good orders: 70%",
    "good-quick-53": "good and quick: 53%",
    "works-again": "works again ✓",
    ordered: "ordered ✓",
    "our-goal": "our goal: 99.9%",
    "our-promise": "our promise: 99.5%",
    "some-fail": "some orders fail…",
    "under-goal": "99.7%: under our goal",
    repaired: "repaired ✓",
    "1000-left": "1,000 mistakes left",
    "new-cakes": "new: birthday cakes!",
    "try-again": "try again, please",
    "800-left": "800 mistakes left",
    "got-cake": "birthday cake ✓",
    "99": "99%",
    "together-97": "together: 97%",
    "not-now": "not now ✗",
    "or-counter": "or pay at the counter",
    "ordered-later": "ordered, pay later ✓",
    "together-98": "together: 98%",
    "60-gone": "60 minutes gone",
    elsewhere: "I’ll go elsewhere ✗",
    "to-yesterday": "back to yesterday’s",
    "stopped-again": "stopped again ✗",
    "10-gone": "10 minutes gone",
    "four-for-all": "99.99% for all?",
    "a-spare": "a spare, please",
    "at-night-too": "somebody at night, too",
    "no-signal": "no signal…",
    "orders-9995": "orders: 99.95%",
    "photos-99": "cake photos: 99%",
    asleep: "zzz…",
    "clock-986": "by the clock: 98.6%",
    "orders-998": "by orders: 99.8%",
    "everybody-here": "everybody’s here!",
    "no-rolls": "no rolls today ✗",
    "orders-926": "by orders: 92.6%",
    "version-all": "new version for all!",
    "budget-0": "budget: 0 left ✗",
    "only-repairs": "only repairs now",
    "version-1-in-10": "new version for 1 in 10",
    "too-fast": "it’s going too fast!",
    "back-to-yesterday": "back to yesterday’s ✓",
    "993-left": "993 mistakes left",
  },
  glossary: {
    availability: {
      term: "Availability",
      definition: "How much of the time something does its job when somebody needs it, in percent.",
    },
    reliability: {
      term: "Reliability",
      definition: "It does the right thing, whenever it’s needed, over a long time.",
    },
    nines: {
      term: "Nines",
      definition: "How many nines the percentage has. 99.9% is called three nines.",
    },
    downtime: {
      term: "Downtime",
      definition: "The time in which something doesn’t work, or can’t be used.",
    },
    uptime: {
      term: "Uptime",
      definition: "The time in which something works, often given in percent.",
    },
    sli: {
      term: "SLI (service level indicator)",
      definition: "A measured number that says how good the service is right now.",
    },
    "uptime-check": {
      term: "Uptime check",
      definition: "Asking a page regularly if it’s there. It doesn’t show if orders work.",
    },
    slo: {
      term: "SLO (service level objective)",
      definition: "The team’s goal for an SLI, such as 99.9% good orders in 30 days.",
    },
    sla: {
      term: "SLA (service level agreement)",
      definition: "A contract with customers that says what happens if the promise is broken.",
    },
    "service-credit": {
      term: "Service credit",
      definition: "A part of the bill that you get back when a promise wasn’t kept.",
    },
    "error-budget": {
      term: "Error budget",
      definition: "How much may go wrong without missing the goal: 100% minus the SLO.",
    },
    "burn-rate": {
      term: "Burn rate",
      definition: "How fast the error budget is being used up. At 1, it lasts exactly long enough.",
    },
    "hard-dependency": {
      term: "Hard dependency",
      definition: "A part you can’t do without. If it fails, you fail, too.",
    },
    "soft-dependency": {
      term: "Soft dependency",
      definition: "A part whose failure your program can get around.",
    },
    "independent-failures": {
      term: "Independent failures",
      definition: "Failures that don’t have the same cause, so one says nothing about the other.",
    },
    mtbf: {
      term: "MTBF (mean time between failures)",
      definition: "How long something runs, on average, until it fails.",
    },
    mttr: {
      term: "MTTR (mean time to recover)",
      definition: "How long it takes, on average, until it works again after a failure.",
    },
    rollback: {
      term: "Rollback",
      definition: "Going back to the last version that worked.",
    },
    "diminishing-returns": {
      term: "Diminishing returns",
      definition: "Each further step costs more, and brings in less than the one before.",
    },
    "request-based-sli": {
      term: "Request-based SLI",
      definition: "Counts how many requests went well, out of all of them.",
    },
    "time-based-sli": {
      term: "Time-based SLI",
      definition: "Counts how many minutes it worked, out of all of them.",
    },
    "peak-load": {
      term: "Peak load",
      definition: "The time when the most requests arrive.",
    },
    "error-budget-policy": {
      term: "Error budget policy",
      definition: "What the team has agreed to do when the error budget is used up.",
    },
    "release-freeze": {
      term: "Release freeze",
      definition: "A time in which nothing new comes out, only important repairs.",
    },
    "canary-release": {
      term: "Canary release",
      definition: "A new version goes to a few people first, and to everybody only if it works.",
    },
  },
};
