import type { LocaleText } from "../../types";
import { enSteps } from "./en-steps";

/**
 * Multi-Factor Authentication module, English. SERVER ONLY.
 * Source: docs/modules/multi-factor-authentication.md (approved 2026-12-09).
 */
export const en: LocaleText = {
  chapters: {
    why: "Why one proof isn’t enough",
    factors: "Second factors",
    living: "Living with MFA",
  },
  scenarios: {
    "look-alike": {
      title: "The look-alike page",
      summary: "A fake Staff Login page passes Kai’s password and code on as he types them.",
    },
    "approve-approve": {
      title: "Approve, approve, approve",
      summary: "Someone with Kai’s password makes his phone buzz until he taps Approve.",
    },
  },
  steps: enSteps,
  messages: {
    "sign-in-pw": "Kai’s user name and password",
    welcome: "Welcome: you’re signed in",
    "second-factor-page": "Now the second step",
    "save-secret": "Keep Kai’s new code secret",
    saved: "Saved",
    qr: "A QR code with the secret",
    "qr-scan": "The phone scans the QR code",
    "code-read": "Kai reads the code off his phone",
    "send-code": "The code: 287 082",
    "get-secret": "What is Kai’s code secret?",
    secret: "Kai’s code secret",
    "push-request": "Sign in? Type the number you see",
    "number-page": "Type 47 on your phone",
    "number-typed": "Kai typed 47",
    "create-passkey": "Make a passkey for Staff Login",
    "new-public-key": "The new passkey’s public key",
    "register-key": "Remember this public key for Kai",
    "save-public-key": "Keep Kai’s public key",
    "start-passkey": "I’d like to sign in with a passkey",
    challenge: "Sign this challenge, for login.shop.example",
    "to-phone": "The challenge goes to the phone",
    signed: "Signed, with the site’s address inside",
    assertion: "The signed challenge",
    "get-public-key": "What is Kai’s public key?",
    "public-key": "Kai’s public key",
    browse: "Open a page",
    page: "Here’s the page",
    "step-up": "Pay out a refund: prove it’s you again",
    "recovery-code": "A recovery code: 4f7k-2m9x",
    "check-recovery": "Is this one of Kai’s unused codes?",
    "recovery-match": "Yes: code #3, now crossed out",
    "remove-key": "Remove the lost phone’s key",
    "factor-email": "Email: a new passkey was added",
    "open-sign-in": "Open the sign-in page",
    "autofill-page": "A username field that offers passkeys",
    "send-wrong-code": "A mistyped code",
    "wrong-code": "401: that code isn’t right",
    "wait-a-minute": "429: too many tries, wait a minute",
    "open-fake": "Open the link from the email",
    "fake-page": "A page that looks like Staff Login",
    "typed-to-fake": "Kai’s password and code, typed into the fake page",
    relayed: "The same password and code, passed on",
    "real-session": "A real session, now held by the fake site",
    "fake-passkey-ask": "The fake site asks for a passkey",
    "passkey-for-fake": "A passkey for this address?",
    "no-passkey": "None: Kai’s passkey is for the real site",
    "push-plain": "Approve?",
    approved: "Approved",
    report: "This wasn’t me",
    locked: "403: account locked",
  },
  components: {
    kai: {
      name: "Kai’s browser",
      kind: "Browser",
      beginner: {
        summary: "Kai at the treehouse door.",
        analogy: "Like Kai standing at the door, ready to say the password.",
        jobs: ["Types the password", "Types or passes on the second proof", "Shows the number"],
      },
      advanced: {
        summary:
          "The sign-in page: password, code field and passkey autofill. Shows the number for number matching, and passes challenges to the phone for passkeys.",
        howItWorks:
          "After the password, it asks for a second factor. For a passkey it calls navigator.credentials.get(), and the browser talks to the phone over Bluetooth if the passkey is there.",
        responsibilities: [
          "Offer passkeys in autofill",
          "Mark the code field for one-time codes",
          "Show clear, kind errors",
        ],
        inputs: ["What Kai types", "Signed challenges from the phone"],
        outputs: ["Sign-in requests"],
        technologies: ["Any modern browser", "A Next.js sign-in page using WebAuthn"],
        examples: ["passkey autofill offered", "number shown: 47"],
        advantages: ["One page for every kind of second factor"],
        limitations: ["Can’t tell a fake site from a real one for Kai: only a passkey can"],
      },
      talksTo: ["Staff Login", "Kai’s phone"],
    },
    phone: {
      name: "Kai’s phone",
      kind: "Phone",
      beginner: {
        summary: "Kai’s club badge.",
        analogy: "Like a club badge that only works for Kai, and only at the real door.",
        jobs: ["Shows codes", "Asks for the number", "Keeps the passkey"],
      },
      advanced: {
        summary:
          "The “something you have”: an authenticator app (TOTP), push approvals, and a passkey. Unlocked by Kai’s fingerprint or face, which never leaves the phone.",
        howItWorks:
          "For codes, it runs the same TOTP sum as Staff Login. For push, it asks Kai to type the number. For a passkey, it signs the challenge with a private key that never leaves it.",
        responsibilities: [
          "Keep secrets and private keys safe",
          "Check Kai’s fingerprint or face locally",
          "Sign only for the right site",
        ],
        inputs: ["QR codes", "Push requests", "Challenges"],
        outputs: ["Codes", "Typed numbers", "Signatures"],
        technologies: [
          "iOS and Android passkeys",
          "Google Authenticator, Microsoft Authenticator",
          "Security keys such as YubiKey",
        ],
        examples: ["code 287 082 · 30 s", "fingerprint → sign"],
        advantages: ["Something a stranger with the password doesn’t have"],
        limitations: ["Can be lost, so plan for recovery"],
      },
      talksTo: ["Kai’s browser", "Staff Login"],
    },
    idp: {
      name: "Staff Login",
      kind: "Identity provider",
      beginner: {
        summary: "The doorkeeper, who checks every proof.",
        analogy: "Like a doorkeeper who checks the password and the badge.",
        jobs: ["Checks the password", "Checks the second proof", "Stops people who keep guessing"],
      },
      advanced: {
        summary:
          "The verifier. Checks passwords, codes, push answers and passkey signatures, limits attempts, asks again before sensitive actions, and runs recovery.",
        howItWorks:
          "It looks up each person’s factors in the Factor store, checks the proof against them, and accepts each code or challenge only once.",
        responsibilities: [
          "Offer a phishing-resistant option",
          "Limit attempts and push prompts",
          "Ask again before sensitive actions",
          "Tell people when a factor changes",
        ],
        inputs: ["Passwords", "Codes", "Push answers", "Signed challenges"],
        outputs: ["Sessions", "Challenges", "Push requests"],
        technologies: [
          "Microsoft Entra ID, Okta, Google Workspace, Keycloak, Auth0",
          "A library such as SimpleWebAuthn in your own app",
        ],
        examples: ["signature ✓ · origin ✓", "5 wrong: wait 1 min"],
        advantages: ["One place for every factor and every rule"],
        limitations: ["Can’t see who typed a code: it could be relayed"],
      },
      talksTo: ["Kai’s browser", "Kai’s phone", "Factor store"],
    },
    store: {
      name: "Factor store",
      kind: "Database",
      beginner: {
        summary: "The doorkeeper’s locked notebook.",
        analogy: "Like a locked notebook with each child’s badge number.",
        jobs: [
          "Keeps code secrets",
          "Keeps passkeys’ public keys",
          "Keeps recovery codes, scrambled",
        ],
      },
      advanced: {
        summary:
          "TOTP secrets (encrypted), passkeys’ public keys and IDs, hashed recovery codes, and the list of each person’s factors.",
        howItWorks:
          "Staff Login reads it on every second-factor check. A public key is safe to store, a TOTP secret isn’t, and recovery codes are kept only as hashes.",
        responsibilities: [
          "Keep secrets encrypted",
          "Keep recovery codes hashed",
          "Remove lost devices",
        ],
        inputs: ["New factors", "Used recovery codes"],
        outputs: ["Secrets and public keys for checking"],
        technologies: ["The identity provider’s own store", "PostgreSQL with encrypted columns"],
        examples: ["Kai: public key only", "code #3 crossed out"],
        advantages: ["Public keys are useless to a thief"],
        limitations: ["A leak of TOTP secrets means new secrets for everyone"],
      },
      talksTo: ["Staff Login"],
    },
    stranger: {
      name: "Stranger’s browser",
      kind: "Browser",
      beginner: {
        summary: "Someone who heard Kai’s password.",
        analogy: "Like someone who overheard the treehouse password at the park.",
        jobs: ["Tries Kai’s password", "Makes Kai’s phone buzz"],
      },
      advanced: {
        summary:
          "An attacker with a leaked password, trying it at Staff Login. Its wire appears only in step 1 and in “Approve, approve, approve”.",
        howItWorks:
          "It sends Kai’s user name and password like anyone else. With MFA, it still needs Kai’s phone, or Kai’s tap.",
        responsibilities: ["(none: it’s the threat)"],
        inputs: ["A leaked password"],
        outputs: ["Sign-in attempts"],
        technologies: ["Any browser"],
        examples: ["Kai’s password, leaked", "signed in as Kai"],
        advantages: ["(none)"],
        limitations: ["Doesn’t have Kai’s phone"],
      },
      talksTo: ["Staff Login"],
    },
    fake: {
      name: "Look-alike site",
      kind: "Phishing site",
      beginner: {
        summary: "The pretend treehouse.",
        analogy: "Like a cardboard copy of the treehouse with a helper behind it.",
        jobs: ["Looks like Staff Login", "Passes on what Kai types"],
      },
      advanced: {
        summary:
          "A phishing page that relays what Kai types to the real Staff Login. Its wires appear only in “The look-alike page”.",
        howItWorks:
          "It shows a copy of the sign-in page and forwards every field to the real one at once, so even a fresh code still works.",
        responsibilities: ["(none: it’s the threat)"],
        inputs: ["What Kai types"],
        outputs: ["The same, sent on to Staff Login"],
        technologies: ["Illustrative only"],
        examples: ["passes them on, live", "nothing to relay"],
        advantages: ["(none)"],
        limitations: ["Can’t get a passkey to sign for its address"],
      },
      talksTo: ["Kai’s browser", "Staff Login"],
    },
  },
  // Short texts shown in the scene next to a component's name; `{count}` is replaced.
  badges: {
    leaked: "Kai’s password, leaked",
    "signed-in": "signed in ✓",
    "password-but-who": "password ✓ … but who?",
    "signed-in-as-kai": "signed in as Kai",
    "know-password": "know: password",
    "have-phone": "have: this phone",
    "are-unlocks": "are: unlocks the phone",
    "two-kinds": "two kinds of proof ✓",
    "code-secret": "Kai: code secret",
    "secret-saved": "secret saved",
    "code-287": "code 287 082 · 30 s",
    "same-code": "same code ✓ · first use",
    "number-shown": "number shown: 47",
    "type-number": "type the number shown",
    "typed-47": "47 typed ✓",
    "number-matches": "number matches ✓",
    "public-key-only": "Kai: public key only",
    "fingerprint-sign": "fingerprint → sign",
    "sig-origin": "signature ✓ · origin ✓",
    "signed-in-no-code": "signed in, no code ✓",
    "no-prompt": "no prompt: browsing",
    "step-up": "step-up for pay-out",
    "fingerprint-ok": "fingerprint ✓",
    "fresh-proof": "fresh proof at 10:06",
    "lost-phone": "lost on the bus",
    "recovery-ok": "recovery code ✓",
    "code-crossed": "code #3 crossed out",
    "old-key-removed": "old phone’s key removed",
    "new-passkey": "new phone: new passkey",
    "email-new-factor": "email: new factor added",
    "passkey-autofill": "passkey autofill offered",
    "five-wrong": "5 wrong: wait 1 min",
    "looks-like": "looks like Staff Login",
    "passes-on": "passes them on, live",
    "password-code-ok": "password ✓ · code ✓",
    "session-stolen": "Kai’s session: stolen",
    "no-passkey-here": "no passkey for this site",
    "nothing-to-relay": "nothing to relay",
    "approve-count": "approve? ×{count}",
    "wasnt-me": "wasn’t me: reported",
    "prompts-stopped": "prompts stopped · locked",
  },
  glossary: {
    "credential-stuffing": {
      term: "Credential stuffing",
      definition: "Trying passwords leaked from one site on other sites.",
    },
    "single-factor": {
      term: "Single-factor authentication",
      definition: "Signing in with one kind of proof, usually only a password.",
    },
    "authentication-factor": {
      term: "Authentication factor",
      definition: "A kind of proof: something you know, something you have, or something you are.",
    },
    mfa: {
      term: "Multi-factor authentication",
      definition: "Signing in with proofs of at least two different kinds.",
    },
    totp: {
      term: "TOTP",
      definition:
        "A time-based one-time code, made from a shared secret and the clock, new every 30 seconds.",
    },
    "shared-secret": {
      term: "Shared secret",
      definition: "A secret that both the phone and the server keep, to make the same codes.",
    },
    "push-approval": {
      term: "Push approval",
      definition: "A sign-in request sent straight to the phone, which the person answers there.",
    },
    "number-matching": {
      term: "Number matching",
      definition:
        "Typing the number shown on the sign-in page into the phone, to prove you’re at that page.",
    },
    passkey: {
      term: "Passkey",
      definition:
        "A key pair for one site: the private key stays on the device and signs, the site keeps the public key.",
    },
    "phishing-resistant": {
      term: "Phishing-resistant",
      definition: "A proof that a fake site can’t use, because it’s bound to the real site.",
    },
    "step-up": {
      term: "Step-up authentication",
      definition: "Asking for a fresh proof before something sensitive, during a session.",
    },
    aal: {
      term: "Authentication assurance level",
      definition: "NIST’s levels of confidence in a sign-in: AAL1, AAL2 and AAL3.",
    },
    "recovery-code": {
      term: "Recovery code",
      definition: "A spare one-time secret, kept offline, for when the usual factor is lost.",
    },
    "account-recovery": {
      term: "Account recovery",
      definition:
        "Getting back into an account after losing a factor. It should be no weaker than signing in.",
    },
    "conditional-mediation": {
      term: "Conditional mediation",
      definition: "Passkeys offered in a field’s autofill list, without a separate button.",
    },
    "rate-limiting": {
      term: "Rate limiting",
      definition: "Allowing only so many tries, so guessing takes too long.",
    },
    aitm: {
      term: "Adversary in the middle",
      definition: "A fake site that passes everything on to the real one as it’s typed.",
    },
    "mfa-fatigue": {
      term: "MFA fatigue",
      definition:
        "Sending prompt after prompt until the person approves one, just to make it stop.",
    },
  },
};
