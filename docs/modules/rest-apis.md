# Module script: REST APIs, designing an HTTP API around resources

- **Status:** Approved 2026-12-01 (Phase 7, checkpoint 1) with all nine recommendations.
- **Plan approved** 2026-12-01 with all six recommendations:
  - REST APIs is the next concept (before OpenAPI and gRPC-Web);
  - methods, status codes and `304` stay in HTTP Protocol; Pagination, Idempotency, API
    Versioning and Server-Sent Events are linked, not taught again;
  - a Load balancer in front of two copies of the Orders API, to show statelessness;
  - step 7 covers actions and `202` long jobs, with an Export worker;
  - scenarios "Without If-Match" and "The server remembers you";
  - errors use RFC 9457 Problem Details, with a note that GitHub and Stripe have their own
    formats.
- Style, as approved for every module: **Beginner** is written as if for a five-year-old, with
  an everyday example. **Advanced** gives the technical detail with a worked example.
- It links to HTTP Protocol (methods, status codes, ETags for caching), Idempotency (retrying a
  `POST`), Pagination (long lists), API Versioning (changing a response shape), Server-Sent
  Events (pushing job progress instead of polling), GraphQL (the other API style) and the
  Security category (tokens).
- **Fact check, done before writing (2026-12-01)** against:
  - RFC 9110: `POST` and `201` + `Location`, `PUT` (`201` vs `200`/`204`), `If-Match` and the
    lost update, `202`, `409`, `412`, `422`;
  - RFC 5789 (`PATCH`), RFC 7396 (JSON Merge Patch), RFC 9457 (Problem Details, which
    replaces RFC 7807), RFC 6585 (`428 Precondition Required`);
  - Roy Fielding's dissertation, chapter 5 (the REST constraints);
  - Martin Fowler: "Richardson Maturity Model";
  - GitHub REST docs: `422` "Validation Failed" with an `errors` array, `*_url` hypermedia
    fields, weak `ETag`s;
  - Stripe API docs: error object (`type`, `code`, `message`, `param`), status codes (`400` for
    invalid parameters), `POST /v1/payment_intents/{id}/cancel`;
  - Microsoft Azure API guidelines: long-running operations (status monitor,
    `Operation-Location`);
  - JSON:API: `sort=-created`, sparse fieldsets `fields[articles]=title,body`;
  - TanStack Query: "Query Invalidation" (prefix matching).

  Values that aren't from a source are _illustrative_ (Review 1). What the check changed or
  sharpened is in Review 9.

- **Step text has moved:** the source of truth is `src/content/modules/rest-apis/text/`, in
  English and Sinhala; read both languages in [rest-apis.text.md](rest-apis.text.md) (generated
  by `npm run docs:module-text`). The objectives, running example and scene notes below still
  apply.
- **Changes made while building:**
  - **Camera:** every step frames the whole scene; parts a step doesn't use stay dimmed.
  - **Layout:** the Shop web app sits further left ([-11, 0, -1]) so its wire stays clear of
    the Load balancer's badges, and the Orders DB's label is below the shape so its badges stay
    off the Orders API's wire.
  - **Timing:** travel is faster than in other modules, and reads in steps 2 and 5 skip the
    database hop, so step 5 (the longest, with the whole `412` loop) plays in about 16 seconds
    and every other step in 14 or less.
  - **Step 1:** the three calls of each style travel together, so the step stays short.
  - **Step 2** adds a badge on the Orders API ("same methods · every resource") after the
    `DELETE`.
  - **Step 5** ends with "note saved · v5" on the Shop web app.
  - **Step 6** puts "422 · 2 field errors" on the Orders API and "shown next to 2 fields" on the
    Shop web app.
  - **Step 8** refetches the order and the list together after the `PATCH`.
  - **"Sticky sessions, then a restart"** shows the restart as the Orders API going down for a
    moment ("restarting · deploy").

---

## Learning objectives

After this module, the learner can:

1. Model an API as resources with URLs, and say what the method adds that the URL doesn't.
2. Use the same few methods on every resource, with the right success answer (`201` +
   `Location`, `200`, `204`).
3. Design a response as a representation, not a database row, with filtering, sorting and
   field selection.
4. Explain what "stateless" means, why it lets any server copy answer, and what it costs.
5. Choose between `PUT` and `PATCH`, and prevent lost updates with `ETag` + `If-Match`.
6. Return errors a client can act on (status code + Problem Details), and show them next to
   form fields.
7. Model actions and long jobs (`202` + a status resource), and write a front end that follows
   links, has one place for requests and errors, and invalidates its cache by resource.

## The running example

A shop's **Orders API** at `api.shop.example`. Two clients use it:

- the **Shop web app**, where shoppers see and change their orders;
- the **Staff app**, on warehouse tablets, where staff create orders and fix addresses.

The API runs as **two copies** behind a **Load balancer**, and keeps its data in the **Orders
DB**. From step 7, an **Export worker** builds big CSV files in the background.

```http
GET /orders/1042 HTTP/1.1
Host: api.shop.example
Authorization: Bearer eyJhbGciOi…
Accept: application/json

HTTP/1.1 200 OK
Content-Type: application/json
ETag: "v3"

{
  "id": 1042,
  "status": "paid",
  "total": { "amount": 8900, "currency": "USD" },
  "address": { "street": "12 Lake Rd", "postcode": "10115" },
  "note": null
}
```

**Illustrative values** (Review 1): order `1042`, a new order `1043`, ETags `"v3"` and `"v4"`,
export job `7`, the field errors in step 6. Playback compresses time, and badges show the real
values.

## The scene

| Part            | Shape    | Label           | Role                                                         |
| --------------- | -------- | --------------- | ------------------------------------------------------------ |
| Shop web app    | client   | Shop web app    | The shoppers' website                                        |
| Staff app       | mobile   | Staff app       | Warehouse tablets; edits the same orders                     |
| Load balancer   | gateway  | Load balancer   | Sends each request to one API copy; one station: Pick a copy |
| Orders API      | service  | Orders API      | The REST API                                                 |
| Orders API copy | service  | Orders API copy | A second copy of the same code, for chapter 2 and a scenario |
| Orders DB       | database | Orders DB       | Orders, items, addresses (resource state)                    |
| Export worker   | service  | Export worker   | Builds export files in the background (step 7); wires hidden |

**Layout** (look-dev screenshots: `.playwright-mcp/rest/look-dark-end.png`,
`look-light-mid.png`): the two clients on the left (Shop web app at the back, Staff app in
front), the Load balancer in the middle, the two API copies to its right (Orders API at the
back, the copy in front), the Orders DB on the right, and the Export worker behind it. Parts a
step doesn't use stay dimmed. No labels overlap in either theme.

**No engine change:** requests, answers and errors are the usual packets; the Load balancer's
station shows a pick; ETags, status codes and links are badges; the Export worker's wires
appear only when step 7 uses them.

**Badges** show what happens ("201 · Location /orders/1043", "3 orders · 2 fields each", "any
copy can answer", "412 · reload and retry", "422 · 2 field errors", "202 · job 7 running", "no
cancel link · button hidden").

---

## Chapter 1: Resources, not actions

### Step 1. Things with addresses

**Scene:** first the action style: the Shop web app calls `POST /api/getOrder`,
`POST /api/getOrderItems` and `POST /api/updateOrderNote`, three made-up endpoints ("3
endpoints · 3 sets of rules"). Then the same three as resources: `GET /orders/1042`,
`GET /orders/1042/items`, `PATCH /orders/1042` ("1 order · 1 address").

#### Beginner

> Instead of a list of jobs (“fetch my order”, “fetch my order's items”, “change my order's
> note”), the shop gives every thing an address, like a house number. Order 1042 lives at
> `/orders/1042`. You go to that address and say what you want to do there.

> **Like in real life:** a library where every book has a shelf number. You don't need a
> different librarian for “find”, “borrow” and “return”.

#### Advanced

> - **A resource** is anything worth naming: an order, its items, a customer, a search. Its
>   **URL** identifies it (Fielding: "identification of resources").
> - **Nouns in the URL, the verb in the method.** Plural collections (`/orders`), an id for one
>   item (`/orders/1042`), and nesting for ownership (`/orders/1042/items`), kept to one level.
>   Ids are opaque to the client.
> - This is level 1 of the Richardson Maturity Model (resources); the action style, one URL
>   that takes every kind of call, is level 0.

> **Example:**
>
> ```text
> Action style (a URL per job)          Resource style
> POST /api/getOrder      {id: 1042}    GET   /orders/1042
> POST /api/getOrderItems {id: 1042}    GET   /orders/1042/items
> POST /api/updateOrderNote {…}         PATCH /orders/1042
> ```

**Terms:** Resource · URL · Collection

### Step 2. The same few words everywhere

**Scene:** the Staff app creates an order: `POST /orders` → `201 Created` with
`Location: /orders/1043` ("201 · Location /orders/1043"). It reads it back with
`GET /orders/1043` → `200`, then removes an item with `DELETE /orders/1043/items/2` → `204`.

#### Beginner

> Every address understands the same few words: “show me”, “add”, “replace”, “change a bit”
> and “remove”. Learn them once, and you can use any address in the shop.

> **Like in real life:** every door handle works the same way. You don't need instructions for
> each door.

#### Advanced

> - **Uniform interface** (Fielding): the same methods mean the same thing on every resource,
>   so generic software understands every call: caches, proxies, logs, retry logic, the
>   browser. The trade-off: a standard form is less efficient than one made for each job.
> - **Collections and items:** `POST` to a collection creates a member and answers `201 Created`
>   with a `Location` header (RFC 9110). `PUT` creates or replaces at a URL the client knows
>   (`201` if created, `200` or `204` if replaced). `DELETE` answers `204`, or `200` with a body.
> - Which methods are safe or idempotent is in HTTP Protocol (step 2); retrying a `POST`
>   safely is the Idempotency module.

> **Example:**
>
> ```text
>           /orders (collection)     /orders/1043 (one order)
> GET       list orders              read the order
> POST      create an order          —
> PUT       —                        replace the order
> PATCH     —                        change some fields
> DELETE    —                        delete the order
>
> POST /orders → 201 Created, Location: /orders/1043
> ```

**Terms:** Uniform interface · Location header

### Step 3. What you get is a representation

**Scene:** the Shop web app asks
`GET /orders?status=shipped&sort=-createdAt&fields=id,total`. The Orders API reads full rows
from the Orders DB ("rows · 14 columns") and sends back a slim JSON list ("3 orders · 2 fields
each").

#### Beginner

> The shop doesn't hand you its whole notebook. It writes you a neat note with just what you
> asked for: only the orders that were sent, newest first, and just the number and the total.

> **Like in real life:** asking the waiter for “just the vegetarian dishes, cheapest first”
> instead of the whole menu.

#### Advanced

> - **A representation** is the resource's state at that moment, in a format (Fielding:
>   "manipulation of resources through representations"). `Accept` says what the client wants,
>   `Content-Type` what it got.
> - **It isn't the database row:** don't leak column names, internal flags or join tables. Then
>   the database can change while the API shape stays the same.
> - **Query parameters filter, sort and pick fields.** Conventions differ (JSON:API uses
>   `sort=-created` and `fields[articles]=title,body`); pick one and use it everywhere. Long
>   lists need pages: see Pagination.
> - **Consistent shapes:** one naming style, ISO 8601 dates, money as an integer amount plus a
>   currency.

> **Example:**
>
> ```http
> GET /orders?status=shipped&sort=-createdAt&fields=id,total HTTP/1.1
> Accept: application/json
>
> HTTP/1.1 200 OK
> Content-Type: application/json
>
> [
>   { "id": 1042, "total": { "amount": 8900, "currency": "USD" } },
>   { "id": 1038, "total": { "amount": 2450, "currency": "USD" } },
>   { "id": 1031, "total": { "amount": 5600, "currency": "USD" } }
> ]
> ```

**Terms:** Representation · Content negotiation · Sparse fieldset

---

## Chapter 2: Stateless and safe to change

### Step 4. Every request stands alone

**Scene:** the Shop web app sends three requests in a row, each with its
`Authorization: Bearer …` header. The Load balancer's **Pick a copy** station sends them to
Orders API, Orders API copy, Orders API. Every answer is right ("any copy can answer").

#### Beginner

> Every time you ask, you bring your ticket. So it doesn't matter which helper you get: any of
> them can read your ticket and help you.

> **Like in real life:** a cinema ticket. Any usher can check it; you don't need the one who
> sold it to you.

#### Advanced

> - **Stateless** (Fielding 5.1.3): each request carries everything needed to understand it;
>   the conversation's state (who you are, where you are in a flow) lives on the client.
> - **Resource state is fine:** orders live in the database. Stateless is about not keeping a
>   client's session in one server's memory.
> - **What it buys:** any copy can answer any request, so you scale by adding copies, deploy
>   and restart without logging anyone out, and need no sticky sessions. Proxies and caches
>   can understand each request on its own.
> - **What it costs** (Fielding): the same data (tokens, headers) travels with every request.

> **Example:**
>
> ```http
> GET /orders/1042 HTTP/1.1
> Authorization: Bearer eyJhbGciOi…
>
> → Load balancer → Orders API copy → 200 OK   (either copy can answer)
> ```

**Terms:** Stateless · Session state · Horizontal scaling

### Step 5. Changing data safely: PUT, PATCH and If-Match

**Scene:** both clients read order 1042 at `ETag: "v3"`. The Staff app fixes the address with
`PATCH` and `If-Match: "v3"` → `200`, now `"v4"` ("v3 → v4"). The Shop web app sends its note
with `If-Match: "v3"` → `412 Precondition Failed` (error tone, "412 · reload and retry"). It
reads the order again (`"v4"`, with the new address), sends the note with `If-Match: "v4"`,
and gets `200`.

#### Beginner

> Two people fill in the same form. The shop writes a version number on it. When you hand it
> back, the shop checks: “you looked at version 3, but it's already version 4: someone changed
> it after you looked”. So it asks you to look again, instead of throwing away the other
> person's change.

> **Like in real life:** a shared document that says “this file changed since you opened it,
> reload?”.

#### Advanced

> - **`PUT` sends the whole new state** (RFC 9110): fields you leave out are gone, so the
>   client must send back everything it read. Repeating it has the same effect.
> - **`PATCH` sends a change** (RFC 5789), applied all or nothing. With JSON Merge Patch
>   (RFC 7396, `application/merge-patch+json`) you send only the fields to change, and `null`
>   removes one. JSON Patch (RFC 6902) is a list of operations, useful for arrays. `PATCH`
>   isn't idempotent in general.
> - **`If-Match`** stops the lost update (RFC 9110): the server compares the client's ETag with
>   the current one and, if they differ, doesn't apply the change and answers `412`. It needs a
>   strong ETag (no `W/`). A server can insist with `428 Precondition Required` (RFC 6585).

> **Example:**
>
> ```http
> PATCH /orders/1042 HTTP/1.1
> If-Match: "v3"
> Content-Type: application/merge-patch+json
>
> { "note": "Leave at the door" }
>
> HTTP/1.1 412 Precondition Failed
> ```

**Terms:** JSON Merge Patch · If-Match · Lost update

### Step 6. Errors a client can act on

**Scene:** the Shop web app submits an order with a quantity of 0 and a four-digit postcode:
`POST /orders` → `422` with `application/problem+json` ("422 · 2 field errors"). The web app
shows each message under its field ("shown next to 2 fields").

#### Beginner

> When you fill in the form wrong, a good shop doesn't just say “No”. It says “you need at
> least 1 mug, and the postcode needs 5 digits”, and points at the exact boxes.

> **Like in real life:** a teacher who circles the exact mistakes in your homework instead of
> writing “wrong” at the top.

#### Advanced

> - **The status code is for generic software** (caches, retries, logs, monitoring): `400`
>   malformed (bad JSON, wrong type), `401`/`403` who you are and what you may do, `404`,
>   `409` conflicts with the current state (cancelling a shipped order), `412` failed
>   precondition, `422` well-formed but invalid content (RFC 9110). APIs disagree on
>   validation: GitHub answers `422` "Validation Failed"; Stripe answers `400` with `param`
>   naming the field. Pick one rule and document it.
> - **The body is for the client:** Problem Details (RFC 9457, replacing RFC 7807),
>   `application/problem+json`, with `type` (a URI, the problem's id), `title`, `status` (must
>   match the real code), `detail`, `instance`, plus your own members. The `errors` list with
>   JSON Pointers below is such a member, taken from the RFC's own example.
> - **Never `200` with `{ "error": … }`:** every generic tool would count it as a success.
> - The client switches on `type`, and shows `detail` to people.

> **Example:**
>
> ```http
> HTTP/1.1 422 Unprocessable Content
> Content-Type: application/problem+json
>
> {
>   "type": "https://api.shop.example/problems/validation",
>   "title": "Your order isn't valid.",
>   "status": 422,
>   "errors": [
>     { "pointer": "#/items/0/qty", "detail": "must be at least 1" },
>     { "pointer": "#/address/postcode", "detail": "must have 5 digits" }
>   ]
> }
> ```

**Terms:** Problem Details · Validation error · JSON Pointer

---

## Chapter 3: Beyond create, read, update, delete

### Step 7. Actions and long jobs

**Scene:** the Staff app cancels order 1043: `POST /orders/1043/cancel` → `200`, status
`cancelled` ("cancelled · refund started"). Then the Shop web app asks for a CSV of every
order: `POST /exports` → `202 Accepted`, `Location: /exports/7` ("202 · job 7 running"). The
Orders API hands the job to the **Export worker**, which reads the Orders DB. The web app asks
`GET /exports/7` → `running`, then again → `succeeded` with a file link ("done · file
ready").

#### Beginner

> Some jobs aren't just “look” or “change”. Cancelling an order also gives the money back and
> sends an email, so it gets its own button. And some jobs take a long time, like copying out
> every order ever. The shop says: “OK, I've started. Here's ticket number 7; come back and
> ask how it's going.”

> **Like in real life:** dropping off a coat for cleaning: you get a ticket and come back
> later.

#### Advanced

> - **Actions:** if it's only a field change, `PATCH` it. If it has rules and side effects
>   (refund, email, stock), many APIs give it its own URL and use `POST`: Stripe has
>   `POST /v1/payment_intents/{id}/cancel`. Others name it as a noun
>   (`POST /orders/1043/cancellation`). Cancelling a shipped order answers `409 Conflict`.
> - **Long jobs:** `202 Accepted` means accepted, not done; RFC 9110 calls it "intentionally
>   noncommittal". The answer should describe the status and point to a **status monitor**: a
>   job resource the client asks about (`Location`, or Azure's `Operation-Location`), with
>   `Retry-After` to pace the polling. When it's done, the job links to the result.
> - Instead of polling, a server can push progress: see Server-Sent Events.

> **Example:**
>
> ```http
> POST /exports HTTP/1.1
> Content-Type: application/json
>
> { "format": "csv", "from": "2026-01-01" }
>
> HTTP/1.1 202 Accepted
> Location: /exports/7
> Retry-After: 2
>
> { "id": 7, "status": "running" }
> ```
>
> Later, `GET /exports/7` → `200 { "id": 7, "status": "succeeded", "file": "/exports/7/file" }`.

**Terms:** Action resource · 202 Accepted · Status monitor

### Step 8. Links, and the front end's side

**Scene:** the Shop web app reads order 1042, now shipped. The answer has links to its items
but no `cancel` link, so the app hides its Cancel button ("no cancel link · button hidden").
The shopper changes the note (`PATCH` with `If-Match`) and the app refreshes the order and the
list ("refetch ['orders']").

#### Beginner

> The shop's note also says where you can go next: “this order's items are over there”, and,
> while you still can, “cancel here”. When the cancel line is missing, the app hides the Cancel
> button. And after you change something, the app throws away its old copy and asks again.

> **Like in real life:** signs in a building pointing to the next room, instead of a map you
> had to learn by heart.

#### Advanced

> - **Hypermedia** (HATEOAS, Fielding's fourth uniform-interface constraint, level 3 of the
>   Richardson model): answers carry links to related resources and to the actions allowed now.
>   Fielding treats it as required for REST; most public "REST" APIs stop at level 2. GitHub
>   includes `*_url` fields and asks clients to use them instead of building URLs.
> - **Use it where it pays:** a link that is there only when an action is allowed keeps the
>   rule ("can this order be cancelled?") on the server.
> - **One place for requests:** a small client that adds the base URL and token, parses JSON
>   and Problem Details into one error type, and turns `409`/`412` into "reload" messages.
> - **Cache by resource:** use the URL's parts as query keys (`['orders', 1042]`); after a
>   change, invalidate by prefix (TanStack Query's `invalidateQueries({ queryKey: ['orders'] })`
>   marks the list and the detail stale and refetches the ones on screen).
> - **Typed clients:** generate types from the API's description (OpenAPI, a later concept).

> **Example:**
>
> ```text
> GET /orders/1042 → { "id": 1042, "status": "shipped",
>                      "links": { "items": "/orders/1042/items" } }   // no "cancel"
>
> await api.patch(`/orders/${id}`, { note }, { ifMatch: order.etag });
> queryClient.invalidateQueries({ queryKey: ["orders"] });
> ```

**Terms:** Hypermedia (HATEOAS) · Richardson Maturity Model · Query invalidation

---

## Scenarios

### The server remembers you (branches from step 4)

This scenario has two steps.

1. **The other copy doesn't know you.**
   - _Scene:_ this time the Orders API keeps the shopper's session in its own memory ("session
     in memory"). The next request goes to the Orders API copy, which has never seen it:
     `401` (error tone, "who are you? · logged out").
   - _Beginner:_ The first helper remembered you in their head. The second helper never met
     you, so they send you back to the start.
   - _Advanced:_ Session state in one process's memory ties a client to that process. Every
     other copy, and the same copy after a restart, sees a stranger.
2. **Sticky sessions, then a restart.**
   - _Scene:_ the Load balancer now pins the shopper to the Orders API ("sticky · always copy
     1"). It works until a deploy restarts that copy (down tone): the session is gone, and the
     shopper is logged out again ("restart · session lost").
   - _Beginner:_ You always go to the same helper now. Then that helper goes home for the day,
     and nobody else knows you.
   - _Advanced:_ Sticky sessions hide the problem: load spreads unevenly, and a restart, a
     crash or scaling down still drops sessions. Keep the session in the client (a token) or
     in a shared store, and any copy can answer (step 4).

### Without If-Match (branches from step 5)

This scenario has one step.

1. **The last write wins.**
   - _Scene:_ both clients read order 1042. The Staff app fixes the address → `200`. A minute
     later the Shop web app sends back the whole order with a new note, using `PUT` and no
     `If-Match`, so it carries the old address → `200`. Both saw success; the address fix is
     gone ("address fix lost"), and the Orders DB holds the old address again ("old address
     back").
   - _Beginner:_ Two people copy the same form, each changes one box, and each hands in their
     whole copy. The last one handed in wins, and the first person's change quietly
     disappears.
   - _Advanced:_ This is the lost update (RFC 9110, RFC 6585). No error, no alert: it shows up
     days later when the parcel goes to the old address. Send `If-Match` with the ETag you
     read (step 5), and have the server require it with `428 Precondition Required`. A
     `PATCH` of only the note would have avoided this collision, but not two edits of the
     same field.

---

## Components

### Shop web app (client)

- **Purpose:**
  - _Beginner:_ the shop's website in a browser.
  - _Advanced:_ reads and changes orders through the API; sends its token on every request,
    keeps ETags for edits, shows Problem Details next to fields, invalidates its cache by
    resource.
- **Talks to:** the Load balancer.

### Staff app (mobile)

- **Purpose:**
  - _Beginner:_ the app on the warehouse tablets.
  - _Advanced:_ a second client editing the same orders, which is why edits need `If-Match`.
- **Talks to:** the Load balancer.

### Load balancer (gateway)

- **Purpose:**
  - _Beginner:_ the person at the door who sends you to whichever helper is free.
  - _Advanced:_ spreads requests across the API copies (round robin, least connections),
    checks their health, and, only if it must, pins clients to one copy (sticky sessions).
- **Station:** Pick a copy.
- **Technologies:** NGINX, HAProxy, Envoy, AWS Application Load Balancer.

### Orders API and Orders API copy (service)

- **Purpose:**
  - _Beginner:_ the shop's order helpers, two of them, who know exactly the same things.
  - _Advanced:_ the REST API: resources and URLs, representations, ETags and `If-Match`,
    Problem Details, actions and job resources. Stateless, so either copy can answer.
- **Technologies:** Express, Fastify, ASP.NET Core, Spring Boot, FastAPI.

### Orders DB (database)

- **Purpose:**
  - _Beginner:_ the shop's big book of orders.
  - _Advanced:_ holds resource state (orders, items, addresses, a version per row for the
    ETag); never shown to clients as-is.

### Export worker (service)

- **Purpose:**
  - _Beginner:_ a helper in the back room who does the long jobs.
  - _Advanced:_ runs queued jobs (exports), updates the job resource's status, and stores the
    result file.
- **Technologies:** a job queue (BullMQ, Sidekiq, Celery, a cloud queue) and workers.

## Glossary (all terms used above)

202 Accepted · Action resource · Collection · Content negotiation · Horizontal scaling ·
Hypermedia (HATEOAS) · If-Match · JSON Merge Patch · JSON Pointer · Location header · Lost
update · Problem Details · Query invalidation · Representation · Resource · Richardson
Maturity Model · Session state · Sparse fieldset · Stateless · Status monitor · Uniform
interface · URL · Validation error

## Review

1. **Illustrative values:** order `1042` and new order `1043`, ETags `"v3"`/`"v4"`, export job
   `7`, the two field errors, "14 columns", the `api.shop.example` host. Time is compressed on
   screen. _Recommended._

2. **Boundaries:** methods' safety, status classes and `304` stay in HTTP Protocol; retrying a
   `POST` stays in Idempotency; pages in Pagination; response shape changes in API Versioning;
   pushed progress in Server-Sent Events. Each is linked in the Advanced text. _Recommended._

3. **The Load balancer only matters in chapter 2 and "The server remembers you".** In chapters
   1 and 3 every request goes to the Orders API and the copy stays dimmed, so the scene stays
   calm. _Recommended._

4. **Step 5 shows the whole loop** (`412`, read again, send again, `200`) so it ends on
   success. It's the longest step; time is compressed. The alternative is to stop at `412` and
   leave the retry to the text. _Recommended: the whole loop._

5. **Step 7 keeps the action short** (one exchange: cancel → `200`) and spends its time on the
   long job. _Recommended._

6. **Validation answers `422`**, as RFC 9110 defines it and GitHub uses it, with the honest note
   that Stripe uses `400`. _Recommended._

7. **Hypermedia is presented as useful, not mandatory in practice:** Fielding's view, then
   what most APIs do, then the one use that pays off in a front end (links that appear only
   when an action is allowed). _Recommended._

8. **Not covered:** OpenAPI (its own concept, next in the category), authentication details
   (Security category), caching headers (Caching category), HAL, JSON:API and Siren beyond a
   mention, bulk operations, and webhooks. _Recommended._

9. **What the fact check changed or sharpened:**
   - **`If-Match` needs a strong ETag** (RFC 9110 strong comparison). GitHub's ETags are weak
     (`W/"…"`, for caching), so they can't be used this way.
   - **`202` doesn't require `Location`:** RFC 9110 says the answer "ought to" describe the
     status and point to a status monitor; `Location` (or Azure's `Operation-Location`) is the
     common way to do that.
   - **The `errors` array isn't a standard field** of Problem Details: it's an extension the
     RFC shows in an example. RFC 9457 replaces RFC 7807.
   - **`PATCH` must be atomic** (RFC 5789), and isn't idempotent in general.
   - **`PUT` answers `201` when it creates**, `200` or `204` when it replaces (RFC 9110).
   - **`428 Precondition Required`** (RFC 6585) lets a server refuse edits without `If-Match`,
     written exactly for the lost update.
   - **GitHub uses `422`, Stripe uses `400`** for invalid parameters.
   - **Fielding treats hypermedia as required for REST** (as Fowler notes); the Richardson
     levels are Fowler's write-up of Leonard Richardson's model.
