import type { Beat, FlowKind, SceneLayout } from "@/lib/scene-spec";
import { badge, send, status, wait, work } from "../beats";
import type { LearningModule } from "../types";

/**
 * Multi-Factor Authentication (MFA), the treehouse club: scene layout, steps and scenarios.
 * Source of truth for the content: docs/modules/multi-factor-authentication.md (approved
 * 2026-12-09). The text lives in ./text (server only). Playback compresses time.
 *
 * Kai's browser on the left with his phone below; Staff Login on the right with the Factor store
 * behind it. The Stranger's browser (above Staff Login) and the Look-alike site (between Kai and
 * Staff Login) are drawn only while a step uses their wires. Badges stay under about 24 characters.
 */

const layout: SceneLayout = {
  components: [
    { id: "kai", kind: "client", label: "Kai’s browser", role: "Staff", position: [-6, 0, 6] },
    {
      id: "phone",
      kind: "mobile",
      label: "Kai’s phone",
      role: "Second factor",
      labelPlacement: "below",
      position: [-0.5, 0, 9.5],
    },
    {
      id: "idp",
      kind: "identity",
      label: "Staff Login",
      labelPlacement: "below",
      role: "Verifier",
      position: [3, 0, -3],
    },
    {
      id: "store",
      kind: "database",
      label: "Factor store",
      role: "Secrets and keys",
      position: [3, 0, -11],
    },
    {
      id: "stranger",
      kind: "client",
      label: "Stranger’s browser",
      role: "Has Kai’s password",
      position: [-4, 0, -12],
    },
    {
      id: "fake",
      kind: "service",
      label: "Look-alike site",
      role: "Fake Staff Login",
      position: [-5.5, 0, -3.5],
    },
  ],
  connections: [
    { id: "kai-idp", from: "kai", to: "idp" },
    { id: "kai-phone", from: "kai", to: "phone" },
    { id: "phone-idp", from: "phone", to: "idp" },
    { id: "idp-store", from: "idp", to: "store" },
    { id: "stranger-idp", from: "stranger", to: "idp", hidden: true },
    { id: "kai-fake", from: "kai", to: "fake", hidden: true },
    { id: "fake-idp", from: "fake", to: "idp", hidden: true },
  ],
};

/** Travel time over one wire (compressed). */
const HOP = 0.45;

/** A message over one wire; `back` against the wire's direction. */
const hop = (connection: string, message: string, flow: FlowKind, back = false) =>
  send(connection, flow, { message, duration: HOP, back });

/** Staff Login looks something up in the Factor store; `shown` is the store's new badge. */
const lookUp = (question: string, answer: string, shown?: string): Beat[] => [
  hop("idp-store", question, "request"),
  work("store", 0.3),
  ...(shown ? [status("store", "info", badge(shown))] : []),
  hop("idp-store", answer, "response", true),
];

/** Kai types his password, and Staff Login asks for the second step. */
const passwordFirst = (): Beat[] => [
  hop("kai-idp", "sign-in-pw", "request"),
  work("idp", 0.3),
  hop("kai-idp", "second-factor-page", "response", true),
];

/** Kai is let in. */
const kaiIn = (shown = "signed-in"): Beat[] => [
  hop("kai-idp", "welcome", "response", true),
  status("kai", "info", badge(shown)),
  wait(1.6),
];

// ----- Chapter 1: Why one proof isn't enough -------------------------------------------------------

function passwordAnyoneCanCopy(): Beat[] {
  return [
    status("stranger", "warning", badge("leaked")),
    wait(1),
    hop("kai-idp", "sign-in-pw", "request"),
    work("idp", 0.3),
    hop("kai-idp", "welcome", "response", true),
    status("kai", "info", badge("signed-in")),
    wait(0.8),
    // The stranger uses the same password.
    hop("stranger-idp", "sign-in-pw", "request"),
    work("idp", 0.4, { tone: "warning" }),
    status("idp", "warning", badge("password-but-who")),
    wait(0.6),
    hop("stranger-idp", "welcome", "error", true),
    status("stranger", "error", badge("signed-in-as-kai")),
    wait(1.8),
  ];
}

function threeKinds(): Beat[] {
  return [
    status("kai", "info", badge("know-password")),
    wait(1),
    status("phone", "info", badge("have-phone")),
    wait(1.2),
    work("phone", 0.4),
    status("phone", "info", badge("are-unlocks")),
    wait(1),
    ...passwordFirst(),
    work("idp", 0.4),
    status("idp", "info", badge("two-kinds")),
    wait(1.8),
  ];
}

// ----- Chapter 2: Second factors --------------------------------------------------------------------

function codesFromPhone(): Beat[] {
  return [
    // Setup: a shared secret, once.
    work("idp", 0.3),
    hop("idp-store", "save-secret", "request"),
    work("store", 0.3),
    status("store", "info", badge("code-secret")),
    hop("idp-store", "saved", "response", true),
    hop("kai-idp", "qr", "response", true),
    hop("kai-phone", "qr-scan", "request"),
    work("phone", 0.3),
    status("phone", "info", badge("secret-saved")),
    wait(1),
    // Next day: password, then the code.
    status("store", null),
    ...passwordFirst(),
    work("phone", 0.4),
    status("phone", "info", badge("code-287")),
    hop("kai-phone", "code-read", "response", true),
    hop("kai-idp", "send-code", "request"),
    ...lookUp("get-secret", "secret"),
    work("idp", 0.4),
    status("idp", "info", badge("same-code")),
    ...kaiIn(),
  ];
}

function approveOnPhone(): Beat[] {
  return [
    ...passwordFirst(),
    hop("phone-idp", "push-request", "request", true),
    hop("kai-idp", "number-page", "response", true),
    status("kai", "info", badge("number-shown")),
    work("phone", 0.3),
    status("phone", "info", badge("type-number")),
    wait(1),
    status("phone", "info", badge("typed-47")),
    hop("phone-idp", "number-typed", "request"),
    work("idp", 0.4),
    status("idp", "info", badge("number-matches")),
    ...kaiIn(),
  ];
}

function passkeys(): Beat[] {
  return [
    // Setup: the phone keeps the private key; the store keeps the public key.
    hop("kai-phone", "create-passkey", "request"),
    work("phone", 0.4),
    hop("kai-phone", "new-public-key", "response", true),
    hop("kai-idp", "register-key", "request"),
    hop("idp-store", "save-public-key", "request"),
    work("store", 0.3),
    status("store", "info", badge("public-key-only")),
    hop("idp-store", "saved", "response", true),
    wait(0.8),
    // Sign-in: a challenge, signed on the phone.
    hop("kai-idp", "start-passkey", "request"),
    hop("kai-idp", "challenge", "response", true),
    hop("kai-phone", "to-phone", "request"),
    work("phone", 0.5),
    status("phone", "info", badge("fingerprint-sign")),
    hop("kai-phone", "signed", "response", true),
    hop("kai-idp", "assertion", "request"),
    ...lookUp("get-public-key", "public-key"),
    work("idp", 0.4),
    status("idp", "info", badge("sig-origin")),
    ...kaiIn("signed-in-no-code"),
  ];
}

// ----- Chapter 3: Living with MFA -------------------------------------------------------------------

function whenToAsk(): Beat[] {
  return [
    hop("kai-idp", "browse", "request"),
    hop("kai-idp", "page", "response", true),
    status("kai", "info", badge("no-prompt")),
    wait(1.2),
    // A sensitive action: a fresh proof.
    hop("kai-idp", "step-up", "request"),
    work("idp", 0.4),
    status("idp", "info", badge("step-up")),
    hop("kai-idp", "challenge", "response", true),
    hop("kai-phone", "to-phone", "request"),
    work("phone", 0.4),
    status("phone", "info", badge("fingerprint-ok")),
    hop("kai-phone", "signed", "response", true),
    hop("kai-idp", "assertion", "request"),
    work("idp", 0.4),
    status("idp", "info", badge("fresh-proof")),
    hop("kai-idp", "welcome", "response", true),
    wait(1.6),
  ];
}

function lostPhone(): Beat[] {
  return [
    work("phone", 0.5, { tone: "warning" }),
    status("phone", "warning", badge("lost-phone")),
    wait(1),
    hop("kai-idp", "sign-in-pw", "request"),
    hop("kai-idp", "second-factor-page", "response", true),
    hop("kai-idp", "recovery-code", "request"),
    ...lookUp("check-recovery", "recovery-match", "code-crossed"),
    status("kai", "info", badge("recovery-ok")),
    wait(1),
    hop("idp-store", "remove-key", "request"),
    work("store", 0.3),
    status("store", "info", badge("old-key-removed")),
    hop("idp-store", "saved", "response", true),
    wait(0.6),
    // A new phone, a new passkey.
    hop("kai-phone", "create-passkey", "request"),
    work("phone", 0.4),
    status("phone", "info", badge("new-passkey")),
    hop("kai-phone", "new-public-key", "response", true),
    hop("kai-idp", "register-key", "request"),
    hop("kai-idp", "factor-email", "response", true),
    status("kai", "info", badge("email-new-factor")),
    wait(1.8),
  ];
}

function signInScreen(): Beat[] {
  return [
    hop("kai-idp", "open-sign-in", "request"),
    hop("kai-idp", "autofill-page", "response", true),
    status("kai", "info", badge("passkey-autofill")),
    wait(1.4),
    // On a borrowed laptop: a code, typed wrong several times.
    ...passwordFirst(),
    hop("kai-idp", "send-wrong-code", "request"),
    hop("kai-idp", "wrong-code", "response", true),
    hop("kai-idp", "send-wrong-code", "request"),
    work("idp", 0.4, { tone: "warning" }),
    status("idp", "warning", badge("five-wrong")),
    hop("kai-idp", "wait-a-minute", "response", true),
    wait(1.4),
    hop("kai-phone", "code-read", "response", true),
    hop("kai-idp", "send-code", "request"),
    work("idp", 0.3),
    status("idp", null),
    ...kaiIn(),
  ];
}

// ----- Scenarios -------------------------------------------------------------------------------

function theRelay(): Beat[] {
  return [
    hop("kai-fake", "open-fake", "request"),
    hop("kai-fake", "fake-page", "response", true),
    status("fake", "warning", badge("looks-like")),
    wait(1),
    hop("kai-fake", "typed-to-fake", "request"),
    work("fake", 0.3),
    status("fake", "warning", badge("passes-on")),
    hop("fake-idp", "relayed", "request"),
    work("idp", 0.4),
    status("idp", "info", badge("password-code-ok")),
    hop("fake-idp", "real-session", "error", true),
    work("fake", 0.4, { tone: "error" }),
    status("fake", "error", badge("session-stolen")),
    wait(2),
    // With a passkey, there's nothing to pass on.
    status("idp", null),
    hop("kai-fake", "open-fake", "request"),
    hop("kai-fake", "fake-passkey-ask", "response", true),
    hop("kai-phone", "passkey-for-fake", "request"),
    work("phone", 0.4),
    hop("kai-phone", "no-passkey", "response", true),
    status("kai", "info", badge("no-passkey-here")),
    work("fake", 0.4, { tone: "warning" }),
    status("fake", "warning", badge("nothing-to-relay")),
    wait(1.8),
  ];
}

function buzzAtNight(): Beat[] {
  const prompts: Beat[] = [];
  for (let n = 1; n <= 6; n += 1) {
    prompts.push(
      hop("phone-idp", "push-plain", "request", true),
      status("phone", "warning", badge("approve-count", n)),
      wait(0.3),
    );
  }
  return [
    status("stranger", "warning", badge("leaked")),
    wait(0.8),
    hop("stranger-idp", "sign-in-pw", "request"),
    work("idp", 0.3),
    ...prompts,
    hop("phone-idp", "approved", "error"),
    work("idp", 0.3, { tone: "error" }),
    hop("stranger-idp", "welcome", "error", true),
    status("stranger", "error", badge("signed-in-as-kai")),
    wait(2),
    // With number matching, and a way to say "not me".
    status("stranger", "warning", badge("leaked")),
    hop("stranger-idp", "sign-in-pw", "request"),
    hop("phone-idp", "push-request", "request", true),
    work("phone", 0.4),
    status("phone", "info", badge("type-number")),
    wait(1),
    status("phone", "info", badge("wasnt-me")),
    hop("phone-idp", "report", "request"),
    work("idp", 0.5, { tone: "warning" }),
    status("idp", "warning", badge("prompts-stopped")),
    hop("stranger-idp", "locked", "response", true),
    wait(1.8),
  ];
}

// ----- The module ----------------------------------------------------------------------------

const MAIN = ["kai", "phone", "idp", "store"];
const ALL = layout.components.map((c) => c.id);

/** The same camera in every step: all six parts. The outsiders' wires appear only while used. */
const scene = (focus: string[], beats: Beat[]) => ({ focus, frame: ALL, beats });

export const multiFactorAuthenticationModule: LearningModule = {
  id: "multi-factor-authentication",
  layout,
  chapters: [{ id: "why" }, { id: "factors" }, { id: "living" }],
  steps: [
    {
      id: "password-anyone-can-copy",
      chapterId: "why",
      scene: scene(["kai", "idp", "stranger"], passwordAnyoneCanCopy()),
    },
    { id: "three-kinds", chapterId: "why", scene: scene(["kai", "phone", "idp"], threeKinds()) },
    { id: "codes-from-phone", chapterId: "factors", scene: scene(MAIN, codesFromPhone()) },
    {
      id: "approve-on-phone",
      chapterId: "factors",
      scene: scene(["kai", "phone", "idp"], approveOnPhone()),
    },
    { id: "passkeys", chapterId: "factors", scene: scene(MAIN, passkeys()) },
    {
      id: "when-to-ask",
      chapterId: "living",
      scene: scene(["kai", "phone", "idp"], whenToAsk()),
    },
    { id: "lost-phone", chapterId: "living", scene: scene(MAIN, lostPhone()) },
    {
      id: "sign-in-screen",
      chapterId: "living",
      scene: scene(["kai", "phone", "idp"], signInScreen()),
    },
  ],
  scenarios: [
    {
      id: "look-alike",
      branchesFromStepId: "codes-from-phone",
      steps: [
        {
          id: "the-relay",
          scene: scene(["kai", "phone", "idp", "fake"], theRelay()),
        },
      ],
    },
    {
      id: "approve-approve",
      branchesFromStepId: "approve-on-phone",
      steps: [
        {
          id: "buzz-at-night",
          scene: scene(["phone", "idp", "stranger"], buzzAtNight()),
        },
      ],
    },
  ],
};
