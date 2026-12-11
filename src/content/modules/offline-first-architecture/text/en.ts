import type { LocaleText } from "../../types";
import { enSteps } from "./en-steps";

/**
 * Offline-First Architecture module, English. SERVER ONLY.
 * Source: docs/modules/offline-first-architecture.md (approved 2026-12-11).
 */
export const en: LocaleText = {
  chapters: {
    "write-here": "Write it down here first",
    "get-there": "Get it there safely",
    "real-app": "In a real app",
  },
  scenarios: {
    "blocks-post": {
      title: "The letter that blocks the post",
      summary: "One change that the server refuses holds up everything behind it.",
    },
    vanished: {
      title: "The morning that vanished",
      summary: "A whole morning’s counts are lost, because they were only on the phone.",
    },
  },
  steps: enSteps,
  messages: {
    "save-now": "Save three more mugs, on the server",
    "put-mugs": "Write it down: 13 mugs",
    "put-plates": "Write it down: 8 plates",
    saved: "It’s written down",
    "read-stock": "What’s in stock?",
    "stock-list": "The stock, from the phone",
    "put-changes": "Write down what’s new",
    persist: "Please keep this app’s data",
    "letter-mugs": "A letter: three more mugs",
    "letter-shelf": "A letter: one more, on shelf 9",
    "letter-plates": "A letter: two more plates",
    "letter-forks": "A letter: five more forks",
    remove: "It’s there: take the letter out",
    aside: "Put this letter in the special tray",
    "post-mugs": "Three more mugs",
    "post-shelf": "One more, on shelf 9",
    "post-plates": "Two more plates",
    "post-forks": "Five more forks",
    "total-12": "Kai: there are 12 mugs now",
    "total-15": "Mia: there are 15 mugs now",
    "add-2": "Kai: two more mugs",
    "add-5": "Mia: five more mugs",
    "delete-plates": "Take the plates off the list",
    "get-changes": "What’s new since change 41?",
    "ok-mugs": "Got it: 13 mugs",
    "ok-again": "I’ve had that one: still 13 mugs",
    "ok-plates": "Got it: 8 plates",
    "ok-forks": "Got it: 5 forks",
    refused: "No: there’s no shelf 9",
    "ok-changes": "Two changes, up to number 43",
  },
  components: {
    app: {
      name: "Kai’s app",
      kind: "Web app",
      beginner: {
        summary: "Kai, with a lot to tell Granny, and no phone signal.",
        analogy: "Like someone who writes things down, instead of ringing up each time.",
        jobs: ["Shows what’s in the notebook", "Writes new things in it"],
      },
      advanced: {
        summary:
          "The screens Kai sees. They read from the local database and write to it, and never wait for the network.",
        howItWorks:
          "Each change goes into the local database and the outbox, in one transaction. The screen then shows what’s in the database.",
        responsibilities: ["Show what’s stored", "Say which changes haven’t been sent"],
        inputs: ["Kai’s taps", "The stock, from the local database"],
        outputs: ["New numbers and letters"],
        technologies: ["Any web app, such as a Progressive Web App"],
        examples: ["3 more mugs", "saved here, not sent yet"],
        advantages: ["Works anywhere, at once"],
        limitations: ["Can show something that’s out of date", "Can’t do everything offline"],
      },
      talksTo: ["Local database", "Outbox"],
    },
    db: {
      name: "Local database",
      kind: "Database on the phone",
      beginner: {
        summary: "The notebook in your pocket. Everything’s in there, wherever you are.",
        analogy: "Like a waiter’s order pad.",
        jobs: ["Keeps what Kai has counted", "Can be read anywhere"],
      },
      advanced: {
        summary:
          "The stock, kept on the phone in IndexedDB. It’s the only place the app reads from, so the app works with or without a network.",
        howItWorks:
          "It keeps JavaScript objects in stores, and changes them in transactions. What it holds stays there after the browser’s been closed.",
        responsibilities: ["Be the app’s source of truth", "Keep the stock between visits"],
        inputs: ["Kai’s changes", "Other people’s changes, through Sync"],
        outputs: ["The stock, to Kai’s app"],
        technologies: ["IndexedDB", "idb", "Dexie"],
        examples: ["mugs: 13 ✓", "up to date ✓"],
        advantages: ["Quick", "Needs no signal"],
        limitations: ["Only on this phone, until it’s sent", "The browser or Kai can clear it"],
      },
      talksTo: ["Kai’s app", "Sync"],
    },
    outbox: {
      name: "Outbox",
      kind: "List of unsent changes",
      beginner: {
        summary: "The tray by the door, with letters waiting for the post.",
        analogy: "Like the half of a raffle ticket that goes in the box.",
        jobs: ["Keeps letters until Granny has them", "Keeps them in order"],
      },
      advanced: {
        summary:
          "The changes that haven’t reached the server yet, in order, each with its own ID. It’s filled in the same transaction as the data.",
        howItWorks:
          "It’s usually kept in the same database as the stock. It has its own place here because it has its own job. A change leaves only when the server has it.",
        responsibilities: ["Remember what still has to be sent", "Keep the order"],
        inputs: ["Kai’s changes"],
        outputs: ["One change at a time, to Sync"],
        technologies: ["An IndexedDB object store"],
        examples: ["1 letter waiting", "empty ✓"],
        advantages: ["A change can’t be forgotten"],
        limitations: ["One bad change can hold up the rest", "Lost if the data’s cleared"],
      },
      talksTo: ["Kai’s app", "Sync"],
    },
    sync: {
      name: "Sync",
      kind: "Part of the app",
      beginner: {
        summary: "The post. It takes your letters to Granny, and brings hers back.",
        analogy: "Like a post office queue: one at a time, in order.",
        jobs: ["Takes the letters when it can", "Asks what’s new"],
      },
      advanced: {
        summary:
          "The part of the app that talks to the server. It sends the outbox, one change at a time, and fetches what others have changed.",
        howItWorks:
          "It tries when the app opens, after each change, and when the network comes back. It removes a change only after the server has answered.",
        responsibilities: ["Send in order, from one place", "Fetch changes, with deletions"],
        inputs: ["The outbox", "Changes from the server"],
        outputs: ["Requests to the server", "Changes to the local database"],
        technologies: ["fetch()", "Web Locks", "Background Sync"],
        examples: ["oldest first", "what’s new since 41?"],
        advantages: ["The rest of the app never waits for the network"],
        limitations: ["Can’t tell a lost answer from a lost request"],
      },
      talksTo: ["Outbox", "Shop server", "Local database"],
    },
    server: {
      name: "Shop server",
      kind: "Web server",
      beginner: {
        summary: "Granny’s house, where all the letters go.",
        analogy: "Like someone who reads every letter, and puts it all together.",
        jobs: ["Gets everybody’s letters", "Tells everybody what’s new"],
      },
      advanced: {
        summary:
          "Everybody’s stock, put together. It remembers which changes it has seen, and numbers them, so that each phone can ask for what it’s missed.",
        howItWorks:
          "It checks each change’s ID, and counts a new one only once. It keeps a tombstone for anything that’s been deleted.",
        responsibilities: ["Count each change once", "Number the changes"],
        inputs: ["Changes from every phone"],
        outputs: ["Answers", "What’s changed since a number"],
        technologies: ["Any web server with a database"],
        examples: ["seen it: still 13 ✓", "2 changes, now at 43"],
        advantages: ["Puts everybody’s changes together"],
        limitations: ["Hears nothing until a phone has a signal"],
      },
      talksTo: ["Sync", "Mia’s app"],
    },
    mia: {
      name: "Mia’s app",
      kind: "Web app",
      beginner: {
        summary: "Somebody else who writes to Granny.",
        analogy: "Like the other person with the shopping list.",
        jobs: ["Changes the same list", "Can disagree with Kai"],
      },
      advanced: {
        summary:
          "The same app on another phone, with a database and an outbox of its own. Its changes can clash with Kai’s.",
        howItWorks:
          "It works just like Kai’s app. Neither phone knows what the other one has done until both have synced.",
        responsibilities: ["Keep and send Mia’s changes"],
        inputs: ["Mia’s taps", "Changes from the server"],
        outputs: ["Mia’s changes"],
        technologies: ["Any web app, such as a Progressive Web App"],
        examples: ["plates: removed", "+5"],
        advantages: ["Two people can work at the same time"],
        limitations: ["Two people can change the same thing"],
      },
      talksTo: ["Shop server"],
    },
  },
  badges: {
    "three-mugs": "3 more mugs",
    unreachable: "can’t be reached ✗",
    saving: "saving…",
    "count-lost": "count lost ✗",
    "mugs-13": "mugs: 13 ✓",
    "saved-7": "saved in 7 ms ✓",
    "not-asked": "not asked",
    "one-letter": "1 letter waiting",
    letters: "{count} letters waiting",
    "not-sent": "saved here, not sent yet",
    "oldest-first": "oldest first",
    "got-mugs": "+3 mugs: got it",
    empty: "empty ✓",
    "all-sent": "all sent ✓",
    "send-again": "no answer: send again",
    "seen-it": "seen it: still 13 ✓",
    "plates-removed": "plates: removed",
    "plates-here": "plates: still here",
    "since-41": "what’s new since 41?",
    "two-changes": "2 changes, now at 43",
    "up-to-date": "up to date ✓",
    "kai-total": "10, so now 12",
    "mia-total": "10, so now 15",
    "should-17": "15, should be 17 ✗",
    "plus-2": "+2",
    "plus-5": "+5",
    seventeen: "17 ✓",
    "list-works": "stock list: works",
    "sent-later": "counts: sent later",
    "needs-signal": "paying: needs a signal",
    "pay-upstairs": "pay when you’re upstairs",
    "no-shelf": "422: no such shelf",
    again: "again, and again…",
    stuck: "3 letters stuck ✗",
    "put-aside": "422: put it aside",
    "got-letters": "{count} letters: got them ✓",
    "needs-help": "1 needs help",
    "check-one": "please check one count",
    "all-gone": "all gone ✗",
    "heard-nothing": "heard nothing",
    "keep-this": "asked to keep this",
    "two-not-sent": "2 not sent. Sign out?",
  },
  glossary: {
    "online-first": {
      term: "Online-first",
      definition: "An app that asks the server first, so it stops working without a network.",
    },
    "source-of-truth": {
      term: "Source of truth",
      definition: "The one place that’s believed when copies of something differ.",
    },
    indexeddb: {
      term: "IndexedDB",
      definition: "A database built into every browser, for keeping an app’s data on the device.",
    },
    outbox: {
      term: "Outbox",
      definition: "A list of changes that have been saved here, but not sent yet.",
    },
    transaction: {
      term: "Transaction",
      definition: "Several changes that all happen together, or not at all.",
    },
    sync: {
      term: "Sync",
      definition: "Sending your changes and fetching other people’s, so that copies match again.",
    },
    "background-sync": {
      term: "Background Sync",
      definition:
        "A browser feature that can send things when the network returns, even if the app’s closed. Not every browser has it.",
    },
    "idempotency-key": {
      term: "Idempotency key",
      definition: "An ID that stays the same when a change is sent again, so it’s counted once.",
    },
    tombstone: {
      term: "Tombstone",
      definition: "A note saying that something has been deleted, so that other copies find out.",
    },
    conflict: {
      term: "Conflict",
      definition: "Two changes to the same thing, made without knowing about each other.",
    },
    "last-write-wins": {
      term: "Last write wins",
      definition: "A rule for conflicts: keep the newest change, and lose the other one.",
    },
    "offline-first": {
      term: "Offline-first",
      definition: "An app that works from the device first, and catches up with the server later.",
    },
    "dead-letter-queue": {
      term: "Dead-letter queue",
      definition:
        "A separate place for messages that can’t be delivered, so they don’t block others.",
    },
    "best-effort-storage": {
      term: "Best-effort storage",
      definition: "The usual kind: the browser may clear it if it runs out of space.",
    },
    "persistent-storage": {
      term: "Persistent storage",
      definition: "Storage that the browser has agreed not to clear by itself.",
    },
  },
};
