import type { Beat, SceneLayout } from "@/lib/scene-spec";
import { badge, send, signal, status, wait, work } from "../beats";
import type { LearningModule } from "../types";

/**
 * JWT, a token that carries its own proof: scene layout, steps and scenarios.
 * Source of truth for the content: docs/modules/jwt.md (approved 2026-12-07).
 * The text lives in ./text (server only). Playback compresses time.
 *
 * Price Tracker (left), Shop Accounts (back) and the Orders API (right) pass a token around. The
 * three documents in front are that token opened up: header, payload and signature, joined by
 * wires that stand for the dots. The attacker, front left, is wired only in the scenarios.
 */

const layout: SceneLayout = {
  components: [
    {
      id: "tracker",
      kind: "service",
      label: "Price Tracker server",
      role: "OAuth client",
      position: [-9, 0, 1],
    },
    {
      id: "accounts",
      kind: "identity",
      label: "Shop Accounts",
      role: "Issuer",
      position: [-7, 0, -7],
    },
    {
      id: "api",
      kind: "service",
      label: "Orders API",
      role: "Resource server",
      position: [1, 0, -9],
    },
    {
      id: "header",
      kind: "document",
      label: "Header",
      role: "Part 1 of the token",
      position: [2, 0, 7],
      labelPlacement: "below",
    },
    {
      id: "payload",
      kind: "document",
      label: "Payload",
      role: "Part 2 of the token",
      position: [6.5, 0, 2.5],
      labelPlacement: "below",
    },
    {
      id: "signature",
      kind: "document",
      label: "Signature",
      role: "Part 3 of the token",
      position: [11, 0, -2],
      labelPlacement: "below",
    },
    {
      id: "attacker",
      kind: "service",
      label: "Attacker",
      role: "Attacker",
      position: [-4.5, 0, 7.5],
      labelPlacement: "below",
    },
  ],
  connections: [
    { id: "tracker-accounts", from: "tracker", to: "accounts" },
    { id: "tracker-api", from: "tracker", to: "api" },
    // The dots that join the token's three parts.
    { id: "header-payload", from: "header", to: "payload" },
    { id: "payload-signature", from: "payload", to: "signature" },
    // Asking about a token, or fetching the public keys.
    { id: "api-accounts", from: "api", to: "accounts", hidden: true },
    // Scenarios only.
    { id: "attacker-api", from: "attacker", to: "api", hidden: true },
  ],
};

/** Travel times, one way (compressed). */
const T = { accounts: 0.6, api: 0.7, keys: 0.6, attacker: 0.8 } as const;

const ask = (connection: string, message: string, duration: number) =>
  send(connection, "request", { message, duration });
const answer = (connection: string, message: string, duration: number) =>
  send(connection, "response", { message, duration, back: true });
const refuse = (connection: string, message: string, duration: number) =>
  send(connection, "error", { message, duration, back: true });

/** The Orders API fetches Shop Accounts' public keys. */
const fetchKeys = (keys: string): Beat[] => [
  ask("api-accounts", "jwks-request", T.keys),
  work("accounts", 0.3),
  answer("api-accounts", keys, T.keys),
];

// ----- Chapter 1: What's inside ------------------------------------------------------------------

function askOrRead(): Beat[] {
  return [
    // An opaque token: the API has to ask what it means.
    ask("tracker-api", "opaque-call", T.api),
    work("api", 0.3, { tone: "warning" }),
    status("api", "warning", badge("opaque")),
    wait(0.6),
    ask("api-accounts", "introspect", T.keys),
    work("accounts", 0.4),
    answer("api-accounts", "introspect-200", T.keys),
    status("api", "warning", badge("asks")),
    answer("tracker-api", "orders-200", T.api),
    wait(0.8),
    // A JWT: the API checks it by itself.
    status("api", null),
    ask("tracker-api", "jwt-call", T.api),
    work("api", 0.5),
    status("api", "info", badge("checked-here")),
    answer("tracker-api", "orders-200", T.api),
    wait(1.2),
  ];
}

function threeParts(): Beat[] {
  return [
    answer("tracker-accounts", "token-issued", T.accounts),
    work("tracker", 0.3),
    work("header", 0.4),
    status("header", "info", badge("header")),
    wait(0.5),
    signal("header-payload", 0.4),
    work("payload", 0.4),
    status("payload", "info", badge("payload")),
    wait(0.5),
    signal("payload-signature", 0.4),
    work("signature", 0.4),
    status("signature", "info", badge("signature")),
    wait(1.4),
  ];
}

function readable(): Beat[] {
  return [
    work("header", 0.5, { tone: "warning" }),
    status("header", "warning", badge("readable")),
    wait(0.5),
    work("payload", 0.5, { tone: "warning" }),
    status("payload", "warning", badge("readable")),
    wait(0.8),
    work("signature", 0.5),
    status("signature", "info", badge("proves")),
    wait(1.4),
  ];
}

// ----- Chapter 2: Trusting it ----------------------------------------------------------------------

function signing(): Beat[] {
  return [
    work("header", 0.4),
    signal("header-payload", 0.4),
    work("payload", 0.4),
    status("accounts", "info", badge("private-key")),
    work("accounts", 0.8),
    signal("payload-signature", 0.4),
    work("signature", 0.5),
    status("signature", "info", badge("signed")),
    wait(0.8),
    answer("tracker-accounts", "token-issued", T.accounts),
    work("tracker", 0.3),
    wait(1.2),
  ];
}

function checkSignature(): Beat[] {
  return [
    ...fetchKeys("jwks-response"),
    status("api", "info", badge("keys-cached")),
    wait(0.6),
    ask("tracker-api", "jwt-call", T.api),
    work("header", 0.3),
    work("signature", 0.3),
    work("api", 0.4),
    status("api", "info", badge("sig-ok")),
    wait(1.2),
    // The same token with one word of its payload changed.
    work("payload", 0.4, { tone: "error" }),
    status("payload", "error", badge("edited")),
    wait(0.6),
    ask("tracker-api", "edited-call", T.api),
    work("api", 0.4, { tone: "error" }),
    status("signature", "error", badge("mismatch")),
    status("api", "error", badge("refused")),
    refuse("tracker-api", "401-invalid", T.api),
    wait(1.4),
  ];
}

function checkClaims(): Beat[] {
  const check = (part: string, id: string): Beat[] => [
    work(part, 0.4),
    status("api", "info", badge(id)),
    wait(1.1),
  ];
  return [
    ask("tracker-api", "jwt-call", T.api),
    work("api", 0.3),
    ...check("header", "typ"),
    ...check("payload", "iss-aud"),
    ...check("payload", "exp"),
    ...check("payload", "scope"),
    answer("tracker-api", "orders-200", T.api),
    wait(1),
  ];
}

// ----- Chapter 3: Living with it -------------------------------------------------------------------

function changingKeys(): Beat[] {
  return [
    work("accounts", 0.5),
    status("accounts", "info", badge("two-keys")),
    wait(0.5),
    answer("tracker-accounts", "token-new-key", T.accounts),
    status("header", "info", badge("new-kid")),
    ask("tracker-api", "new-key-call", T.api),
    work("api", 0.3, { tone: "warning" }),
    status("api", "warning", badge("unknown-kid")),
    wait(0.4),
    ...fetchKeys("jwks-two"),
    status("api", "info", badge("refreshed")),
    answer("tracker-api", "orders-200", T.api),
    wait(0.8),
    // A token signed with the old key, still in its ten minutes.
    status("header", "info", badge("old-kid")),
    ask("tracker-api", "jwt-call", T.api),
    work("api", 0.4),
    status("api", "info", badge("old-ok")),
    answer("tracker-api", "orders-200", T.api),
    wait(1.2),
  ];
}

function noTakingBack(): Beat[] {
  return [
    work("accounts", 0.4),
    status("accounts", "info", badge("signed-out")),
    wait(0.8),
    ask("tracker-api", "jwt-call", T.api),
    work("api", 0.4, { tone: "warning" }),
    status("api", "warning", badge("still-valid")),
    answer("tracker-api", "orders-200", T.api),
    wait(1),
    ask("tracker-api", "jwt-call", T.api),
    work("api", 0.4),
    status("api", "info", badge("expired")),
    refuse("tracker-api", "401-expired", T.api),
    wait(1),
    // The remedy: a short list of tokens to refuse early.
    work("api", 0.4),
    status("api", "info", badge("denylist")),
    wait(1.4),
  ];
}

// ----- Scenarios -------------------------------------------------------------------------------

function checksItself(): Beat[] {
  return [
    work("attacker", 0.4, { tone: "error" }),
    status("header", "error", badge("alg-none")),
    wait(0.6),
    status("payload", "error", badge("forged-claims")),
    wait(0.6),
    status("signature", "error", badge("empty")),
    wait(0.6),
    ask("attacker-api", "none-call", T.attacker),
    work("api", 0.5, { tone: "error" }),
    status("api", "error", badge("no-check")),
    refuse("attacker-api", "cancelled-200", T.attacker),
    wait(1.4),
  ];
}

function crackedAtHome(): Beat[] {
  return [
    // Guessing happens on the attacker's own machine: no packets, nothing in anyone's logs.
    work("attacker", 0.4, { tone: "warning" }),
    wait(0.2),
    work("attacker", 0.4, { tone: "warning" }),
    wait(0.2),
    work("attacker", 0.4, { tone: "error" }),
    status("attacker", "error", badge("cracked")),
    wait(0.8),
    status("payload", "error", badge("as-ana")),
    wait(0.4),
    status("signature", "error", badge("sig-forged")),
    wait(0.6),
    ask("attacker-api", "forged-call", T.attacker),
    work("api", 0.5),
    status("api", "error", badge("cant-tell")),
    refuse("attacker-api", "orders-200", T.attacker),
    wait(1.4),
  ];
}

// ----- The module ----------------------------------------------------------------------------

/** The whole scene: steps that light only a few parts still keep the same camera. */
const ALL = layout.components.map((component) => component.id);

const scene = (focus: string[], beats: Beat[]) => ({ focus, frame: ALL, beats });

const SERVERS = ["tracker", "accounts", "api"];
const TOKEN = ["header", "payload", "signature"];

export const jwtModule: LearningModule = {
  id: "jwt",
  layout,
  chapters: [{ id: "inside" }, { id: "trust" }, { id: "living" }],
  steps: [
    { id: "ask-or-read", chapterId: "inside", scene: scene(SERVERS, askOrRead()) },
    {
      id: "three-parts",
      chapterId: "inside",
      scene: scene(["tracker", "accounts", ...TOKEN], threeParts()),
    },
    { id: "readable", chapterId: "inside", scene: scene(TOKEN, readable()) },
    {
      id: "signing",
      chapterId: "trust",
      scene: scene(["accounts", "tracker", ...TOKEN], signing()),
    },
    {
      id: "check-signature",
      chapterId: "trust",
      scene: scene([...SERVERS, ...TOKEN], checkSignature()),
    },
    {
      id: "check-claims",
      chapterId: "trust",
      scene: scene(["tracker", "api", "header", "payload"], checkClaims()),
    },
    {
      id: "changing-keys",
      chapterId: "living",
      scene: scene([...SERVERS, "header"], changingKeys()),
    },
    { id: "no-taking-back", chapterId: "living", scene: scene(SERVERS, noTakingBack()) },
  ],
  scenarios: [
    {
      id: "alg-none",
      branchesFromStepId: "check-signature",
      steps: [{ id: "checks-itself", scene: scene(["attacker", "api", ...TOKEN], checksItself()) }],
    },
    {
      id: "guessable-secret",
      branchesFromStepId: "signing",
      steps: [
        {
          id: "cracked-at-home",
          scene: scene(["attacker", "api", "payload", "signature"], crackedAtHome()),
        },
      ],
    },
  ],
};
