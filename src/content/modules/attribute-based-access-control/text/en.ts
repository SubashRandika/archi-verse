import type { LocaleText } from "../../types";
import { enSteps } from "./en-steps";

/**
 * Attribute-Based Access Control module, English. SERVER ONLY.
 * Source: docs/modules/attribute-based-access-control.md (approved 2026-12-09).
 */
export const en: LocaleText = {
  chapters: {
    labels: "Rules about labels",
    decision: "How a decision is made",
    living: "Living with rules",
  },
  scenarios: {
    "browser-label": {
      title: "The label from the browser",
      summary: "The API takes the order’s shop from the request, and believes it.",
    },
    "old-badge": {
      title: "The old badge",
      summary: "Kai has moved to another shop, but his token still names the old one.",
    },
  },
  steps: enSteps,
  messages: {
    forbidden: "403: I know you, and no",
    "refund-made": "The refund is created",
    "labels-of-kai": "What do we know about Kai?",
    "kai-labels": "Kai: helper, Colombo, up to Rs 10,000",
    "labels-of-order": "What do we know about the order?",
    "rules-for-refund": "Which rules are about refunds?",
    "refund-rules": "Three rules about refunds",
    "allow-why": "Allow, because of helpers-own-shop",
    deny: "Deny",
    "refund-2041": "Refund order 2041",
    "refund-3017": "Refund order 3017",
    "refund-2058": "Refund order 2058",
    "refund-2077": "Refund order 2077",
    "may-2041": "May Kai refund 2041, at 10:00?",
    "may-3017": "May Kai refund 3017, at 10:00?",
    "may-2058": "May Kai refund 2058, at 10:00?",
    "may-2077": "May Kai refund 2077, at 10:00?",
    "may-2041-late": "May Kai refund 2041, at 20:00?",
    "order-2041": "2041: Colombo, Rs 4,500, paid",
    "order-3017": "3017: Kandy, Rs 3,200, paid",
    "order-2058": "2058: Colombo, Rs 25,000, paid",
    "order-2077": "2077: Colombo, already refunded",
    "deny-forbid": "Deny, because of never-twice",
    "set-price": "Make the lamp cost 3900",
    "may-price": "May Kai change a price?",
    "rules-for-price": "Which rules are about prices?",
    "no-rules": "None for helpers",
    "deny-none": "Deny: no rule matched",
    "list-orders": "Show me the orders",
    "batch-4": "May Kai refund each of these four?",
    "labels-of-orders": "What do we know about the four orders?",
    "orders-4": "Four orders and their properties",
    "batch-answer": "Only 2041",
    "orders-with-actions": "The orders, with what Kai may do",
    "refund-3017-shop": "Refund 3017. It’s from Colombo (says the page)",
    "may-3017-colombo": "May Kai refund an order from Colombo?",
    "refund-made-3017": "The Kandy order is refunded",
    "may-token": "May Kai, from Colombo (says the token), refund 2041?",
    "kai-labels-kandy": "Kai: helper, Kandy, up to Rs 10,000",
  },
  components: {
    kai: {
      name: "Kai’s browser",
      kind: "Browser",
      beginner: {
        summary: "Kai, the helper, with his name tag.",
        analogy: "Like a child with a name tag that says which garden is theirs.",
        jobs: ["Does his work", "Asks to open gates", "Sees only the buttons that work"],
      },
      advanced: {
        summary:
          "The helper’s admin page. Shows buttons from the list of allowed actions, and sends IDs, never properties that decide access. Nothing here protects anything.",
        howItWorks:
          "The list of orders comes with the actions Kai may take on each one, and the page shows only those buttons. Each click is a request with an order’s ID, which the API checks again.",
        responsibilities: [
          "Show the buttons the server allows",
          "Send IDs, not properties",
          "Send requests with the session",
        ],
        inputs: ["What Kai clicks", "The allowed actions for each order"],
        outputs: ["Requests with IDs"],
        technologies: ["Any modern browser", "A Next.js admin app"],
        examples: ["Refund only on 2041", "403: not your shop"],
        advantages: ["Kai doesn’t see buttons that won’t work"],
        limitations: ["Can’t enforce any rule", "Anything it sends can be changed"],
      },
      talksTo: ["Shop API"],
    },
    api: {
      name: "Shop API",
      kind: "Service",
      beginner: {
        summary: "The gate. It asks Mum, and does what she says.",
        analogy: "Like a gate with a bell: it rings, and waits for a yes or a no.",
        jobs: ["Asks for a decision", "Keeps to the answer", "Does the work when allowed"],
      },
      advanced: {
        summary:
          "The enforcement point (PEP). Puts the question together (who, which action, on what, in which situation), asks the engine, and keeps to the answer. Anything but “allow” is a refusal.",
        howItWorks:
          "For every request it builds the question from the session, the route and the server’s clock, sends it to the Policy engine, and refuses unless the answer is allow. It never takes a deciding property from the request.",
        responsibilities: [
          "Ask before every action",
          "Refuse on deny, on errors and on no answer",
          "Send the allowed actions with lists",
        ],
        inputs: ["Requests", "Decisions"],
        outputs: ["Questions to the engine", "Answers to the browser"],
        technologies: ["Next.js Route Handlers and Server Actions", "Express", "An API gateway"],
        examples: ["asks, doesn’t decide", "4 orders, 1 question"],
        advantages: ["The same rules everywhere", "No rules hidden in the code"],
        limitations: ["One more call for every request", "Only as safe as the question it asks"],
      },
      talksTo: ["Kai’s browser", "Policy engine"],
    },
    engine: {
      name: "Policy engine",
      kind: "Service",
      beginner: {
        summary: "Mum, reading the rule card.",
        analogy: "Like a referee with the rule book: looks, and says yes or no.",
        jobs: ["Reads the rules", "Looks at the labels", "Says yes or no"],
      },
      advanced: {
        summary:
          "The decision point (PDP). Checks the rules against the properties, and answers allow or deny, with the rules that decided.",
        howItWorks:
          "It gets the person’s and the order’s properties from the information points, finds the rules for the action, and checks them. A forbid that matches wins. No matching permit means deny.",
        responsibilities: [
          "Decide by the rules",
          "Refuse when no rule allows",
          "Report which rules decided",
        ],
        inputs: ["Questions", "Properties", "Rules"],
        outputs: ["Allow or deny, with reasons"],
        technologies: [
          "Cedar (a library, or Amazon Verified Permissions)",
          "Open Policy Agent",
          "XACML products",
        ],
        examples: ["allow: helpers-own-shop", "no rule matched: deny"],
        advantages: ["Rules change without changing the services", "Every decision can be logged"],
        limitations: [
          "Its answers are only as good as the properties",
          "Has to be fast and always up",
        ],
      },
      talksTo: ["Shop API", "Users DB", "Orders DB", "Policies"],
    },
    users: {
      name: "Users DB",
      kind: "Database",
      beginner: {
        summary: "Mum’s notebook: which child looks after which garden.",
        analogy: "Like the notebook where Mum writes everyone’s name tag.",
        jobs: ["Knows each person’s job", "Knows their shop", "Knows their limit"],
      },
      advanced: {
        summary:
          "An information point (PIP) for people: job, shop, refund limit. Owned by HR or the identity provider, and changed only by them.",
        howItWorks:
          "When the engine asks about Kai, it answers with his current properties. When Mia moves Kai to another shop, the change is here at once, even if his token still says otherwise.",
        responsibilities: ["Keep people’s properties up to date", "Answer quickly"],
        inputs: ["Changes from HR or managers"],
        outputs: ["Properties of people"],
        technologies: [
          "PostgreSQL, MySQL",
          "The identity provider’s user properties (Keycloak, Microsoft Entra ID)",
        ],
        examples: ["Kai: helper, Colombo", "Kai: limit Rs 10,000"],
        advantages: ["One trusted source for each property"],
        limitations: ["Looking up every request costs time", "Copies elsewhere can grow old"],
      },
      talksTo: ["Policy engine"],
    },
    orders: {
      name: "Orders DB",
      kind: "Database",
      beginner: {
        summary: "The labels on the gates and boxes.",
        analogy: "Like a label stuck on every box: where it belongs, and how big it is.",
        jobs: ["Knows each order’s shop", "Knows its amount", "Knows if it’s refunded"],
      },
      advanced: {
        summary:
          "An information point (PIP) for orders: shop, amount, status. Set when the order is created, never by the person asking.",
        howItWorks:
          "The engine, or the API, loads the order by its ID. The shop and the amount come from here, never from the request.",
        responsibilities: ["Keep each order’s properties", "Never let the asker change them"],
        inputs: ["New orders", "Refunds"],
        outputs: ["Properties of orders"],
        technologies: ["PostgreSQL", "MySQL"],
        examples: ["2041: Colombo, Rs 4,500", "3017: Kandy"],
        advantages: ["Properties nobody can fake from the browser"],
        limitations: ["One more lookup for every decision"],
      },
      talksTo: ["Policy engine"],
    },
    policies: {
      name: "Policies",
      kind: "Document",
      beginner: {
        summary: "The rule card on the fridge.",
        analogy: "Like a card of house rules that everyone follows.",
        jobs: ["Says who may do what", "Says what’s never allowed", "Changes rarely"],
      },
      advanced: {
        summary:
          "The administration point (PAP). The rules, kept in version control, reviewed, and tested with a table of cases before they go live.",
        howItWorks:
          "Permit rules say what’s allowed and when. Forbid rules are guardrails that always win. A new shop needs no new rule, because the rules compare properties.",
        responsibilities: ["Hold the rules", "Be reviewed and tested", "Record who changed what"],
        inputs: ["Changes, after review"],
        outputs: ["Rules for the engine"],
        technologies: ["Cedar policy files", "Rego (Open Policy Agent)", "XACML"],
        examples: ["helper + same shop", "never refund twice"],
        advantages: ["Few rules for many cases", "Easy to read and test"],
        limitations: ["Mistakes in a rule apply everywhere at once"],
      },
      talksTo: ["Policy engine"],
    },
  },
  // Short texts shown in the scene next to a component's name; `{count}` is replaced.
  badges: {
    "roles-36-to-3": "36 roles → 3 jobs",
    "kai-helper-colombo": "Kai: helper, Colombo",
    "order-2041": "2041: Colombo, Rs 4,500",
    "one-rule": "1 rule for all shops",
    "do-refund-2041": "do: refund 2041",
    "when-10": "when: 10:00, shop Wi-Fi",
    "who-helper-colombo": "who: helper, Colombo",
    "what-colombo-4500": "what: Colombo, Rs 4,500",
    "helper-same-shop": "helper + same shop",
    "colombo-eq-colombo": "Colombo = Colombo ✓",
    "refund-created": "refund created ✓",
    "kandy-ne-colombo": "Kandy ≠ Colombo ✗",
    "not-your-shop": "403: not your shop",
    "galle-no-change": "Galle: no change",
    "asks-not-decides": "asks, doesn’t decide",
    "allow-helpers-own-shop": "allow: helpers-own-shop",
    "do-refund-3017": "do: refund 3017",
    "order-3017-kandy": "3017: Kandy",
    "limit-shift": "+ limit + shift hours",
    "kai-limit": "Kai: limit Rs 10,000",
    "order-2058": "2058: Rs 25,000",
    "over-limit": "25,000 > 10,000 ✗",
    "over-your-limit": "403: over your limit",
    "after-shift": "20:00: after shift ✗",
    "outside-shift": "403: outside shift hours",
    "own-shop-limit": "own shop ✓ · limit ✓",
    "never-twice": "never refund twice",
    "forbid-wins": "a forbid wins: deny",
    "already-refunded": "403: already refunded",
    "no-rule-matched": "no rule matched: deny",
    "not-allowed": "403: not allowed",
    "four-orders-one-question": "4 orders, 1 question",
    "one-of-four": "1 of 4 refundable",
    "refund-only-2041": "Refund only on 2041",
    "checked-again": "checked again: allow",
    logged: "logged: who, what, why",
    "refund-3017-colombo": "refund 3017, Colombo",
    "shop-from-request": "shop from the request",
    "kandy-refunded": "Kandy order refunded",
    "shop-from-orders-db": "shop from Orders DB",
    "kai-helper-kandy": "Kai: helper, Kandy",
    "token-colombo": "token: shop Colombo",
    "shop-from-token": "shop from the token",
    "allowed-on-old-shop": "allowed on old shop",
    "colombo-ne-kandy": "Colombo ≠ Kandy ✗",
  },
  glossary: {
    attribute: {
      term: "Attribute",
      definition: "A property with a name and a value, such as shop = Colombo.",
    },
    abac: {
      term: "Attribute-based access control",
      definition:
        "Deciding access from the properties of the person, the thing, the action and the situation, with a set of rules.",
    },
    "subject-attribute": {
      term: "Subject attribute",
      definition: "A property of whoever asks: their job, shop or limit.",
    },
    "object-attribute": {
      term: "Object attribute",
      definition: "A property of the thing asked about: its shop, amount or status.",
    },
    "environment-condition": {
      term: "Environment condition",
      definition: "A property of the moment, not of the person or the thing: time, place, network.",
    },
    policy: {
      term: "Policy",
      definition: "A rule that says who may do what, written in terms of properties.",
    },
    pep: {
      term: "Policy enforcement point",
      definition: "The part that asks for a decision and keeps to it, such as the API.",
    },
    pdp: {
      term: "Policy decision point",
      definition: "The part that checks the rules and decides: the policy engine.",
    },
    pap: {
      term: "Policy administration point",
      definition: "Where rules are written, tested and stored.",
    },
    pip: {
      term: "Policy information point",
      definition: "A place the decision point gets properties from, such as a database.",
    },
    "authoritative-source": {
      term: "Authoritative source",
      definition: "The one place that owns a property, and is trusted for it.",
    },
    "request-context": {
      term: "Request context",
      definition: "What’s true when the request arrives, such as the time, set by the server.",
    },
    "default-deny": {
      term: "Default deny",
      definition: "Nothing is allowed unless a rule allows it.",
    },
    "deny-overrides": {
      term: "Deny overrides",
      definition: "When rules disagree, the refusal wins.",
    },
    "allowed-actions": {
      term: "Allowed actions",
      definition: "The list of what someone may do with an item, sent with the item.",
    },
    rebac: {
      term: "Relationship-based access control",
      definition:
        "Deciding access from relationships, such as “works in this shop” or “owns this file”.",
    },
    "decision-log": {
      term: "Decision log",
      definition:
        "A record of every decision: who asked, for what, the answer, and the rule behind it.",
    },
    "untrusted-input": {
      term: "Untrusted input",
      definition: "Anything the person asking can change, so it must never decide access.",
    },
    "stale-attribute": {
      term: "Stale attribute",
      definition: "A copy of a property that has changed at its source since it was made.",
    },
  },
};
