import type { LocaleText } from "../../types";
import { enSteps } from "./en-steps";

/**
 * Logging module, English. SERVER ONLY.
 * Source: docs/modules/logging.md (approved 2026-12-27).
 */
export const en: LocaleText = {
  chapters: {
    "worth-reading": "Notes worth reading",
    "good-habits": "Good habits",
    "too-many-notes": "Too many notes",
  },
  scenarios: {
    "only-on-kais-phone": {
      title: "Only on Kai’s phone",
      summary: "The page is broken for Kai, but nobody at the shop hears about it.",
    },
    "notebook-full": {
      title: "The notebook is full",
      summary: "A log file that nobody shortens fills the disk, and the shop stands still.",
    },
  },
  steps: enSteps,
  messages: {
    rent: "I’d like to rent bike 7",
    rented: "The bike’s yours",
    return: "I’ve brought the bike back",
    ended: "Thanks, your rental’s ended",
    bill: "You’ve still got the bike",
    failed: "Sorry, that didn’t work",
    question: "What about my rental?",
    close: "Lock 7, please close",
    closed: "I’m closed",
    "no-answer": "The lock doesn’t answer",
    jammed: "A note: lock 7 jammed",
    vague: "A note that doesn’t say much",
    named: "A note with everything in it",
    "named-lock": "A note from the lock, with the same names",
    "four-notes": "The four notes about rental 42",
    "little-notes": "Lots of little notes, all mixed up",
    "info-note": "A note about what normally happens",
    "error-lock": "Lock 7 doesn’t answer",
    "error-shop": "The return failed",
    "three-errors": "Three errors, but only one problem",
    "with-cause": "One error, together with its cause",
    wide: "Everything about one return, in one line",
    "same-line": "The same line, again and again",
    counted: "The same again, 999 times",
    "flat-tyre": "Bike 3 has a flat tyre",
    found: "What happened to rental 42",
    "last-note": "The last note before the disk was full",
    search: "What happened yesterday?",
    "search-42": "Everything about rental 42, please",
    "search-error": "Only the errors, please",
    nothing: "Nothing found",
    report: "Something’s broken in the page",
    "report-note": "A note about the broken page",
    reports: "All the reports, sorted by app version",
    "new-map": "The repaired page",
  },
  components: {
    page: {
      name: "Kai’s page",
      kind: "Client",
      beginner: {
        summary:
          "Your cousin’s house. Whatever happens there, nobody at home knows about it, unless somebody writes a postcard.",
        analogy: "Like a friend on holiday: you only know how they are if they tell you.",
        jobs: ["Rents a bike, and gives it back", "Tells the shop when something’s broken"],
      },
      advanced: {
        summary:
          "The page on Kai’s phone. Its errors stay in Kai’s browser, unless the page sends them to the shop.",
        howItWorks:
          "It sends rentals and returns to the Bike shop. When something breaks in the page itself, it catches the error event, puts the app’s version next to it, and hands the report to the browser to send.",
        responsibilities: ["Send rentals and returns", "Report its own errors"],
        inputs: ["Kai’s taps", "Answers from the shop"],
        outputs: ["Requests to the Bike shop", "Error reports"],
        technologies: ["HTML, CSS and JavaScript", "sendBeacon", "Sentry"],
        examples: ["error: no map ✗", "error: sent home ✓"],
        advantages: ["Sees errors that never reach a server"],
        limitations: ["Runs on a device that you can’t look into"],
      },
      talksTo: ["Bike shop"],
    },
    shop: {
      name: "Bike shop",
      kind: "Backend service",
      beginner: {
        summary: "The neighbour who feeds Biscuit, and writes down what happened.",
        analogy: "Like somebody who puts a note on the fridge after each meal.",
        jobs: ["Rents bikes out", "Takes them back", "Writes one good note for each job"],
      },
      advanced: {
        summary:
          "Rents out bikes and takes them back. It writes one structured line for each job to standard output, and doesn’t care where that goes.",
        howItWorks:
          "While it works on a return, it collects the details in one object. At the end, it writes them as one line, even if the job failed. Errors from the Lock service are written down here, once, together with their cause.",
        responsibilities: [
          "Write one line for each job",
          "Choose the right level",
          "Write an error down once, with its cause",
        ],
        inputs: ["Requests from Kai’s page", "Answers from the Lock service"],
        outputs: ["Rentals", "Log lines on standard output"],
        technologies: ["Node.js", "Pino", "Winston"],
        examples: ["one note at the end ✓", "same again: 999 times ✓"],
        advantages: ["Knows the whole job, so its line can tell the whole story"],
        limitations: ["Writing too much makes it slow"],
      },
      talksTo: ["Kai’s page", "Lock service", "Log collector"],
    },
    lock: {
      name: "Lock service",
      kind: "Backend service",
      beginner: {
        summary: "It knows if the cage door is really shut.",
        analogy: "Like the person who goes round in the evening and checks all the doors.",
        jobs: ["Opens and closes the locks", "Says when one’s jammed"],
      },
      advanced: {
        summary:
          "Talks to the locks. It passes its errors on with their cause, and uses the same names for details as the Bike shop.",
        howItWorks:
          "It sends a command to a lock and waits for an answer. If none comes, it gives the error to the Bike shop, which decides what happens next. So the error isn’t written down on every floor.",
        responsibilities: [
          "Open and close the locks",
          "Pass errors on, with what it knows",
          "Use the same names as the others",
        ],
        inputs: ["Commands from the Bike shop"],
        outputs: ["Open or closed", "Log lines on standard output"],
        technologies: ["Node.js", "Containers"],
        examples: ["lock 7: no answer ✗", "rental 42, lock 7"],
        advantages: ["The only part that knows what the lock really did"],
        limitations: ["Doesn’t know what an error means for the customer"],
      },
      talksTo: ["Bike shop", "Log collector"],
    },
    collector: {
      name: "Log collector",
      kind: "Telemetry",
      beginner: {
        summary: "Grandma in the next room, who listens and writes everything down.",
        analogy:
          "Like somebody who picks up all the notes in the house, and puts them on the shelf.",
        jobs: ["Listens to all the programs", "Takes their notes to the shelf"],
      },
      advanced: {
        summary:
          "Picks up the output of all the programs, adds where it comes from, and passes it on in bundles.",
        howItWorks:
          "It reads what the programs write to standard output, usually from the place where Docker or Kubernetes keeps it. It adds the name of the service and the machine, and sends the lines to the Log store.",
        responsibilities: [
          "Pick up every line",
          "Add where it comes from",
          "Take the lines away before they’re deleted",
        ],
        inputs: ["Output of the Bike shop and the Lock service"],
        outputs: ["Bundles of lines for the Log store"],
        technologies: ["Fluent Bit", "Vector", "OpenTelemetry Collector"],
        examples: ["I’m listening ✓", "already collected ✓"],
        advantages: ["The programs don’t have to know where logs are kept"],
        limitations: ["If it’s too slow, lines get lost"],
      },
      talksTo: ["Bike shop", "Lock service", "Log store"],
    },
    store: {
      name: "Log store",
      kind: "Database",
      beginner: {
        summary: "The shelf with the notebooks, sorted by day.",
        analogy: "Like a shelf with a label on every folder, and a paper bin next to it.",
        jobs: ["Keeps the notes", "Finds them again", "Throws the old ones away"],
      },
      advanced: {
        summary:
          "Keeps the lines, finds them again by time and by details, and deletes them when their time is up.",
        howItWorks:
          "It sorts the lines by time, and keeps an index of some details, so that a search doesn’t have to read everything. A rule for each kind of line says how long it stays.",
        responsibilities: [
          "Keep lines safe from changes",
          "Find lines by time and by details",
          "Delete what’s too old",
        ],
        inputs: ["Bundles of lines from the Log collector"],
        outputs: ["Lines that Mia searches for"],
        technologies: ["Elasticsearch", "Grafana Loki", "A cloud’s logging service"],
        examples: ["rental 42: 4 notes ✓", "14 days, then gone ✓"],
        advantages: ["Survives when a program or its machine is gone"],
        limitations: ["Costs more with every line that you keep"],
      },
      talksTo: ["Log collector", "Mia’s desk"],
    },
    desk: {
      name: "Mia’s desk",
      kind: "Dashboard",
      beginner: {
        summary: "The family on holiday, who want to know how Biscuit is.",
        analogy: "Like reading a friend’s diary, but you’re allowed to.",
        jobs: ["Asks what happened", "Reads the notes"],
      },
      advanced: {
        summary:
          "Where Mia searches the lines, filters by level, and follows one rental through all the parts.",
        howItWorks:
          "Mia chooses a time and a few details, such as rental = 42 or level from error on. The Log store looks for the lines that fit, and they’re shown in the order in which they happened.",
        responsibilities: ["Search by time, level and details", "Show the lines in order"],
        inputs: ["Lines from the Log store"],
        outputs: ["Searches for the Log store"],
        technologies: ["Kibana", "Grafana", "A terminal"],
        examples: ["all in one line ✓", "found it at once ✓"],
        advantages: ["Explains a single case, down to the details"],
        limitations: ["Can’t show what nobody wrote down"],
      },
      talksTo: ["Log store"],
    },
  },
  badges: {
    "bringing-back": "bringing it back…",
    "still-have": "you still have it ✗",
    "no-idea": "yesterday? No idea",
    "lock-jammed": "18:42: lock 7 jammed",
    "is-back": "so it is back! ✓",
    "rental-ended": "rental ended ✓",
    "didnt-work": "didn’t work",
    "what-whose": "what didn’t? Whose?",
    "rental-bike": "rental 42, bike 7",
    "rental-lock": "rental 42, lock 7",
    "four-notes": "rental 42: 4 notes ✓",
    "now-i-get-it": "now I get it ✓",
    "debug-12": "debug: 12 notes each",
    "14010-notes": "14,010 notes",
    "wheres-error": "where’s the error?",
    "info-louder": "info and louder ✓",
    "2010-notes": "2,010 notes",
    "error-silent": "error: no answer ✗",
    "there-it-is": "there it is ✓",
    "20-little": "20 little notes…",
    "50-mixed": "50 returns, all mixed",
    "972-lines": "reading 972 lines…",
    "one-at-end": "one note at the end ✓",
    "50-notes": "50 returns, 50 notes ✓",
    "all-in-one": "all in one line ✓",
    "lock-silent": "lock 7: no answer ✗",
    "return-failed": "return failed ✗",
    "3-errors": "3 errors",
    "3-broken": "3 things broken?!",
    "pass-it-on": "I’ll pass it on",
    "once-cause": "once, with its cause ✓",
    "1-error": "1 error ✓",
    "needs-oil": "lock 7 needs oil ✓",
    "notes-with-me": "notes stay with me",
    "machine-replaced": "machine replaced ✗",
    "no-notes": "no notes at all ✗",
    "just-say-it": "I just say it ✓",
    listening: "I’m listening ✓",
    "kept-safe": "kept safe ✓",
    "still-here": "all still here ✓",
    "again-again": "lock 7: again, again…",
    "1000-lines": "1,000 lines each time",
    "slow-today": "slow today…",
    "only-lock-7": "lock 7, lock 7, lock 7",
    "same-999": "same again: 999 times ✓",
    "quick-again": "quick again ✓",
    "flat-tyre": "oh, a flat tyre! ✓",
    "three-years": "three years of notes",
    searching: "searching…",
    "14-days": "14 days, then gone ✓",
    "which-bike": "which bike was mine?",
    "found-at-once": "found it at once ✓",
    "nothing-happens": "nothing happens…",
    "error-no-map": "error: no map ✗",
    "nobody-asked": "nobody’s asked me",
    "0-errors": "0 errors ✓",
    "all-quiet": "all quiet today",
    "sent-home": "error: sent home ✓",
    "from-app-23": "from app 2.3, thanks ✓",
    "12-times": "12 times since noon",
    "only-app-23": "only in app 2.3 ✓",
    "map-back": "the map’s back ✓",
    "file-40gb": "log file: 40 GB",
    "disk-full": "disk full ✗",
    "cant-rent": "can’t rent a bike ✗",
    "last-0312": "last note: 03:12 ✗",
    "new-10mb": "new file every 10 MB ✓",
    "already-collected": "already collected ✓",
    "oldest-deleted": "oldest one: deleted ✓",
    "3-files": "3 files, no more ✓",
    "bike-rented": "bike rented ✓",
  },
  glossary: {
    log: {
      term: "Log",
      definition: "A list of what a program did, with a time next to everything.",
    },
    event: {
      term: "Event",
      definition: "Something that happened, such as a bike that was brought back.",
    },
    timestamp: {
      term: "Timestamp",
      definition: "The date and time when something happened.",
    },
    "structured-log": {
      term: "Structured log",
      definition: "A log line made of named details, so that a machine can search and count.",
    },
    utc: {
      term: "UTC",
      definition: "One time for the whole world, without summer and winter time.",
    },
    "log-level": {
      term: "Log level",
      definition: "How important a line is, for example debug, info, warn or error.",
    },
    threshold: {
      term: "Threshold",
      definition: "The level from which lines are written. Everything quieter is left out.",
    },
    "debug-log": {
      term: "Debug log",
      definition: "Very detailed lines, for whoever’s looking for a fault in the program.",
    },
    "canonical-log-line": {
      term: "Canonical log line",
      definition: "One line at the end of a job, with everything that’s known about it.",
    },
    "async-local-storage": {
      term: "AsyncLocalStorage",
      definition: "A place in Node where each job keeps its own details while it’s running.",
    },
    "stack-trace": {
      term: "Stack trace",
      definition: "The way through the program to the spot where an error happened.",
    },
    "error-cause": {
      term: "Error cause",
      definition: "The first error, kept inside the one that’s passed on.",
    },
    "uncaught-error": {
      term: "Uncaught error",
      definition: "An error that no part of the program has dealt with.",
    },
    "standard-output": {
      term: "Standard output",
      definition: "Where a program’s text goes. While you’re developing, that’s your terminal.",
    },
    "log-collector": {
      term: "Log collector",
      definition: "A program that picks up the lines of other programs, and passes them on.",
    },
    buffer: {
      term: "Buffer",
      definition: "A place with limited room where lines wait until they’re written.",
    },
    "log-flood": {
      term: "Log flood",
      definition: "So many lines in a short time that they’re in the way.",
    },
    "rate-limit": {
      term: "Rate limit",
      definition: "The most of something that’s allowed in a certain time.",
    },
    "back-pressure": {
      term: "Back pressure",
      definition: "Whoever receives something is too slow, so whoever sends it has to wait.",
    },
    retention: {
      term: "Retention",
      definition: "How long something is kept before it’s deleted.",
    },
    index: {
      term: "Index",
      definition: "A sorted list that shows where to find something, like in a book.",
    },
    "log-store": {
      term: "Log store",
      definition: "A database for log lines, where you can search them.",
    },
    console: {
      term: "Console",
      definition: "Where a browser shows what a page logs. Only that person can see it.",
    },
    "send-beacon": {
      term: "sendBeacon",
      definition: "Hands a small report to the browser, which sends it even if the page is left.",
    },
    "error-tracking": {
      term: "Error tracking",
      definition: "Collecting errors from pages and programs, and putting the same ones together.",
    },
    "source-map": {
      term: "Source map",
      definition: "A list that leads from squeezed code back to the code that you wrote.",
    },
    "disk-space": {
      term: "Disk space",
      definition: "The room on a disk. All the programs on that machine share it.",
    },
    "log-rotation": {
      term: "Log rotation",
      definition: "Starting a new file regularly, and deleting the oldest one.",
    },
  },
};
