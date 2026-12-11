import type { LocaleText } from "../../types";
import { enSteps } from "./en-steps";

/**
 * Cache Invalidation module, English. SERVER ONLY.
 * Source: docs/modules/cache-invalidation.md (approved 2026-12-11).
 */
export const en: LocaleText = {
  chapters: {
    copies: "Copies everywhere",
    "getting-right": "Getting it right",
    "to-the-screen": "All the way to the screen",
  },
  scenarios: {
    "wrong-order": {
      title: "The wrong order",
      summary: "The outside copy is cleared first, and fills up with the old price again.",
    },
    "back-door": {
      title: "The back door",
      summary: "The price is changed straight in the database, and the app never hears about it.",
    },
  },
  steps: enSteps,
  messages: {
    "get-42": "Get the Kettle",
    "ok-100": "The Kettle, at 100",
    "ok-80": "The Kettle, at 80",
    "ok-70": "The Kettle, at 70",
    "if-none-match": "Is my copy still right?",
    "not-modified": "Yes, it hasn’t changed",
    "tagged-42": "The Kettle, with its tag",
    "tagged-sale": "The sale list, with a tag for each product",
    "purge-42": "Drop every copy with this tag",
    "live-42": "Product 42 has changed",
    "page-100": "The page’s copy of the Kettle, at 100",
    "page-80": "The page’s new copy, at 80",
    "page-70": "The page’s new copy, at 70",
    "page-review": "The page’s new copy, with the review",
    invalidate: "Mark the page’s copy as out of date",
    "patch-90": "Set the Kettle’s price to 90",
    "patch-80": "Set the Kettle’s price to 80",
    "patch-70": "Set the Kettle’s price to 70",
    "hand-sql": "The price, changed by hand",
    "update-90": "Save the price: 90",
    "update-80": "Save the price: 80",
    "update-70": "Save the price: 70",
    "read-42": "Read the Kettle from the database",
    "row-100": "The Kettle, price 100",
    "row-80": "The Kettle, price 80",
    "row-70": "The Kettle, price 70",
    "row-review": "The Kettle, with one review",
    "insert-review": "Save Kai’s review",
    "change-log": "From the database’s log: product 42 changed",
    "get-key": "Is the Kettle in the shared cache?",
    nil: "Not in the shared cache (MISS)",
    "hit-100": "The Kettle, from the shared cache, at 100 (HIT)",
    "set-100": "Keep a copy, at 100",
    "set-90": "Change the copy to 90",
    "set-80": "Keep a copy, at 80",
    "del-42": "Delete the Kettle’s copy",
    "take-ticket": "Leave a ticket, if there’s no copy",
    "set-if-ticket": "Keep a copy at 100, if my ticket is still there",
    refused: "Refused: the ticket is gone",
    "post-review": "Kai’s review",
    "review-saved": "Review saved",
    "ok-review": "The Kettle, with one review",
  },
  components: {
    kai: {
      name: "Kai’s browser",
      kind: "Browser",
      beginner: {
        summary: "Kai, reading the menu.",
        analogy: "Like a customer who only knows the price that’s on the menu.",
        jobs: ["Shows the price", "Posts Kai’s reviews"],
      },
      advanced: {
        summary:
          "A shopper with the Kettle’s page open. What it shows comes from the page’s own memory first.",
        howItWorks:
          "The page reads from its Query cache. When that has nothing, or is out of date, it asks for the product through the CDN.",
        responsibilities: ["Show the product", "Refresh its own copy after Kai changes something"],
        inputs: ["Answers from the CDN", "Live messages from the app server"],
        outputs: ["Requests", "Kai’s changes, such as a review"],
        technologies: ["Any modern browser"],
        examples: ["posts a review", "70 ✓"],
        advantages: ["Knows at once about the changes that Kai makes"],
        limitations: ["Can’t tell that someone else changed the price, unless it’s told or asks"],
      },
      talksTo: ["Query cache", "CDN"],
    },
    page: {
      name: "Query cache",
      kind: "Cache in the page",
      beginner: {
        summary: "The menu in Kai’s hand.",
        analogy: "Like a printed menu: quick to look at, but it can’t change by itself.",
        jobs: ["Remembers what the page has loaded"],
      },
      advanced: {
        summary:
          "Answers kept in the memory of Kai’s open page, by key. Nothing on the server can reach in and clear it: the page has to be told, or to ask.",
        howItWorks:
          'Each answer is stored under a query key, such as ["products", 42]. Invalidating a key marks the answer as stale, and refetches it if it’s on screen.',
        responsibilities: [
          "Keep answers so the page doesn’t ask twice",
          "Mark them as stale when the page says so",
        ],
        inputs: ["Answers the page has loaded", "invalidateQueries and setQueryData calls"],
        outputs: ["Data for the screen", "A refetch, when a copy is stale"],
        technologies: ["TanStack Query", "SWR", "Apollo Client", "RTK Query"],
        examples: ["now out of date", "lifetime: 1 min"],
        advantages: ["No network at all for what it already has"],
        limitations: [
          "Every open page has its own, and each one can be out of date",
          "It’s gone when the page is closed or reloaded",
        ],
      },
      talksTo: ["Kai’s browser"],
    },
    cdn: {
      name: "CDN",
      kind: "Edge cache",
      beginner: {
        summary: "The board outside the restaurant.",
        analogy: "Like a board that saves everyone from going in to ask.",
        jobs: ["Shows the prices to people outside", "Gets filled in again after it’s wiped"],
      },
      advanced: {
        summary:
          "Copies of the shop’s answers close to the shoppers, cleared by URL or by tag. Anything it has lost, it fetches from the app server again.",
        howItWorks:
          "It stores answers with the tags the app server gave them. A purge drops every copy with a tag, and the next request for one is a miss that goes to the app server.",
        responsibilities: ["Answer close to the shopper", "Drop copies when it’s told to"],
        inputs: ["Requests from browsers", "Answers and purges from the app server"],
        outputs: ["Answers", "Misses, to the app server"],
        technologies: ["Cloudflare", "Fastly", "Amazon CloudFront"],
        examples: ["ask: still the same?", "both gone ✓"],
        advantages: ["One purge clears its copies for every shopper"],
        limitations: ["It refills from behind, so an old copy there comes straight back"],
      },
      talksTo: ["Kai’s browser", "App server"],
    },
    app: {
      name: "App server",
      kind: "App server",
      beginner: {
        summary: "The waiter, who carries prices around and takes down the old ones.",
        analogy: "Like a waiter who knows every place where a price is written.",
        jobs: ["Carries new prices to the book", "Takes down the old ones, in the right order"],
      },
      advanced: {
        summary:
          "The only place that knows both what changed and where the copies are. It saves the change, then clears the copies from the inside out.",
        howItWorks:
          "It updates the database, deletes the shared cache’s copy, purges the CDN, and tells open pages what changed.",
        responsibilities: [
          "Save every change",
          "Clear the copies, starting with the one nearest the database",
          "Label its answers with tags",
        ],
        inputs: ["Requests from the CDN", "Changes from the shop manager"],
        outputs: ["Queries and updates", "Deletes, purges and live messages"],
        technologies: ["Node.js", "Next.js", "Spring", "ASP.NET Core", "Django"],
        examples: ["tag: product-42", "live: 42 changed"],
        advantages: ["One place to get invalidation right"],
        limitations: ["Doesn’t see a change that goes round it, like one made in the database"],
      },
      talksTo: ["CDN", "Shared cache", "Products DB", "Shop manager"],
    },
    shared: {
      name: "Shared cache",
      kind: "Cache server",
      beginner: {
        summary: "The cooks’ note with the prices.",
        analogy: "Like a note on the kitchen wall, so nobody has to walk to the price book.",
        jobs: ["Keeps prices close to the cooks", "Gets torn down when a price changes"],
      },
      advanced: {
        summary:
          "One Redis server next to the app. It’s the first copy to clear, because the CDN refills from it.",
        howItWorks:
          "It holds the Kettle under product:42 for up to five minutes. A delete makes the next read a miss, which loads the real value from the database.",
        responsibilities: ["Answer reads quickly", "Forget a key when it’s deleted"],
        inputs: ["GET, SET and DEL from the app server"],
        outputs: ["Values, or nil (a miss)"],
        technologies: ["Redis", "Valkey", "Memcached"],
        examples: ["deleted, twice ✓", "100 refused ✓"],
        advantages: ["One delete clears it for every app server"],
        limitations: ["A slow reader can put an old value back"],
      },
      talksTo: ["App server"],
    },
    db: {
      name: "Products DB",
      kind: "Database",
      beginner: {
        summary: "The owner’s big price book.",
        analogy: "Like the one book that’s always right.",
        jobs: ["Keeps the real prices"],
      },
      advanced: {
        summary:
          "The source of truth. Its log of changes is the one place that sees every change, whoever made it.",
        howItWorks:
          "It writes every change to its transaction log, which a listener can read. The app server queries it when the caches miss.",
        responsibilities: ["Store the products and reviews", "Record every change in its log"],
        inputs: ["Queries and updates"],
        outputs: ["Rows", "Its log of changes"],
        technologies: ["PostgreSQL", "MySQL"],
        examples: ["80: the real price", "log: 42 changed"],
        advantages: ["Always has the real value"],
        limitations: ["Slower to ask than a copy", "Doesn’t know where the copies are"],
      },
      talksTo: ["App server", "Shop manager"],
    },
    boss: {
      name: "Shop manager",
      kind: "Admin page",
      beginner: {
        summary: "The owner, who decides the prices.",
        analogy: "Like the one person who’s allowed to change the price book.",
        jobs: ["Changes the prices"],
      },
      advanced: {
        summary:
          "Changes prices on an admin page, through the app server. In “The back door”, straight in the database.",
        howItWorks:
          "The admin page sends each change to the app server, whose code saves it and clears the copies.",
        responsibilities: ["Decide what things cost"],
        inputs: ["The prices shown on the admin page"],
        outputs: ["Price changes"],
        technologies: ["An admin page", "A script", "A database console"],
        examples: ["price 100 → 80", "UPDATE, by hand"],
        advantages: ["Through the app, every change clears its copies"],
        limitations: ["Straight in the database, nothing is cleared"],
      },
      talksTo: ["App server", "Products DB"],
    },
  },
  badges: {
    "price-100-80": "price 100 → 80",
    "real-80": "80: the real price",
    "still-100": "still 100",
    "here-too": "100 here too",
    "page-100": "and 100 here",
    "wait-5": "wait: up to 5 min",
    "ask-same": "ask: still the same?",
    told: "told: get it again",
    "two-prices": "90, then 80",
    "price-80": "price = 80",
    "left-90": "left with 90 ✗",
    twice: "deleted, twice ✓",
    "loads-80": "loads 80",
    "slow-100": "read 100, slowly…",
    deleted: "deleted",
    "back-100": "100 is back ✗",
    torn: "ticket torn up",
    refused: "100 refused ✓",
    "gone-42": "product:42 gone ✓",
    "sale-old": "sale list: still 100",
    "tag-42": "tag: product-42",
    "both-gone": "both gone ✓",
    "first-price": "1. price = 80",
    "second-del": "2. deleted",
    "third-purge": "3. purged",
    "fourth-ask": "4. asks again: 80 ✓",
    posts: "posts a review",
    saved: "saved and cleared",
    stale: "now out of date",
    "review-1": "1 review ✓",
    "price-80-70": "price 80 → 70",
    "old-80": "old price: 80",
    live: "live: 42 changed",
    seventy: "70 ✓",
    lifetime: "lifetime: 1 min",
    "purged-first": "purged first",
    "not-cleared": "not cleared yet: 100",
    "again-100": "100 again ✗",
    "sees-100": "sees 100 ✗",
    "too-late": "cleared, too late",
    "in-first": "1st: deleted",
    "in-second": "2nd: purged",
    loaded: "loaded: 80",
    eighty: "80 ✓",
    "by-hand": "UPDATE, by hand",
    nobody: "nobody told me",
    "for-now": "still 100, for now",
    log: "log: 42 changed",
    heard: "heard it: clear 42",
    cleared: "cleared ✓",
    purged: "purged ✓",
    "at-last": "80 at last ✓",
  },
  glossary: {
    "cache-invalidation": {
      term: "Cache invalidation",
      definition: "Removing or replacing a cached copy when the real data changes.",
    },
    "source-of-truth": {
      term: "Source of truth",
      definition: "The one place where the data is always right. Everything else is a copy of it.",
    },
    expiration: {
      term: "Expiration",
      definition: "Giving a copy a lifetime. When it ends, the copy isn’t used any more.",
    },
    revalidation: {
      term: "Revalidation",
      definition: "Asking the source whether a copy is still right, before using it.",
    },
    idempotent: {
      term: "Idempotent",
      definition: "Doing it twice has the same effect as doing it once, like deleting a key.",
    },
    "write-through": {
      term: "Write-through",
      definition: "Updating the cache in the same step as the database, on every write.",
    },
    "race-condition": {
      term: "Race condition",
      definition: "A bug that depends on which of two things happens first.",
    },
    lease: {
      term: "Lease",
      definition:
        "A ticket a cache gives to a reader that missed. If the data changes in the meantime, the ticket is cancelled, and the reader can’t store its old value.",
    },
    "cache-tag": {
      term: "Cache tag",
      definition:
        "A label on a copy that says what it’s made from, so one command can clear every copy with that label.",
    },
    purge: {
      term: "Purge",
      definition:
        "Telling the CDN to drop copies before they expire: by URL, by tag, or everything.",
    },
    "query-key": {
      term: "Query key",
      definition:
        'The name of an answer in the page’s cache, such as ["products", 42]. Clearing a shorter key clears every key that starts with it.',
    },
    "read-your-own-writes": {
      term: "Read your own writes",
      definition:
        "Whoever makes a change sees it straight away, even if others see it a bit later.",
    },
    polling: {
      term: "Polling",
      definition: "Asking again every so often, in case something has changed.",
    },
    "refetch-on-focus": {
      term: "Refetch on focus",
      definition: "Loading the data again when someone comes back to the browser tab.",
    },
    cdc: {
      term: "Change data capture (CDC)",
      definition: "Watching the database’s own log to hear about every change, whoever made it.",
    },
  },
};
