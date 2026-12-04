import type { LocaleText } from "../../types";
import { enSteps } from "./en-steps";

/**
 * OpenAPI Specification module, English. SERVER ONLY.
 * Source: docs/modules/openapi-specification.md (approved 2026-12-04).
 */
export const en: LocaleText = {
  chapters: {
    description: "One description",
    tools: "One file, many tools",
    "keeping-true": "Keeping it true",
  },
  scenarios: {
    "happy-path": {
      title: "Mocks only show the happy path",
      summary:
        "The app was built against a mock whose example always has a note. The first real order has none, and the app crashes.",
    },
    drift: {
      title: "The docs drift from the API",
      summary:
        "The code renames a field but the file doesn’t: the docs and the app’s types are wrong, and nothing fails until a contract test checks.",
    },
  },
  steps: enSteps,
  messages: {
    "get-order": "Read order 1042",
    "order-1042": "Order 1042, shaped like the Order schema",
    "patch-note": "Change order 1042’s note",
    "order-patched": "The changed order: an Order again",
    "list-orders": "List paid orders",
    "order-list": "A list where each item is an Order",
    "try-it": "“Try it” from the docs page",
    "mock-get": "Ask the Mock server for order 1042",
    "mock-order": "The example order from openapi.yaml",
    "patch-lost": "Set order 1042’s status to “lost”",
    "invalid-422": "422: status must be paid, shipped or delivered",
    "patch-shipped": "Set order 1042’s status to “shipped”",
    "order-shipped": "Saved: order 1042 is shipped",
    "generated-spec": "The description, generated from the code",
    "contract-get": "Generated test: read order 1042",
    "contract-odd": "Generated test: an odd id, −1",
    "contract-bad": "Generated test: an empty status",
    "not-found-404": "404, as the description says",
    "invalid-status-422": "422, as the description says",
    "get-1043": "Read order 1043 from the real API",
    "order-1043": "Order 1043: its note is null",
    "order-grand": "Order 1042 with grandTotal instead of total",
  },
  components: {
    spec: {
      name: "openapi.yaml",
      kind: "API description",
      beginner: {
        summary:
          "The shop’s list of everything you can ask for and what you get back, written so people and computers can both read it.",
        analogy: "Like a restaurant menu: every dish, what’s in it, and what it costs.",
        jobs: ["Says what you can ask for", "Says what the answers look like"],
      },
      advanced: {
        summary:
          "The API description (OpenAPI 3.1): paths, operations, parameters, schemas, responses and security. The single source for docs, types, mocks, validation and checks.",
        howItWorks:
          "A YAML or JSON document: info and servers, paths with one operation per method, and components with reusable schemas (JSON Schema 2020-12) referenced by $ref. Tools read it; they don’t need the source code.",
        responsibilities: [
          "Describe every operation, parameter and response",
          "Define each data shape once, in components",
          "Be the contract clients and server agree on",
        ],
        inputs: ["Written by hand (design-first) or generated from code (code-first)"],
        outputs: ["Docs, typed clients, mocks, validators, contract tests, diffs"],
        technologies: ["OpenAPI 3.0, 3.1, 3.2", "YAML or JSON", "Spectral (linting)"],
        examples: ["1 path · GET · 200, 404", "Order · used × 3"],
        advantages: ["One description drives many tools", "Readable without the source code"],
        limitations: [
          "Only as true as the checks that keep it true",
          "Describes shapes, not business rules",
        ],
      },
      talksTo: [
        "API docs",
        "Shop web app",
        "Mock server",
        "API gateway",
        "Orders API",
        "CI checks",
      ],
    },
    web: {
      name: "Shop web app",
      kind: "Client",
      beginner: {
        summary: "The shop’s website, where shoppers see their orders.",
        analogy: "Like a waiter who knows the menu by heart.",
        jobs: ["Asks for orders", "Shows them to shoppers"],
      },
      advanced: {
        summary:
          "Calls the API with types generated from the description, so a renamed field fails its build.",
        howItWorks:
          "A build step generates TypeScript types from openapi.yaml; a small typed fetch client uses them, so paths, parameters and response fields are checked by the compiler.",
        responsibilities: [
          "Call the API with generated types",
          "Handle every response the description lists",
        ],
        inputs: ["Generated types", "API responses"],
        outputs: ["Typed requests", "Screens for shoppers"],
        technologies: ["openapi-typescript", "openapi-fetch", "OpenAPI Generator", "Orval"],
        examples: ["types generated · 18", "build fails · total renamed"],
        advantages: ["Mistakes show up at build time", "No hand-written request types"],
        limitations: ["Types only check at build time; the server can still send something else"],
      },
      talksTo: ["API gateway", "Mock server", "openapi.yaml"],
    },
    docs: {
      name: "API docs",
      kind: "Documentation",
      beginner: {
        summary: "A neat booklet made from the list, with a button to try each question.",
        analogy: "Like a recipe card printed straight from the cookbook.",
        jobs: ["Shows every question you can ask", "Lets you try one"],
      },
      advanced: {
        summary: "Reference docs rendered from the document, with “Try it”.",
        howItWorks:
          "A renderer reads openapi.yaml and draws every operation, schema and example; “Try it” sends real requests from the browser.",
        responsibilities: ["Render reference docs", "Send “Try it” requests"],
        inputs: ["openapi.yaml"],
        outputs: ["A docs site", "Test requests"],
        technologies: ["Swagger UI", "ReDoc"],
        examples: ["rendered · 12 operations"],
        advantages: ["Can’t drift from the file", "No docs to write by hand"],
        limitations: ["Only as true as the file", "“Try it” needs CORS and auth set up"],
      },
      talksTo: ["openapi.yaml", "API gateway"],
    },
    mock: {
      name: "Mock server",
      kind: "Mock",
      beginner: {
        summary: "A helper that hands out pretend answers that look exactly like real ones.",
        analogy: "Like pretend plates for waiters to practise with before the kitchen opens.",
        jobs: ["Answers from the list’s examples", "Lets the app be built early"],
      },
      advanced: {
        summary:
          "Answers from the document’s examples or schemas, so the front end can start before the backend exists.",
        howItWorks:
          "It reads openapi.yaml, matches each request to an operation and returns its example, or data generated from the schema (dynamic mode).",
        responsibilities: ["Answer like the description says", "Let teams work in parallel"],
        inputs: ["openapi.yaml", "Requests from the app"],
        outputs: ["Example answers"],
        technologies: ["Prism", "Mock Service Worker in front-end tests"],
        examples: ["built against the mock", "example: note filled in"],
        advantages: ["Front end starts early", "Same examples in tests"],
        limitations: [
          "Knows the shape, not the behaviour: no business rules, no state",
          "Only the cases the examples show",
        ],
      },
      talksTo: ["Shop web app", "openapi.yaml"],
    },
    gateway: {
      name: "API gateway",
      kind: "Edge component",
      beginner: {
        summary: "The door that checks every request against the list before letting it in.",
        analogy: "Like a ticket inspector who checks your ticket before you board.",
        jobs: ["Checks requests", "Sends good ones to the kitchen"],
      },
      advanced: {
        summary: "Validates requests against the document’s schemas before routing them.",
        howItWorks:
          "It imports openapi.yaml and checks each request’s path, query, headers and body against the matching operation; a request that doesn’t match gets 400 or 422, the rest are routed on.",
        responsibilities: ["Validate requests against the schemas", "Route valid ones"],
        inputs: ["Requests from clients", "openapi.yaml"],
        outputs: ["Routed requests", "400 or 422 errors"],
        technologies: [
          "Kong",
          "AWS API Gateway",
          "Azure API Management",
          "express-openapi-validator",
        ],
        examples: ["422 · status not in enum"],
        advantages: ["Bad requests stop at the edge", "One source of rules"],
        limitations: [
          "Checks shapes, not business rules",
          "Response checks cost time on every call",
        ],
      },
      talksTo: ["Shop web app", "API docs", "Orders API", "openapi.yaml"],
    },
    orders: {
      name: "Orders API",
      kind: "Backend service",
      beginner: {
        summary: "The kitchen: the real thing that looks after orders.",
        analogy: "Like the kitchen that cooks what the menu promises.",
        jobs: ["Reads and changes orders", "Answers as the list says"],
      },
      advanced: {
        summary: "The implementation; in code-first, the document is generated from it.",
        howItWorks:
          "It serves the operations the description lists. Design-first, it’s written to match the file and checked by contract tests; code-first, its routes and types produce the file.",
        responsibilities: ["Implement every operation", "Answer as the description says"],
        inputs: ["Validated requests"],
        outputs: ["Responses", "A generated description (code-first)"],
        technologies: ["FastAPI", "NestJS", "Spring Boot (springdoc)"],
        examples: ["200 · as the file says", "generated from code"],
        advantages: ["Only gets requests that match the description"],
        limitations: ["Can drift from a hand-written file unless something checks it"],
      },
      talksTo: ["API gateway", "CI checks", "openapi.yaml"],
    },
    ci: {
      name: "CI checks",
      kind: "Build pipeline",
      beginner: {
        summary: "The robot that checks everything before anything goes out.",
        analogy: "Like a safety inspector who checks the building matches the plan.",
        jobs: ["Tries lots of questions", "Says “stop” when something breaks"],
      },
      advanced: {
        summary:
          "Lints the document, runs contract tests against the API, and blocks breaking changes in pull requests.",
        howItWorks:
          "On every pull request: lint openapi.yaml with your rules, send requests generated from the schemas to the API and check each answer, and diff the file against main to find breaking changes.",
        responsibilities: [
          "Lint the description",
          "Check the API matches it",
          "Block breaking changes",
        ],
        inputs: ["openapi.yaml (main and the pull request)", "The running API"],
        outputs: ["A passing or failing build", "A changelog"],
        technologies: ["Spectral", "Schemathesis", "oasdiff", "Prism (validation proxy)"],
        examples: ["120 requests · 0 mismatches", "breaking: note removed"],
        advantages: ["Turns drift into a failing build", "Catches breaking changes before release"],
        limitations: ["Only checks what the description says", "Needs a running API to test"],
      },
      talksTo: ["Orders API", "openapi.yaml"],
    },
  },
  // Short texts shown in the scene next to a component's name; `{count}` is replaced.
  badges: {
    described: "1 path · GET · 200, 404",
    "as-described": "200 · as the file says",
    used: "Order · used × {count}",
    rendered: "rendered · 12 operations",
    types: "types generated · {count}",
    renamed: "total → amount",
    "build-fails": "build fails · total renamed",
    "not-built": "not built yet",
    "against-mock": "built against the mock",
    rejected: "422 · status not in enum",
    "valid-passed": "200 · the valid one passed",
    reviewed: "reviewed in a pull request",
    "lint-ok": "lint · 0 errors",
    generated: "generated from code",
    "contract-ok": "{count} requests · 0 mismatches",
    "pr-note": "pull request · note removed",
    breaking: "breaking: note removed",
    "example-note": "example: note filled in",
    crash: "crash: note is null",
    "returns-grand": "returns grandTotal",
    "docs-total": "docs: total",
    nan: "total: undefined",
    blocked: "response ≠ file · build blocked",
  },
  glossary: {
    "openapi-document": {
      term: "OpenAPI document",
      definition: "A YAML or JSON file that describes an HTTP API for people and machines.",
    },
    operation: {
      term: "Operation",
      definition: "One method on one path, such as GET /orders/{orderId}.",
    },
    "operation-id": {
      term: "operationId",
      definition: "A unique name for an operation, such as getOrder; code generators use it.",
    },
    schema: {
      term: "Schema",
      definition:
        "The description of a data shape: its fields, their types and which are required.",
    },
    ref: {
      term: "$ref",
      definition: "A pointer to something defined elsewhere, such as #/components/schemas/Order.",
    },
    "json-schema": {
      term: "JSON Schema",
      definition: "The standard OpenAPI 3.1 uses for schemas (draft 2020-12).",
    },
    "reference-docs": {
      term: "Reference docs",
      definition: "Docs listing every operation, parameter and response, rendered from the file.",
    },
    "code-generation": {
      term: "Code generation",
      definition: "Writing types or client code automatically from the description.",
    },
    "typed-client": {
      term: "Typed client",
      definition: "API calls checked by the compiler against types from the description.",
    },
    "mock-server": {
      term: "Mock server",
      definition: "A stand-in API that answers from the description’s examples or schemas.",
    },
    example: {
      term: "Example",
      definition: "A sample value in the description, used by docs and mocks.",
    },
    "request-validation": {
      term: "Request validation",
      definition: "Checking a request against the description before the service runs.",
    },
    "design-first": {
      term: "Design-first",
      definition: "Writing and reviewing the description before the code.",
    },
    "code-first": {
      term: "Code-first",
      definition: "Writing the code first and generating the description from it.",
    },
    "api-linting": {
      term: "API linting",
      definition: "Checking a description against style rules, such as naming and error shapes.",
    },
    "contract-test": {
      term: "Contract test",
      definition: "A test that checks the real API answers as its description says.",
    },
    "breaking-change-check": {
      term: "Breaking-change check",
      definition: "Comparing two versions of a description to find changes that break clients.",
    },
  },
};
