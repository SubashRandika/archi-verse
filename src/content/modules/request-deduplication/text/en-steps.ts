import { code, list, p, step } from "../../text-blocks";
import type { StepCopy } from "../../types";
import { exampleCode } from "./shared";

/**
 * Request Deduplication module, English step text. SERVER ONLY.
 * Beginner: explained as if to a five-year-old, with an everyday example.
 * Advanced: the technical detail, with a worked example.
 * Source: docs/modules/request-deduplication.md (approved 2026-11-28).
 */
export const enSteps: Readonly<Record<string, StepCopy>> = {
  // ----- Chapter 1: The same request, many times -------------------------------------------
  "three-requests": step(
    "Three components, three requests",
    "The page loads. The Header, the Cart badge and the Account menu each ask for /me. The Query cache is off, so three requests reach the API and three queries reach the Products DB.",
    {
      body: [
        p("Three children want to know what’s for dinner. Each one runs to the kitchen and asks."),
        p("The cook stops cooking three times to give the same answer three times."),
      ],
      example: [
        p(
          "Three people in one house each phone the same pizza shop to ask when the pizza will arrive.",
        ),
      ],
    },
    {
      body: [
        p(
          "Components are built to be independent: each declares the data it needs and fetches it itself, often in an effect. That keeps them reusable, but on one page, three components that need /me send three identical requests.",
        ),
        p(
          "The server does the same work three times. The browser spends connections and bandwidth, and the page waits for the slowest of the three.",
        ),
      ],
      example: [code("text", "The network panel on page load", exampleCode.networkPanel)],
    },
  ),

  "why-it-happens": step(
    "Why it happens",
    "The same page in development. StrictMode runs every effect twice, so six requests leave in two quick waves, and the Products DB counts six queries.",
    {
      body: [
        p(
          "The children ask more often than you’d think. While the house is being checked, every child asks twice, just to make sure.",
        ),
        p("Now the cook answers six times."),
      ],
      example: [p("Everybody in a group chat asks “what time do we meet?”, and some ask twice.")],
    },
    {
      body: [
        p("Duplicates have several everyday sources:"),
        list(
          ["Co-located data fetching", "every component that needs /me fetches it."],
          [
            "StrictMode in development",
            "React mounts, unmounts and mounts each component again, so every effect runs twice. This finds effects that don’t clean up; it does not happen in production.",
          ],
          [
            "The same component mounted twice",
            "for example, a menu in the header and in a drawer.",
          ],
          [
            "Refetch triggers",
            "focusing the window, reconnecting and remounting all refetch at the same moment.",
          ],
        ),
        p(
          "Moving the fetch to a parent and passing data down removes duplicates, but couples components to their parents. The usual fix keeps components independent and puts a shared data layer between them and the network.",
        ),
      ],
      example: [code("text", "Fetching in an effect", exampleCode.effectFetch)],
    },
  ),

  // ----- Chapter 2: Collapse in the browser -------------------------------------------------
  "one-in-flight": step(
    "One request in flight",
    "The Query cache is on. The first ask starts one request; the next two wait for it (“1 in flight · 3 waiting”). One answer comes back and all three components get it.",
    {
      body: [
        p(
          "Now there is a helper at the kitchen door. The first child asks, and the helper goes to the cook.",
        ),
        p(
          "When the other two children come, the helper says “I’m already asking, wait with me”. The cook answers once, and the helper tells all three.",
        ),
      ],
      example: [p("One person phones the pizza shop and tells the whole house.")],
    },
    {
      body: [
        p(
          "The data layer keeps a map of in-flight requests by key. The first caller creates the request and stores its promise under the key; later callers with the same key get the same promise. When the promise settles, the entry is removed, so the next call starts a new request.",
        ),
        p(
          "TanStack Query does this for every useQuery with the same queryKey: one fetch, and every component observing the query re-renders when it settles.",
        ),
      ],
      example: [
        code("text", "TanStack Query", exampleCode.useMe),
        code("text", "The same idea by hand", exampleCode.dedupedFetch),
      ],
    },
  ),

  "dedup-vs-cache": step(
    "Deduplication vs caching",
    "One shared request, then the answer is kept as fresh for 30 s. At +10 s the Account menu opens again and gets the answer with no request. At +40 s it is stale, so one request goes out.",
    {
      body: [
        p("The helper shares one question while it’s being asked."),
        p(
          "After that, the helper can also write the answer on a board for a while: “dinner is rice, at 7”. Children who come later read the board instead of asking. When the board is old, the helper asks again.",
        ),
      ],
      example: [p("A sign on the shop door saying “back at 2 pm”, so nobody has to call.")],
    },
    {
      body: [
        p(
          "Deduplication only shares a request while it is in flight. Caching keeps the answer afterwards. The two are separate settings:",
        ),
        list(
          [
            "TanStack Query",
            "in-flight sharing is always on. staleTime (default 0) says how long an answer stays fresh; while it’s fresh, callers get the cached data and no request is sent.",
          ],
          [
            "SWR",
            "dedupingInterval (default 2 seconds) also skips new requests for a key that fetched within the window.",
          ],
          [
            "Next.js",
            "during one server render, fetch calls with the same URL and options are made once (request memoization); React’s cache() does the same for other functions. It lasts for one render only.",
          ],
        ),
        p("Caches are a topic of their own, covered in the Caching category."),
      ],
      example: [code("text", "Fresh for 30 seconds", exampleCode.staleTime)],
    },
  ),

  "safe-to-share": step(
    "What’s safe to share",
    "The Cart badge adds a tea kettle twice: both POST requests go through (“POST · not shared”), and the cart has two. Then the Query cache shows the full key: ['me', 'en'].",
    {
      body: [
        p(
          "The helper only shares questions, like “what’s for dinner?”. It never shares jobs, like “please put an apple in my lunchbox”. If two children ask for an apple, each gets an apple.",
        ),
        p(
          "The helper also listens to the whole question. “What’s for dinner?” and “what’s for dinner, in Sinhala?” need different answers.",
        ),
      ],
      example: [p("Two people ordering the same coffee get two coffees.")],
    },
    {
      body: [
        p(
          "Share only reads. A GET asks for the current state, so one answer serves every asker. A POST creates something: two adds to the cart mean two items, and quietly merging them would lose a user’s action. Making repeated writes safe is the job of idempotency keys (see the Idempotency module). TanStack Query never deduplicates mutations.",
        ),
        p("The key must include everything that changes the answer:"),
        list(
          "the URL and its parameters;",
          "the signed-in user (clear the cache on logout);",
          "the language and currency;",
          "any header the server varies on.",
        ),
        p(
          "A key that is too broad gives one caller another caller’s answer. A key that is too narrow only costs a few extra requests.",
        ),
      ],
      example: [code("text", "A complete key", exampleCode.fullKey)],
    },
  ),

  // ----- Chapter 3: Collapse on the server --------------------------------------------------
  stampede: step(
    "Everyone at once",
    "The sale starts and product 42 has expired from the Product cache. 100 shoppers ask at once; every request misses and queries the Products DB, which slows down.",
    {
      body: [
        p("The board said “dinner is rice”, but the board got wiped."),
        p(
          "Right then, a hundred hungry children come in. None of them can read the board, so all hundred run to the cook. The cook can’t cook at all.",
        ),
      ],
      example: [p("A shop opens its doors for a sale, and everyone runs to the same shelf.")],
    },
    {
      body: [
        p(
          "A cache stampede (also called a dog-pile or a thundering herd) happens when a popular cache entry expires and many requests miss at the same moment. Each one does the expensive work: here, 100 identical database queries for one row.",
        ),
        p(
          "The database slows down, so the work takes longer, so even more requests miss. The Retry module showed the same herd effect from synchronised retries. Browser deduplication doesn’t help: the 100 requests come from 100 different browsers.",
        ),
      ],
      example: [code("text", "The database log in the first second", exampleCode.dbLog)],
    },
  ),

  coalescing: step(
    "Request coalescing",
    "The same crowd. The first request loads product 42; the others wait at the API (“1 query · 99 waiting”). One answer fills the Product cache and goes back to everyone.",
    {
      body: [
        p(
          "This time a helper stands at the kitchen door. The first child goes in. The other 99 are told “wait here, they’re already asking”.",
        ),
        p(
          "The cook answers once, the helper writes it on the board, and everyone gets the same answer.",
        ),
      ],
      example: [p("A tour guide asks the museum desk once and tells the whole group.")],
    },
    {
      body: [
        p(
          "Request coalescing is deduplication on the server: concurrent requests for the same key wait for one in-flight load and share its result. N misses become one query, at the cost of the waiting callers’ latency.",
        ),
        list(
          [
            "In code",
            "Go’s golang.org/x/sync/singleflight (group.Do(key, fn)), or a map of promises like step 3’s in Node.js.",
          ],
          [
            "In a proxy",
            "Nginx’s proxy_cache_lock lets one request fill a cache entry while the others wait (up to proxy_cache_lock_timeout, 5 s by default); proxy_cache_use_stale updating serves the old answer while it refreshes.",
          ],
          [
            "At the CDN",
            "request collapsing (Fastly, Varnish, Cloudflare) sends one request per object to the origin.",
          ],
        ),
        p(
          "Coalescing works within one process or one cache node. Across many servers, each one still sends its own query, unless a distributed lock or early refresh is added.",
        ),
      ],
      example: [code("text", "Go", exampleCode.singleflight)],
    },
  ),

  "errors-cancelling": step(
    "Errors and cancelling",
    "First, the one shared query fails and all 100 shoppers get the error. Then, in the browser, the Account menu closes while /me is in flight: the request carries on for the other two.",
    {
      body: [
        p(
          "When everyone waits for one answer, everyone also gets the bad news together. If the cook says “the rice burned”, all hundred children hear it.",
        ),
        p(
          "If one child gets bored and leaves, the helper keeps asking for the others. The helper only stops asking when nobody is waiting any more.",
        ),
      ],
      example: [
        p(
          "When a train is cancelled, everyone waiting on the platform hears the same announcement.",
        ),
      ],
    },
    {
      body: [
        p(
          "Errors are shared too. Every waiting caller receives the failure, so a coalesced load must not cache its error for long, and retries should also be coalesced (see “The shared request fails”). Without that, a retry storm follows.",
        ),
        p(
          "Cancelling is reference counted. A shared request has many owners: when one caller goes away, the request continues for the others, and it is aborted only when no one is waiting. TanStack Query does this when the queryFn passes on its signal: the query is cancelled once its last observer unsubscribes.",
        ),
        p(
          "On the server, don’t run the shared work with the first caller’s context: if that caller disconnects, everyone’s query is cancelled. Use a detached context (context.WithoutCancel in Go 1.21+) or a timeout of its own.",
        ),
      ],
      example: [code("text", "Cancelling only when no one is left", exampleCode.cancelling)],
    },
  ),

  // ----- Scenario: the shared request fails ------------------------------------------------
  "one-failure": step(
    "One failure, three errors",
    "The three components share one request, and the API answers 503. The Query cache passes the error to all three.",
    {
      body: [
        p(
          "The helper asked once, and the cook said “not now”. So all three children hear “not now” at the same time.",
        ),
      ],
      example: [p("One person phones the pizza shop; it’s closed, and the whole house hears it.")],
    },
    {
      body: [
        p(
          "The shared promise is rejected, so every caller’s await throws, and every component observing the query shows its error state. That is correct: they asked the same question and got the same answer.",
        ),
      ],
      example: [code("text", "One request, three errors", exampleCode.sharedError)],
    },
  ),

  "one-retry": step(
    "One retry, not three",
    "After a short wait, the Query cache sends one retry. It succeeds, and all three components get the answer: 2 requests in all, where unshared retries would have sent 6.",
    {
      body: [
        p(
          "The helper waits a little and asks once more, for everyone. Without the helper, each child would ask again on their own.",
        ),
      ],
      example: [p("One person calls back a few minutes later, not three.")],
    },
    {
      body: [
        p(
          "The retry belongs to the query, not to the components, so TanStack Query retries once per key (retry, with exponential backoff, as in the Retry module). If each component retried its own fetch, three failures would become three retries, adding load exactly when the server is struggling.",
        ),
      ],
      example: [code("text", "One retry per key", exampleCode.retryOnce)],
    },
  ),

  // ----- Scenario: too broad a key --------------------------------------------------------
  "wrong-language": step(
    "The wrong language",
    "The English /me is in flight under the key ['me']. The page switches to Sinhala and the Cart badge asks again. Same key, so it gets the English request’s answer: English names.",
    {
      body: [
        p(
          "A child asked “what’s for dinner, in Sinhala?”, but the helper only heard “what’s for dinner?”. So the child got the answer in English.",
        ),
      ],
      example: [
        p("You ask a friend to buy the blue one, they only hear “buy one”, and bring the red one."),
      ],
    },
    {
      body: [
        p(
          "The request changed (Accept-Language: si) but its key didn’t, so the data layer treated two different requests as one. The same bug with the user left out of the key shows one shopper’s data to another after an account switch, which is far worse.",
        ),
      ],
      example: [code("text", "The language is missing from the key", exampleCode.broadKey)],
    },
  ),

  "language-in-key": step(
    "The fix: the language in the key",
    "Now the keys are ['me', 'en'] and ['me', 'si']. The Sinhala request goes to the API by itself: two requests, and the Cart badge shows Sinhala names.",
    {
      body: [p("Now the helper listens to the whole question, including “in Sinhala”.")],
      example: [p("Your friend writes down “the blue one”, and brings the blue one.")],
    },
    {
      body: [
        p(
          "Put every input of the queryFn into the queryKey. The ESLint rule @tanstack/query/exhaustive-deps checks this for you.",
        ),
      ],
      example: [code("text", "The language in the key", exampleCode.fixedKey)],
    },
  ),
};
