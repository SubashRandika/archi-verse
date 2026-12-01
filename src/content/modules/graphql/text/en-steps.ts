import { code, list, p, step } from "../../text-blocks";
import type { StepCopy } from "../../types";
import { exampleCode } from "./shared";

/**
 * GraphQL module, English step text. SERVER ONLY.
 * Beginner: explained as if to a five-year-old, with an everyday example.
 * Advanced: the technical detail, with a worked example.
 * Source: docs/modules/graphql.md (approved 2026-12-01).
 */
export const enSteps: Readonly<Record<string, StepCopy>> = {
  // ----- Chapter 1: One query, one answer ------------------------------------------------------
  rest: step(
    "Three requests for one page",
    "The page calls the Shop API’s REST endpoints one after another: the product, then its reviews, then the reviewers. Each call waits for the one before, because it needs an id from the answer (“3 round trips · 150 ms”). The product answer is big (“41 fields · 4 used”).",
    {
      body: [
        p(
          "To make your page, you have to ask three times: “tell me about the shoes”, then “show me what people said”, then “who are these people?”. And each answer comes with lots of things you didn’t ask for.",
        ),
      ],
      example: [p("Asking for a recipe and getting the whole cookbook, three times.")],
    },
    {
      body: [
        p("With resource endpoints, the page’s shape and the API’s shape don’t match:"),
        list(
          [
            "Over-fetching",
            "an endpoint returns every field it has, whether the page needs it or not.",
          ],
          [
            "Under-fetching",
            "one endpoint doesn’t have everything, so the client makes more calls, often in sequence because each needs ids from the last.",
          ],
        ),
        p(
          "Workarounds exist (sparse fieldsets, ?include=, a BFF that aggregates), and REST is often the right choice. GraphQL moves the shaping to the client.",
        ),
      ],
      example: [code("text", "Three calls for one page", exampleCode.rest)],
    },
  ),

  "one-query": step(
    "One query shaped like the page",
    "The page sends one POST /graphql with the query. The Shop API’s stations light in turn: Parse, Validate, Execute. One answer comes back, shaped exactly like the query (“1 round trip · 50 ms”). The services are dimmed: what happens inside comes in chapter 2.",
    {
      body: [
        p(
          "Now you write one list: “the shoes’ name, price and stars, and the last 10 reviews with who wrote them”. You get back one answer that looks just like your list, with nothing extra.",
        ),
      ],
      example: [
        p("Filling in an order form: you tick exactly what you want, and you get exactly that."),
      ],
    },
    {
      body: [
        list(
          [
            "One endpoint",
            "every query goes to /graphql. The operation says what to fetch; variables carry the values.",
          ],
          ["The response mirrors the query", "same field names, same nesting, under data."],
          [
            "Colocated fragments",
            "each component declares the fields it needs in a fragment, and the page’s query combines them, so it’s still one request (Relay, Apollo Client).",
          ],
        ),
      ],
      example: [
        code("graphql", "The page’s query", exampleCode.query),
        code("http", "Sent as one request", exampleCode.request),
      ],
    },
  ),

  schema: step(
    "A schema checks every query",
    "The page sends a query with a typo (prise). It’s parsed, then stopped at Validate: no service is called (“rejected · 0 service calls”). The answer has an errors list and no data.",
    {
      body: [
        p(
          "The shop has a big list of everything you’re allowed to ask for. If you ask for something that isn’t on the list, like “prise” instead of “price”, the shop says “that’s not on my list” straight away, before anyone goes to fetch anything.",
        ),
      ],
      example: [p("A menu: you can only order what’s on it.")],
    },
    {
      body: [
        list(
          [
            "The schema",
            "is a typed contract: object types, fields, arguments, and which fields can be null.",
          ],
          [
            "Validation runs before execution",
            "(GraphQL spec): unknown fields, wrong argument types, missing variables. A query that fails is never executed.",
          ],
          [
            "Tooling from the schema",
            "introspection powers editors and codegen, which turns every query into TypeScript types, so a typo fails the build instead of the page.",
          ],
          [
            "Status codes",
            "Apollo Server answers 400 for a query that fails validation; the GraphQL-over-HTTP draft suggests 422. Read errors in the body.",
          ],
        ),
      ],
      example: [
        code("graphql", "Part of the schema", exampleCode.schema),
        code("json", "The answer to a typo", exampleCode.invalid),
      ],
    },
  ),

  // ----- Chapter 2: Inside the server ----------------------------------------------------------
  resolvers: step(
    "Resolvers fetch each field",
    "The full query again, now with the services lit. Execute calls Products and Reviews at the same time (“2 services · in parallel”), then puts the answers together.",
    {
      body: [
        p(
          "Inside the shop, each question on your list goes to the right helper: one knows about shoes, one knows about reviews. They work at the same time, and someone puts all their answers on one page for you.",
        ),
      ],
      example: [
        p(
          "A restaurant kitchen: the grill and the salad station cook at once, and the waiter brings one tray.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "Resolvers",
            "every field has a function that returns its value, given its parent object. Fields that just read a property don’t need one.",
          ],
          [
            "Execution",
            "walks the query: it resolves product, then the fields of the product, then each review’s fields. Fields of a query may run in parallel; the top-level fields of a mutation run one after another (GraphQL spec).",
          ],
          [
            "GraphQL is a layer",
            "not a database: resolvers call services, databases or REST APIs.",
          ],
        ),
      ],
      example: [code("text", "Which resolver calls what", exampleCode.resolvers)],
    },
  ),

  "n-plus-one": step(
    "The N+1 problem",
    "The reviews come back. Now each of the 10 reviews resolves its author: 10 separate calls race to Users (“Users calls × 10”).",
    {
      body: [
        p(
          "The reviews helper brings back 10 reviews. Then someone runs to the people helper 10 times: “who wrote this one?”, “and this one?”, “and this one?”. That’s a lot of running for 10 names.",
        ),
      ],
      example: [p("Going to the shop 10 times for 10 eggs.")],
    },
    {
      body: [
        p(
          "One call fetched the list (the 1); then one call per item (the N). The author resolver runs once per review and knows nothing about the others. With 10 reviews it’s 11 calls; with nested lists it grows fast.",
        ),
        p(
          "It’s the default result of field-by-field resolution, and it doesn’t show up until you look at the calls behind one query.",
        ),
      ],
      example: [code("text", "1 + 10 calls", exampleCode.nPlusOne)],
    },
  ),

  dataloader: step(
    "Batching with DataLoader",
    "The same query with a DataLoader in front of Users: the 10 lookups are collected and sent as one call with 10 ids (“1 call · ids × 10”).",
    {
      body: [
        p(
          "This time, someone writes down all 10 names to look up, waits a moment, and makes one trip with the whole list.",
        ),
      ],
      example: [p("Writing a shopping list and going once.")],
    },
    {
      body: [
        list(
          [
            "DataLoader",
            "collects every .load(id) made in the same tick of the event loop, then calls your batch function once with all the keys. It must return values in the same order as the keys.",
          ],
          [
            "A cache per request",
            "the same id loaded twice in one request is fetched once. Create loaders per request, so one user’s data never leaks to another; it doesn’t replace a shared cache like Redis.",
          ],
        ),
      ],
      example: [code("text", "One loader, one call", exampleCode.dataloader)],
    },
  ),

  // ----- Chapter 3: On the front end -----------------------------------------------------------
  "mutations-cache": step(
    "Mutations and the normalized cache",
    "The shopper adds a review. The page sends an addReview mutation; the Shop API calls Reviews to save it, and the answer comes back with the product’s new rating. The Client cache updates Product:1 (“Product:1 · updated”), and every part of the page showing the rating changes at once. Then the shopper opens the product again: the page reads it from the Client cache (“from cache · 0 requests”).",
    {
      body: [
        p(
          "You write a review and send it. The shop answers with the new star score, and your notebook crosses out the old score and writes the new one. Every page in your notebook about these shoes now shows the new score. Next time you look, you read your notebook instead of asking again.",
        ),
      ],
      example: [
        p(
          "One address book: change a friend’s number once, and it’s right everywhere you look it up.",
        ),
      ],
    },
    {
      body: [
        list(
          ["Mutations", "are the writes. They return data, so ask for the fields that changed."],
          [
            "Normalization",
            "the cache stores each object once, under a cache id (Apollo: __typename:id, e.g. Product:1), and queries point to it. When a response contains Product:1 again, its fields are merged, and every query that uses it updates.",
          ],
          [
            "What isn’t automatic",
            "a new object isn’t added to a cached list by itself. Update the list (update with cache.modify) or refetch the query.",
          ],
          [
            "Libraries",
            "Apollo Client and Relay normalize; urql caches whole documents by default and normalizes with its Graphcache exchange.",
          ],
        ),
      ],
      example: [code("graphql", "Ask for what changed", exampleCode.mutation)],
    },
  ),

  persisted: step(
    "Caching over HTTP: persisted queries",
    "The CDN appears. A POST goes straight past it: CDNs don’t cache POSTs (“POST · not cached”). The page switches to a persisted query: a GET with the query’s hash. The first one misses and goes on to the Shop API; the answer comes back with Cache-Control and the CDN keeps it (“CDN miss · stored”). The next visitor’s request is answered by the CDN (“CDN hit · 0 server calls”).",
    {
      body: [
        p(
          "Your list is long, so the shop gives it a short code, like “list 9c1e”. Now you can say just the code. And because it’s always the same code for the same list, the corner shop near you can keep a copy of the answer and give it to the next person who asks.",
        ),
      ],
      example: [p("Ordering “meal number 3” instead of reading out the whole recipe.")],
    },
    {
      body: [
        list(
          [
            "Why POST misses",
            "CDNs and browsers cache GET. A query in a GET URL can be too long for URL limits.",
          ],
          [
            "Persisted queries",
            "the client sends the query’s SHA-256 hash instead of the text. Apollo’s Automatic Persisted Queries register a hash on first use; with useGETForHashedQueries they go as GET, and mutations stay POST.",
          ],
          [
            "Cache headers",
            "the server sets Cache-Control from the fields’ cache hints; anything private or per-user mustn’t be cached publicly.",
          ],
          [
            "Trusted documents",
            "for your own clients, register every query at build time and run only those: an allowlist that also blocks unknown, expensive queries (graphql.org). Not possible for a public API.",
          ],
        ),
        p(
          "Not shown here: subscriptions (usually over WebSockets), @defer and @stream, and federation.",
        ),
      ],
      example: [
        code("http", "A persisted query as a GET (URL-encoded on the wire)", exampleCode.persisted),
      ],
    },
  ),

  // ----- Scenario: one service fails -----------------------------------------------------------
  "partial-data": step(
    "The page still renders",
    "The same query, but Reviews is down. Products answers; the reviews field becomes null and an error is added. The answer has both data and errors (“partial data · errors × 1”), and the page shows the product with “Reviews unavailable”.",
    {
      body: [
        p(
          "The reviews helper is off sick. You still get the shoes’ name, price and stars, with a note: “sorry, no reviews right now”.",
        ),
      ],
      example: [p("A menu with one dish crossed out: you can still order everything else.")],
    },
    {
      body: [
        p(
          "A field error makes that field null and adds an entry to errors, with its path ([“product”, “reviews”]). If the field is non-null, the null moves up to the nearest nullable parent, so make fields that can fail nullable.",
        ),
        p(
          "The status is 2xx: 200 on most servers today; the GraphQL-over-HTTP draft suggests 294 for partial success. Always check errors, even when the status is OK.",
        ),
      ],
      example: [code("json", "Data and errors together", exampleCode.partial)],
    },
  ),

  // ----- Scenario: a query that's too deep -----------------------------------------------------
  "no-limit": step(
    "Without a limit",
    "A query that goes product → reviews → author → reviews → author → reviews, 7 levels deep. Reviews and Users are hit again and again, even with batching (“reviews loaded × 1,110”).",
    {
      body: [
        p(
          "Someone asks: “show me the reviews, and everyone who wrote them, and all their reviews, and everyone who wrote those…”. The helpers run and run, and nobody else gets served.",
        ),
      ],
      example: [p("One customer ordering everything on the menu, ten times over.")],
    },
    {
      body: [
        p(
          "Each level multiplies the work: 10 + 100 + 1,000 reviews. Batching makes each level one call, but the data still grows with every level. One query can cost as much as thousands of REST calls.",
        ),
      ],
      example: [code("graphql", "Seven levels deep", exampleCode.deep)],
    },
  ),

  "depth-limit": step(
    "With a depth limit",
    "The same query, with a depth limit of 5. It’s stopped at Validate (“depth 7 > 5 · rejected”), and no service is called.",
    {
      body: [
        p(
          "The shop has a rule: “no more than 5 steps deep”. Your question breaks the rule, so the shop says no before anyone starts running.",
        ),
      ],
      example: [p("A sign at the counter: “at most 5 items per order”.")],
    },
    {
      body: [
        p(
          "Limits run as extra validation rules, before execution: depth, breadth and aliases, and cost (each field has a cost, and a query over budget is rejected).",
        ),
        p(
          "Example: GitHub requires first or last (1–100) on every connection, rejects calls over 500,000 nodes, and charges points against a 5,000-points-per-hour limit.",
        ),
      ],
      example: [code("text", "Limits in practice", exampleCode.limits)],
    },
  ),
};
