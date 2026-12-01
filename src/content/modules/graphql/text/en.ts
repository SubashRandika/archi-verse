import type { ComponentDoc, LocaleText } from "../../types";
import { enSteps } from "./en-steps";

/** GraphQL module, English. SERVER ONLY. */

/** Products, Reviews and Users: the data sources behind the resolvers. */
const service = (name: string, knows: string, holds: string, example: string): ComponentDoc => ({
  name,
  kind: "Backend service",
  beginner: {
    summary: `The helper who knows about ${knows}.`,
    analogy: "Like one cook in a big kitchen, who makes just one kind of dish.",
    jobs: [`Answers questions about ${knows}`],
  },
  advanced: {
    summary: `A data source behind the resolvers: it holds ${holds}. It doesn’t know GraphQL exists.`,
    howItWorks:
      "The Shop API’s resolvers call it over its own API (REST, gRPC or a database query) and turn the answer into GraphQL fields.",
    responsibilities: [`Store and serve ${holds}`],
    inputs: ["Calls from the Shop API’s resolvers"],
    outputs: [holds.charAt(0).toUpperCase() + holds.slice(1)],
    technologies: ["Any backend service", "A database behind it"],
    examples: [example],
    advantages: ["Owned and scaled on its own", "Can change behind the schema"],
    limitations: ["Gets one call per resolver call unless the Shop API batches"],
  },
  talksTo: ["Shop API"],
});

export const en: LocaleText = {
  chapters: {
    query: "One query, one answer",
    server: "Inside the server",
    "front-end": "On the front end",
  },
  scenarios: {
    "service-fails": {
      title: "One service fails",
      summary:
        "Reviews is down. The answer still has the product, with reviews set to null and an error explaining why, so the page renders without reviews.",
    },
    "too-deep": {
      title: "A query that’s too deep",
      summary:
        "A query nests reviews and authors seven levels deep. Without a limit it loads over a thousand reviews; with a depth limit it’s rejected before any work starts.",
    },
  },
  steps: enSteps,
  messages: {
    "rest-product": "REST: GET the product",
    "product-41": "41 fields; the page uses 4",
    "rest-reviews": "REST: GET its reviews",
    "reviews-10": "10 reviews, with author ids",
    "rest-users": "REST: GET the reviewers",
    "users-10": "10 people, with fields the page doesn’t use",
    "load-product": "The Shop API asks Products",
    "product-row": "The product",
    "load-reviews": "The Shop API asks Reviews",
    "review-rows": "10 reviews",
    "load-user": "One call for one reviewer",
    "user-row": "One reviewer’s name",
    "load-users": "One call for all 10 reviewers",
    "user-rows": "10 names",
    "gql-query": "One GraphQL query for the whole page",
    "gql-data": "One answer shaped like the query",
    "gql-typo": "A query with a typo (prise)",
    "gql-invalid": "Rejected at Validate: errors, no data",
    "gql-mutation": "The addReview mutation",
    "save-review": "Reviews saves the new review",
    "review-saved": "Saved, with the new rating",
    "mutation-data": "The new review and Product:1’s new rating",
    "cache-write": "The cache merges Product:1",
    "cache-read": "The page reads the product from the cache",
    "cache-hit": "Found in the cache: no request",
    "gql-post": "The query as a POST",
    "apq-get": "A persisted query: GET with the hash",
    "apq-data": "The answer, with Cache-Control",
    "cdn-hit": "The CDN answers from its copy",
    "reviews-down": "Reviews is down",
    "partial-data": "Partial data: reviews null, plus an error",
    "deep-query": "A query seven levels deep",
    "deep-data": "1,110 reviews, slowly",
    "depth-error": "Rejected: too deep",
  },
  components: {
    page: {
      name: "Product page",
      kind: "Client",
      beginner: {
        summary: "The shop’s page in the shopper’s browser.",
        analogy: "Like a shopping list that says exactly what you need.",
        jobs: ["Asks the shop for what the page shows", "Shows it on the screen"],
      },
      advanced: {
        summary:
          "The front end: components declare their data needs in fragments, and the GraphQL client sends one query and renders from the cache.",
        howItWorks:
          "The GraphQL client combines the components’ fragments into one query, sends it as a POST (or a persisted-query GET), writes the answer into its normalized cache, and re-renders every component whose data changed.",
        responsibilities: [
          "Ask for exactly the fields each component needs",
          "Render loading, data and errors (including partial data)",
          "Send mutations and keep the cache up to date",
        ],
        inputs: ["Query results", "Cached objects"],
        outputs: ["Queries and mutations"],
        technologies: ["React", "Apollo Client", "Relay", "urql", "GraphQL Code Generator"],
        examples: ["1 round trip · 50 ms", "from cache · 0 requests"],
        advantages: ["One request per page", "Types generated from the schema"],
        limitations: ["Must handle errors inside a 2xx response", "A cache to keep correct"],
      },
      talksTo: ["Shop API", "Client cache", "CDN"],
    },
    cache: {
      name: "Client cache",
      kind: "In the browser",
      beginner: {
        summary: "The page’s notebook, where it keeps answers it already has.",
        analogy: "Like an address book: one entry per friend, always up to date.",
        jobs: ["Remembers answers", "Gives them back without asking the shop again"],
      },
      advanced: {
        summary:
          "A normalized store of objects by cache id; queries read from it, and responses and mutations update it.",
        howItWorks:
          "Each object in a response is stored once under its cache id (Apollo: __typename:id, e.g. Product:1), and nested objects become references. A later response with the same id merges into that entry, so every query that reads it updates.",
        responsibilities: [
          "Store each object once",
          "Answer queries it already has the data for",
          "Notify components when an object changes",
        ],
        inputs: ["Query and mutation results"],
        outputs: ["Data for components", "Change notifications"],
        technologies: ["Apollo InMemoryCache", "The Relay store", "urql Graphcache"],
        examples: ["Product:1 · updated", "Review:r31"],
        advantages: ["No duplicate copies", "Updates show everywhere at once"],
        limitations: [
          "Needs an id (or a custom key) on every object",
          "New items aren’t added to cached lists by themselves",
        ],
      },
      talksTo: ["Product page"],
    },
    cdn: {
      name: "CDN",
      kind: "Edge cache",
      beginner: {
        summary: "A nearby shop that keeps copies of common answers.",
        analogy: "Like a corner shop that keeps the most-asked-for things on the shelf.",
        jobs: ["Keeps copies of answers", "Hands them out without bothering the main shop"],
      },
      advanced: {
        summary: "Caches GET responses by URL, as long as Cache-Control allows it.",
        howItWorks:
          "A persisted-query GET has a stable URL (operation name, variables and hash), so the CDN can key its copy on it. POSTs pass through uncached.",
        responsibilities: ["Cache public GET responses", "Forward everything else"],
        inputs: ["Requests from browsers", "Responses with Cache-Control"],
        outputs: ["Cached answers", "Forwarded requests"],
        technologies: ["Cloudflare", "Fastly", "Amazon CloudFront", "Akamai"],
        examples: ["CDN hit · 0 server calls"],
        advantages: ["Fast answers near the user", "Less load on the Shop API"],
        limitations: ["Only GET, and only public data", "Copies can be up to max-age seconds old"],
      },
      talksTo: ["Product page", "Shop API"],
    },
    api: {
      name: "Shop API",
      kind: "GraphQL server",
      beginner: {
        summary:
          "The shop’s front desk: it reads your list, checks it, and sends helpers to fetch each part.",
        analogy: "Like a waiter who takes your whole order and brings it back on one tray.",
        jobs: ["Reads the list", "Checks it against the menu", "Sends helpers to fetch each part"],
      },
      advanced: {
        summary:
          "The GraphQL server: it parses, validates against the schema (and limits), and executes with resolvers. It still serves the REST endpoints too.",
        howItWorks:
          "Parse turns the query text into a document; Validate checks it against the schema and extra rules such as depth and cost limits; Execute runs a resolver per field, batching calls with DataLoader, and builds the response.",
        responsibilities: [
          "Own the schema",
          "Reject invalid or too-expensive queries",
          "Resolve fields from the services",
        ],
        inputs: ["Queries and mutations", "Persisted-query hashes"],
        outputs: ["data and errors", "Calls to services"],
        technologies: ["GraphQL.js", "Apollo Server", "GraphQL Yoga", "Mercurius", "DataLoader"],
        examples: ["2 services · in parallel", "rejected · 0 service calls"],
        advantages: ["One endpoint shaped by its clients", "A typed contract"],
        limitations: [
          "N+1 calls unless batched",
          "Needs limits on expensive queries",
          "HTTP caching takes extra work",
        ],
      },
      talksTo: ["Product page", "CDN", "Products", "Reviews", "Users"],
    },
    products: service("Products", "shoes", "product data", "Products.get(1)"),
    reviews: service("Reviews", "reviews", "reviews and ratings", "Reviews.forProduct(1, 10)"),
    users: service("Users", "people", "people’s names", "Users.getMany([…10 ids])"),
  },
  // Short texts shown in the scene next to a component's name; `{count}` is replaced.
  badges: {
    "over-fetch": "41 fields · 4 used",
    "rest-trips": "3 round trips · 150 ms",
    "one-trip": "1 round trip · 50 ms",
    rejected: "rejected · 0 service calls",
    parallel: "2 services · in parallel",
    "n-plus-one": "Users calls × {count}",
    batched: "1 call · ids × 10",
    updated: "Product:1 · updated",
    "from-cache": "from cache · 0 requests",
    "post-miss": "POST · not cached",
    "cdn-miss": "CDN miss · stored",
    "cdn-hit": "CDN hit · 0 server calls",
    down: "down",
    partial: "partial data · errors × 1",
    "deep-1": "reviews loaded × 10",
    "deep-2": "reviews loaded × 110",
    "deep-3": "reviews loaded × 1,110",
    "too-deep": "depth 7 > 5 · rejected",
  },
  glossary: {
    "over-fetching": {
      term: "Over-fetching",
      definition: "Getting more fields than the page needs, because the endpoint sends them all.",
    },
    "under-fetching": {
      term: "Under-fetching",
      definition: "Not getting everything from one endpoint, so the client has to call more.",
    },
    query: {
      term: "Query",
      definition: "A read operation that lists exactly the fields the client wants.",
    },
    field: {
      term: "Field",
      definition: "One named piece of data on a type, such as Product.price.",
    },
    variables: {
      term: "Variables",
      definition: "Values sent next to a query ($id), so the query text never changes.",
    },
    fragment: {
      term: "Fragment",
      definition:
        "A reusable set of fields, usually declared next to the component that needs them.",
    },
    schema: {
      term: "Schema",
      definition: "The typed contract of a GraphQL API: every type, field and argument.",
    },
    type: {
      term: "Type",
      definition: "A named shape in the schema, such as Product or Review, with its fields.",
    },
    validation: {
      term: "Validation",
      definition: "Checking a query against the schema (and limits) before running it.",
    },
    introspection: {
      term: "Introspection",
      definition: "Querying the schema itself; editors and code generators use it.",
    },
    resolver: {
      term: "Resolver",
      definition: "The function that returns one field’s value, given its parent object.",
    },
    execution: {
      term: "Execution",
      definition: "Running a valid query: calling resolvers field by field and building data.",
    },
    "n-plus-one": {
      term: "N+1 problem",
      definition: "One call for a list, then one more call per item in it.",
    },
    dataloader: {
      term: "DataLoader",
      definition:
        "A utility that batches loads made in the same tick into one call, with a cache per request.",
    },
    batching: {
      term: "Batching",
      definition: "Collecting many small requests and sending them as one.",
    },
    mutation: {
      term: "Mutation",
      definition: "A write operation; its top-level fields run one after another.",
    },
    "normalized-cache": {
      term: "Normalized cache",
      definition: "A client cache that stores each object once, by id, and links to it.",
    },
    "cache-id": {
      term: "Cache id",
      definition: "The key of an object in a normalized cache, e.g. Product:1.",
    },
    "persisted-query": {
      term: "Persisted query",
      definition: "A query the server knows by its hash, so the client sends only the hash.",
    },
    "trusted-documents": {
      term: "Trusted documents",
      definition: "An allowlist of queries registered at build time; the server runs only those.",
    },
    cdn: {
      term: "CDN",
      definition: "A network of caches near users that keeps copies of GET responses.",
    },
    "partial-data": {
      term: "Partial data",
      definition: "A response with data and errors: failed fields are null.",
    },
    "depth-limit": {
      term: "Depth limit",
      definition: "A validation rule that rejects queries nested deeper than a set number.",
    },
    "query-cost": {
      term: "Query cost",
      definition: "An estimate of a query’s work; queries over a budget are rejected.",
    },
  },
};
