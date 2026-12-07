import { code, leadInList as list, p, step } from "../../text-blocks";
import type { StepCopy } from "../../types";
import { exampleCode } from "./shared";

/**
 * REST APIs module, English step text. SERVER ONLY.
 * Beginner: explained as if to a five-year-old, with an everyday example.
 * Advanced: the technical detail, with a worked example.
 * Source: docs/modules/rest-apis.md (approved 2026-12-01).
 */
export const enSteps: Readonly<Record<string, StepCopy>> = {
  // ----- Chapter 1: Resources, not actions -----------------------------------------------------
  addresses: step(
    "Things with addresses",
    "First the action style: the Shop web app calls three made-up endpoints, each with its own rules (“3 endpoints · 3 sets of rules”). Then the same three calls as resources: GET /orders/1042, GET /orders/1042/items and PATCH /orders/1042 (“1 order · 1 address”).",
    {
      body: [
        p(
          "Instead of a list of jobs (“fetch my order”, “fetch my order’s items”, “change my order’s note”), the shop gives every thing an address, like a house number. Order 1042 lives at /orders/1042. You go to that address and say what you want to do there.",
        ),
      ],
      example: [
        p(
          "A library where every book has a shelf number. You don’t need a different librarian for “find”, “borrow” and “return”.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "A resource",
            "is anything worth naming: an order, its items, a customer, a search. Its URL identifies it (Fielding: “identification of resources”).",
          ],
          [
            "Nouns in the URL, the verb in the method.",
            "Plural collections (/orders), an id for one item (/orders/1042), and nesting for ownership (/orders/1042/items), kept to one level. Ids are opaque to the client.",
          ],
          [
            "Maturity:",
            "this is level 1 of the Richardson Maturity Model (resources); the action style, one URL that takes every kind of call, is level 0.",
          ],
        ),
      ],
      example: [code("text", "The same three calls, two styles", exampleCode.addresses)],
    },
  ),

  uniform: step(
    "The same few words everywhere",
    "The Staff app creates an order: POST /orders answers 201 Created with Location: /orders/1043 (“201 · Location /orders/1043”). It reads it back (200), then removes an item with DELETE (204).",
    {
      body: [
        p(
          "Every address understands the same few words: “show me”, “add”, “replace”, “change a bit” and “remove”. Learn them once, and you can use any address in the shop.",
        ),
      ],
      example: [
        p("Every door handle works the same way. You don’t need instructions for each door."),
      ],
    },
    {
      body: [
        list(
          [
            "Uniform interface",
            "(Fielding): the same methods mean the same thing on every resource, so generic software understands every call: caches, proxies, logs, retry logic, the browser. The trade-off: a standard form is less efficient than one made for each job.",
          ],
          [
            "Collections and items:",
            "POST to a collection creates a member and answers 201 Created with a Location header (RFC 9110). PUT creates or replaces at a URL the client knows (201 if created, 200 or 204 if replaced). DELETE answers 204, or 200 with a body.",
          ],
          [
            "Linked modules:",
            "which methods are safe or idempotent is in HTTP Protocol (step 2); retrying a POST safely is the Idempotency module.",
          ],
        ),
      ],
      example: [code("text", "Five methods, two kinds of URL", exampleCode.uniform)],
    },
  ),

  representation: step(
    "What you get is a representation",
    "The Shop web app asks for shipped orders, newest first, only id and total. The Orders API reads full rows (“rows · 14 columns”) and sends back a slim list (“3 orders · 2 fields each”).",
    {
      body: [
        p(
          "The shop doesn’t hand you its whole notebook. It writes you a neat note with just what you asked for: only the orders that were sent, newest first, and just the number and the total.",
        ),
      ],
      example: [
        p(
          "Asking the waiter for “just the vegetarian dishes, cheapest first” instead of the whole menu.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "A representation",
            "is the resource’s state at that moment, in a format (Fielding: “manipulation of resources through representations”). Accept says what the client wants, Content-Type what it got.",
          ],
          [
            "It isn’t the database row:",
            "don’t leak column names, internal flags or join tables. Then the database can change while the API shape stays the same.",
          ],
          [
            "Query parameters filter, sort and pick fields.",
            "Conventions differ (JSON:API uses sort=-created and fields[articles]=title,body); pick one and use it everywhere. Long lists need pages: see Pagination.",
          ],
          [
            "Consistent shapes:",
            "one naming style, ISO 8601 dates, money as an integer amount plus a currency.",
          ],
        ),
      ],
      example: [code("http", "Filtered, sorted, two fields", exampleCode.representation)],
    },
  ),

  // ----- Chapter 2: Stateless and safe to change -----------------------------------------------
  stateless: step(
    "Every request stands alone",
    "The Shop web app sends three requests, each with its own token. The Load balancer sends them to the Orders API, the copy, then the Orders API again, and every answer is right (“any copy can answer”).",
    {
      body: [
        p(
          "Every time you ask, you bring your ticket. So it doesn’t matter which helper you get: any of them can read your ticket and help you.",
        ),
      ],
      example: [
        p("A cinema ticket. Any usher can check it; you don’t need the one who sold it to you."),
      ],
    },
    {
      body: [
        list(
          [
            "Stateless",
            "(Fielding 5.1.3): each request carries everything needed to understand it; the conversation’s state (who you are, where you are in a flow) lives on the client.",
          ],
          [
            "Resource state is fine:",
            "orders live in the database. Stateless is about not keeping a client’s session in one server’s memory.",
          ],
          [
            "What it buys:",
            "any copy can answer any request, so you scale by adding copies, deploy and restart without logging anyone out, and need no sticky sessions. Proxies and caches can understand each request on its own.",
          ],
          [
            "What it costs",
            "(Fielding): the same data (tokens, headers) travels with every request.",
          ],
        ),
      ],
      example: [code("http", "Either copy can answer", exampleCode.stateless)],
    },
  ),

  "if-match": step(
    "Changing data safely: PUT, PATCH and If-Match",
    "Both clients read order 1042 at version v3. The Staff app fixes the address with If-Match: v3 (“v3 → v4”). The Shop web app sends its note with If-Match: v3 and gets 412 (“412 · reload and retry”). It reads the order again, sends the note with If-Match: v4, and it’s saved (“note saved · v5”).",
    {
      body: [
        p(
          "Two people fill in the same form. The shop writes a version number on it. When you hand it back, the shop checks: “you looked at version 3, but it’s already version 4: someone changed it after you looked”. So it asks you to look again, instead of throwing away the other person’s change.",
        ),
      ],
      example: [p("A shared document that says “this file changed since you opened it, reload?”.")],
    },
    {
      body: [
        list(
          [
            "PUT sends the whole new state",
            "(RFC 9110): fields you leave out are gone, so the client must send back everything it read. Repeating it has the same effect.",
          ],
          [
            "PATCH sends a change",
            "(RFC 5789), applied all or nothing. With JSON Merge Patch (RFC 7396, application/merge-patch+json) you send only the fields to change, and null removes one. JSON Patch (RFC 6902) is a list of operations, useful for arrays. PATCH isn’t idempotent in general.",
          ],
          [
            "If-Match stops the lost update",
            "(RFC 9110): the server compares the client’s ETag with the current one and, if they differ, doesn’t apply the change and answers 412. It needs a strong ETag (no W/). A server can insist with 428 Precondition Required (RFC 6585).",
          ],
        ),
      ],
      example: [code("http", "A change based on an old version", exampleCode.ifMatch)],
    },
  ),

  errors: step(
    "Errors a client can act on",
    "The Shop web app sends an order with a quantity of 0 and a four-digit postcode. The API answers 422 with Problem Details (“422 · 2 field errors”), and the app shows each message under its field (“shown next to 2 fields”).",
    {
      body: [
        p(
          "When you fill in the form wrong, a good shop doesn’t just say “No”. It says “you need at least 1 mug, and the postcode needs 5 digits”, and points at the exact boxes.",
        ),
      ],
      example: [
        p(
          "A teacher who circles the exact mistakes in your homework instead of writing “wrong” at the top.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "The status code is for generic software",
            "(caches, retries, logs, monitoring): 400 malformed, 401/403 who you are and what you may do, 404, 409 conflicts with the current state, 412 failed precondition, 422 well-formed but invalid content (RFC 9110). APIs disagree on validation: GitHub answers 422 “Validation Failed”; Stripe answers 400 with param naming the field. Pick one rule and document it.",
          ],
          [
            "The body is for the client:",
            "Problem Details (RFC 9457, replacing RFC 7807), application/problem+json, with type (a URI, the problem’s id), title, status (must match the real code), detail, instance, plus your own members. The errors list below is such a member, taken from the RFC’s own example.",
          ],
          ["Never 200 with an error inside:", "every generic tool would count it as a success."],
          ["In the client:", "switch on type, and show detail to people."],
        ),
      ],
      example: [code("http", "Two field errors, with JSON Pointers", exampleCode.problem)],
    },
  ),

  // ----- Chapter 3: Beyond create, read, update, delete ----------------------------------------
  "long-jobs": step(
    "Actions and long jobs",
    "The Staff app cancels order 1043 (“cancelled · refund started”). Then the Shop web app asks for a CSV of every order and gets 202 Accepted with a job at /exports/7 (“202 · job 7 running”). The Export worker builds it while the app asks how it’s going, until the file is ready (“done · file ready”).",
    {
      body: [
        p(
          "Some jobs aren’t just “look” or “change”. Cancelling an order also gives the money back and sends an email, so it gets its own button. And some jobs take a long time, like copying out every order ever. The shop says: “OK, I’ve started. Here’s ticket number 7; come back and ask how it’s going.”",
        ),
      ],
      example: [p("Dropping off a coat for cleaning: you get a ticket and come back later.")],
    },
    {
      body: [
        list(
          [
            "Actions:",
            "if it’s only a field change, PATCH it. If it has rules and side effects (refund, email, stock), many APIs give it its own URL and use POST: Stripe has POST /v1/payment_intents/{id}/cancel. Others name it as a noun (POST /orders/1043/cancellation). Cancelling a shipped order answers 409 Conflict.",
          ],
          [
            "Long jobs:",
            "202 Accepted means accepted, not done; RFC 9110 calls it “intentionally noncommittal”. The answer should describe the status and point to a status monitor: a job resource the client asks about (Location, or Azure’s Operation-Location), with Retry-After to pace the polling. When it’s done, the job links to the result.",
          ],
          ["Instead of polling,", "a server can push progress: see Server-Sent Events."],
        ),
      ],
      example: [code("http", "A job, then its result", exampleCode.longJob)],
    },
  ),

  links: step(
    "Links, and the front end’s side",
    "The Shop web app reads order 1042, now shipped. The answer links to its items but has no cancel link, so the app hides its Cancel button (“no cancel link · button hidden”). After the shopper changes the note, the app refreshes the order and the list (“refetch ['orders']”).",
    {
      body: [
        p(
          "The shop’s note also says where you can go next: “this order’s items are over there”, and, while you still can, “cancel here”. When the cancel line is missing, the app hides the Cancel button. And after you change something, the app throws away its old copy and asks again.",
        ),
      ],
      example: [
        p(
          "Signs in a building pointing to the next room, instead of a map you had to learn by heart.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "Hypermedia",
            "(HATEOAS, Fielding’s fourth uniform-interface constraint, level 3 of the Richardson model): answers carry links to related resources and to the actions allowed now. Fielding treats it as required for REST; most public “REST” APIs stop at level 2. GitHub includes *_url fields and asks clients to use them instead of building URLs.",
          ],
          [
            "Use it where it pays:",
            "a link that is there only when an action is allowed keeps the rule (“can this order be cancelled?”) on the server.",
          ],
          [
            "One place for requests:",
            "a small client that adds the base URL and token, parses JSON and Problem Details into one error type, and turns 409 and 412 into “reload” messages.",
          ],
          [
            "Cache by resource:",
            "use the URL’s parts as query keys (['orders', 1042]); after a change, invalidate by prefix. TanStack Query’s invalidateQueries with the key ['orders'] marks the list and the detail stale and refetches the ones on screen.",
          ],
          [
            "Typed clients:",
            "generate types from the API’s description (OpenAPI, a later concept).",
          ],
        ),
      ],
      example: [code("text", "A link that decides a button, then a refetch", exampleCode.frontEnd)],
    },
  ),

  // ----- Scenario: the server remembers you ----------------------------------------------------
  "other-copy": step(
    "The other copy doesn’t know you",
    "This time the Orders API keeps the shopper’s session in its own memory (“session in memory”). The next request goes to the copy, which has never seen it, and gets 401 (“who are you? · logged out”).",
    {
      body: [
        p(
          "The first helper remembered you in their head. The second helper never met you, so they send you back to the start.",
        ),
      ],
      example: [
        p("Telling one waiter your order, then asking a different waiter where your food is."),
      ],
    },
    {
      body: [
        p(
          "Session state in one process’s memory ties a client to that process. Every other copy, and the same copy after a restart, sees a stranger.",
        ),
      ],
      example: [code("text", "One copy remembers, the other doesn’t", exampleCode.otherCopy)],
    },
  ),

  sticky: step(
    "Sticky sessions, then a restart",
    "The Load balancer now pins the shopper to the Orders API (“sticky · always copy 1”). It works until a deploy restarts that copy (“restarting · deploy”); the session is gone and the shopper is logged out again (“restart · session lost”).",
    {
      body: [
        p(
          "You always go to the same helper now. Then that helper goes home for the day, and nobody else knows you.",
        ),
      ],
      example: [
        p("Only the one bank clerk who knows you can help you, and today they’re off sick."),
      ],
    },
    {
      body: [
        p(
          "Sticky sessions hide the problem: load spreads unevenly, and a restart, a crash or scaling down still drops sessions. Keep the session in the client (a token) or in a shared store, and any copy can answer (step 4).",
        ),
      ],
      example: [code("text", "Pinned, then restarted", exampleCode.sticky)],
    },
  ),

  // ----- Scenario: without If-Match ------------------------------------------------------------
  "last-write": step(
    "The last write wins",
    "Both clients read order 1042. The Staff app fixes the address (“address fixed · 14 Lake Rd”). A minute later the Shop web app sends back the whole order with a new note, using PUT and no If-Match, so it carries the old address (“200 · saved”). The fix is gone (“address fix lost”, “old address back”).",
    {
      body: [
        p(
          "Two people copy the same form, each changes one box, and each hands in their whole copy. The last one handed in wins, and the first person’s change quietly disappears.",
        ),
      ],
      example: [
        p(
          "Two people editing printouts of the same list: whoever types theirs in last undoes the other’s work.",
        ),
      ],
    },
    {
      body: [
        p(
          "This is the lost update (RFC 9110, RFC 6585). No error, no alert: it shows up days later when the parcel goes to the old address. Send If-Match with the ETag you read (step 5), and have the server require it with 428 Precondition Required. A PATCH of only the note would have avoided this collision, but not two edits of the same field.",
        ),
      ],
      example: [code("text", "Both saw success", exampleCode.lastWrite)],
    },
  ),
};
