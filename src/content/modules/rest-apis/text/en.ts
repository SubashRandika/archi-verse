import type { ComponentDoc, LocaleText } from "../../types";
import { enSteps } from "./en-steps";

/** REST APIs module, English. SERVER ONLY. */

/** The Orders API and its copy: the same code, run twice. */
const api = (copy: boolean): ComponentDoc => ({
  name: copy ? "Orders API copy" : "Orders API",
  kind: "Backend service",
  beginner: {
    summary: copy
      ? "A second order helper who knows exactly what the first one knows."
      : "The shop’s order helper: it looks after every order and answers questions about them.",
    analogy: copy
      ? "Like a second cashier at the same shop: same prices, same rules."
      : "Like a librarian who finds any book by its shelf number.",
    jobs: ["Looks up and changes orders", "Explains clearly what went wrong"],
  },
  advanced: {
    summary: copy
      ? "A second instance of the same REST API. Because the API is stateless, it can answer any request the first one can."
      : "The REST API: resources and URLs, representations, ETags and If-Match, Problem Details, actions and job resources.",
    howItWorks:
      "It maps each method and URL to an operation on a resource, turns database rows into representations, checks preconditions and validation before writing, and keeps no client session in memory.",
    responsibilities: [
      "Map methods and URLs to resources",
      "Return representations, not rows",
      "Check If-Match and validate input",
      "Answer errors as Problem Details",
    ],
    inputs: ["HTTP requests with a token"],
    outputs: ["JSON representations, status codes, Problem Details"],
    technologies: ["Express", "Fastify", "ASP.NET Core", "Spring Boot", "FastAPI"],
    examples: copy
      ? ["any copy can answer"]
      : ["201 · Location /orders/1043", "412 · reload and retry"],
    advantages: ["Generic tools understand every call", "Scales by adding copies"],
    limitations: [
      "A standard interface is less efficient than one made for each screen",
      "Session state kept in memory breaks it",
    ],
  },
  talksTo: copy ? ["Load balancer", "Orders DB"] : ["Load balancer", "Orders DB", "Export worker"],
});

export const en: LocaleText = {
  chapters: {
    resources: "Resources, not actions",
    stateless: "Stateless and safe to change",
    "beyond-crud": "Beyond create, read, update, delete",
  },
  scenarios: {
    "remembers-you": {
      title: "The server remembers you",
      summary:
        "The API keeps the session in one copy’s memory: the other copy doesn’t know the shopper, and sticky sessions only last until a restart.",
    },
    "no-if-match": {
      title: "Without If-Match",
      summary:
        "Two clients edit the same order without If-Match. Both see success, and one change is silently overwritten.",
    },
  },
  steps: enSteps,
  messages: {
    "rpc-get-order": "Action style: POST /api/getOrder",
    "rpc-get-items": "Action style: POST /api/getOrderItems",
    "rpc-update-note": "Action style: POST /api/updateOrderNote",
    "rpc-ok": "An answer from an action endpoint",
    "get-order": "Read order 1042",
    "get-items": "Read order 1042’s items",
    "patch-note": "Change order 1042’s note",
    "load-order": "The API loads order 1042",
    "order-row": "Order 1042’s row",
    "order-v3": "Order 1042, version v3",
    items: "Order 1042’s items",
    "note-saved": "The order with its new note",
    "post-order": "Create an order",
    "insert-order": "The API stores the new order",
    inserted: "Stored as order 1043",
    "created-201": "201 Created, Location: /orders/1043",
    "get-1043": "Read order 1043",
    "order-1043": "Order 1043",
    "delete-item": "Remove item 2 from order 1043",
    "delete-row": "The API deletes the item",
    deleted: "Item deleted",
    "no-content": "204 No Content",
    "list-shipped": "Shipped orders, newest first, id and total only",
    "select-shipped": "The API selects shipped orders",
    "shipped-rows": "Full rows: 14 columns each",
    "slim-list": "Three orders, two fields each",
    "get-with-token": "Read order 1042, with a token",
    "patch-address-v3": "Fix the address, If-Match: v3",
    "update-v3": "Update only if the row is still version 3",
    updated: "Row updated",
    "patched-v4": "Saved: the order is now v4",
    "patch-note-v3": "Add a note, If-Match: v3",
    "precondition-412": "412: the order changed since you read it",
    "order-v4": "Order 1042, version v4 (new address)",
    "patch-note-v4": "Add the note again, If-Match: v4",
    "update-v4": "Update only if the row is still version 4",
    "patched-v5": "Saved: the order is now v5",
    "post-invalid": "Create an order with a quantity of 0 and a short postcode",
    "problem-422": "422 with two field errors",
    "post-cancel": "Cancel order 1043",
    "cancel-row": "The API marks the order cancelled",
    cancelled: "Cancelled, refund started",
    "post-export": "Export every order since January as CSV",
    "accepted-202": "202 Accepted: job 7 at /exports/7",
    "start-job": "The API queues job 7",
    "read-all": "The worker reads the orders",
    "all-rows": "12,480 rows for the file",
    "get-job": "How is job 7 going?",
    "job-running": "Still running, ask again in 2 s",
    "job-done": "The worker finished job 7",
    "job-succeeded": "Succeeded: the file is ready",
    "row-shipped": "Order 1042’s row: shipped",
    "order-links": "Order 1042 with links, but no cancel link",
    "patch-note-shipped": "Change the note, If-Match: v6",
    "update-shipped": "Update only if the row is still version 6",
    "patched-shipped": "Saved: the order is now v7",
    login: "Sign in",
    "logged-in": "Signed in: a session cookie",
    "get-my-orders": "My orders, with the session cookie",
    "my-orders": "The shopper’s orders",
    "unauthorized-401": "401: you’re not signed in",
    "patch-address": "Fix the address (no If-Match)",
    "update-address": "The API writes the new address",
    "put-old": "Replace the whole order, old address included",
    "overwrite-row": "The API writes the whole old order back",
    "put-ok": "200: saved, with the old address",
  },
  components: {
    web: {
      name: "Shop web app",
      kind: "Client",
      beginner: {
        summary: "The shop’s website, where shoppers see and change their orders.",
        analogy: "Like a customer at the shop’s counter, asking for things by name.",
        jobs: ["Asks for orders", "Shows mistakes next to the right box"],
      },
      advanced: {
        summary:
          "Reads and changes orders through the API: sends its token on every request, keeps ETags for edits, shows Problem Details next to fields, and invalidates its cache by resource.",
        howItWorks:
          "One small API client adds the base URL and token, parses JSON and Problem Details, and sends If-Match with the ETag it read. Query keys follow the URL, so a change invalidates exactly what it touched.",
        responsibilities: [
          "Call resources with the right method",
          "Send If-Match on edits",
          "Show field errors and reload on 412",
          "Follow links the API sends",
        ],
        inputs: ["Representations, ETags, links, Problem Details"],
        outputs: ["Requests with a token and If-Match"],
        technologies: ["React", "Next.js", "fetch", "TanStack Query"],
        examples: ["no cancel link · button hidden", "refetch ['orders']"],
        advantages: ["Any API copy can serve it"],
        limitations: ["Must handle 412 and 422 well, or users lose their work"],
      },
      talksTo: ["Load balancer"],
    },
    staff: {
      name: "Staff app",
      kind: "Client",
      beginner: {
        summary: "The app on the warehouse tablets, where staff create orders and fix addresses.",
        analogy: "Like a shop assistant updating the same order book customers read.",
        jobs: ["Creates orders", "Fixes addresses", "Cancels orders"],
      },
      advanced: {
        summary:
          "A second client editing the same orders as the shoppers, which is why every edit needs If-Match.",
        howItWorks:
          "It reads an order with its ETag, sends changes with PATCH and If-Match, and creates orders with POST, following the Location header to the new one.",
        responsibilities: ["Create, change and cancel orders", "Send If-Match on edits"],
        inputs: ["Representations and ETags"],
        outputs: ["POST, PATCH and DELETE requests"],
        technologies: ["iOS", "Android", "React Native"],
        examples: ["201 · Location /orders/1043", "v3 → v4"],
        advantages: ["Uses the same API as the website"],
        limitations: ["Its edits can collide with the shoppers’ edits"],
      },
      talksTo: ["Load balancer"],
    },
    lb: {
      name: "Load balancer",
      kind: "Edge component",
      beginner: {
        summary: "The person at the door who sends you to whichever helper is free.",
        analogy: "Like the queue at the bank: “next customer to counter 2, please”.",
        jobs: ["Sends each request to an API copy", "Skips a copy that’s down"],
      },
      advanced: {
        summary:
          "Spreads requests across the API copies, checks their health, and, only if it must, pins clients to one copy (sticky sessions).",
        howItWorks:
          "Pick a copy chooses an instance for each request (round robin, least connections). Because the API is stateless, any choice is right; sticky sessions are a workaround for APIs that aren’t.",
        responsibilities: ["Pick a copy per request", "Health checks", "TLS termination"],
        inputs: ["Requests from every client"],
        outputs: ["The same requests, sent to one API copy"],
        technologies: ["NGINX", "HAProxy", "Envoy", "AWS Application Load Balancer"],
        examples: ["any copy can answer", "sticky · always copy 1"],
        advantages: ["Add copies to scale", "Restart one copy while others answer"],
        limitations: ["Sticky sessions spread load unevenly"],
      },
      talksTo: ["Shop web app", "Staff app", "Orders API", "Orders API copy"],
    },
    api: api(false),
    "api-2": api(true),
    db: {
      name: "Orders DB",
      kind: "Database",
      beginner: {
        summary: "The shop’s big book of orders.",
        analogy: "Like the shop’s order ledger in the back office: customers never see it as-is.",
        jobs: ["Keeps every order safe"],
      },
      advanced: {
        summary:
          "Holds resource state: orders, items, addresses, and a version per row for the ETag. Never shown to clients as-is.",
        howItWorks:
          "Each update increases the row’s version, and a conditional update (WHERE version = 3) refuses a change based on an old version.",
        responsibilities: ["Store orders", "Keep a version per row"],
        inputs: ["Queries from the API and the Export worker"],
        outputs: ["Rows"],
        technologies: ["PostgreSQL", "MySQL", "SQL Server"],
        examples: ["rows · 14 columns", "old address back"],
        advantages: ["The single source of truth for every copy"],
        limitations: ["Its columns aren’t the API’s shape"],
      },
      talksTo: ["Orders API", "Orders API copy", "Export worker"],
    },
    worker: {
      name: "Export worker",
      kind: "Background worker",
      beginner: {
        summary: "A helper in the back room who does the long jobs.",
        analogy: "Like the dry cleaner’s back room: you leave your coat and collect it later.",
        jobs: ["Builds big files", "Says when they’re ready"],
      },
      advanced: {
        summary:
          "Runs queued jobs (exports), updates the job resource’s status, and stores the result file.",
        howItWorks:
          "The API queues a job and answers 202 at once; the worker picks it up, reads the orders, writes the file, and marks the job succeeded (or failed).",
        responsibilities: ["Run long jobs off the request path", "Report status and the result"],
        inputs: ["Jobs from a queue"],
        outputs: ["Files, and job status"],
        technologies: ["BullMQ", "Sidekiq", "Celery", "A cloud queue"],
        examples: ["202 · job 7 running", "done · file ready"],
        advantages: ["Requests stay fast", "Jobs can retry on their own"],
        limitations: ["Clients must poll or be told when it’s done"],
      },
      talksTo: ["Orders API", "Orders DB"],
    },
  },
  // Short texts shown in the scene next to a component's name; `{count}` is replaced.
  badges: {
    "three-endpoints": "3 endpoints · 3 sets of rules",
    "one-address": "1 order · 1 address",
    created: "201 · Location /orders/1043",
    "same-methods": "same methods · every resource",
    "full-rows": "rows · 14 columns",
    slim: "3 orders · 2 fields each",
    "any-copy": "any copy can answer",
    "v3-v4": "v3 → v4",
    reload: "412 · reload and retry",
    saved: "note saved · v5",
    "field-errors": "422 · 2 field errors",
    shown: "shown next to 2 fields",
    cancelled: "cancelled · refund started",
    "job-running": "202 · job 7 running",
    "file-ready": "done · file ready",
    "no-cancel": "no cancel link · button hidden",
    refetch: "refetch ['orders']",
    "in-memory": "session in memory",
    "logged-out": "who are you? · logged out",
    sticky: "sticky · always copy 1",
    restarting: "restarting · deploy",
    "session-lost": "restart · session lost",
    "address-fixed": "address fixed · 14 Lake Rd",
    "put-ok": "200 · saved",
    "old-address": "old address back",
    "fix-lost": "address fix lost",
  },
  glossary: {
    resource: {
      term: "Resource",
      definition: "Anything an API names and gives a URL: an order, its items, a search.",
    },
    url: {
      term: "URL",
      definition: "The address that identifies a resource, such as /orders/1042.",
    },
    collection: {
      term: "Collection",
      definition: "A resource that holds others of one kind, such as /orders.",
    },
    "uniform-interface": {
      term: "Uniform interface",
      definition: "The same few methods meaning the same thing on every resource.",
    },
    "location-header": {
      term: "Location header",
      definition: "Tells the client the URL of a resource just created (or of a job to check).",
    },
    representation: {
      term: "Representation",
      definition: "A resource’s state at one moment, in a format such as JSON.",
    },
    "content-negotiation": {
      term: "Content negotiation",
      definition: "Choosing the format of an answer from what the client accepts.",
    },
    "sparse-fieldset": {
      term: "Sparse fieldset",
      definition: "Asking for only some fields of a resource, such as fields=id,total.",
    },
    stateless: {
      term: "Stateless",
      definition: "Each request carries everything needed; the server keeps no client session.",
    },
    "session-state": {
      term: "Session state",
      definition:
        "Where a client is in a conversation (who they are, which step); REST keeps it on the client.",
    },
    "horizontal-scaling": {
      term: "Horizontal scaling",
      definition: "Handling more load by adding more copies of a service.",
    },
    "json-merge-patch": {
      term: "JSON Merge Patch",
      definition: "A PATCH body that lists only the fields to change; null removes one (RFC 7396).",
    },
    "if-match": {
      term: "If-Match",
      definition: "A request header: apply this change only if the resource still has this ETag.",
    },
    "lost-update": {
      term: "Lost update",
      definition: "One client’s change silently overwritten by another client’s older copy.",
    },
    "problem-details": {
      term: "Problem Details",
      definition: "A standard JSON shape for API errors: type, title, status, detail (RFC 9457).",
    },
    "validation-error": {
      term: "Validation error",
      definition: "A well-formed request whose values break the API’s rules.",
    },
    "json-pointer": {
      term: "JSON Pointer",
      definition: "A path to one value inside a JSON document, such as #/items/0/qty.",
    },
    "action-resource": {
      term: "Action resource",
      definition: "A URL for an operation that isn’t a simple change, such as /orders/1043/cancel.",
    },
    "accepted-202": {
      term: "202 Accepted",
      definition: "The request was accepted for processing but isn’t done yet.",
    },
    "status-monitor": {
      term: "Status monitor",
      definition: "A job resource the client checks to learn how a long request is going.",
    },
    hypermedia: {
      term: "Hypermedia (HATEOAS)",
      definition: "Answers that carry links to related resources and to the actions allowed now.",
    },
    "richardson-maturity-model": {
      term: "Richardson Maturity Model",
      definition: "Levels 0–3 of REST use: one endpoint, resources, methods, hypermedia.",
    },
    "query-invalidation": {
      term: "Query invalidation",
      definition: "Marking cached data stale after a change, so it’s fetched again.",
    },
  },
};
