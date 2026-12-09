import type { LocaleText } from "../../types";
import { enSteps } from "./en-steps";

/**
 * ETag module, English. SERVER ONLY.
 * Source: docs/modules/etag.md (approved 2026-12-09).
 */
export const en: LocaleText = {
  chapters: {
    label: "A label for each version",
    "on-the-way": "Labels on the way",
    writing: "Writing safely",
  },
  scenarios: {
    "two-servers": {
      title: "Two servers, two labels",
      summary: "Two servers label the same file differently, so every check becomes a download.",
    },
    "last-write-wins": {
      title: "Last write wins",
      summary: "Without If-Match, Mia’s save quietly replaces Kai’s new price.",
    },
  },
  steps: enSteps,
  messages: {
    "get-42": "Get product 42",
    "read-row": "Read product 42",
    "row-v7": "The Kettle, version 7",
    "ok-v7": 'The Kettle, labelled "v7"',
    "inm-v7": 'Send it only if it isn’t "v7"',
    "not-modified-v7": '304: still "v7", no body',
    "read-version": "What version is product 42?",
    "version-8": "Version 8",
    "ok-v8": 'The Kettle, labelled "v8"',
    "get-br": "Get product 42, compressed if you can",
    "ok-br": 'Brotli bytes, labelled "v8-br"',
    "inm-v8": 'Send it only if it isn’t "v8"',
    "not-modified-v8": '304: still "v8", no body',
    "fetch-plain": "Kai’s code calls fetch()",
    "seen-200": "The code sees 200 and the stored body",
    "fetch-own-inm": "fetch() with If-None-Match set by the code",
    "seen-304": "The code sees 304 and an empty body",
    "x-origin-get": "Get product 42 from the API’s own origin",
    "x-origin-hidden": "The answer, ETag not exposed",
    "x-origin-exposed": "The answer, ETag exposed",
    "put-kai": 'Save price 3500, if it’s still "v8"',
    "update-v9": "Update, only if the row is still version 8",
    "updated-v9": "Updated: version 9",
    "ok-v9": 'Saved, now "v9"',
    "put-mia": 'Save “Steel kettle”, if it’s still "v8"',
    "failed-412": "412: it changed since you loaded it",
    "put-no-check": "Save, without a label",
    "required-428": "428: send If-Match",
    "row-v9": "The Kettle, version 9",
    "put-mia-v9": 'Save “Steel kettle”, if it’s still "v9"',
    "update-v10": "Update, only if the row is still version 9",
    "updated-v10": "Updated: version 10",
    "ok-v10": 'Saved, now "v10"',
    "get-img": "Get the Kettle’s photo",
    "ok-img-a1": 'The photo, labelled "5f2-a1"',
    "ok-img-c7": 'The photo, labelled "5f2-c7"',
    "inm-a1": 'Send it only if it isn’t "5f2-a1"',
    "inm-c7": 'Send it only if it isn’t "5f2-c7"',
    "inm-hash": 'Send it only if it isn’t "3f9a"',
    "not-modified-img": '304: still "3f9a", no body',
    "img-from-cache": "The photo, from the browser cache",
    "put-kai-no-check": "Save price 3500, no check",
    "update-blind-kai": "Set the price to 3500",
    updated: "Updated",
    "ok-saved": "Saved",
    "put-mia-no-check": "Save the old copy with the new name, no check",
    "update-blind-mia": "Set the name, and the old price 3700",
  },
  components: {
    kai: {
      name: "Kai’s browser",
      kind: "Browser",
      beginner: {
        summary: "You, looking at the drawing.",
        analogy: "Like you, with your photo of drawing 7 in your pocket.",
        jobs: ["Opens the Kettle’s page", "Edits the Kettle", "Sends the label back when saving"],
      },
      advanced: {
        summary:
          "The shop’s page and its code. Calls fetch(), reads the ETag (if exposed), and sends it back with If-Match when saving.",
        howItWorks:
          "Its requests go through the browser cache, which adds If-None-Match by itself when a stored copy is stale. When saving, the code sends the ETag it loaded in If-Match.",
        responsibilities: [
          "Keep the ETag with the form’s data",
          "Send If-Match on every save",
          "Show a conflict screen on 412",
        ],
        inputs: ["Answers and their ETags"],
        outputs: ["GET requests", "PUT requests with If-Match"],
        technologies: ["Any modern browser", "A Next.js page with fetch(), SWR or TanStack Query"],
        examples: ["fetch() saw 200 + body", 'PUT · If-Match: "v8"'],
        advantages: ["Doesn’t need to know how the label is made"],
        limitations: [
          "fetch() hides the browser cache’s 304",
          "Can’t read ETag cross-origin unless it’s exposed",
        ],
      },
      talksTo: ["Browser cache"],
    },
    "browser-cache": {
      name: "Browser cache",
      kind: "Cache",
      beginner: {
        summary: "Your photo of the drawing, with its sticker number.",
        analogy: "Like a photo album where every photo has the sticker number written under it.",
        jobs: ["Keeps copies and their labels", "Asks “still the same?”", "Uses its copy on a 304"],
      },
      advanced: {
        summary:
          "The browser’s private HTTP cache. Stores each copy with its ETag, sends If-None-Match when the copy is stale, and freshens it on a 304.",
        howItWorks:
          "A stale copy with an ETag becomes a conditional request. On a 304 it updates the stored headers and hands the stored body to the page with status 200. It sends If-Modified-Since too if it stored a Last-Modified.",
        responsibilities: [
          "Store copies with their validators",
          "Revalidate stale copies",
          "Keep copies apart by Vary",
        ],
        inputs: ["Kai’s requests", "200 and 304 answers"],
        outputs: ["Conditional requests", "Stored copies for the page"],
        technologies: [
          "The HTTP cache built into every browser",
          "DevTools’ Network panel shows its answers",
        ],
        examples: ['If-None-Match: "v7"', "304 · no body · fresh"],
        advantages: ["A check costs headers, not the whole body"],
        limitations: ["Private: only Kai’s browser benefits"],
      },
      talksTo: ["Kai’s browser", "CDN"],
    },
    mia: {
      name: "Mia’s browser",
      kind: "Browser",
      beginner: {
        summary: "Your friend, who wants to see and colour the same drawing.",
        analogy: "Like your friend, who has her own photo of the same drawing.",
        jobs: ["Opens the Kettle’s page", "Edits the Kettle at the same time as Kai"],
      },
      advanced: {
        summary:
          "A second user. Shares the CDN’s copy (step 5) and edits the same product at the same time as Kai (step 7).",
        howItWorks:
          "Her requests go to the CDN. When she saves with an old label, the server answers 412, and her screen asks her to reload.",
        responsibilities: ["Send the label she loaded", "Handle 412 by reloading"],
        inputs: ["Answers from the CDN"],
        outputs: ["GET and PUT requests"],
        technologies: ["Any modern browser"],
        examples: ["200 from the CDN", "412: changed by someone"],
        advantages: ["Shows that a shared cache serves more than one person"],
        limitations: ["Without If-Match, her save can overwrite Kai’s"],
      },
      talksTo: ["CDN"],
    },
    cdn: {
      name: "CDN",
      kind: "Shared cache",
      beginner: {
        summary: "The helper with the photo album in the hallway.",
        analogy:
          "Like a helper who checks with the teacher, so you don’t have to walk all the way.",
        jobs: ["Keeps copies for everyone", "Checks with the server", "Answers checks itself"],
      },
      advanced: {
        summary:
          "A shared cache. Checks its own stale copies with If-None-Match, answers browsers’ checks itself, passes If-Match on to the server, and drops its copy after a write.",
        howItWorks:
          "Until step 5 it passes requests on. From step 5 it keeps product 42 (s-maxage), revalidates it when stale, and compares browsers’ If-None-Match with its fresh copy.",
        responsibilities: [
          "Revalidate its copies",
          "Answer conditional requests from fresh copies",
          "Pass the server’s ETag on unchanged",
        ],
        inputs: ["Requests from browsers", "200 and 304 from the server"],
        outputs: ["Copies and 304s for browsers", "Conditional requests to the server"],
        technologies: ["Cloudflare, Fastly, Amazon CloudFront, Akamai", "nginx as a caching proxy"],
        examples: ['stale · asks with "v8"', "answers 304 itself"],
        advantages: ["Saves trips to the server for everyone"],
        limitations: ["Needs every server behind it to make the same label"],
      },
      talksTo: ["Browser cache", "Mia’s browser", "Shop server", "Shop server 2"],
    },
    server: {
      name: "Shop server",
      kind: "Origin server",
      beginner: {
        summary: "The teacher, who puts the stickers on.",
        analogy: "Like the teacher, who knows which drawing on the wall is the newest.",
        jobs: [
          "Puts a label on every answer",
          "Says “still the same”",
          "Stops saves on old copies",
        ],
      },
      advanced: {
        summary:
          "The origin server. Makes the ETag, answers 304 to a matching If-None-Match, checks If-Match before writing, and answers 412 or 428.",
        howItWorks:
          "It builds the label from the version column, a hash of the body, or a file’s time and size. It checks preconditions in RFC 9110’s order: If-Match first, then If-None-Match.",
        responsibilities: [
          "Make a label that changes exactly when the content does",
          "Answer 304 with the right headers",
          "Refuse writes on old copies",
        ],
        inputs: ["Requests with If-None-Match or If-Match"],
        outputs: ["200 with ETag", "304", "412 and 428"],
        technologies: [
          "Node.js (Express, Fastify, the etag package)",
          "Next.js route handlers, Spring, ASP.NET Core",
          "Apache or nginx for files",
        ],
        examples: ['"v7" matches → 304', '"v8" ≠ "v9" → 412'],
        advantages: ["Only the server knows when the content changes"],
        limitations: ["A weak label can’t protect writes"],
      },
      talksTo: ["CDN", "Products DB"],
    },
    "server-2": {
      name: "Shop server 2",
      kind: "Origin server",
      beginner: {
        summary: "A second teacher with the same drawing in another classroom.",
        analogy: "Like a second classroom with a copy of the same drawing.",
        jobs: ["Serves the same files as the Shop server"],
      },
      advanced: {
        summary:
          "A second copy of the origin server behind the CDN. Shown only in “Two servers, two labels”, where it makes a different label for the same file.",
        howItWorks:
          "With labels from file time and size, its copy of kettle.jpg gets its own label. With labels from the content, both servers agree.",
        responsibilities: ["Make the same label as the Shop server for the same content"],
        inputs: ["Requests from the CDN"],
        outputs: ["200 or 304"],
        technologies: ["The same as the Shop server"],
        examples: ['time + size: "5f2-c7"', '"3f9a" matches → 304'],
        advantages: ["More servers, more capacity"],
        limitations: ["Labels from file times don’t match across servers"],
      },
      talksTo: ["CDN"],
    },
    db: {
      name: "Products DB",
      kind: "Database",
      beginner: {
        summary: "The box where the teacher keeps the real drawings and counts the versions.",
        analogy: "Like the teacher’s folder, with a number on every drawing.",
        jobs: ["Keeps the products", "Counts each change"],
      },
      advanced: {
        summary:
          "The product rows, each with a version column that goes up on every change. The server builds the label from it, and checks it when writing.",
        howItWorks:
          "Every update adds one to the version. A safe save is one statement: UPDATE … WHERE id = 42 AND version = 8, which changes nothing if someone saved first.",
        responsibilities: ["Keep the version up to date", "Check and write in one statement"],
        inputs: ["Reads and updates from the server"],
        outputs: ["Rows and their versions"],
        technologies: ["PostgreSQL, MySQL", "An ORM’s optimistic locking (a version column)"],
        examples: ["version column: 8", "price 3500 · version 9"],
        advantages: ["A cheap, exact label without building the body"],
        limitations: ["Every change must go through it, or the version is wrong"],
      },
      talksTo: ["Shop server"],
    },
  },
  badges: {
    "kettle-v7": "Kettle · version 7",
    "etag-v7-strong": 'ETag: "v7" · strong',
    "kept-v7": 'kept, labelled "v7"',
    "weak-same-meaning": "W/ = same meaning only",
    "stale-10-min": "10 min later · stale",
    "inm-v7": 'If-None-Match: "v7"',
    "v7-matches-304": '"v7" matches → 304',
    "304-fresh": "304 · no body · fresh",
    "price-changed-v8": "price changed → v8",
    "v7-not-v8-200": '"v7" ≠ "v8" → 200',
    "new-copy-v8": 'new copy, "v8"',
    "version-column": "version column: 8",
    "from-db-v8": 'from DB: "v8"',
    "or-hash": 'or hash of body: "3f9a"',
    "or-file-time": "or file time + size",
    "accepts-br": "accepts br, gzip",
    "br-body": 'br body: "v8-br"',
    "plain-body": 'plain body: "v8"',
    "vary-encoding": "Vary: Accept-Encoding",
    "nginx-weak": 'gzip by nginx: W/"v8"',
    "cdn-may-keep": "CDN may keep: s-maxage",
    "asks-for-42": "asks for product 42",
    "cdn-stale-asks": 'stale · asks with "v8"',
    "v8-matches-304": '"v8" matches → 304',
    "fresh-mia-200": "fresh again → Mia: 200",
    "200-from-cdn": "200 from the CDN",
    "inm-v8": 'If-None-Match: "v8"',
    "cdn-304-itself": "answers 304 itself",
    "304-on-wire": "304 on the wire",
    "fetch-saw-200": "fetch() saw 200 + body",
    "own-inm-304": "own If-None-Match → 304",
    "etag-null": "cross-origin: etag null",
    "expose-etag": "Expose-Headers: ETag",
    "etag-readable": 'etag: "v8" ✓',
    "editing-v8": 'editing Kettle, "v8"',
    "put-if-match-v8": 'PUT · If-Match: "v8"',
    "v8-matches-saved": '"v8" matches → saved',
    "price-3500-v9": "price 3500 · version 9",
    "v8-not-v9-412": '"v8" ≠ "v9" → 412',
    "412-changed": "412: changed by someone",
    "put-no-if-match": "PUT · no If-Match",
    "no-if-match-428": "no If-Match → 428",
    "reloads-v9": 'reloads "v9", reapplies',
    "put-if-match-v9": 'PUT · If-Match: "v9"',
    "v9-matches-saved": '"v9" matches → saved',
    "steel-kettle-v10": "Steel kettle · v10",
    "saved-v10": 'saved ✓ "v10"',
    "time-size-a1": 'time + size: "5f2-a1"',
    "time-size-c7": 'time + size: "5f2-c7"',
    "inm-a1": 'If-None-Match: "5f2-a1"',
    "no-match-200": "no match → 200 again",
    "full-download": "full download ×{count}",
    "hash-3f9a": 'hash: "3f9a"',
    "3f9a-matches-304": '"3f9a" matches → 304',
    "304-nothing": "304 · nothing downloaded",
    "put-3500-no-check": "PUT price 3500, no check",
    "price-3500-saved": "price 3500 · saved",
    "put-old-no-check": "PUT old copy, no check",
    "price-3700-again": "price 3700 again ✗",
    "kai-change-lost": "Kai’s change: lost",
  },
  glossary: {
    etag: {
      term: "Entity tag (ETag)",
      definition:
        "A label the server puts on each version of an answer, sent in the ETag header and sent back to ask “still the same?”.",
    },
    "strong-validator": {
      term: "Strong validator",
      definition: "A label that changes whenever the bytes of the answer change.",
    },
    "weak-validator": {
      term: "Weak validator",
      definition:
        "A label, marked W/, that may stay the same for changes the server counts as equivalent.",
    },
    "conditional-request": {
      term: "Conditional request",
      definition:
        "A request that only runs if a condition holds, such as If-None-Match or If-Match.",
    },
    "not-modified": {
      term: "304 Not Modified",
      definition: "“Your copy is still current”: an answer with headers and no body.",
    },
    "last-modified": {
      term: "Last-Modified",
      definition:
        "A date label, checked with If-Modified-Since. Less exact than an ETag: it counts in whole seconds.",
    },
    hash: {
      term: "Hash",
      definition:
        "A short code worked out from content. The same content always gives the same hash.",
    },
    "version-column": {
      term: "Version column",
      definition: "A number in a database row that goes up by one on every change.",
    },
    "content-coding": {
      term: "Content coding",
      definition:
        "A way the body is compressed on the way, such as gzip or br (brotli), named in Content-Encoding.",
    },
    vary: {
      term: "Vary",
      definition:
        "A header that tells caches which request headers pick the copy, such as Accept-Encoding.",
    },
    "shared-cache": {
      term: "Shared cache",
      definition: "A cache that keeps copies for many people, such as a CDN.",
    },
    revalidation: {
      term: "Revalidation",
      definition: "Asking the server whether a stored copy is still current.",
    },
    "exposed-header": {
      term: "Exposed header",
      definition:
        "A response header that a page from another origin may read, listed in Access-Control-Expose-Headers.",
    },
    "cache-mode": {
      term: "Cache mode",
      definition:
        "fetch()’s cache option, such as no-cache or no-store. Setting your own If-None-Match switches it to no-store.",
    },
    "lost-update": {
      term: "Lost update",
      definition:
        "When one person’s save quietly replaces another’s, because both edited the same old copy.",
    },
    "optimistic-concurrency": {
      term: "Optimistic concurrency",
      definition:
        "No locks while people edit. Each save says which version it started from, and a clash is found when saving.",
    },
    "precondition-failed": {
      term: "412 Precondition Failed",
      definition:
        "The condition in the request, such as If-Match, didn’t hold, so nothing was done.",
    },
    "precondition-required": {
      term: "428 Precondition Required",
      definition: "The server only accepts this request with a condition, such as If-Match.",
    },
    "conflict-resolution": {
      term: "Conflict resolution",
      definition:
        "What happens after a clash: reload the latest copy, show what changed, then merge, overwrite or cancel.",
    },
    "file-etag": {
      term: "File ETag",
      definition:
        "A label made from a file’s size and modification time, as Apache and nginx do for files on disk.",
    },
  },
};
