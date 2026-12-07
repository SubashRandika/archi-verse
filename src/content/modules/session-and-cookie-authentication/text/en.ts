import type { ComponentDoc, LocaleText } from "../../types";
import { enSteps } from "./en-steps";

/** The two servers run the same code, so most of their description is the same. */
const server = (name: string, summary: string, talksTo: string[]): ComponentDoc => ({
  name,
  kind: "Web server",
  beginner: {
    summary,
    analogy: "Like two desks at the same play centre.",
    jobs: ["Looks at the number on your sticker", "Looks up who you are, and helps you"],
  },
  advanced: {
    summary:
      "One of two copies of the same web server. Each reads the cookie, looks the session up and answers.",
    howItWorks:
      "It takes the session id from the Cookie header and asks the session store for that record. If there is one, the request belongs to that user; if not, the visitor has to sign in. Because neither copy keeps sessions in its own memory, either can answer any request.",
    responsibilities: [
      "Check the password once, at sign-in",
      "Create, renew and delete sessions",
      "Look up the session on each request",
    ],
    inputs: ["Requests, with or without a cookie", "Session records"],
    outputs: ["Pages", "Set-Cookie headers", "Redirects to the sign-in page"],
    technologies: [
      "Express with express-session",
      "Spring Session",
      "Django",
      "Rails",
      "ASP.NET Core",
    ],
    examples: ["password ✓", "8f3a = Ana ✓"],
    advantages: ["Any copy can be added, restarted or removed"],
    limitations: ["Needs a lookup on every request"],
  },
  talksTo,
});

/**
 * Session and Cookie Authentication module, English. SERVER ONLY.
 * Source: docs/modules/session-and-cookie-authentication.md (approved 2026-12-07).
 */
export const en: LocaleText = {
  chapters: {
    remembering: "Remembering you",
    where: "Where sessions live",
    safe: "Keeping sessions safe",
  },
  scenarios: {
    "planted-session-id": {
      title: "The planted session id",
      summary:
        "An attacker gets Ana to sign in with a session id they already know. The shop keeps that id, so they’re signed in as Ana too.",
    },
    "only-the-cookie": {
      title: "Only the cookie was deleted",
      summary:
        "Ana signs out, but the shop only clears her browser. The session still exists, and a copy of the cookie still works.",
    },
  },
  steps: enSteps,
  messages: {
    "cart-request": "GET /cart, with no cookie",
    "please-sign-in": "302: please sign in",
    login: "POST /login, with the password",
    "find-user": "Find Ana’s account",
    "user-row": "Found: user 7 and the password hash",
    "save-session": "Save the session: 8f3a is user 7",
    "login-ok": "Signed in, with the cookie 8f3a",
    "orders-cookie": "GET /orders, with the cookie 8f3a",
    "find-session": "Whose session is 8f3a?",
    "session-row": "Found: user 7",
    "orders-200": "The orders page",
    "signed-cookie": "Signed in, with a signed cookie",
    "orders-signed": "GET /orders, with the signed cookie",
    "orders-token": "GET /orders, with a token",
    "login-guest": "POST /login, with the guest cookie 2c71",
    "renew-session": "Delete 2c71, save 8f3a",
    logout: "POST /logout",
    "delete-session": "Delete the session 8f3a",
    "logout-ok": "Signed out: forget the cookie",
    "orders-old": "GET /orders, with the old cookie put back",
    "no-session": "Nothing found",
    "home-request": "GET /, from the attacker",
    "guest-cookie": "A guest session: 2c71",
    "planted-link": "A link with the attacker’s session id",
    "login-planted": "POST /login, with the planted id 2c71",
    "keep-id": "Keep 2c71: it’s user 7 now",
    "login-kept": "Signed in, still as 2c71",
    "orders-planted": "GET /orders, from the attacker, with 2c71",
    "find-planted": "Whose session is 2c71?",
    copied: "A copy of the cookie",
    "orders-copied": "GET /orders, from the attacker, with the copy",
  },
  components: {
    browser: {
      name: "Ana’s browser",
      kind: "Browser",
      beginner: {
        summary: "Where Ana looks at the shop; it wears the sticker.",
        analogy: "Like a hand with a numbered sticker on it.",
        jobs: ["Keeps the sticker safe", "Shows it every time it goes to the desk"],
      },
      advanced: {
        summary: "Stores the session cookie and attaches it to every request to the shop.",
        howItWorks:
          "When a response has a Set-Cookie header, the browser stores the cookie with its rules: which site, which paths, how long. On each request it adds the cookies that match. The page’s own code isn’t involved.",
        responsibilities: [
          "Store the cookie",
          "Send it only where its rules allow",
          "Forget it when told to, or when it expires",
        ],
        inputs: ["Set-Cookie headers", "Pages"],
        outputs: ["Requests with a Cookie header"],
        technologies: ["Any browser"],
        examples: ["cookie: 8f3a", "sent by itself"],
        advantages: ["Nothing to write: it works without JavaScript"],
        limitations: ["May send the cookie for requests that another site caused"],
      },
      talksTo: ["Shop server A", "Shop server B"],
    },
    "server-a": server("Shop server A", "The first desk, where you’re served.", [
      "Ana’s browser",
      "Session store",
      "Users DB",
    ]),
    "server-b": server("Shop server B", "The second desk, for when it gets busy.", [
      "Ana’s browser",
      "Session store",
    ]),
    store: {
      name: "Session store",
      kind: "Cache",
      beginner: {
        summary: "The notebook that says whose sticker is whose.",
        analogy: "Like the list at a coat check, with a name next to each number.",
        jobs: ["Remembers which number is who", "Crosses numbers out when people go home"],
      },
      advanced: {
        summary: "A shared, fast store of sessions, keyed by id, with an expiry on each.",
        howItWorks:
          "Each session is one record: the id is the key, and the value says which user it is and since when. Every use pushes the idle expiry back; a record that expires or is deleted ends that session at once, on every server.",
        responsibilities: [
          "Find a session quickly",
          "Expire idle sessions",
          "Delete sessions on request",
        ],
        inputs: ["Session ids", "New and updated sessions"],
        outputs: ["The session’s data, or nothing"],
        technologies: ["Redis", "Memcached", "A database table"],
        examples: ["8f3a → Ana", "8f3a deleted"],
        advantages: ["One delete signs someone out everywhere"],
        limitations: ["If it’s down, nobody is signed in"],
      },
      talksTo: ["Shop server A", "Shop server B"],
    },
    users: {
      name: "Users DB",
      kind: "Database",
      beginner: {
        summary: "The list of people and their secret words.",
        analogy: "Like a club’s membership book.",
        jobs: ["Knows everyone who has joined", "Helps check the secret word"],
      },
      advanced: {
        summary: "Accounts and password hashes; only needed at sign-in.",
        howItWorks:
          "The server finds the account by email and checks the password against the stored hash. After that, the session says who the user is, so the password isn’t needed again.",
        responsibilities: ["Keep the accounts", "Keep a hash of each password, never the password"],
        inputs: ["An email address"],
        outputs: ["The account and its password hash"],
        technologies: ["PostgreSQL", "MySQL", "Argon2 or bcrypt for the hashes"],
        examples: ["user 7"],
        advantages: ["Not needed to recognise a signed-in user"],
        limitations: ["Slow hashes are good for safety, but too slow for every request"],
      },
      talksTo: ["Shop server A"],
    },
    attacker: {
      name: "Attacker",
      kind: "Attacker",
      beginner: {
        summary: "Someone who wants to pretend to be you.",
        analogy: "Like a person wearing a copy of your sticker.",
        jobs: ["Tries to find out your number", "Shows it at the desk, as if it were theirs"],
      },
      advanced: {
        summary: "Tries to know a valid session id, by planting it or copying it.",
        howItWorks:
          "A session id works for whoever sends it. So the attacker doesn’t need the password: it’s enough to know an id that the server links to Ana, for as long as the server keeps it.",
        responsibilities: ["Get hold of a session id", "Use it before it ends"],
        inputs: ["A planted or copied session id"],
        outputs: ["Requests that look like Ana’s"],
        technologies: ["Anything that can send HTTP requests"],
        examples: ["copied: 8f3a", "2c71 = Ana · 200 OK"],
        advantages: ["None: it’s here to show what the protections stop"],
        limitations: ["Gets nothing once the id is renewed or deleted on the server"],
      },
      talksTo: ["Ana’s browser", "Shop server B"],
    },
  },
  // Short texts shown in the scene next to a component's name; `{count}` is replaced.
  badges: {
    who: "who are you?",
    "who-again": "who are you, again?",
    password: "password ✓",
    saved: "8f3a → Ana",
    cookie: "cookie: 8f3a",
    "by-itself": "sent by itself",
    found: "8f3a = Ana ✓",
    "only-here": "8f3a: only here",
    unknown: "8f3a? don’t know",
    signed: "signed: user 7",
    signature: "signature ✓ · no lookup",
    nothing: "nothing to cancel",
    "looked-up": "session: looked up",
    "can-cancel": "can cancel at once",
    token: "token: checked here",
    guest: "guest: 2c71",
    renewed: "2c71 deleted · 8f3a = Ana",
    limits: "30 min idle · 24 h at most",
    deleted: "8f3a deleted",
    "signed-out": "signed out",
    "became-ana": "2c71 → Ana",
    "planted-works": "2c71 = Ana · 200 OK",
    copied: "copied: 8f3a",
    "still-ana": "8f3a → still Ana",
    "copy-works": "8f3a = Ana · 200 OK",
  },
  glossary: {
    stateless: {
      term: "Stateless",
      definition: "Each request stands on its own: nothing is remembered from the one before.",
    },
    session: {
      term: "Session",
      definition: "What a website remembers about you from one request to the next.",
    },
    "session-id": {
      term: "Session ID",
      definition: "A long random number that stands for one session.",
    },
    cookie: {
      term: "Cookie",
      definition: "A small piece of text a site gives the browser, which sends it back each time.",
    },
    "session-lookup": {
      term: "Session lookup",
      definition: "Finding out whose session an id belongs to, on each request.",
    },
    "ambient-authority": {
      term: "Ambient authority",
      definition: "Rights that go along with a request by themselves, whoever caused it.",
    },
    "session-store": {
      term: "Session store",
      definition: "The place, shared by all servers, where sessions are kept.",
    },
    "sticky-session": {
      term: "Sticky session",
      definition: "Sending the same user to the same server every time.",
    },
    "server-side-session": {
      term: "Server-side session",
      definition: "A session whose data is kept on the server; the cookie holds only its id.",
    },
    "client-side-session": {
      term: "Client-side session",
      definition: "A session whose data is inside the cookie, signed so it can’t be changed.",
    },
    "session-fixation": {
      term: "Session fixation",
      definition: "An attack: making someone sign in with a session id the attacker already knows.",
    },
    "session-renewal": {
      term: "Session renewal",
      definition: "Replacing the session id with a new one, above all at sign-in.",
    },
    "idle-timeout": {
      term: "Idle timeout",
      definition: "Ending a session when it hasn’t been used for a while.",
    },
    "overall-timeout": {
      term: "Overall timeout",
      definition: "Ending a session a set time after signing in, however much it’s used.",
    },
  },
};
