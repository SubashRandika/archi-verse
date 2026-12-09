import type { LocaleText } from "../../types";
import { enSteps } from "./en-steps";

/**
 * Single Sign-On module, English. SERVER ONLY.
 * Source: docs/modules/single-sign-on.md (approved 2026-12-09).
 */
export const en: LocaleText = {
  chapters: {
    "many-apps": "One sign-in, many apps",
    trust: "How apps trust the desk",
    leaving: "Leaving, and the risks",
  },
  scenarios: {
    "another-ride": {
      title: "The ticket for another ride",
      summary:
        "The Stock app accepts an assertion made for Payroll, because it checks only the signature.",
    },
    "leavers-tab": {
      title: "The leaver’s open tab",
      summary: "Kai’s account is disabled, but his open Stock app session keeps working.",
    },
  },
  steps: enSteps,
  messages: {
    "sign-in-orders": "Kai signs in to Orders admin, with its own password",
    "sign-in-stock": "Kai signs in to the Stock app, with another password",
    "signed-in": "Signed in to this app",
    "open-orders": "Open Orders admin",
    "to-staff-login": "Go and sign in at Staff Login",
    authorize: "Orders admin asks Staff Login to sign Kai in",
    "is-kai-staff": "Does Kai work here?",
    "kai-active-answer": "Yes: active, three apps",
    "code-redirect": "Back to Orders admin, with a code",
    code: "Here’s the code",
    "code-for-tokens": "Swap this code for tokens",
    tokens: "An ID token and an access token",
    "open-stock": "Open the Stock app",
    "saml-redirect": "Go to Staff Login, with a SAML request",
    "authn-request": "The Stock app asks Staff Login who this is",
    "saml-response": "A form that posts the signed assertion",
    "saml-post": "The signed assertion, posted to the Stock app",
    "saml-post-again": "The same assertion, posted again by the Back button",
    "saml-post-new": "A new assertion",
    "stock-page": "Signed in: here are the stock counts",
    "pay-out": "Pay refund 2041 out",
    "to-staff-login-fresh": "Sign in again, please: max_age=0",
    "authorize-fresh": "A fresh sign-in, please",
    "tokens-fresh": "Tokens: signed in at 10:06",
    "paid-out": "Refund 2041 is paid out",
    "sign-out": "Sign me out",
    "to-end-session": "Now sign out at Staff Login",
    "end-session": "End Kai’s session at Staff Login",
    "logout-request": "Staff Login: end Kai’s session here too",
    "logout-response": "Done: Kai is signed out of the Stock app",
    "signed-out-page": "Signed out everywhere",
    "stock-click": "Open a stock count",
    "payroll-post": "An assertion made for Payroll",
    forbidden: "403: this isn’t for you",
    "account-disabled": "Kai’s account is disabled",
    "change-count": "Change the lamp count to 12",
    "count-saved": "Saved",
    "scim-deactivate": "Kai has left: deactivate him",
    "scim-ok": "Kai is deactivated",
    unauthorized: "401: please sign in",
  },
  components: {
    kai: {
      name: "Kai’s browser",
      kind: "Browser",
      beginner: {
        summary: "Kai, with his wristband.",
        analogy: "Like a festival visitor with a wristband on his arm.",
        jobs: ["Goes from app to app", "Visits the front desk", "Carries the proof"],
      },
      advanced: {
        summary:
          "Carries every redirect, the OIDC code and the SAML form post, and holds the provider’s session cookie. It never decides anything.",
        howItWorks:
          "When an app needs to know who Kai is, it sends the browser to Staff Login. The browser comes back with a code (OIDC) or with a form that posts the signed assertion (SAML).",
        responsibilities: [
          "Follow the redirects",
          "Keep the provider’s session cookie",
          "Bring Kai back to the page he was on",
        ],
        inputs: ["Redirects", "Forms from Staff Login"],
        outputs: ["Codes", "Assertions", "Requests to the apps"],
        technologies: ["Any modern browser", "Next.js admin apps"],
        examples: ["no password typed ✓", "signed out everywhere"],
        advantages: ["Kai signs in once a day"],
        limitations: ["Third-party cookie rules can break silent renewal"],
      },
      talksTo: ["Orders admin", "Stock app", "Staff Login"],
    },
    orders: {
      name: "Orders admin",
      kind: "Relying Party",
      beginner: {
        summary: "A ride that scans the wristband.",
        analogy: "Like a ride with a scanner at the entrance.",
        jobs: ["Sends Kai to the front desk", "Checks the proof", "Keeps its own stamp"],
      },
      advanced: {
        summary:
          "An OIDC Relying Party. Gets a code through the browser, fetches tokens over its own connection, checks the ID token, and keeps a one-hour session. Asks for a fresh sign-in before paying refunds out.",
        howItWorks:
          "Without a session, it redirects to Staff Login. With the code it gets back, it calls Staff Login’s token endpoint, checks the ID token, and starts its own session.",
        responsibilities: [
          "Check the ID token",
          "Keep its own session",
          "Ask for a fresh sign-in for sensitive actions",
        ],
        inputs: ["Codes", "Tokens"],
        outputs: ["Its own session", "Redirects to Staff Login"],
        technologies: ["Next.js with an OIDC library (Auth.js, openid-client)"],
        examples: ["Kai signed in · 1 h", "signed in at 10:06 ✓"],
        advantages: ["No passwords to keep", "Tokens never pass through the browser"],
        limitations: ["Can’t start new sessions while Staff Login is down"],
      },
      talksTo: ["Kai’s browser", "Staff Login"],
    },
    stock: {
      name: "Stock app",
      kind: "Service Provider",
      beginner: {
        summary: "A ride that looks at the stamp.",
        analogy: "Like a ride where a person checks your hand stamp.",
        jobs: ["Sends Kai to the front desk", "Checks the proof carefully", "Keeps its own stamp"],
      },
      advanced: {
        summary:
          "A SAML Service Provider. Gets a signed assertion posted through the browser, checks signature, Audience, Recipient, time and ID, and keeps a 12-hour session.",
        howItWorks:
          "Without a session, it redirects to Staff Login with an AuthnRequest. The assertion comes back as a form post to its assertion consumer URL, where it’s checked and its ID remembered.",
        responsibilities: [
          "Check every part of the assertion",
          "Refuse an assertion it has seen before",
          "End sessions when Staff Login says so",
        ],
        inputs: ["Assertions", "Logout requests", "SCIM updates"],
        outputs: ["Its own session"],
        technologies: [
          "An older Java or .NET app with a SAML library",
          "Spring Security SAML, ITfoxtec",
          "A SAML proxy in front",
        ],
        examples: ["audience ✓ · recipient ✓", "ID seen before: refused"],
        advantages: ["Works with almost every company identity provider"],
        limitations: ["Many checks to get right", "A long session outlives a leaver"],
      },
      talksTo: ["Kai’s browser", "Staff Login"],
    },
    idp: {
      name: "Staff Login",
      kind: "Identity provider",
      beginner: {
        summary: "The festival’s front gate, which hands out the wristbands.",
        analogy: "Like the front gate where you show your ID once.",
        jobs: [
          "Signs people in",
          "Remembers who’s signed in",
          "Tells the rides when someone leaves",
        ],
      },
      advanced: {
        summary:
          "The identity provider. Signs people in, keeps its own session, issues assertions and ID tokens, coordinates signing out, and tells apps when someone leaves. Speaks SAML and OIDC.",
        howItWorks:
          "The first app’s request makes Kai sign in, and starts Staff Login’s own session. Every later request, from any app, finds that session and is answered without asking him again.",
        responsibilities: [
          "Sign people in, with strong MFA",
          "Keep its own session",
          "Issue signed assertions and tokens",
          "Sign people out everywhere, and tell apps about leavers",
        ],
        inputs: ["Sign-in requests", "The directory"],
        outputs: ["Assertions", "ID tokens", "Logout requests", "SCIM updates"],
        technologies: ["Microsoft Entra ID", "Okta", "Google Workspace", "Keycloak", "Auth0"],
        examples: ["session found: no prompt", "2 of 2 apps signed out"],
        advantages: ["One place for sign-in, MFA and logs"],
        limitations: ["One stolen sign-in opens every app", "A single point of failure"],
      },
      talksTo: ["Kai’s browser", "Orders admin", "Stock app", "Staff directory"],
    },
    directory: {
      name: "Staff directory",
      kind: "Database",
      beginner: {
        summary: "The list of everyone who works at the festival.",
        analogy: "Like the list at the staff entrance.",
        jobs: ["Knows who works here", "Knows which apps they use", "Knows who has left"],
      },
      advanced: {
        summary:
          "Who works here, whether their account is active, and which apps they may use. Joining and leaving start here.",
        howItWorks:
          "Staff Login reads it when someone signs in. When HR or a manager disables an account, Staff Login stops signing that person in, and should tell the apps.",
        responsibilities: ["Keep accounts up to date", "Say which apps each person may use"],
        inputs: ["Changes from HR and managers"],
        outputs: ["Accounts and their apps"],
        technologies: [
          "Active Directory",
          "An LDAP directory",
          "The HR system",
          "The identity provider’s own directory",
        ],
        examples: ["Kai: active staff", "Kai: disabled"],
        advantages: ["One place to add and remove people"],
        limitations: ["Apps learn about changes only if they’re told"],
      },
      talksTo: ["Staff Login"],
    },
  },
  // Short texts shown in the scene next to a component's name; `{count}` is replaced.
  badges: {
    "own-login": "own login, own users",
    "three-passwords": "3 apps, 3 passwords",
    "ravi-still-user": "Ravi left: still a user",
    "kai-active": "Kai: active staff",
    "password-9": "password ✓ at 9:00",
    "idp-session-8h": "Kai: session, 8 h",
    "orders-signed-in": "Kai signed in · 1 h",
    "session-found": "session found: no prompt",
    "stock-signed-in": "Kai signed in · 12 h",
    "no-password": "no password typed ✓",
    "two-languages": "same desk, two languages",
    "tokens-back-channel": "tokens by back channel",
    "assertion-via-browser": "assertion via browser",
    "sig-issuer": "signature ✓ · issuer ✓",
    "aud-recipient": "audience ✓ · recipient ✓",
    "time-new-id": "in time ✓ · new ID ✓",
    "id-seen": "ID seen before: refused",
    "signed-in-again": "signed in again ✓",
    "orders-ended-10": "session ended at 10:00",
    "same-page": "back on the same page",
    "fresh-asked": "fresh sign-in asked",
    "password-1006": "password ✓ at 10:06",
    "auth-time-ok": "signed in at 10:06 ✓",
    "session-ended": "session ended",
    "logout-ok": "logout request ✓",
    "two-of-two": "2 of 2 apps signed out",
    "signed-out-everywhere": "signed out everywhere",
    "one-sign-in-all": "1 sign-in = every app",
    "password-passkey": "password + passkey",
    "down-20": "down for 20 min",
    "still-works": "session still works",
    "new-sign-in-cant": "new sign-in: can’t",
    "kai-no-stock": "Kai: no Stock app",
    "payroll-assertion": "Payroll assertion",
    "signature-only": "signature ✓ … that’s all",
    "in-with-payroll": "in with Payroll’s ticket",
    "audience-payroll-no": "audience: Payroll ✗",
    "not-for-this-app": "403: not for this app",
    "kai-disabled": "Kai: disabled",
    "kai-cant-sign-in": "Kai: can’t sign in",
    "nine-hours-left": "session: 9 h left",
    "leaver-changed": "leaver changed stock",
    "kai-deactivated": "Kai: deactivated",
    "signed-out-401": "401: signed out",
  },
  glossary: {
    "password-reuse": {
      term: "Password reuse",
      definition: "Using the same password in several places, so one leak opens them all.",
    },
    "orphaned-account": {
      term: "Orphaned account",
      definition: "An account that still works after its owner has left.",
    },
    "identity-provider": {
      term: "Identity provider",
      definition: "The one service that signs people in for many apps.",
    },
    "relying-party": {
      term: "Relying party",
      definition: "An app that trusts the identity provider. SAML calls it a service provider.",
    },
    "idp-session": {
      term: "Identity provider session",
      definition:
        "The provider’s own memory that someone has signed in, which lets other apps skip the password.",
    },
    "single-sign-on": {
      term: "Single sign-on",
      definition:
        "Signing in once, at an identity provider, and using many apps without signing in again.",
    },
    saml: {
      term: "SAML",
      definition:
        "An XML standard (2005) for sending signed statements about a person from a provider to an app.",
    },
    assertion: {
      term: "Assertion",
      definition:
        "A signed statement from the provider: who this is, and when and how they signed in.",
    },
    "signature-check": {
      term: "Signature check",
      definition: "Making sure the provider really made the proof, with a key the app already has.",
    },
    "assertion-replay": {
      term: "Assertion replay",
      definition: "Using the same proof twice. Apps remember the IDs they’ve used to stop it.",
    },
    "session-lifetime": {
      term: "Session lifetime",
      definition: "How long a session lasts. The provider’s and each app’s are set separately.",
    },
    reauthentication: {
      term: "Reauthentication",
      definition:
        "Asking someone to sign in again, even with a session, before something sensitive.",
    },
    "relay-state": {
      term: "Relay state",
      definition:
        "A short value that travels with the sign-in, so the app can bring the user back to their page.",
    },
    "single-logout": {
      term: "Single logout",
      definition: "Signing out of every app at once, coordinated by the provider.",
    },
    "back-channel-logout": {
      term: "Back-channel logout",
      definition: "The provider tells each app’s server directly that a session has ended.",
    },
    "single-point-of-failure": {
      term: "Single point of failure",
      definition: "One part that, when it fails, stops everything that depends on it.",
    },
    "break-glass-account": {
      term: "Break-glass account",
      definition: "An emergency administrator account that works even when the provider doesn’t.",
    },
    "audience-restriction": {
      term: "Audience restriction",
      definition: "The part of an assertion that says which app it’s for.",
    },
    deprovisioning: {
      term: "Deprovisioning",
      definition: "Removing someone’s access in every app when they leave.",
    },
    scim: {
      term: "SCIM",
      definition: "A standard API for creating, changing and removing users in other apps.",
    },
  },
};
