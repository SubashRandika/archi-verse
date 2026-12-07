import { code, leadInList as list, p, step } from "../../text-blocks";
import type { StepCopy } from "../../types";
import { exampleCode } from "./shared";

/**
 * OpenAPI Specification module, English step text. SERVER ONLY.
 * Beginner: explained as if to a five-year-old, with an everyday example.
 * Advanced: the technical detail, with a worked example.
 * Source: docs/modules/openapi-specification.md (approved 2026-12-04).
 */
export const enSteps: Readonly<Record<string, StepCopy>> = {
  // ----- Chapter 1: One description ------------------------------------------------------------
  "one-file": step(
    "One file describes the API",
    "openapi.yaml lights up (“1 path · GET · 200, 404”). The Shop web app asks for order 1042 through the API gateway, and the Orders API answers exactly as the file says (“200 · as the file says”).",
    {
      body: [
        p(
          "The shop writes down, in one place, everything you can ask for and what you’ll get back: “ask for an order by its number, and you’ll get the order, or ‘not found’”. People can read it, and so can computers.",
        ),
      ],
      example: [
        p(
          "A restaurant menu that lists every dish, what’s in it, and what it costs, so nobody has to go into the kitchen to find out.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "What it is",
            "(OpenAPI 3.1.1): “a standard, programming language-agnostic interface description for HTTP APIs”, readable by people and machines without the source code.",
          ],
          [
            "The main parts:",
            "info (title, version), servers, paths with one operation per method (operationId, parameters, requestBody, responses), components (reusable schemas, responses, parameters, security schemes) and security. YAML or JSON.",
          ],
          [
            "Versions:",
            "2.0 was called Swagger; 3.0 renamed it OpenAPI; 3.1 aligned schemas with JSON Schema 2020-12; 3.2 (2025) adds streaming (“sequential”) media types, including Server-Sent Events, and a querystring parameter. Tools lag behind: check which versions yours support.",
          ],
        ),
      ],
      example: [code("yaml", "One operation in openapi.yaml", exampleCode.oneFile)],
    },
  ),

  schemas: step(
    "Schemas and $ref",
    "The Order schema is described once in openapi.yaml. Three calls use it: the GET answer, the PATCH body’s answer and each item of the list, and the count goes up with each one (“Order · used × 3”).",
    {
      body: [
        p(
          "The shop describes what an order looks like only once: a number, a status, a total, maybe a note. Everywhere else it just says “an order, like described over there”.",
        ),
      ],
      example: [p("A dictionary: a word is explained once, and other pages just point to it.")],
    },
    {
      body: [
        list(
          [
            "components/schemas",
            'holds reusable shapes; $ref: "#/components/schemas/Order" points to one. Change it in one place, and every operation that uses it changes.',
          ],
          [
            "Schemas are JSON Schema 2020-12",
            "(from 3.1): type, required, enum, format, minimum, oneOf with a discriminator, and more.",
          ],
          [
            "Two 3.0 → 3.1 changes that matter:",
            'nullable: true becomes a type array (type: [string, "null"]), and a schema’s example becomes examples (a list).',
          ],
        ),
      ],
      example: [code("yaml", "The Order schema, written once", exampleCode.schema)],
    },
  ),

  docs: step(
    "Docs from the description",
    "A pulse runs from openapi.yaml to API docs (“rendered · 12 operations”). A “Try it” request goes from the docs page through the API gateway to the Orders API and back.",
    {
      body: [
        p(
          "From the shop’s list, a computer makes a neat booklet for everyone: every question you can ask, with examples, and a button to try it out.",
        ),
      ],
      example: [
        p("A recipe card printed straight from the cookbook, so it always matches the book."),
      ],
    },
    {
      body: [
        list(
          [
            "Renderers",
            "read the document and draw reference docs: Swagger UI, ReDoc and others. Many frameworks serve them for you (FastAPI serves both, at /docs and /redoc).",
          ],
          [
            "“Try it”",
            "sends real requests from the browser, so the docs page needs CORS and auth set up like any other client.",
          ],
          [
            "What it can’t fix:",
            "the docs can’t drift from the file, but the file can drift from the code (chapter 3).",
          ],
        ),
      ],
      example: [code("text", "From the file to a docs site", exampleCode.docs)],
    },
  ),

  // ----- Chapter 2: One file, many tools -------------------------------------------------------
  "typed-client": step(
    "A typed client",
    "A pulse runs from openapi.yaml to the Shop web app (“types generated · 18”), and the app asks for order 1042 with a typed call. Then the file renames total to amount (“total → amount”), the types are generated again, and the app’s build fails where it reads total (“build fails · total renamed”), before any user sees it.",
    {
      body: [
        p(
          "The app learns the shop’s list by heart before it’s even built. If the shop changes a word in the list, the app notices straight away, while it’s being built, not when a customer is using it.",
        ),
      ],
      example: [
        p(
          "A spell-checker that underlines a word as you type, instead of a teacher finding it a week later.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "Generate, don’t hand-write:",
            "openapi-typescript turns a 3.0 or 3.1 document into TypeScript types with no runtime code; openapi-fetch (about 6 kB) is a fetch client typed by them. Full SDK generators (OpenAPI Generator, Orval, and others) also write the calls.",
          ],
          [
            "A change in the file becomes a compile error",
            "in every place that reads the old field, in the pull request that changes it.",
          ],
          [
            "Types only check at build time:",
            "the server can still send something else. Read tolerantly (API Versioning) and test the real API (step 8).",
          ],
        ),
      ],
      example: [code("text", "Generated types catch a rename", exampleCode.typedClient)],
    },
  ),

  mock: step(
    "A mock before the backend exists",
    "The Orders API isn’t built yet (“not built yet”). A pulse runs from openapi.yaml to the Mock server. The Shop web app asks the Mock server for order 1042 and gets the example from the file (“built against the mock”).",
    {
      body: [
        p(
          "The kitchen isn’t ready yet, but the menu is. A helper reads the menu and hands out pretend plates that look exactly like the real ones, so the waiters can practise.",
        ),
      ],
      example: [
        p("A cardboard model of a house: you can try the rooms before the builders start."),
      ],
    },
    {
      body: [
        list(
          [
            "A mock server",
            "answers from the document: its examples, or data generated from the schemas. Prism does both (prism mock openapi.yaml), and can also run as a validation proxy in front of the real API.",
          ],
          [
            "Front end and back end work in parallel",
            "against the agreed file, and the front end’s tests can use the same examples (for instance in a Mock Service Worker handler).",
          ],
          [
            "Limits:",
            "a mock knows the shape, not the behaviour: no business rules, no state, and only the cases the examples show (scenario “Mocks only show the happy path”).",
          ],
        ),
      ],
      example: [code("text", "A mock from the file", exampleCode.mock)],
    },
  ),

  validation: step(
    "Validation at the edge",
    "A pulse runs from openapi.yaml to the API gateway. The Shop web app sends PATCH /orders/1042 with status “lost”. The gateway’s Validate station rejects it (“422 · status not in enum”) and the Orders API never sees it. A valid request then passes Validate and Route to the Orders API (“200 · the valid one passed”).",
    {
      body: [
        p(
          "At the door, a helper checks every request against the shop’s list. “Lost” isn’t a status the shop knows, so the helper sends the request back at once, and the kitchen is never bothered.",
        ),
      ],
      example: [
        p(
          "A ticket inspector who checks your ticket before you board, not halfway through the journey.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "Many gateways and frameworks import an OpenAPI document",
            "and validate requests against it (path, query, headers, body), answering 400 or 422 before your code runs.",
          ],
          [
            "One source of rules:",
            "the same enum, required and maxLength drive the docs, the types and this check, so they can’t disagree.",
          ],
          [
            "Responses too, in tests:",
            "validating responses in production costs time on every call; most teams check them in contract tests instead (step 8).",
          ],
        ),
      ],
      example: [code("http", "A request the description doesn’t allow", exampleCode.validation)],
    },
  ),

  // ----- Chapter 3: Keeping it true ------------------------------------------------------------
  "design-or-code": step(
    "Design-first or code-first",
    "First design-first: openapi.yaml is reviewed before any code (“reviewed in a pull request”), and CI checks lint it (“lint · 0 errors”). Then code-first: a message runs the other way, from the Orders API to openapi.yaml (“generated from code”).",
    {
      body: [
        p(
          "Two ways to make the list. Either the shop writes the list first, everyone agrees on it, and then the kitchen cooks to match. Or the kitchen cooks first, and a helper writes down what it made.",
        ),
      ],
      example: [
        p("Drawing a house plan before building it, or measuring a house that’s already built."),
      ],
    },
    {
      body: [
        list(
          [
            "Design-first:",
            "write and review the document first (in a pull request), lint it for your style rules (Spectral rulesets), then generate mocks and types so teams start in parallel. Risk: the code drifts from the file unless something checks it (step 8).",
          ],
          [
            "Code-first:",
            "the framework generates the document from routes and types (FastAPI, NestJS, springdoc and others). It always matches the routes, but the API’s design is only reviewed after it’s built, and details (examples, error responses) are easy to leave out.",
          ],
          ["Many teams mix them:", "design new endpoints first, then generate and diff."],
        ),
      ],
      example: [code("text", "Which way the arrows go", exampleCode.designOrCode)],
    },
  ),

  "contract-ci": step(
    "Contract checks in CI",
    "CI checks reads openapi.yaml and sends generated requests to the Orders API, odd values included; every answer matches (“120 requests · 0 mismatches”). Then a pull request deletes the note field from the file (“pull request · note removed”), and the diff check fails the build (“breaking: note removed”).",
    {
      body: [
        p(
          "Before anything new goes out, a robot tries lots of questions on the real shop and checks every answer against the list. And if someone tries to take something off the list that people still use, the robot says “stop”.",
        ),
      ],
      example: [
        p("A safety inspector who checks the building matches the plan before anyone moves in."),
      ],
    },
    {
      body: [
        list(
          [
            "Contract tests",
            "check the real API against the document. Schemathesis generates requests from the schemas (including odd values) and checks each answer; Prism’s validation proxy checks real traffic.",
          ],
          [
            "Breaking-change diff:",
            "oasdiff compares the document in a pull request with main (oasdiff breaking) and can fail the build; oasdiff changelog lists every change for the release notes. What counts as breaking is the list from API Versioning.",
          ],
          ["Together", "they keep the file, the code and the clients in step."],
        ),
      ],
      example: [
        code("text", "A breaking change, caught in the pull request", exampleCode.contract),
      ],
    },
  ),

  // ----- Scenario: mocks only show the happy path ----------------------------------------------
  "first-real-order": step(
    "The first real order",
    "The Shop web app was built against the Mock server, whose example order always has a note (“example: note filled in”). Now the app talks to the real Orders API, and order 1043 has note: null. The app calls note.trim() and crashes (“crash: note is null”).",
    {
      body: [
        p(
          "The pretend plates always had a garnish on top. The first real plate has none, and the waiter, who’d never seen one without, drops it.",
        ),
      ],
      example: [
        p(
          "Practising a song only with the easy verse, then freezing on stage when the hard one comes.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "An example is one point",
            'among all the values the schema allows. The schema said type: [string, "null"]; generated types make that string | null, and the compiler would have flagged note.trim() if the app had used them.',
          ],
          [
            "The fix:",
            "add examples for empty and null cases, or let the mock generate data from the schema (Prism’s dynamic mode).",
          ],
        ),
      ],
      example: [code("text", "The example vs the schema", exampleCode.happyPath)],
    },
  ),

  // ----- Scenario: the docs drift from the API -------------------------------------------------
  "code-changed": step(
    "The code changed, the file didn’t",
    "A developer renames total to grandTotal in the Orders API’s code, but not in the hand-written openapi.yaml (“returns grandTotal”). The API docs still say total (“docs: total”), and the Shop web app, whose types come from the file, shows $NaN (“total: undefined”).",
    {
      body: [
        p(
          "The kitchen changed a dish’s name, but nobody updated the menu. People order from the menu and get confused.",
        ),
      ],
      example: [
        p(
          "A shop moves to a new street but keeps the old address on its website: customers go to the wrong place.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "Design-first without checks",
            "lets the code drift. Nothing fails: the build is green, the docs look fine, and only users notice.",
          ],
          [
            "Generated types don’t help here:",
            "they come from the file, and the file is now wrong, so the compiler trusts the wrong shape.",
          ],
        ),
      ],
      example: [code("text", "Three parts, two different truths", exampleCode.codeChanged)],
    },
  ),

  "contract-catches": step(
    "A contract test would have caught it",
    "The same change, with CI checks running: a generated request gets an answer without the required total, and the build stops (“response ≠ file · build blocked”).",
    {
      body: [
        p(
          "This time the robot tries the new dish, sees it doesn’t match the menu, and stops it before it reaches any table.",
        ),
      ],
      example: [
        p("A proofreader who checks the menu against the kitchen before the restaurant opens."),
      ],
    },
    {
      body: [
        list(
          [
            "Checking responses against the document in CI",
            "(step 8) turns drift into a failing build.",
          ],
          [
            "Code-first avoids this kind of drift,",
            "but not the breaking change itself: the diff check still has to block it.",
          ],
        ),
      ],
      example: [code("text", "The contract test fails the build", exampleCode.contractCatches)],
    },
  ),
};
