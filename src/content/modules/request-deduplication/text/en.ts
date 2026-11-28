import type { ComponentDoc, LocaleText } from "../../types";
import { enSteps } from "./en-steps";

/** Request Deduplication module, English. SERVER ONLY. */

/** The three page components have the same job and differ only in what they show. */
const widget = (name: string, shows: string, extra: string): ComponentDoc => ({
  name,
  kind: "UI component",
  beginner: {
    summary: `A part of the shop's page that shows ${shows}. To do that, it needs to know who you are.`,
    analogy: "Like a child asking “what's for dinner?”: it wants the answer, not to cook it.",
    jobs: [`Shows ${shows}`, "Asks the Query cache for /me", "Waits for the answer, then shows it"],
  },
  advanced: {
    summary: `An independent React component that shows ${shows}. It declares its data needs with useMe() instead of fetching on its own.`,
    howItWorks: `It calls useMe(), which observes the query ['me', locale] in the Query cache. If the data is fresh it renders at once; otherwise it shows a loading state until the shared request settles. ${extra}`,
    responsibilities: [
      "Declare the data it needs (a query key)",
      "Render loading, error and data states",
      "Stop observing the query when it unmounts",
    ],
    inputs: ["The query's data, status and error"],
    outputs: ["Calls to useMe() (an observer of the query)"],
    technologies: ["React", "TanStack Query's useQuery", "SWR's useSWR"],
    examples: ["const { data: me } = useMe();"],
    advantages: [
      "Stays independent: no prop drilling from a parent",
      "Can be moved or reused without changing how data is fetched",
    ],
    limitations: [
      "Without a shared data layer, every copy sends its own request",
      "Its key must include everything that changes the answer",
    ],
  },
  talksTo: ["Query cache"],
});

const shopper = (name: string): ComponentDoc => ({
  name,
  kind: "Client",
  beginner: {
    summary: "Another person shopping in the sale, on their own phone.",
    analogy: "One of a hundred people running to the same shelf when a shop opens.",
    jobs: ["Opens product 42 at the same moment as everyone else"],
  },
  advanced: {
    summary:
      "A separate browser, so browser deduplication can't merge its requests with anyone else's. Together with the other shopper it stands for the crowd of 100.",
    howItWorks:
      "Its own Query cache shares requests inside this phone only. The API sees one GET /products/42 from each shopper, so the only place to merge them is the server.",
    responsibilities: ["Asks for product 42"],
    inputs: ["The product's answer, or an error"],
    outputs: ["GET /products/42"],
    technologies: ["A mobile browser"],
    examples: ["GET /products/42 at 12:00:00.005"],
    advantages: ["Gets a fast answer when the server coalesces"],
    limitations: ["Waits a little longer when its request joins one already in flight"],
  },
  talksTo: ["API"],
});

export const en: LocaleText = {
  chapters: {
    "many-times": "The same request, many times",
    browser: "Collapse in the browser",
    server: "Collapse on the server",
  },
  scenarios: {
    "shared-fails": {
      title: "The shared request fails",
      summary:
        "The one shared request gets a 503, so all three components show the error. Then one retry fixes it for all of them.",
    },
    "broad-key": {
      title: "Too broad a key",
      summary:
        "The key leaves out the language, so the Sinhala page gets the English answer. Then the fix: the language in the key.",
    },
  },
  steps: enSteps,
  messages: {
    "get-me": "A component asks for the signed-in shopper's data",
    "select-me": "The API reads the shopper and the cart",
    "me-row": "The shopper's row",
    "me-ok": "The shopper's data, in English",
    "cache-hit": "Fresh in the Query cache: no request",
    "add-to-cart": "The Cart badge adds a tea kettle",
    "insert-cart-item": "The API adds the item to the cart",
    "cart-item-row": "The item is added",
    "item-added": "Item added",
    unavailable: "503: the API is unavailable",
    "get-me-si": "The Cart badge asks again, in Sinhala",
    "select-me-si": "The API reads the cart with Sinhala names",
    "me-row-si": "The shopper's row, with Sinhala names",
    "me-ok-si": "The shopper's data, in Sinhala",
    "get-product": "A shopper opens product 42",
    "cache-get": "The API looks in the Product cache: a miss",
    "select-product": "The API reads product 42",
    "product-row": "Product 42's row",
    "cache-set": "The API keeps product 42 for 60 seconds",
    "product-ok": "Product 42",
    "db-timeout": "The shared query times out",
    "product-unavailable": "503: everyone gets the error",
  },
  components: {
    header: widget(
      "Header",
      "the shopper's name",
      "On the account page it renders at the top, so it is usually the first to ask.",
    ),
    "cart-badge": widget(
      "Cart badge",
      "how many items are in the cart, with their names in a dropdown",
      "It also adds items with a mutation (POST /cart/items), which is never shared.",
    ),
    "account-menu": widget(
      "Account menu",
      "the avatar and the loyalty points",
      "It closes and opens again, which shows what happens when an observer goes away and comes back.",
    ),
    "query-cache": {
      name: "Query cache",
      kind: "In-browser data layer",
      beginner: {
        summary:
          "The helper at the kitchen door. It asks once for everyone who wants the same thing, and remembers the answer for a while.",
        analogy:
          "Like one person phoning the pizza shop and telling the whole house when the pizza will arrive.",
        jobs: [
          "Sends one request when many parts of the page ask the same thing",
          "Gives the answer to everyone who was waiting",
          "Keeps the answer for a while, so later askers don't need a request",
        ],
      },
      advanced: {
        summary:
          "The client's data layer: a map of in-flight requests by key (shared promises) and a cache of answers with their freshness.",
        howItWorks:
          "Each query has a key. The first caller starts the queryFn and stores its promise; later callers with the same key get that promise. When it settles, every observer re-renders. The answer stays fresh for staleTime; after that, the next caller starts a new request. Retries run once per key, and the request is cancelled when no observers are left.",
        responsibilities: [
          "Share one in-flight request per key",
          "Keep answers and know when they are stale",
          "Retry per key, not per component",
          "Cancel a request when nobody is waiting",
          "Never share mutations",
        ],
        inputs: ["useQuery calls from components (a key and a queryFn)"],
        outputs: ["One request per key at a time", "Data, error and status for every observer"],
        technologies: ["TanStack Query (QueryClient)", "SWR", "Apollo Client", "RTK Query"],
        examples: ["queryKey: ['me', 'en']  ·  1 in flight  ·  3 observers"],
        advantages: [
          "Components stay independent without sending duplicate requests",
          "Loading and error states are consistent across the page",
        ],
        limitations: [
          "Works inside one browser tab only",
          "A key that is too broad shares the wrong answer",
          "Cached answers can be out of date (see stale time)",
        ],
      },
      talksTo: ["Header", "Cart badge", "Account menu", "API"],
    },
    api: {
      name: "API",
      kind: "Backend service",
      beginner: {
        summary: "The kitchen's front counter: it takes questions and gets the answers.",
        analogy:
          "Like a shop assistant who, when many people ask for the same thing, fetches it once from the store room.",
        jobs: [
          "Answers /me and /products/42",
          "Looks in the Product cache first",
          "When many people ask for the same product, asks the database only once",
        ],
      },
      advanced: {
        summary:
          "Serves /me and /products/42. In chapter 3 it coalesces concurrent cache misses for the same key, so only one load reaches the database.",
        howItWorks:
          "For a product it reads the Product cache. On a miss, it calls a singleflight group with the key product:42: the first caller runs the load and fills the cache, and the others wait for that result. The load runs with its own context, so one caller disconnecting doesn't cancel it for everyone.",
        responsibilities: [
          "Serve reads from the cache when possible",
          "Coalesce concurrent misses per key",
          "Return the same result, or the same error, to every waiting caller",
        ],
        inputs: ["GET /me", "GET /products/42", "POST /cart/items"],
        outputs: ["Answers", "One database query per key at a time"],
        technologies: ["Go singleflight", "Node.js promise maps", "Nginx proxy_cache_lock"],
        examples: ['group.Do("product:42", load)  →  1 query, 100 answers'],
        advantages: ["Protects the database from stampedes", "Lower load at the busiest moment"],
        limitations: [
          "Coalescing works within one process; many servers each send one query",
          "Waiting callers share failures",
        ],
      },
      talksTo: ["Query cache", "Shopper B", "Shopper C", "Product cache", "Products DB"],
    },
    "product-cache": {
      name: "Product cache",
      kind: "Server-side cache",
      beginner: {
        summary: "The board where answers are written down for a while, so the cook isn't asked.",
        analogy:
          "Like a sign on the shop door: everyone reads it instead of asking, until it is wiped.",
        jobs: ["Keeps product 42 for 60 seconds", "Lets the API answer without the database"],
      },
      advanced: {
        summary:
          "A shared server-side cache (for example Redis) that holds product 42 for 60 seconds. When a popular entry expires, a stampede can follow.",
        howItWorks:
          "The API reads product:42; on a hit it answers at once. Entries expire after their TTL (EX 60). After a miss, the API loads the product and writes it back with SET … EX 60.",
        responsibilities: ["Serve hot data quickly", "Expire entries after their TTL"],
        inputs: ["GET and SET from the API"],
        outputs: ["Cached products, or a miss"],
        technologies: ["Redis", "Memcached", "Valkey"],
        examples: ["SET product:42 '{…}' EX 60"],
        advantages: ["Most reads never reach the database"],
        limitations: [
          "When a popular entry expires, every request misses at once",
          "Refreshing early or coalescing is needed to prevent stampedes",
        ],
      },
      talksTo: ["API"],
    },
    "products-db": {
      name: "Products DB",
      kind: "Database",
      beginner: {
        summary: "The cook: it really knows the answers, but each question takes time.",
        analogy: "Like a cook who has to stop cooking every time someone asks a question.",
        jobs: ["Keeps shoppers, carts and products", "Answers queries, slowly when there are many"],
      },
      advanced: {
        summary:
          "The source of truth, and the expensive part: every query that reaches it costs time and a connection.",
        howItWorks:
          "It has a limited pool of connections. Identical queries arriving together compete for them, so each one gets slower, and slow answers cause even more cache misses.",
        responsibilities: ["Store users, carts, products and translated names"],
        inputs: ["SQL queries from the API"],
        outputs: ["Rows"],
        technologies: ["PostgreSQL", "MySQL"],
        examples: ["SELECT id, name, price, stock FROM products WHERE id = 42;"],
        advantages: ["Always correct"],
        limitations: ["Slow under a burst of identical queries", "A limited number of connections"],
      },
      talksTo: ["API"],
    },
    "shopper-b": shopper("Shopper B"),
    "shopper-c": shopper("Shopper C"),
  },
  // Short texts shown in the scene next to a component's name; `{count}` is replaced.
  badges: {
    "dedup-off": "dedup off",
    requests: "{count} requests",
    queries: "{count} queries",
    "dev-requests": "{count} requests · development",
    "effect-twice": "effect runs twice",
    "got-it": "got it",
    waiting: "waiting",
    "in-flight": "key ['me'] · 1 in flight",
    "in-flight-waiting": "1 in flight · {count} waiting",
    "one-request": "1 request",
    "one-query": "1 query",
    "one-request-answers": "1 request · {count} answers",
    unavailable: "503",
    error: "error",
    closed: "closed",
    "cache-hit": "fresh · no request",
    fresh: "key ['me'] · fresh for 30 s",
    "plus-10": "+10 s · opened",
    "plus-40": "+40 s · opened",
    stale: "stale · 1 request",
    "double-tap": "tapped twice",
    "post-not-shared": "POST · not shared",
    "items-added": "{count} items added",
    "items-in-cart": "{count} in cart",
    "full-key": "key ['me', 'en']",
    expired: "product 42 · expired",
    "slow-queries": "{count} queries · slow",
    loading: "loading product 42",
    "waiting-many": "1 query · {count} waiting",
    filled: "product 42 · filled",
    "one-query-answers": "1 query · {count} answers",
    "query-failed": "query failed",
    "failure-errors": "1 failure · {count} errors",
    "retry-once": "retry 1 · after 1 s",
    "requests-answers": "{count} requests · 3 answers",
    "without-sharing": "without sharing: 6 requests",
    "key-me": "key ['me']",
    "key-me-locale": "key ['me', locale]",
    "switched-si": "page → Sinhala",
    "shared-wrong": "key ['me'] · shared",
    "english-names": "English names",
    "two-keys": "['me','en'] · ['me','si']",
    "sinhala-names": "Sinhala names",
  },
  glossary: {
    "duplicate-request": {
      term: "Duplicate request",
      definition:
        "The same request sent more than once for the same answer, for example by three components that each fetch /me.",
    },
    "network-panel": {
      term: "Network panel",
      definition:
        "The browser DevTools tab that lists every request, with its initiator (the code that sent it) and its timing.",
    },
    "strict-mode": {
      term: "StrictMode",
      definition:
        "A React development mode that mounts, unmounts and mounts each component again, so every effect runs twice. It finds effects that don't clean up; production is not affected.",
    },
    "colocated-fetching": {
      term: "Co-located data fetching",
      definition:
        "Each component fetches the data it needs itself, instead of receiving it from a parent.",
    },
    "request-deduplication": {
      term: "Request deduplication",
      definition:
        "Collapsing identical requests that are in flight at the same time into one, and giving its answer to every caller.",
    },
    "in-flight-request": {
      term: "In-flight request",
      definition: "A request that has been sent and has not yet been answered.",
    },
    "query-key": {
      term: "Query key",
      definition:
        "The value that identifies a query, such as ['me', 'en']. Calls with the same key share one request and one cache entry.",
    },
    "shared-promise": {
      term: "Shared promise",
      definition:
        "One promise handed to every caller with the same key; they all resolve, or all reject, together.",
    },
    cache: {
      term: "Cache",
      definition:
        "A store that keeps answers after a request finishes, so later callers can reuse them.",
    },
    "stale-time": {
      term: "Stale time",
      definition:
        "TanStack Query's staleTime: how long an answer counts as fresh. While it's fresh, callers get the cached data and no request is sent. The default is 0.",
    },
    "deduping-interval": {
      term: "Deduping interval",
      definition:
        "SWR's dedupingInterval: a window (2 seconds by default) in which new requests for the same key are skipped.",
    },
    "request-memoization": {
      term: "Request memoization",
      definition:
        "In Next.js, fetch calls with the same URL and options during one server render are made only once. React's cache() does the same for other functions.",
    },
    "safe-methods": {
      term: "Safe methods",
      definition:
        "HTTP methods that only read, such as GET and HEAD. Only their requests can be shared between callers.",
    },
    mutation: {
      term: "Mutation",
      definition:
        "A request that changes something on the server, such as POST /cart/items. Mutations are never deduplicated.",
    },
    "cache-key": {
      term: "Cache key",
      definition:
        "The key a request is shared and cached under. It must include everything that changes the answer: URL, parameters, user, language.",
    },
    "cache-stampede": {
      term: "Cache stampede",
      definition:
        "When a popular cache entry expires and many requests miss at once, each doing the same expensive load. Also called a dog-pile.",
    },
    "thundering-herd": {
      term: "Thundering herd",
      definition:
        "Many clients or requests waking up at the same moment and hitting the same resource together.",
    },
    "request-coalescing": {
      term: "Request coalescing",
      definition:
        "Deduplication on the server: concurrent requests for the same key wait for one in-flight load and share its result.",
    },
    singleflight: {
      term: "singleflight",
      definition:
        "Go's golang.org/x/sync/singleflight package: group.Do(key, fn) runs fn once per key at a time and gives its result to every caller.",
    },
    "cache-lock": {
      term: "Cache lock",
      definition:
        "Letting only one request fill a cache entry while the others wait, such as Nginx's proxy_cache_lock.",
    },
    "request-collapsing": {
      term: "Request collapsing",
      definition:
        "A CDN feature that sends one request per object to the origin and gives the answer to all waiting clients.",
    },
    "shared-failure": {
      term: "Shared failure",
      definition:
        "When a shared request fails, every caller waiting on it receives the same error.",
    },
    "reference-counting": {
      term: "Reference counting",
      definition:
        "Counting who still needs a shared request, and cancelling it only when the count reaches zero.",
    },
    "abort-signal": {
      term: "AbortSignal",
      definition:
        "The browser's way to cancel a fetch: pass a signal to fetch, and aborting it stops the request.",
    },
  },
};
