import type { LocaleText } from "../../types";
import { enSteps } from "./en-steps";

/**
 * Secure API Communication module, English. SERVER ONLY.
 * Source: docs/modules/secure-api-communication.md (approved 2026-12-08).
 */
export const en: LocaleText = {
  chapters: {
    "way-there": "The way there",
    "keep-locked": "Keep it locked",
    "lock-cant": "What the lock can’t do",
  },
  scenarios: {
    "first-visit": {
      title: "The very first visit",
      summary:
        "Ana’s browser doesn’t know yet that this shop wants HTTPS. The attacker makes sure it never finds out.",
    },
    "key-in-window": {
      title: "The key in the window",
      summary:
        "Somebody puts a secret key into the page’s code. Everyone who opens the page can read it.",
    },
  },
  steps: enSteps,
  messages: {
    "plain-request": "GET the price, readable for everyone",
    "plain-answer": "The price: 25",
    "plain-changed": "The price, changed on the way: 99",
    hello: "The browser’s hello: let’s agree on a key",
    "hello-back": "The shop’s hello, with its certificate",
    "locked-request": "A locked request",
    "locked-answer": "A locked answer",
    "fake-badge": "A home-made certificate",
    "real-badge": "The shop’s real certificate",
    "http-visit": "GET the shop’s page, without a lock",
    redirect: "Come back with HTTPS",
    "hsts-answer": "The page, and the rule: HTTPS only",
    "plain-inside": "GET the orders, unlocked",
    "inside-hello": "The gateway’s hello, with its own certificate",
    "orders-answer": "Ana’s orders",
    "token-url": "GET the orders, with the token in the address",
    "token-header": "GET the orders, with the token in a header",
    "minus-order": "An order for minus five lamps",
    refused: "400: no",
    "ask-1042": "GET order 1042",
    "ask-1043": "GET order 1043",
    "order-1042": "Ana’s order",
    "order-1043": "Ben’s order",
    "not-found": "404: not found",
    "sign-in-page": "The sign-in page, without a lock",
    password: "Ana’s password, readable",
    "page-request": "GET the page’s code",
    "page-with-key": "The code, with the key in it",
    "key-call": "GET all orders, with the key",
    "all-orders": "Everyone’s orders",
    "server-call": "The gateway asks, with the new key",
    "old-key": "401: this key doesn’t work",
  },
  components: {
    browser: {
      name: "Ana’s browser",
      kind: "Browser",
      beginner: {
        summary: "Ana, who writes the letters and locks the box.",
        analogy: "Like a careful child who asks for the badge first.",
        jobs: ["Locks the box", "Checks the badge", "Remembers who wants a box"],
      },
      advanced: {
        summary: "Agrees on keys, checks certificates, and remembers which sites want HTTPS.",
        howItWorks:
          "Before the first request, it does a TLS handshake: it agrees on a key with the server and checks the certificate’s name, dates and signature. If something’s wrong, it stops. It also keeps a list of sites that asked for HTTPS only.",
        responsibilities: [
          "Check certificates",
          "Encrypt requests",
          "Follow HSTS",
          "Block mixed content",
        ],
        inputs: ["Addresses that Ana opens", "Certificates and answers"],
        outputs: ["Encrypted requests"],
        technologies: ["Chrome", "Edge", "Firefox", "Safari"],
        examples: ["price: 25 ✓", "badge: not real"],
        advantages: ["Does all this by itself"],
        limitations: ["Can’t keep a secret that’s in the page’s code"],
      },
      talksTo: ["Café Wi-Fi"],
    },
    wifi: {
      name: "Café Wi-Fi",
      kind: "Network",
      beginner: {
        summary: "The postman, who may be naughty.",
        analogy: "Like a stranger who carries your letter.",
        jobs: ["Carries everything", "Might look at it on the way"],
      },
      advanced: {
        summary: "Any network on the way. Assume that it listens and changes things.",
        howItWorks:
          "It passes packets on in both directions. Whoever runs it, or sits in it, can copy, change or redirect them. With TLS, that still works, but it only yields the server’s name and unreadable bytes.",
        responsibilities: ["Pass packets on"],
        inputs: ["Packets from both sides"],
        outputs: ["Packets, hopefully unchanged"],
        technologies: ["Wi-Fi", "Mobile networks", "Internet providers"],
        examples: ["17 03 03 01 1a 8e c4 …"],
        advantages: ["With TLS, it doesn’t have to be trusted"],
        limitations: ["Still sees which site you visit"],
      },
      talksTo: ["Ana’s browser", "Shop’s gateway", "Attacker"],
    },
    gateway: {
      name: "Shop’s gateway",
      kind: "Gateway (shop.example)",
      beginner: {
        summary: "The shop’s front door, where boxes are opened.",
        analogy: "Like a reception desk that takes in the post.",
        jobs: ["Shows its badge", "Opens the boxes", "Passes the letters on"],
      },
      advanced: {
        summary: "Shows the certificate, ends TLS, and passes requests on inside.",
        howItWorks:
          "It has the private key for shop.example. It decrypts each request, logs it, and sends it on, ideally over a new TLS connection with a certificate of its own (mTLS). It also sends the HSTS header.",
        responsibilities: [
          "Keep the private key safe",
          "Send HSTS",
          "Encrypt again towards the inside",
          "Keep secrets out of the log",
        ],
        inputs: ["Encrypted requests"],
        outputs: ["Requests to services", "Encrypted answers", "A log"],
        technologies: ["nginx", "Envoy", "A cloud load balancer", "A CDN"],
        examples: ["unlocks here", "log: /orders"],
        advantages: ["Certificates in one place"],
        limitations: ["Reads everything, so it’s worth attacking"],
      },
      talksTo: ["Café Wi-Fi", "Orders service"],
    },
    orders: {
      name: "Orders service",
      kind: "Service",
      beginner: {
        summary: "The shopkeeper, who reads each letter before doing what it says.",
        analogy: "Like a cloakroom attendant who looks at your number.",
        jobs: ["Checks if a letter makes sense", "Checks whose parcel it is"],
      },
      advanced: {
        summary: "Checks what arrived, checks whose it is, and returns only what’s needed.",
        howItWorks:
          "It parses the input with a schema, finds out who’s asking, loads the record only if it belongs to them, and picks the fields for the answer. It does this for every request, whoever sent it.",
        responsibilities: [
          "Validate the input",
          "Check access to each record",
          "Return few fields",
        ],
        inputs: ["Requests from the gateway"],
        outputs: ["Only what the caller may see"],
        technologies: ["Next.js", "Express", "Spring", "Zod"],
        examples: ["1 to 10 only", "only Ana’s own"],
        advantages: ["Safe, whatever the front end does"],
        limitations: ["Each endpoint needs the checks, and one is easily forgotten"],
      },
      talksTo: ["Shop’s gateway"],
    },
    attacker: {
      name: "Attacker",
      kind: "Somebody in the café",
      beginner: {
        summary: "Someone who’d like to read your letters.",
        analogy: "Like a nosy neighbour with a ladder.",
        jobs: ["Listens", "Pretends to be the shop", "Tries funny letters"],
      },
      advanced: {
        summary: "First listens on the network, then calls the API like anyone else.",
        howItWorks:
          "Without TLS, being on the same network is enough to read and change everything. With TLS, that’s over, so they turn to the API itself: unexpected input, other people’s IDs, and secrets that were left lying around.",
        responsibilities: ["None: they don’t belong to the shop"],
        inputs: ["What the network carries", "What the shop publishes"],
        outputs: ["Changed answers", "Unexpected requests"],
        technologies: ["Any computer"],
        examples: ["reads: 8f3a", "found the key!"],
        advantages: ["One mistake is enough"],
        limitations: ["Can’t break TLS, so they look for a way around it"],
      },
      talksTo: ["Café Wi-Fi", "Shop’s gateway"],
    },
  },
  // Short texts shown in the scene next to a component's name; `{count}` is replaced.
  badges: {
    reads: "reads: 8f3a",
    changes: "25 → 99",
    "price-99": "price: 99",
    "key-agreed": "key: agreed ✓",
    "only-name": "only sees: shop.example",
    "price-25": "price: 25 ✓",
    "im-shop": "I’m the shop!",
    "not-real": "badge: not real",
    "badge-ok": "badge ✓",
    "its-shop": "it’s the shop ✓",
    http: "http://",
    "https-only": "HTTPS only, 1 year",
    remembers: "remembers: HTTPS",
    "cant-read": "can’t read it",
    unlocks: "unlocks here",
    "no-lock": "no lock in here",
    "shows-badge": "shows its badge",
    "checks-badge": "checks it ✓",
    "log-token": "log: ?token=8f3a",
    "log-orders": "log: /orders",
    "orders-ok": "orders ✓",
    "locked-too": "locked, too ✓",
    "minus-five": "−5 lamps: pays 125!",
    "one-to-ten": "1 to 10 only",
    "own-order": "order 1042 ✓",
    "bens-order": "Ben’s order!",
    "only-own": "only Ana’s own",
    nothing: "404: nothing here",
    "in-middle": "in the middle",
    "password-read": "password: read!",
    "on-list": "on the list ✓",
    "key-in-code": "key in the code",
    "found-key": "found the key!",
    "all-orders": "all orders!",
    "key-stays": "key stays here",
    "old-key": "old key: 401",
  },
  glossary: {
    mitm: {
      term: "Man in the middle (MITM)",
      definition: "Somebody between you and the site, who reads or changes what’s sent.",
    },
    tls: {
      term: "TLS",
      definition: "The protection behind HTTPS: private, unchanged, and with the right site.",
    },
    handshake: {
      term: "Handshake",
      definition: "The start of a TLS connection: agreeing on a key and checking the certificate.",
    },
    certificate: {
      term: "Certificate",
      definition: "A signed document that says which key belongs to which site.",
    },
    ca: {
      term: "Certificate authority (CA)",
      definition: "An organisation that browsers trust to sign certificates.",
    },
    hsts: {
      term: "HSTS",
      definition: "A header that tells the browser: from now on, visit me only over HTTPS.",
    },
    "tls-termination": {
      term: "TLS termination",
      definition: "The place where the encryption ends, often a gateway or a CDN.",
    },
    mtls: {
      term: "Mutual TLS (mTLS)",
      definition: "TLS in which both sides show a certificate, not only the server.",
    },
    "access-log": {
      term: "Access log",
      definition: "A server’s list of all requests, with their addresses.",
    },
    "input-validation": {
      term: "Input validation",
      definition: "Checking what arrives before using it: type, length, range and format.",
    },
    bola: {
      term: "BOLA",
      definition: "Broken object level authorization: getting someone else’s record by its ID.",
    },
    "least-privilege": {
      term: "Least privilege",
      definition: "Everyone may do only what they need, and no more.",
    },
    "ssl-stripping": {
      term: "SSL stripping",
      definition: "An attacker keeps a visitor on HTTP, although the site offers HTTPS.",
    },
    "preload-list": {
      term: "Preload list",
      definition: "A list inside browsers of sites that are only ever visited over HTTPS.",
    },
    "api-key": {
      term: "API key",
      definition: "A secret that a program shows to be allowed to use an API.",
    },
  },
};
