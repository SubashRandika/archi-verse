import type { LocaleText } from "../../types";
import { enSteps } from "./en-steps";
import { QUERIES } from "./shared";

/** Request Cancellation module, English. SERVER ONLY. */

const perQuery = (
  caption: (q: string) => string,
  prefix: string,
  queries: readonly string[] = QUERIES,
) => Object.fromEntries(queries.map((q) => [`${prefix}-${q}`, caption(q)]));
/** The newest query's answer has its own badge ("showing: kettle ✓"). */
const OLDER = QUERIES.filter((q) => q !== "kettle");

export const en: LocaleText = {
  chapters: {
    "nobody-needs": "Requests nobody needs",
    browser: "Cancelling in the browser",
    server: "Cancelling on the server",
  },
  scenarios: {
    "just-ignore": {
      title: "Just ignore the old answer",
      summary:
        "The ignore flag shows the right list, but every search still runs on the server and every answer still downloads.",
    },
    deadline: {
      title: "The deadline runs out",
      summary:
        "Pricing is too slow, so the API answers without prices. Then the deadline is passed down, so Pricing stops too.",
    },
  },
  steps: enSteps,
  messages: {
    ...perQuery((q) => `The Search box searches for "${q}"`, "search"),
    ...perQuery((q) => `The API searches the products for "${q}"`, "query"),
    ...perQuery((q) => `The products that match "${q}"`, "rows"),
    ...perQuery((q) => `The results for "${q}"`, "results"),
    "get-prices": "The API asks Pricing for prices and stock",
    "prices-ok": "Prices and stock",
    abort: "The browser aborts the request",
    "cancel-query": "The API cancels the search it started",
    "answer-for-nobody": "An answer nobody is waiting for",
    timeout: "The 5-second timeout aborts the request",
    "post-order": "Results places an order (Buy now)",
    "abort-order": "The shopper presses Cancel: the browser aborts",
    "insert-order": "The API saves the order",
    "order-row": "The order is saved",
    "order-created": "Order placed (nobody hears it)",
    "post-order-retry": "Results asks again, with the same key",
    "key-lookup": "The API looks the key up",
    "key-found": "Found: order 1043",
    "order-replayed": "Order placed (the saved answer)",
    "get-prices-deadline": "The API asks Pricing, saying how much time is left",
    "results-no-prices": "The results, without prices",
    "cancel-pricing": "The 2-second deadline: the API stops waiting for Pricing",
    "prices-late": "Pricing's late answer, for nobody",
  },
  components: {
    "search-box": {
      name: "Search box",
      kind: "UI component",
      beginner: {
        summary: "Where you type what you're looking for. It asks for results as you type.",
        analogy: "Like telling a friend what to fetch from the shop, one word at a time.",
        jobs: [
          "Sends a search for each thing you type",
          "Says “forget it!” to the old search when you type more",
        ],
      },
      advanced: {
        summary:
          "Sends a search per change, aborts the previous one, and treats AbortError as nothing to do.",
        howItWorks:
          "Each search gets its own AbortController. The effect's cleanup calls abort() before the next search starts and when the page is left. AbortSignal.any combines that signal with a timeout.",
        responsibilities: [
          "One request per query, with its own signal",
          "Abort the previous request when the query changes",
          "Tell a timeout (retry) from an abort (ignore)",
        ],
        inputs: ["What the shopper types"],
        outputs: ["GET /search?q=…", "Aborts (connection closed or stream reset)"],
        technologies: ["AbortController", "AbortSignal.timeout / any", "TanStack Query"],
        examples: ["fetch(url, { signal: controller.signal })"],
        advantages: ["No race: old answers never arrive", "Less work for the network"],
        limitations: [
          "The server only stops if it listens for the disconnect",
          "Aborting a write doesn't undo it",
        ],
      },
      talksTo: ["API"],
    },
    results: {
      name: "Results",
      kind: "UI component",
      beginner: {
        summary: "The list of things that match what you typed. It also has a Buy now button.",
        analogy: "Like the table where your friend puts what they brought back from the shop.",
        jobs: ["Shows the answer to the newest search", "Places an order when you press Buy now"],
      },
      advanced: {
        summary:
          "Shows the answer to the current query only. Its unmount cleanup aborts what is in flight; its Buy now sends a write with an idempotency key.",
        howItWorks:
          "It renders the search state. When it unmounts (navigation), the cleanup aborts the request. For orders, an abort leaves the outcome unknown, so it checks by retrying with the same idempotency key.",
        responsibilities: [
          "Show the answer for the current query",
          "Show a retry after a timeout",
          "Treat an aborted write as unknown, not cancelled",
        ],
        inputs: ["Search answers", "Order answers"],
        outputs: ["POST /orders with an Idempotency-Key"],
        technologies: ["React", "TanStack Query mutations", "crypto.randomUUID()"],
        examples: ["showing: kettle ✓", "order 1043 placed"],
        advantages: ["Never shows a stale list"],
        limitations: ["Can't take back an order that reached the server"],
      },
      talksTo: ["API"],
    },
    api: {
      name: "API",
      kind: "Backend service",
      beginner: {
        summary: "The helper that searches the shop and checks the prices.",
        analogy: "Like a shop assistant who fetches things from the store room.",
        jobs: [
          "Searches the products",
          "Asks Pricing for prices",
          "Stops the work when nobody is waiting any more",
        ],
      },
      advanced: {
        summary:
          "Serves /search and /orders. In chapter 3 it watches for disconnects and passes cancellation and deadlines on to the Shop DB and Pricing.",
        howItWorks:
          "Each request gets a cancellation signal (Go: r.Context(); Node.js: an AbortController aborted when the response closes before it finished). Every call it makes takes that signal, and calls to Pricing also get their own deadline.",
        responsibilities: [
          "Notice when the client goes away",
          "Pass the cancellation to the database query and downstream calls",
          "Set deadlines on downstream calls and answer with what it has",
        ],
        inputs: ["GET /search", "POST /orders"],
        outputs: ["Search queries", "Pricing calls", "Answers"],
        technologies: ["Go context", "Node.js AbortController", "gRPC deadlines", "Envoy timeouts"],
        examples: ["db.QueryContext(r.Context(), …)"],
        advantages: ["No work for requests nobody is waiting for"],
        limitations: [
          "Only effective if every call it makes accepts the signal",
          "What the database driver does with a cancellation varies",
        ],
      },
      talksTo: ["Search box", "Results", "Shop DB", "Pricing"],
    },
    "shop-db": {
      name: "Shop DB",
      kind: "Database",
      beginner: {
        summary: "The shop's shelves and order book.",
        analogy: "Like the store room: finding things there takes time.",
        jobs: ["Finds the products that match", "Keeps the orders"],
      },
      advanced: {
        summary:
          "PostgreSQL with full-text search over the products, and the orders table. Searches are the expensive part of every request.",
        howItWorks:
          "Each search is a full-text query ranked by relevance. A query can be stopped when its connection is interrupted or when the driver sends PostgreSQL a cancel request.",
        responsibilities: ["Search products", "Store orders with their idempotency keys"],
        inputs: ["SQL from the API"],
        outputs: ["Rows"],
        technologies: ["PostgreSQL full-text search", "pgx", "node-postgres"],
        examples: ["WHERE search @@ to_tsquery('english', 'kettle:*')"],
        advantages: ["One place for products and orders"],
        limitations: ["Slow searches pile up when nobody cancels them"],
      },
      talksTo: ["API"],
    },
    pricing: {
      name: "Pricing",
      kind: "Downstream service",
      beginner: {
        summary: "The price-checker: it knows what everything costs and how many are left.",
        analogy: "Like a shop assistant who has to look up every price in a book.",
        jobs: ["Finds prices and stock for the search results"],
      },
      advanced: {
        summary:
          "A downstream service called for every search. It stops its work when its deadline or its caller's cancellation arrives.",
        howItWorks:
          "It reads the remaining time from the request (for example Envoy's x-envoy-expected-rq-timeout-ms) and sets its own deadline from it, so it doesn't keep working after the caller has given up.",
        responsibilities: ["Return prices and stock", "Stop when the time is up"],
        inputs: ["GET /prices?ids=…"],
        outputs: ["Prices and stock"],
        technologies: ["gRPC deadlines", "Envoy", "HTTP timeouts"],
        examples: ["x-envoy-expected-rq-timeout-ms: 1800"],
        advantages: ["No work after the caller has given up"],
        limitations: ["Only stops early if it knows the deadline"],
      },
      talksTo: ["API"],
    },
  },
  // Short texts shown in the scene next to a component's name; `{count}` is replaced.
  badges: {
    ...perQuery((q) => `typed: ${q}`, "typed"),
    ...perQuery((q) => `showing: ${q}`, "showing", OLDER),
    "showing-ok": "showing: kettle ✓",
    "showing-wrong": "showing: kett ✗",
    aborted: "aborted × {count}",
    // Counters read "× n", so they are right for 1 as well.
    searches: "searches × {count}",
    calls: "calls × {count}",
    "for-nobody": "answers for nobody × {count}",
    cancelled: "cancelled × {count}",
    "one-search-cancelled": "1 search · {count} cancelled",
    "one-call": "1 call",
    ignored: "answers ignored × {count}",
    closed: "closed",
    "page-left": "page left · aborted",
    overloaded: "slow · overloaded",
    "timed-out": "5 s · timed out · retry",
    "buy-now": "Buy now · kettle",
    "cancel-pressed": "Cancel pressed",
    "cancelled-unknown": "cancelled?",
    "order-placed": "order 1043 · placed",
    checking: "same key · checking",
    "order-placed-ok": "order 1043 placed ✓",
    slow: "slow",
    deadline: "deadline 2 s",
    "deadline-passed": "2 s · deadline passed",
    "prices-unavailable": "prices unavailable",
    "finished-for-nobody": "finished for nobody",
    stopped: "stopped · time's up",
  },
  glossary: {
    "search-as-you-type": {
      term: "Search as you type",
      definition: "A search box that asks for results while the user is still typing.",
    },
    "stale-request": {
      term: "Stale request",
      definition: "A request whose answer nobody needs any more, because the question changed.",
    },
    "race-condition": {
      term: "Race condition",
      definition:
        "A bug that depends on timing: here, a slow old answer arriving last and replacing the right one.",
    },
    "out-of-order-responses": {
      term: "Out-of-order responses",
      definition: "Answers arrive in the order they finish, not the order the requests were sent.",
    },
    "abort-controller": {
      term: "AbortController",
      definition:
        "The browser object that cancels things: its signal goes to fetch, and abort() cancels the fetch.",
    },
    "abort-signal": {
      term: "AbortSignal",
      definition:
        "The signal an AbortController (or AbortSignal.timeout) hands out; once aborted, it can't be reused.",
    },
    "abort-error": {
      term: "AbortError",
      definition:
        "The error a fetch rejects with when its signal is aborted. Usually not an error to show.",
    },
    "effect-cleanup": {
      term: "Effect cleanup",
      definition:
        "The function a React effect returns. It runs before the effect runs again and when the component unmounts.",
    },
    unmount: {
      term: "Unmount",
      definition: "When a component leaves the page, for example after a navigation.",
    },
    timeout: {
      term: "Timeout",
      definition: "A limit on how long to wait. fetch has none of its own; a signal adds one.",
    },
    "timeout-error": {
      term: "TimeoutError",
      definition:
        "The error a fetch rejects with when an AbortSignal.timeout() signal fires, so it can be told apart from AbortError.",
    },
    "client-disconnect": {
      term: "Client disconnect",
      definition:
        "The client closing its connection (HTTP/1.1) or resetting its stream (HTTP/2, HTTP/3) before the answer is complete.",
    },
    "wasted-work": {
      term: "Wasted work",
      definition: "Server work for requests nobody is waiting for any more.",
    },
    "cancellation-propagation": {
      term: "Cancellation propagation",
      definition:
        "Passing one request's cancellation to everything it started: database queries and downstream calls.",
    },
    context: {
      term: "Context",
      definition:
        "Go's context.Context: carries a request's cancellation and deadline through every call it makes.",
    },
    "unknown-outcome": {
      term: "Unknown outcome",
      definition:
        "A write that was aborted, timed out or lost its answer: it may or may not have happened.",
    },
    "idempotency-key": {
      term: "Idempotency key",
      definition:
        "A unique value sent with a write, so a retry or a status check can find out what happened without doing it twice.",
    },
    deadline: {
      term: "Deadline",
      definition: "A point in time after which a request's answer is no longer useful.",
    },
    "partial-response": {
      term: "Partial response",
      definition: "An answer with what is available, such as results without prices.",
    },
    "deadline-propagation": {
      term: "Deadline propagation",
      definition:
        "Telling the next service how much time is left, so it stops when its caller has given up.",
    },
  },
};
