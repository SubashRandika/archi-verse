# Module script: OpenAPI Specification, one description and the tools built from it

- **Status:** Approved 2026-12-04 (Phase 7, checkpoint 1) with all eight recommendations.
- **Plan approved** 2026-12-01 with all six recommendations:
  - OpenAPI is the next concept (before gRPC-Web);
  - a new `document` shape for `openapi.yaml`;
  - scenarios "Mocks only show the happy path" and "The docs drift from the API";
  - 3.1 as the baseline; 3.2 and Swagger 2.0 mentioned where the fact check confirms them;
  - tools named as examples, not recommendations;
  - a `yaml` code language (a label only).
- Style, as approved for every module: **Beginner** is written as if for a five-year-old, with
  an everyday example. **Advanced** gives the technical detail with a worked example.
- It continues the REST APIs module (the same Orders API) and links to API Versioning (breaking
  changes), API Gateway (validation), Server-Sent Events (3.2's streaming media types) and the
  Testing category (contract testing).
- **Fact check, done before writing (2026-12-01)** against:
  - spec.openapis.org: the version list (3.2.1 and 3.2.0; 3.1.2, 3.1.1, 3.1.0; 3.0.4 … 3.0.0;
    2.0), the 3.1.1 introduction, and the 3.2.0 text (JSON Schema Draft 2020-12, sequential
    media types including Server-Sent Events with `itemSchema`, the `querystring` parameter);
  - learn.openapis.org: "Upgrading from 3.0 to 3.1" (`nullable` replaced by type arrays,
    `example` by `examples`);
  - openapi-typescript and openapi-fetch (runtime-free types for 3.0 and 3.1; a 6 kB typed
    fetch client);
  - Prism (mock servers and a validation proxy for 2.0, 3.0 and 3.1);
  - Spectral (lint rulesets for 2.0, 3.0, 3.1 and 3.2);
  - oasdiff (`breaking`, `changelog`, `diff`; a GitHub Action);
  - Schemathesis (tests generated from the schema);
  - FastAPI (generates OpenAPI from code and serves Swagger UI and ReDoc).

  Values that aren't from a source are _illustrative_ (Review 1). What the check changed or
  sharpened is in Review 8.

- **Changes made while building:**
  - **Camera:** every step frames the whole scene; parts a step doesn't use stay dimmed.
  - **Layout:** API docs sits further back and to the left ([-6.5, 0, -9.5]) so the badges above
    `openapi.yaml` stay clear of it. "Try it" (step 3) travels along a wire from API docs to the
    API gateway that is hidden in every other step.
  - **Timing:** every step plays in about 4–10 seconds at 1×; step 2 (three calls) is the
    longest.
  - **Step 1** adds "200 · as the file says" on the Orders API.
  - **Step 2** shows the three uses as three calls through the API gateway (`GET` one order,
    `PATCH` the note, `GET` the list); the badge on `openapi.yaml` counts them ("Order · used ×
    1", "× 2", "× 3").
  - **Step 5** shows "not built yet" as the Orders API being down.
  - **Step 6** ends with "200 · the valid one passed" on the Shop web app.
  - **Step 7:** code-first is a message travelling from the Orders API to `openapi.yaml` (the
    generated description), not a plain pulse, so it can be inspected.
  - **Step 8:** the generated requests are a normal read, an odd id (`-1` → `404`) and an empty
    status (`422`); the pull request shows on `openapi.yaml` as "pull request · note removed".
  - **"The first real order"** first asks the Mock server again, so the example's note is on
    screen before the real order arrives.

---

## Learning objectives

After this module, the learner can:

1. Say what an OpenAPI document is and read its main parts: `info`, `paths`, operations,
   parameters, request bodies, responses and `components`.
2. Write a schema once and reuse it with `$ref`, using JSON Schema 2020-12 (type arrays for
   `null`, `required`, `enum`, `examples`).
3. Name the tools that work from one description (docs, typed clients, mock servers,
   validators, linters, contract tests, diff checkers) and what each one catches.
4. Use a mock to build a front end before the backend exists, and know its limits.
5. Compare design-first and code-first, and keep the description true with checks in CI.

## The running example

The **Orders API** from the REST APIs module, described in `openapi.yaml`:

```yaml
openapi: 3.1.2
info:
  title: Orders API
  version: 2.3.0
paths:
  /orders/{orderId}:
    get:
      operationId: getOrder
      parameters:
        - name: orderId
          in: path
          required: true
          schema: { type: integer }
      responses:
        "200":
          description: The order
          content:
            application/json:
              schema: { $ref: "#/components/schemas/Order" }
        "404":
          $ref: "#/components/responses/NotFound"
components:
  schemas:
    Order:
      type: object
      required: [id, status, total]
      properties:
        id: { type: integer }
        status: { type: string, enum: [paid, shipped, delivered] }
        total: { $ref: "#/components/schemas/Money" }
        note: { type: [string, "null"] }
```

Seven parts use this one file: the docs, the Shop web app's generated types, a mock server, the
API gateway's validator, the Orders API itself (code-first, step 7) and the CI checks.

**Illustrative values** (Review 1): API version `2.3.0`, 12 operations, 18 generated types,
120 generated test requests, order `1042`. Playback compresses time, and badges show the real
values.

## The scene

| Part         | Shape    | Label        | Role                                                              |
| ------------ | -------- | ------------ | ----------------------------------------------------------------- |
| openapi.yaml | document | openapi.yaml | The API description; **new shape**                                |
| Shop web app | client   | Shop web app | Calls the API with a client generated from the description        |
| API docs     | widget   | API docs     | Reference docs rendered from the description                      |
| Mock server  | service  | Mock server  | Answers from the description's examples (step 5, a scenario)      |
| API gateway  | gateway  | API gateway  | Validates requests against the schemas; stations: Validate, Route |
| Orders API   | service  | Orders API   | The real implementation                                           |
| CI checks    | service  | CI checks    | Lint, contract tests and the breaking-change diff                 |

**The `document` shape:** two pages standing in a stand. The front page has a folded corner,
nine indented lines like YAML, and one highlighted line (the part a step talks about). Body
colour: paper grey `#d6d3d1` (Review 2).

**Wires:** solid wires carry requests (Shop web app → API gateway → Orders API; Shop web app →
Mock server; CI checks → Orders API). **Dashed wires** run from `openapi.yaml` to every tool
built from it or checked against it. They're always drawn, and dim with the parts a step
doesn't use (Review 3).

**Layout** (screenshots: `.playwright-mcp/oas/`): the description at the back in the middle,
with API docs behind it on the left and CI checks on the right; the request row in front (Shop web app, API gateway, Orders
API); the Mock server in front on the left. The dashed wires to the Shop web app and the Mock
server run along the back row and down, clear of the API gateway and its label. No labels
overlap in either theme.

**No engine change:** packets, signals (a pulse along a dashed wire: "built from the file"),
stations, statuses and badges.

---

## Chapter 1: One description

### Step 1. One file describes the API

**Scene:** `openapi.yaml` lights up ("1 path · GET · 200, 404"). The Shop web app asks for order
1042 through the API gateway, and the Orders API answers exactly as the file says.

#### Beginner

> The shop writes down, in one place, everything you can ask for and what you'll get back:
> “ask for an order by its number, and you'll get the order, or ‘not found’”. People can read
> it, and so can computers.

> **Like in real life:** a restaurant menu that lists every dish, what's in it, and what it
> costs, so nobody has to go into the kitchen to find out.

#### Advanced

> - **What it is** (OpenAPI 3.1.1): "a standard, programming language-agnostic interface
>   description for HTTP APIs", readable by people and machines without the source code.
> - **The main parts:** `info` (title, version), `servers`, `paths` with one operation per
>   method (`operationId`, `parameters`, `requestBody`, `responses`), `components` (reusable
>   schemas, responses, parameters, security schemes) and `security`. YAML or JSON.
> - **Versions:** 2.0 was called Swagger; 3.0 renamed it OpenAPI; 3.1 aligned schemas with
>   JSON Schema 2020-12; 3.2 (2025) adds streaming ("sequential") media types, including
>   Server-Sent Events, and a `querystring` parameter. Tools lag behind: check which versions
>   yours support.

> **Example:**
>
> ```yaml
> paths:
>   /orders/{orderId}:
>     get:
>       operationId: getOrder
>       responses:
>         "200": { $ref: "#/components/responses/Order" }
>         "404": { $ref: "#/components/responses/NotFound" }
> ```

**Terms:** OpenAPI document · Operation · operationId

### Step 2. Schemas and `$ref`

**Scene:** the `Order` schema lights up on the page, and three short pulses show where it's
used: the `GET` answer, the `PATCH` body and each item of the list ("Order · used × 3").

#### Beginner

> The shop describes what an order looks like only once: a number, a status, a total, maybe a
> note. Everywhere else it just says “an order, like described over there”.

> **Like in real life:** a dictionary: a word is explained once, and other pages just point to
> it.

#### Advanced

> - **`components/schemas`** holds reusable shapes; `$ref: "#/components/schemas/Order"`
>   points to one. Change it in one place, and every operation that uses it changes.
> - **Schemas are JSON Schema 2020-12** (from 3.1): `type`, `required`, `enum`, `format`,
>   `minimum`, `oneOf` with a `discriminator`, and more.
> - **Two 3.0 → 3.1 changes that matter:** `nullable: true` becomes a type array
>   (`type: [string, "null"]`), and a schema's `example` becomes `examples` (a list).

> **Example:**
>
> ```yaml
> Order:
>   type: object
>   required: [id, status, total]
>   properties:
>     id: { type: integer }
>     status: { type: string, enum: [paid, shipped, delivered] }
>     note: { type: [string, "null"] }
> ```

**Terms:** Schema · $ref · JSON Schema

### Step 3. Docs from the description

**Scene:** a pulse runs from `openapi.yaml` to API docs ("rendered · 12 operations"). A "Try it"
request goes from the docs page to the API gateway and back.

#### Beginner

> From the shop's list, a computer makes a neat booklet for everyone: every question you can
> ask, with examples, and a button to try it out.

> **Like in real life:** a recipe card printed straight from the cookbook, so it always matches
> the book.

#### Advanced

> - **Renderers** read the document and draw reference docs: Swagger UI, ReDoc and others.
>   Many frameworks serve them for you (FastAPI serves both at `/docs` and `/redoc`).
> - **"Try it"** sends real requests from the browser, so the docs page needs CORS and auth set
>   up like any other client.
> - The docs can't drift from the file, but the file can drift from the code (chapter 3).

> **Example:**
>
> ```text
> openapi.yaml ──► Swagger UI / ReDoc ──► https://api.shop.example/docs
> ```

**Terms:** Reference docs

---

## Chapter 2: One file, many tools

### Step 4. A typed client

**Scene:** a pulse runs from `openapi.yaml` to the Shop web app ("types generated · 18"). The app
asks for order 1042 with a typed call and gets it. Then the file renames `total` to `amount`,
the types are generated again, and the app's build fails where it reads `total` (error tone,
"build fails · total renamed"), before any user sees it.

#### Beginner

> The app learns the shop's list by heart before it's even built. If the shop changes a word in
> the list, the app notices straight away, while it's being built, not when a customer is using
> it.

> **Like in real life:** a spell-checker that underlines a word as you type, instead of a
> teacher finding it a week later.

#### Advanced

> - **Generate, don't hand-write:** openapi-typescript turns a 3.0 or 3.1 document into
>   TypeScript types with no runtime code; openapi-fetch (about 6 kB) is a fetch client typed by
>   them. Full SDK generators (OpenAPI Generator, Orval, and others) also write the calls.
> - **A change in the file becomes a compile error** in every place that reads the old field,
>   in the pull request that changes it.
> - **Types only check at build time:** the server can still send something else. Read
>   tolerantly (API Versioning) and test the real API (step 8).

> **Example:**
>
> ```text
> npx openapi-typescript openapi.yaml -o src/api/schema.d.ts
>
> const { data } = await client.GET("/orders/{orderId}", { params: { path: { orderId: 1042 } } });
> data.total   // ✗ after the rename: Property 'total' does not exist
> ```

**Terms:** Code generation · Typed client

### Step 5. A mock before the backend exists

**Scene:** the Orders API isn't built yet (dimmed, "not built yet"). A pulse runs from
`openapi.yaml` to the Mock server. The Shop web app asks the Mock server for order 1042 and gets
the example from the file ("built against the mock").

#### Beginner

> The kitchen isn't ready yet, but the menu is. A helper reads the menu and hands out pretend
> plates that look exactly like the real ones, so the waiters can practise.

> **Like in real life:** a cardboard model of a house: you can try the rooms before the
> builders start.

#### Advanced

> - **A mock server** answers from the document: its `examples`, or data generated from the
>   schemas. Prism does both (`prism mock openapi.yaml`), and can also run as a validation
>   proxy in front of the real API.
> - **Front end and back end work in parallel** against the agreed file, and the front end's
>   tests can use the same examples (for instance in a Mock Service Worker handler).
> - **Limits:** a mock knows the shape, not the behaviour: no business rules, no state, and
>   only the cases the examples show (scenario "Mocks only show the happy path").

> **Example:**
>
> ```text
> prism mock openapi.yaml
> GET http://127.0.0.1:4010/orders/1042 → 200 (the example from components/examples)
> ```

**Terms:** Mock server · Example

### Step 6. Validation at the edge

**Scene:** a pulse runs from `openapi.yaml` to the API gateway. The Shop web app sends
`PATCH /orders/1042` with `status: "lost"`. The gateway's **Validate** station rejects it (error
tone, "422 · status not in enum") and the Orders API never sees it. A valid request then passes
**Validate** and **Route** to the Orders API.

#### Beginner

> At the door, a helper checks every request against the shop's list. “Lost” isn't a status the
> shop knows, so the helper sends the request back at once, and the kitchen is never bothered.

> **Like in real life:** a ticket inspector who checks your ticket before you board, not
> halfway through the journey.

#### Advanced

> - **Many gateways and frameworks import an OpenAPI document** and validate requests against
>   it (path, query, headers, body), answering `400` or `422` before your code runs.
> - **One source of rules:** the same `enum`, `required` and `maxLength` drive the docs, the
>   types and this check, so they can't disagree.
> - **Responses too, in tests:** validating responses in production costs time on every call;
>   most teams check them in contract tests instead (step 8).

> **Example:**
>
> ```http
> PATCH /orders/1042 HTTP/1.1
> Content-Type: application/merge-patch+json
>
> { "status": "lost" }
>
> HTTP/1.1 422 Unprocessable Content
> Content-Type: application/problem+json
>
> { "title": "Request doesn't match the API description",
>   "errors": [{ "pointer": "#/status", "detail": "must be one of paid, shipped, delivered" }] }
> ```

**Terms:** Request validation

---

## Chapter 3: Keeping it true

### Step 7. Design-first or code-first

**Scene:** first **design-first**: `openapi.yaml` lights up and is reviewed before any code
("reviewed in a pull request"), and Spectral-style linting runs on it ("lint · 0 errors"). Then
**code-first**: a pulse runs the other way, from the Orders API to `openapi.yaml` ("generated
from code").

#### Beginner

> Two ways to make the list. Either the shop writes the list first, everyone agrees on it, and
> then the kitchen cooks to match. Or the kitchen cooks first, and a helper writes down what it
> made.

> **Like in real life:** drawing a house plan before building it, or measuring a house that's
> already built.

#### Advanced

> - **Design-first:** write and review the document first (in a pull request), lint it for your
>   style rules (Spectral rulesets), then generate mocks and types so teams start in parallel.
>   Risk: the code drifts from the file unless something checks it (step 8).
> - **Code-first:** the framework generates the document from routes and types (FastAPI,
>   NestJS, springdoc and others). It always matches the routes, but the API's design is only
>   reviewed after it's built, and details (examples, error responses) are easy to leave out.
> - **Many teams mix them:** design new endpoints first, then generate and diff.

> **Example:**
>
> ```text
> design-first:  openapi.yaml ──review──► mock, types ──► code
> code-first:    code ──generate──► openapi.yaml ──► docs, types
> ```

**Terms:** Design-first · Code-first · API linting

### Step 8. Contract checks in CI

**Scene:** CI checks reads `openapi.yaml` and sends generated requests to the Orders API; every
answer matches ("120 requests · 0 mismatches"). Then a pull request deletes the `note` field
from the file: the diff check fails the build (error tone, "breaking: note removed").

#### Beginner

> Before anything new goes out, a robot tries lots of questions on the real shop and checks
> every answer against the list. And if someone tries to take something off the list that
> people still use, the robot says “stop”.

> **Like in real life:** a safety inspector who checks the building matches the plan before
> anyone moves in.

#### Advanced

> - **Contract tests** check the real API against the document. Schemathesis generates
>   requests from the schemas (including odd values) and checks each answer; Prism's
>   validation proxy checks real traffic.
> - **Breaking-change diff:** oasdiff compares the document in a pull request with `main`
>   (`oasdiff breaking`) and can fail the build; `oasdiff changelog` lists every change for
>   the release notes. What counts as breaking is the list from API Versioning.
> - **Together** they keep the file, the code and the clients in step.

> **Example:**
>
> ```text
> oasdiff breaking main.yaml pr.yaml
> error  [response-property-removed] GET /orders/{orderId}
>        removed the 'note' response property for the status '200'
> ```

**Terms:** Contract test · Breaking-change check

---

## Scenarios

### Mocks only show the happy path (branches from step 5)

This scenario has one step.

1. **The first real order.**
   - _Scene:_ the Shop web app was built against the Mock server, whose example order always
     has a note ("example: note filled in"). Now the app talks to the real Orders API, and order
     1043 has `note: null`; the app calls `note.trim()` and crashes (error tone, "crash: note is
     null").
   - _Beginner:_ The pretend plates always had a garnish on top. The first real plate has none,
     and the waiter, who'd never seen one without, drops it.
   - _Advanced:_ An example is one point among all the values the schema allows. The schema said
     `type: [string, "null"]`; generated types make that `string | null`, and the compiler would
     have flagged `note.trim()` if the app had used them. Add examples for empty and `null`
     cases, or let the mock generate data from the schema (Prism's dynamic mode).

### The docs drift from the API (branches from step 7)

This scenario has two steps.

1. **The code changed, the file didn't.**
   - _Scene:_ a developer renames `total` to `grandTotal` in the Orders API's code but not in
     the hand-written `openapi.yaml` ("returns grandTotal"). The API docs still say `total`
     ("docs: total"), and the Shop web app, whose types come from the file, shows `$NaN` (error
     tone, "total: undefined").
   - _Beginner:_ The kitchen changed a dish's name but nobody updated the menu. People order
     from the menu and get confused.
   - _Advanced:_ Design-first without checks lets the code drift. Nothing fails: the build is
     green, the docs look fine, and only users notice.
2. **A contract test would have caught it.**
   - _Scene:_ the same change, with CI checks running: a generated request gets an answer
     without the required `total`, and the build stops (error tone, "response ≠ file · build
     blocked").
   - _Beginner:_ This time the robot tries the new dish, sees it doesn't match the menu, and
     stops it before it reaches any table.
   - _Advanced:_ Checking responses against the document in CI (step 8) turns drift into a
     failing build. Code-first avoids this kind of drift but not the breaking change itself:
     the diff check still has to block it.

---

## Components

### openapi.yaml (document)

- **Purpose:**
  - _Beginner:_ the shop's list of everything you can ask for, written so people and
    computers can read it.
  - _Advanced:_ the API description (OpenAPI 3.1): paths, operations, parameters, schemas,
    responses, security. The single source for docs, types, mocks, validation and checks.
- **Technologies:** OpenAPI 3.0, 3.1, 3.2; YAML or JSON; editors and linters (Spectral).

### Shop web app (client)

- **Purpose:**
  - _Beginner:_ the shop's website.
  - _Advanced:_ calls the API with types generated from the description; a renamed field fails
    its build.
- **Technologies:** openapi-typescript, openapi-fetch, OpenAPI Generator, Orval.

### API docs (widget)

- **Purpose:**
  - _Beginner:_ the booklet made from the list.
  - _Advanced:_ reference docs rendered from the document, with "Try it".
- **Technologies:** Swagger UI, ReDoc.

### Mock server (service)

- **Purpose:**
  - _Beginner:_ the helper with pretend plates.
  - _Advanced:_ answers from the document's examples or schemas; lets the front end start
    before the backend exists.
- **Technologies:** Prism; Mock Service Worker in front-end tests.

### API gateway (gateway)

- **Purpose:**
  - _Beginner:_ the door that checks every request against the list.
  - _Advanced:_ validates requests against the document's schemas before routing them.
- **Stations:** Validate · Route.

### Orders API (service)

- **Purpose:**
  - _Beginner:_ the kitchen: the real thing.
  - _Advanced:_ the implementation; in code-first, the document is generated from it.
- **Technologies:** FastAPI, NestJS, Spring Boot (springdoc), and others.

### CI checks (service)

- **Purpose:**
  - _Beginner:_ the robot that checks before anything goes out.
  - _Advanced:_ lints the document, runs contract tests against the API, and blocks breaking
    changes in pull requests.
- **Technologies:** Spectral, Schemathesis, oasdiff, Prism (validation proxy).

## Glossary (all terms used above)

$ref · API linting · Breaking-change check · Code-first · Code generation · Contract test ·
Design-first · Example · JSON Schema · Mock server · OpenAPI document · Operation · operationId ·
Reference docs · Request validation · Schema · Typed client

## Review

1. **Illustrative values:** API version `2.3.0`, 12 operations, 18 generated types, 120
   generated test requests, order `1042` and `1043`, the `total` → `amount` and `grandTotal`
   renames. Time is compressed on screen. _Recommended._

2. **The `document` shape in paper grey `#d6d3d1`.** It passes the palette rules (at least 85
   from every other kind and 95 from every flow colour) and reads as paper in both themes (see
   the look-dev screenshots). Alternatives that also pass: teal `#5eead4`, indigo `#4f46e5`.
   _Recommended: paper grey._

3. **Dashed wires always drawn.** A hidden wire only shows while something moves along it, so a
   "built from the file" link would flicker. Drawn all the time, the six dashed wires dim with
   the parts a step doesn't use, and pulses run along them when a step uses them. No engine
   change. _Recommended._

4. **The example file uses `openapi: 3.1.2`** (the latest 3.1 patch), and step 1 mentions 3.2's
   additions. Code examples in YAML use the new `yaml` code language label. _Recommended._

5. **Step 4 shows the rename as a build failure,** not a runtime one: that's the point of
   generated types. The runtime failure belongs to the "drift" scenario. _Recommended._

6. **Step 6's error uses `422` with Problem Details,** consistent with REST APIs. Real
   gateways' default error bodies differ; the Advanced text says "400 or 422". _Recommended._

7. **Not covered:** AsyncAPI (event APIs), Arazzo (workflows across calls), Overlays,
   authentication schemes in detail (Security category), hosting and API portals, and SDK
   publishing. _Recommended._

8. **What the fact check changed or sharpened:**
   - **3.2 exists** (3.2.0 in 2025, now 3.2.1) and adds streaming media types (Server-Sent
     Events, `itemSchema`) and a `querystring` parameter; I found no `QUERY` method in its text,
     so the module doesn't mention one.
   - **3.1 is JSON Schema 2020-12:** `nullable` is gone (type arrays instead), and a schema's
     `example` becomes `examples`.
   - **Tool support differs:** openapi-typescript supports 3.0 and 3.1; Spectral already lints
     3.2; Prism supports 2.0 to 3.1. Step 1 says to check your tools.
   - **Prism is two things:** a mock server and a validation proxy for contract testing.
   - **oasdiff has three commands:** `breaking`, `changelog` and `diff`.
