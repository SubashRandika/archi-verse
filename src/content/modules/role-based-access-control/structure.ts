import type { Beat, FlowKind, SceneLayout } from "@/lib/scene-spec";
import { badge, send, status, wait, work } from "../beats";
import type { LearningModule } from "../types";

/**
 * Role-Based Access Control (RBAC), key rings: scene layout, steps and scenarios.
 * Source of truth for the content: docs/modules/role-based-access-control.md (approved
 * 2026-12-09). The text lives in ./text (server only). Playback compresses time.
 *
 * Two staff browsers on the left, the shop's API in the middle, and two lanes to its right: the
 * Users DB above ("who has which role") and the Role book below ("what each role may do"). Every
 * permission check visibly asks both. Badges stay under about 24 characters.
 */

const layout: SceneLayout = {
  components: [
    { id: "kai", kind: "client", label: "Kai’s browser", role: "Helper", position: [-2, 0, 9] },
    { id: "mia", kind: "client", label: "Mia’s browser", role: "Manager", position: [-9, 0, 2] },
    { id: "api", kind: "service", label: "Shop API", role: "Service", position: [-0.5, 0, 0.5] },
    {
      id: "users",
      kind: "database",
      label: "Users DB",
      role: "Who has which role",
      position: [1, 0, -8],
    },
    {
      id: "roles",
      kind: "document",
      label: "Role book",
      role: "What each role may do",
      position: [8, 0, -1],
    },
  ],
  connections: [
    { id: "kai-api", from: "kai", to: "api" },
    { id: "mia-api", from: "mia", to: "api" },
    { id: "api-users", from: "api", to: "users" },
    { id: "api-roles", from: "api", to: "roles" },
  ],
};

/** Travel time over one wire (compressed). */
const HOP = 0.45;

/** A message over one wire; `back` against the wire's direction. */
const hop = (connection: string, message: string, flow: FlowKind, back = false) =>
  send(connection, flow, { message, duration: HOP, back });

/** The API asks the Users DB for someone's roles; `shown` is the Users DB's new badge, if any. */
const rolesOf = (question: string, answer: string, shown?: string): Beat[] => [
  hop("api-users", question, "request"),
  work("users", 0.3),
  ...(shown ? [status("users", "info", badge(shown))] : []),
  hop("api-users", answer, "response", true),
];

/** The API asks the Role book whether a key is on those roles. */
const keyOn = (question: string, answer: "yes" | "no", shown?: string): Beat[] => [
  hop("api-roles", question, "request"),
  work("roles", 0.3),
  ...(shown ? [status("roles", "info", badge(shown))] : []),
  hop("api-roles", answer, "response", true),
];

/** Kai asks for something, and is refused with a 403. */
const kaiIsRefused = (shown: string): Beat[] => [
  hop("kai-api", "forbidden", "response", true),
  status("kai", "warning", badge(shown)),
  wait(1.6),
];

/** Mia gives Kai a role: the Users DB stores it. */
const miaGives = (request: string, stored: string, shown: string): Beat[] => [
  hop("mia-api", request, "request"),
  hop("api-users", stored, "request"),
  work("users", 0.3),
  status("users", "info", badge(shown)),
  hop("api-users", "saved", "response", true),
  hop("mia-api", "saved", "response", true),
];

// ----- Chapter 1: Jobs, not people -------------------------------------------------------------------

function keyForEveryone(): Beat[] {
  return [
    hop("mia-api", "give-keys", "request"),
    hop("api-users", "save-keys", "request"),
    work("users", 0.3),
    status("users", "info", badge("kai-3-keys")),
    hop("api-users", "saved", "response", true),
    hop("mia-api", "saved", "response", true),
    wait(1),
    // Refunds are new: twenty lists to change.
    work("users", 0.8, { tone: "warning" }),
    status("users", "warning", badge("twenty-lists")),
    wait(1.6),
    hop("kai-api", "create-refund", "request"),
    hop("api-users", "keys-of-kai", "request"),
    hop("api-users", "kai-keys", "response", true),
    ...kaiIsRefused("missed"),
  ];
}

function ringForEveryJob(): Beat[] {
  return [
    work("roles", 0.5),
    status("roles", "info", badge("helper-3-keys")),
    wait(1),
    ...miaGives("give-helper", "save-helper", "kai-helper"),
    wait(0.8),
    hop("kai-api", "create-refund", "request"),
    ...rolesOf("roles-of-kai", "kai-roles"),
    ...keyOn("may-refund", "yes", "helper-refund-yes"),
    hop("kai-api", "refund-made", "response", true),
    status("kai", "info", badge("refund-created")),
    wait(1.4),
    // A new key, added once.
    work("roles", 0.6),
    status("roles", "info", badge("helper-plus-one")),
    wait(1.4),
  ];
}

function askAboutTheKey(): Beat[] {
  return [
    status("api", "info", badge("is-manager")),
    wait(1),
    ...miaGives("give-pricing", "save-pricing", "kai-helper-pricing"),
    wait(0.6),
    hop("kai-api", "set-price", "request"),
    ...rolesOf("roles-of-kai", "kai-roles-2"),
    work("api", 0.3, { tone: "warning" }),
    ...kaiIsRefused("not-a-manager"),
    // The code asks for the key instead.
    work("api", 0.6),
    status("api", "info", badge("asks-price-key")),
    status("kai", null),
    wait(0.8),
    hop("kai-api", "set-price", "request"),
    ...rolesOf("roles-of-kai", "kai-roles-2"),
    ...keyOn("may-price", "yes", "pricing-yes"),
    hop("kai-api", "price-set", "response", true),
    status("kai", "info", badge("price-changed")),
    wait(1.6),
  ];
}

// ----- Chapter 2: Roles in the app -------------------------------------------------------------------

function ringsInsideRings(): Beat[] {
  return [
    work("roles", 0.5),
    status("roles", "info", badge("manager-helper-2")),
    wait(1.2),
    hop("mia-api", "cancel-2041", "request"),
    ...rolesOf("roles-of-mia", "mia-roles"),
    ...keyOn("may-cancel", "yes", "via-helper"),
    hop("mia-api", "cancelled", "response", true),
    status("mia", "info", badge("cancelled-2041")),
    wait(1.2),
    // Kai's two rings add up.
    work("users", 0.4),
    status("users", "info", badge("kai-helper-pricing")),
    wait(1.6),
  ];
}

function showOnly(): Beat[] {
  return [
    hop("kai-api", "get-keys", "request"),
    ...rolesOf("roles-of-kai", "kai-roles-2"),
    hop("api-roles", "keys-of-roles", "request"),
    work("roles", 0.3),
    hop("api-roles", "key-list", "response", true),
    hop("kai-api", "key-list", "response", true),
    work("kai", 0.4),
    status("kai", "info", badge("menu-4-of-6")),
    wait(1.6),
    // The API checks anyway.
    hop("kai-api", "create-refund", "request"),
    ...rolesOf("roles-of-kai", "kai-roles-2"),
    ...keyOn("may-refund", "yes"),
    status("api", "info", badge("check-refund")),
    wait(0.6),
    hop("kai-api", "refund-made", "response", true),
    status("kai", "info", badge("refund-created")),
    wait(1.6),
  ];
}

function twoPeople(): Beat[] {
  return [
    hop("mia-api", "give-cashier", "request"),
    status("mia", "info", badge("plus-cashier")),
    hop("api-roles", "may-both", "request"),
    work("roles", 0.4),
    status("roles", "info", badge("helper-cashier-no")),
    hop("api-roles", "no", "response", true),
    hop("mia-api", "refused-together", "response", true),
    status("mia", "warning", badge("not-together")),
    wait(1.8),
    // Kai creates the refund; the cashier pays it.
    hop("kai-api", "create-refund", "request"),
    ...rolesOf("roles-of-kai", "kai-roles"),
    ...keyOn("may-refund", "yes"),
    hop("kai-api", "refund-made", "response", true),
    status("kai", "info", badge("refund-2041-made")),
    work("api", 0.3),
    status("api", "info", badge("waits-cashier")),
    wait(1.8),
  ];
}

// ----- Chapter 3: Where roles stop -------------------------------------------------------------------

function tooManyRings(): Beat[] {
  return [
    work("roles", 0.8, { tone: "warning" }),
    status("roles", "warning", badge("roles-36")),
    wait(1),
    hop("api-users", "roles-of-kai", "request"),
    work("users", 0.3, { tone: "warning" }),
    status("users", "warning", badge("kai-5-roles")),
    hop("api-users", "kai-roles-5", "response", true),
    wait(2),
    // Back to three jobs, and the shop as a property.
    work("roles", 0.6),
    status("roles", "info", badge("roles-3")),
    work("users", 0.6),
    status("users", "info", badge("kai-helper-colombo")),
    wait(1.8),
  ];
}

function onlyYourShop(): Beat[] {
  return [
    hop("kai-api", "refund-2041", "request"),
    ...rolesOf("roles-of-kai", "kai-roles-shop"),
    ...keyOn("may-refund", "yes"),
    work("api", 0.3),
    status("api", "info", badge("colombo-ok")),
    hop("kai-api", "refund-made", "response", true),
    status("kai", "info", badge("refund-created")),
    wait(1.4),
    // An order from Kandy.
    status("kai", null),
    hop("kai-api", "refund-3017", "request"),
    ...rolesOf("roles-of-kai", "kai-roles-shop"),
    ...keyOn("may-refund", "yes"),
    work("api", 0.3, { tone: "warning" }),
    status("api", "warning", badge("kandy-no")),
    ...kaiIsRefused("not-your-shop"),
  ];
}

// ----- Scenarios -------------------------------------------------------------------------------

function newDoorNoLock(): Beat[] {
  return [
    status("api", "warning", badge("signed-in-fine")),
    wait(1),
    hop("kai-api", "pay-2041", "error"),
    work("api", 0.4, { tone: "error" }),
    status("api", "error", badge("paid-unchecked")),
    hop("kai-api", "paid", "error", true),
    wait(2),
    // Every route must name its key.
    work("api", 0.6),
    status("api", "info", badge("no-key-refused")),
    wait(1),
    hop("kai-api", "pay-2041", "request"),
    ...rolesOf("roles-of-kai", "kai-roles"),
    ...keyOn("may-pay", "no", "helper-no-pay"),
    ...kaiIsRefused("not-allowed"),
  ];
}

function boardOnTheWall(): Beat[] {
  return [
    ...miaGives("move-kai", "save-warehouse", "kai-warehouse"),
    status("kai", "info", badge("menu-still-refund")),
    wait(1.2),
    hop("kai-api", "create-refund", "request"),
    ...rolesOf("roles-of-kai", "kai-roles-warehouse"),
    ...keyOn("may-refund", "no", "warehouse-no-refund"),
    ...kaiIsRefused("not-allowed"),
    // The page fetches the keys again.
    hop("kai-api", "get-keys", "request"),
    ...rolesOf("roles-of-kai", "kai-roles-warehouse"),
    hop("api-roles", "keys-of-roles", "request"),
    hop("api-roles", "key-list-warehouse", "response", true),
    hop("kai-api", "key-list-warehouse", "response", true),
    work("kai", 0.4),
    status("kai", "info", badge("menu-updated")),
    wait(1.6),
  ];
}

// ----- The module ----------------------------------------------------------------------------

const ALL = layout.components.map((c) => c.id);

/** The same camera in every step: all five parts. */
const scene = (focus: string[], beats: Beat[]) => ({ focus, frame: ALL, beats });

const KAI = ["kai", "api", "users", "roles"];
const MIA = ["mia", "api", "users", "roles"];

export const roleBasedAccessControlModule: LearningModule = {
  id: "role-based-access-control",
  layout,
  chapters: [{ id: "jobs" }, { id: "app" }, { id: "stop" }],
  steps: [
    {
      id: "key-for-everyone",
      chapterId: "jobs",
      scene: scene(["mia", "kai", "api", "users"], keyForEveryone()),
    },
    { id: "ring-for-every-job", chapterId: "jobs", scene: scene(ALL, ringForEveryJob()) },
    { id: "ask-about-the-key", chapterId: "jobs", scene: scene(ALL, askAboutTheKey()) },
    { id: "rings-inside-rings", chapterId: "app", scene: scene(MIA, ringsInsideRings()) },
    { id: "show-only", chapterId: "app", scene: scene(KAI, showOnly()) },
    { id: "two-people", chapterId: "app", scene: scene(ALL, twoPeople()) },
    {
      id: "too-many-rings",
      chapterId: "stop",
      scene: scene(["api", "users", "roles"], tooManyRings()),
    },
    { id: "only-your-shop", chapterId: "stop", scene: scene(KAI, onlyYourShop()) },
  ],
  scenarios: [
    {
      id: "back-door",
      branchesFromStepId: "ask-about-the-key",
      steps: [{ id: "new-door-no-lock", scene: scene(KAI, newDoorNoLock()) }],
    },
    {
      id: "old-menu",
      branchesFromStepId: "show-only",
      steps: [{ id: "board-on-the-wall", scene: scene(ALL, boardOnTheWall()) }],
    },
  ],
};
