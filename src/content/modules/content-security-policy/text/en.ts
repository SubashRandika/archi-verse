import type { LocaleText } from "../../types";
import { enSteps } from "./en-steps";

/**
 * Content Security Policy module, English. SERVER ONLY.
 * Source: docs/modules/content-security-policy.md (approved 2026-12-08).
 */
export const en: LocaleText = {
  chapters: {
    list: "The guest list",
    who: "Who’s on the list?",
    "real-app": "In a real app",
  },
  scenarios: {
    "quick-fix": {
      title: "The quick fix",
      summary:
        "The chat box breaks, so someone adds 'unsafe-inline'. It works again, and so does the attacker’s code.",
    },
    "wristband-never-changed": {
      title: "The wristband that never changed",
      summary:
        "The shop uses the same nonce every day, so that it can cache its pages. The attacker simply copies it.",
    },
  },
  steps: enSteps,
  messages: {
    "page-request": "GET the lamp’s page",
    "chat-request": "GET the chat box’s script",
    "chat-script": "The chat box’s script",
    "bad-request": "GET the bad script",
    "bad-script": "The bad script",
    "page-open": "The page, without a policy",
    "page-list": "The page, with a list of addresses",
    "stolen-data": "The script wants to send what it read",
    "picture-request": "GET a picture from the helper site",
    picture: "The picture",
    "page-upload": "The page, with a bad script on an allowed address",
    "upload-request": "GET a script that someone uploaded",
    "upload-script": "The uploaded script",
    "page-nonce": "The page, with the nonce 4Xb2",
    "page-nonce-next": "The page, with a new nonce: 9Km7",
    "wants-more": "The chat box wants to load a second script",
    "page-dynamic": "The page, with a nonce and strict-dynamic",
    "more-request": "GET the second script",
    "more-script": "The chat box’s second script",
    "page-report": "The page, with a policy on trial",
    report: "A report: this would have been blocked",
    "page-hash": "A ready-made page, with a hash",
    "page-inline-chat": "The page, with inline code for the chat",
    "page-unsafe": "The page, with 'unsafe-inline'",
    "page-copied": "The page, with a copied nonce in a review",
  },
  components: {
    shop: {
      name: "Shop",
      kind: "Web server (shop.example)",
      beginner: {
        summary: "Ana’s mum. She decides who’s invited.",
        analogy: "Like a teacher who makes the list for the school trip.",
        jobs: ["Writes the list", "Hands out the wristbands"],
      },
      advanced: {
        summary: "Sends the policy with every response, and marks its own scripts.",
        howItWorks:
          "For each page it creates a nonce, puts it into the Content-Security-Policy header, and into the script tags of its own template. Ready-made pages get hashes instead. It also receives the reports.",
        responsibilities: [
          "Send a policy with every response",
          "Create a new nonce each time",
          "Read the reports",
        ],
        inputs: ["Requests for pages", "Violation reports"],
        outputs: ["Pages with a policy"],
        technologies: ["Next.js (proxy.ts)", "Express with Helmet", "nginx", "A CDN"],
        examples: ["built now: nonce", "would stop: chat"],
        advantages: ["One header protects the whole page"],
        limitations: ["Doesn’t remove the bug that let the script in"],
      },
      talksTo: ["Ana’s browser"],
    },
    browser: {
      name: "Ana’s browser",
      kind: "Browser",
      beginner: {
        summary: "The doorman, who follows the list.",
        analogy: "Like a doorman who can’t be talked round.",
        jobs: ["Checks everyone at the door", "Writes down whom he stopped"],
      },
      advanced: {
        summary: "Reads the policy, and checks every script, picture and connection against it.",
        howItWorks:
          "Before it fetches or runs anything, it looks for the matching directive, or default-src. A script passes if its nonce or hash is listed, or, in an allowlist, its address. Whatever doesn’t pass is blocked, and reported if the policy says where to.",
        responsibilities: [
          "Enforce the policy",
          "Refuse inline code without a mark",
          "Send reports",
        ],
        inputs: ["A page and its policy"],
        outputs: ["Only what’s allowed", "Violation reports"],
        technologies: ["Chrome", "Edge", "Firefox", "Safari"],
        examples: ["list: shop + helper", "nonce matches ✓"],
        advantages: ["Works even if the page’s own code is careless"],
        limitations: ["Only as good as the policy it gets"],
      },
      talksTo: ["Shop", "Product page", "Helper site", "Attacker’s site"],
    },
    page: {
      name: "Product page",
      kind: "Document",
      beginner: {
        summary: "The party.",
        analogy: "Like a living room full of guests.",
        jobs: ["Is where the fun happens", "Suffers if the wrong guest comes in"],
      },
      advanced: {
        summary:
          "The document that the policy protects. Scripts that pass run here, with all the shop’s rights.",
        howItWorks:
          "It’s made from the shop’s HTML, which may also contain text from others. Every script in it has the same rights, so the policy decides at the door: a script runs completely, or not at all.",
        responsibilities: ["Run the allowed scripts"],
        inputs: ["HTML from the shop", "Scripts that passed"],
        outputs: ["What Ana sees and clicks"],
        technologies: ["HTML", "JavaScript", "React"],
        examples: ["chat: runs", "bad script ran!"],
        advantages: ["Needs few changes for a strict policy"],
        limitations: ["onclick code and javascript: links have to go"],
      },
      talksTo: ["Ana’s browser"],
    },
    helper: {
      name: "Helper site",
      kind: "Third party (helper.example)",
      beginner: {
        summary: "The magician, whom Ana’s mum invited.",
        analogy: "Like a clown you book for a party: a guest, but not family.",
        jobs: ["Does a useful trick", "Brings a rabbit"],
      },
      advanced: {
        summary:
          "A third party whose script the shop wants: chat, analytics, payment. It may load more scripts.",
        howItWorks:
          "Its script runs in the shop’s page with the shop’s rights, so inviting it is a matter of trust. With a nonce, the shop invites this one script. strict-dynamic also lets in what that script loads.",
        responsibilities: ["Deliver the script it promised, and nothing else"],
        inputs: ["Requests from the browser"],
        outputs: ["Scripts", "Pictures"],
        technologies: ["Chat widgets", "Analytics", "Tag managers", "Public script CDNs"],
        examples: ["2nd script: stopped", "address: on the list"],
        advantages: ["Saves the shop a lot of work"],
        limitations: ["If it’s hacked, so is the shop’s page"],
      },
      talksTo: ["Ana’s browser"],
    },
    attacker: {
      name: "Attacker’s site",
      kind: "Web server (bad.example)",
      beginner: {
        summary: "The naughty child, whom nobody invited.",
        analogy: "Like someone who tries every door in the street.",
        jobs: ["Tries to get in", "Eats the cake if it can"],
      },
      advanced: {
        summary:
          "Hosts the script that an injected tag points to. With a good policy, the browser never goes there.",
        howItWorks:
          "The attacker gets a script tag into the shop’s page, for example in a review, and waits. Without a policy the browser fetches the script and runs it. With one, it stops before the request.",
        responsibilities: ["None: it doesn’t belong to the shop"],
        inputs: ["Requests that an injected tag causes"],
        outputs: ["A script that the shop doesn’t want"],
        technologies: ["Any web server"],
        examples: ["not on the list", "no wristband"],
        advantages: ["One page without a policy is enough"],
        limitations: ["Can’t know a nonce that’s new each time"],
      },
      talksTo: ["Ana’s browser"],
    },
  },
  // Short texts shown in the scene next to a component's name; `{count}` is replaced.
  badges: {
    "chat-runs": "chat: runs",
    "bad-ran": "bad script ran!",
    list: "list: shop + helper",
    "not-on-list": "not on the list",
    "one-in": "one got in",
    "may-not-send": "may not send there",
    "picture-ok": "picture: allowed",
    "address-ok": "address: on the list",
    "band-one": "wristband: 4Xb2",
    "band-two": "wristband: 9Km7",
    "no-band": "no wristband",
    "second-stopped": "2nd script: stopped",
    "may-bring": "guests may bring guests",
    "chat-works": "chat: works ✓",
    test: "test: stops nobody",
    "would-stop": "would stop: chat",
    "for-real": "for real ✓",
    "built-now": "built now: nonce",
    "nonce-ok": "nonce matches ✓",
    "ready-made": "ready-made: hash",
    "hash-ok": "hash matches ✓",
    "no-match": "no match",
    "chat-broken": "chat: broken",
    "inline-all": "inline: all allowed",
    "bad-code-ran": "bad code ran!",
    always: "always: 4Xb2",
    copied: "copied: 4Xb2",
    "band-copied": "wristband: 4Xb2?",
  },
  glossary: {
    csp: {
      term: "Content Security Policy (CSP)",
      definition: "A header that tells the browser what a page may load and run.",
    },
    "injected-script": {
      term: "Injected script",
      definition: "An attacker’s code that gets into a site’s own page (XSS).",
    },
    directive: {
      term: "Directive",
      definition: "One rule of a policy, such as script-src for scripts.",
    },
    "inline-script": {
      term: "Inline script",
      definition: "Code that’s written in the page itself, not in a file of its own.",
    },
    "fetch-directive": {
      term: "Fetch directive",
      definition: "A rule about where one kind of thing may be loaded from, such as img-src.",
    },
    allowlist: {
      term: "Allowlist",
      definition: "A list of what’s allowed. In a CSP: the addresses scripts may come from.",
    },
    "strict-csp": {
      term: "Strict CSP",
      definition: "A policy that marks each trusted script with a nonce or a hash.",
    },
    nonce: {
      term: "Nonce",
      definition: "A random word, new for each response, that marks the site’s own scripts.",
    },
    "strict-dynamic": {
      term: "strict-dynamic",
      definition: "A word in a policy: a trusted script may load other scripts.",
    },
    "report-only-mode": {
      term: "Report-only mode",
      definition: "A test: the browser reports what it would block, and blocks nothing.",
    },
    "violation-report": {
      term: "Violation report",
      definition: "The browser’s message to the site that something broke the policy.",
    },
    hash: {
      term: "Hash",
      definition: "A fingerprint of a script’s content. Change one letter, and it’s another.",
    },
    sri: {
      term: "Subresource Integrity (SRI)",
      definition: "A hash in the script tag, so the browser runs the file only if it fits.",
    },
  },
};
