import type { Beat, FlowKind, SceneLayout, StatusTone } from "@/lib/scene-spec";
import { badge, send, status, wait, work } from "../beats";
import type { LearningModule } from "../types";

/**
 * Attribute-Based Access Control (ABAC), name tags and a rule card: scene layout, steps and
 * scenarios. Source of truth for the content: docs/modules/attribute-based-access-control.md
 * (approved 2026-12-09). The text lives in ./text (server only). Playback compresses time.
 *
 * Kai, the Shop API (enforces) and the Policy engine (decides) in a row; from the engine, the
 * Users DB up (properties of people), the Orders DB across (properties of orders) and the
 * Policies down (the rules). Badges stay under about 24 characters.
 */

const layout: SceneLayout = {
  components: [
    { id: "kai", kind: "client", label: "Kai’s browser", role: "Helper", position: [-7, 0, 7] },
    { id: "api", kind: "service", label: "Shop API", role: "Enforces", position: [-3, 0, 3] },
    {
      id: "engine",
      kind: "service",
      label: "Policy engine",
      role: "Decides",
      position: [1, 0, -1],
    },
    {
      id: "users",
      kind: "database",
      label: "Users DB",
      role: "Properties of people",
      position: [-1.5, 0, -10.5],
    },
    {
      id: "orders",
      kind: "database",
      label: "Orders DB",
      role: "Properties of orders",
      position: [6.5, 0, -6.5],
    },
    {
      id: "policies",
      kind: "document",
      label: "Policies",
      role: "The rules",
      position: [9.5, 0, 0.5],
    },
  ],
  connections: [
    { id: "kai-api", from: "kai", to: "api" },
    { id: "api-engine", from: "api", to: "engine" },
    { id: "engine-users", from: "engine", to: "users" },
    { id: "engine-orders", from: "engine", to: "orders" },
    { id: "engine-policies", from: "engine", to: "policies" },
  ],
};

/** Travel time over one wire (compressed). */
const HOP = 0.45;

/** A message over one wire; `back` against the wire's direction. */
const hop = (connection: string, message: string, flow: FlowKind, back = false) =>
  send(connection, flow, { message, duration: HOP, back });

/** The engine asks a part behind it; `shown` is that part's new badge, if any. */
const lookUp =
  (connection: string, part: string) =>
  (question: string, answer: string, shown?: string, tone: StatusTone = "info"): Beat[] => [
    hop(connection, question, "request"),
    work(part, 0.3),
    ...(shown ? [status(part, tone, badge(shown))] : []),
    hop(connection, answer, "response", true),
  ];

/** Properties of a person, from the Users DB. */
const person = lookUp("engine-users", "users");
/** Properties of an order, from the Orders DB. */
const order = lookUp("engine-orders", "orders");
/** The rules, from the Policies. */
const rules = lookUp("engine-policies", "policies");

/** The engine decides, and shows why. */
const decide = (shown: string, tone: StatusTone = "info"): Beat[] => [
  work("engine", 0.4, tone === "warning" ? { tone: "warning" } : {}),
  status("engine", tone, badge(shown)),
];

/** Kai refunds an order: the API asks the engine, which looks up Kai, the order and the rules. */
const kaiAsks = (
  request: string,
  question: string,
  theOrder: string,
  orderShown?: string,
): Beat[] => [
  hop("kai-api", request, "request"),
  hop("api-engine", question, "request"),
  ...person("labels-of-kai", "kai-labels"),
  ...order("labels-of-order", theOrder, orderShown),
  ...rules("rules-for-refund", "refund-rules"),
];

/** The engine allows: the refund is made. */
const refundMade = (answer = "allow-why"): Beat[] => [
  hop("api-engine", answer, "response", true),
  hop("kai-api", "refund-made", "response", true),
  status("kai", "info", badge("refund-created")),
  wait(1.4),
];

/** The engine refuses: Kai gets a 403. */
const kaiIsRefused = (shown: string, answer = "deny"): Beat[] => [
  hop("api-engine", answer, "response", true),
  hop("kai-api", "forbidden", "response", true),
  status("kai", "warning", badge(shown)),
  wait(1.6),
];

// ----- Chapter 1: Rules about labels ----------------------------------------------------------------

function ringsToLabels(): Beat[] {
  return [
    work("policies", 0.6),
    status("policies", "info", badge("roles-36-to-3")),
    wait(1),
    ...person("labels-of-kai", "kai-labels", "kai-helper-colombo"),
    ...order("labels-of-order", "order-2041", "order-2041"),
    wait(0.8),
    work("policies", 0.6),
    status("policies", "info", badge("one-rule")),
    wait(1.6),
  ];
}

function fourLabels(): Beat[] {
  return [
    status("kai", "info", badge("do-refund-2041")),
    hop("kai-api", "refund-2041", "request"),
    work("api", 0.3),
    status("api", "info", badge("when-10")),
    hop("api-engine", "may-2041", "request"),
    ...person("labels-of-kai", "kai-labels", "who-helper-colombo"),
    ...order("labels-of-order", "order-2041", "what-colombo-4500"),
    wait(2),
  ];
}

function oneRule(): Beat[] {
  return [
    work("policies", 0.5),
    status("policies", "info", badge("helper-same-shop")),
    wait(1),
    ...kaiAsks("refund-2041", "may-2041", "order-2041"),
    ...decide("colombo-eq-colombo"),
    ...refundMade(),
    // An order from Kandy.
    status("kai", null),
    ...kaiAsks("refund-3017", "may-3017", "order-3017"),
    ...decide("kandy-ne-colombo", "warning"),
    ...kaiIsRefused("not-your-shop"),
    // A new shop opens: nothing changes in the rules.
    work("policies", 0.6),
    status("policies", "info", badge("galle-no-change")),
    wait(1.6),
  ];
}

// ----- Chapter 2: How a decision is made ------------------------------------------------------------

function askDecideEnforce(): Beat[] {
  return [
    status("api", "info", badge("asks-not-decides")),
    wait(1),
    ...kaiAsks("refund-2041", "may-2041", "order-2041"),
    ...decide("allow-helpers-own-shop"),
    ...refundMade(),
  ];
}

function whereLabelsComeFrom(): Beat[] {
  return [
    status("kai", "info", badge("do-refund-3017")),
    hop("kai-api", "refund-3017", "request"),
    hop("api-engine", "may-3017", "request"),
    ...person("labels-of-kai", "kai-labels", "kai-helper-colombo"),
    ...order("labels-of-order", "order-3017", "order-3017-kandy"),
    ...rules("rules-for-refund", "refund-rules"),
    ...decide("kandy-ne-colombo", "warning"),
    ...kaiIsRefused("not-your-shop"),
  ];
}

function limitsAndClock(): Beat[] {
  return [
    work("policies", 0.6),
    status("policies", "info", badge("limit-shift")),
    wait(1),
    hop("kai-api", "refund-2058", "request"),
    hop("api-engine", "may-2058", "request"),
    ...person("labels-of-kai", "kai-labels", "kai-limit"),
    ...order("labels-of-order", "order-2058", "order-2058"),
    ...rules("rules-for-refund", "refund-rules"),
    ...decide("over-limit", "warning"),
    ...kaiIsRefused("over-your-limit"),
    // That evening.
    status("kai", null),
    status("users", null),
    status("orders", null),
    ...kaiAsks("refund-2041", "may-2041-late", "order-2041"),
    ...decide("after-shift", "warning"),
    ...kaiIsRefused("outside-shift"),
  ];
}

// ----- Chapter 3: Living with rules -----------------------------------------------------------------

function refuseUnlessYes(): Beat[] {
  return [
    hop("kai-api", "refund-2077", "request"),
    hop("api-engine", "may-2077", "request"),
    ...person("labels-of-kai", "kai-labels"),
    ...order("labels-of-order", "order-2077"),
    ...decide("own-shop-limit"),
    wait(0.6),
    ...rules("rules-for-refund", "refund-rules", "never-twice", "warning"),
    ...decide("forbid-wins", "warning"),
    ...kaiIsRefused("already-refunded", "deny-forbid"),
    // Something no rule mentions.
    status("kai", null),
    status("policies", null),
    hop("kai-api", "set-price", "request"),
    hop("api-engine", "may-price", "request"),
    ...rules("rules-for-price", "no-rules"),
    ...decide("no-rule-matched", "warning"),
    ...kaiIsRefused("not-allowed", "deny-none"),
  ];
}

function perRow(): Beat[] {
  return [
    hop("kai-api", "list-orders", "request"),
    work("api", 0.3),
    status("api", "info", badge("four-orders-one-question")),
    hop("api-engine", "batch-4", "request"),
    ...person("labels-of-kai", "kai-labels"),
    ...order("labels-of-orders", "orders-4"),
    ...rules("rules-for-refund", "refund-rules"),
    ...decide("one-of-four"),
    hop("api-engine", "batch-answer", "response", true),
    hop("kai-api", "orders-with-actions", "response", true),
    work("kai", 0.4),
    status("kai", "info", badge("refund-only-2041")),
    wait(1.6),
    // Kai clicks Refund: the API asks again.
    ...kaiAsks("refund-2041", "may-2041", "order-2041"),
    ...decide("checked-again"),
    ...refundMade(),
    work("engine", 0.4),
    status("engine", "info", badge("logged")),
    wait(1.6),
  ];
}

// ----- Scenarios -------------------------------------------------------------------------------

function shopInRequest(): Beat[] {
  return [
    status("kai", "info", badge("refund-3017-colombo")),
    hop("kai-api", "refund-3017-shop", "request"),
    work("api", 0.3, { tone: "warning" }),
    status("api", "warning", badge("shop-from-request")),
    hop("api-engine", "may-3017-colombo", "request"),
    ...person("labels-of-kai", "kai-labels"),
    ...rules("rules-for-refund", "refund-rules"),
    ...decide("colombo-eq-colombo"),
    hop("api-engine", "allow-why", "response", true),
    work("api", 0.4, { tone: "error" }),
    status("api", "error", badge("kandy-refunded")),
    hop("kai-api", "refund-made-3017", "error", true),
    wait(2),
    // The shop now comes from the Orders DB.
    status("kai", null),
    status("engine", null),
    work("api", 0.6),
    status("api", "info", badge("shop-from-orders-db")),
    wait(0.8),
    ...kaiAsks("refund-3017", "may-3017", "order-3017", "order-3017-kandy"),
    ...decide("kandy-ne-colombo", "warning"),
    ...kaiIsRefused("not-your-shop"),
  ];
}

function movedNotOnPaper(): Beat[] {
  return [
    work("users", 0.5),
    status("users", "info", badge("kai-helper-kandy")),
    wait(0.8),
    status("kai", "info", badge("token-colombo")),
    wait(0.8),
    hop("kai-api", "refund-2041", "request"),
    work("api", 0.3, { tone: "warning" }),
    status("api", "warning", badge("shop-from-token")),
    hop("api-engine", "may-token", "request"),
    ...order("labels-of-order", "order-2041"),
    ...rules("rules-for-refund", "refund-rules"),
    ...decide("colombo-eq-colombo"),
    hop("api-engine", "allow-why", "response", true),
    work("api", 0.4, { tone: "error" }),
    status("api", "error", badge("allowed-on-old-shop")),
    hop("kai-api", "refund-made", "error", true),
    wait(2),
    // The shop now comes from the Users DB.
    status("api", null),
    status("engine", null),
    work("api", 0.6),
    hop("kai-api", "refund-2041", "request"),
    hop("api-engine", "may-2041", "request"),
    ...person("labels-of-kai", "kai-labels-kandy"),
    ...order("labels-of-order", "order-2041"),
    ...rules("rules-for-refund", "refund-rules"),
    ...decide("colombo-ne-kandy", "warning"),
    ...kaiIsRefused("not-your-shop"),
  ];
}

// ----- The module ----------------------------------------------------------------------------

const ALL = layout.components.map((c) => c.id);

/** The same camera in every step: all six parts. */
const scene = (focus: string[], beats: Beat[]) => ({ focus, frame: ALL, beats });

const LABELS = ["kai", "api", "engine", "users", "orders"];
const RULES = ["kai", "api", "engine", "policies"];

export const attributeBasedAccessControlModule: LearningModule = {
  id: "attribute-based-access-control",
  layout,
  chapters: [{ id: "labels" }, { id: "decision" }, { id: "living" }],
  steps: [
    {
      id: "rings-to-labels",
      chapterId: "labels",
      scene: scene(["engine", "users", "orders", "policies"], ringsToLabels()),
    },
    { id: "four-labels", chapterId: "labels", scene: scene(LABELS, fourLabels()) },
    { id: "one-rule", chapterId: "labels", scene: scene(ALL, oneRule()) },
    { id: "ask-decide-enforce", chapterId: "decision", scene: scene(ALL, askDecideEnforce()) },
    {
      id: "where-labels-come-from",
      chapterId: "decision",
      scene: scene(LABELS, whereLabelsComeFrom()),
    },
    { id: "limits-and-clock", chapterId: "decision", scene: scene(ALL, limitsAndClock()) },
    { id: "refuse-unless-yes", chapterId: "living", scene: scene(RULES, refuseUnlessYes()) },
    { id: "per-row", chapterId: "living", scene: scene(ALL, perRow()) },
  ],
  scenarios: [
    {
      id: "browser-label",
      branchesFromStepId: "where-labels-come-from",
      steps: [
        {
          id: "shop-in-request",
          scene: scene(["kai", "api", "engine", "orders"], shopInRequest()),
        },
      ],
    },
    {
      id: "old-badge",
      branchesFromStepId: "limits-and-clock",
      steps: [
        {
          id: "moved-not-on-paper",
          scene: scene(["kai", "api", "engine", "users"], movedNotOnPaper()),
        },
      ],
    },
  ],
};
