import type { LocaleText } from "../../types";
import { enSteps } from "./en-steps";

/**
 * Cross-Site Scripting module, English. SERVER ONLY.
 * Source: docs/modules/cross-site-scripting.md (approved 2026-12-08).
 */
export const en: LocaleText = {
  chapters: {
    happens: "How it happens",
    "ways-in": "Three ways in",
    "keep-out": "Keeping it out",
  },
  scenarios: {
    "cleaned-on-the-way-in": {
      title: "Cleaned on the way in",
      summary:
        "The shop escapes reviews when it saves them, not when it shows them. Old ones still run, and names look wrong.",
    },
    "home-made-filter": {
      title: "The home-made filter",
      summary:
        "The shop removes <script> itself and misses another way in. A tested library catches it.",
    },
  },
  steps: enSteps,
  messages: {
    "page-request": "GET the lamp’s page",
    "reviews-query": "The shop asks for the reviews",
    "good-rows": "A normal review",
    "good-page": "The page, with a normal review",
    "bad-rows": "Two reviews, one of them bad",
    "bad-page": "The page, with a review that runs",
    "script-request": "GET /account, sent by the script, with Ana’s cookie",
    "script-200": "Ana’s account page",
    "bad-review": "A “review” that’s really code",
    "insert-review": "The shop saves the bad review",
    "bad-link": "A link to the shop, with bad text in it",
    "search-request": "The search, with the bad text in the address",
    "search-page": "The results page repeats the bad text",
    "hash-link": "A link to the shop, with bad text after the #",
    "lamp-request": "GET the lamp’s page, without the part after the #",
    "lamp-page": "A clean page",
    "escaped-page": "The page, with the bad review escaped",
    "html-rows": "A review with HTML in it",
    "html-page": "The page, with the review’s HTML",
    "clean-html": "The review’s HTML, cleaned",
    "bad-address": "A link that’s really code",
    "csp-page": "The page, with a Content Security Policy",
    "insert-escaped": "The shop saves the review, already escaped",
    "old-rows": "Reviews saved before the change",
    "name-twice": "A name that’s escaped twice",
    "html-review": "A review with HTML in it",
    "insert-html": "The filter found no <script>, so it’s saved",
  },
  components: {
    attacker: {
      name: "Attacker",
      kind: "Anyone on the internet",
      beginner: {
        summary: "Someone who writes bad notes.",
        analogy: "Like a child who writes “Simon says” on every note.",
        jobs: ["Pins a bad note on the board", "Or gives it to you to carry"],
      },
      advanced: {
        summary:
          "Anyone who can get text into your pages: through a form, a link, or another system.",
        howItWorks:
          "The attacker never runs anything on the shop’s servers, and doesn’t break into Ana’s computer. It’s enough to write some text and wait: the shop delivers it, and Ana’s browser runs it.",
        responsibilities: ["Find a place where text isn’t escaped"],
        inputs: ["Any form, address or message that the shop shows again"],
        outputs: ["Text that looks like code to a browser"],
        technologies: ["A browser is enough"],
        examples: ["A review that runs", "A link with bad text in it"],
        advantages: ["One missed place is enough"],
        limitations: ["Can’t do anything where text is always shown as text"],
      },
      talksTo: ["Shop", "Ana’s browser"],
    },
    shop: {
      name: "Shop",
      kind: "Web server (shop.example)",
      beginner: {
        summary: "The play centre, with the robot that reads the notes.",
        analogy: "Like a school that reads out messages every morning.",
        jobs: ["Collects the notes", "Passes them on to everyone who comes"],
      },
      advanced: {
        summary: "Saves reviews, builds pages, and sends the security headers.",
        howItWorks:
          "It takes other people’s text in, and gives it out again in HTML. Whatever it puts into HTML, it must escape for that place. It also sends the headers that turn on CSP and Trusted Types, and sets HttpOnly on its cookies.",
        responsibilities: [
          "Keep reviews as people typed them",
          "Escape everything it puts into HTML",
          "Send a Content Security Policy",
        ],
        inputs: ["Reviews", "Requests for pages"],
        outputs: ["HTML pages", "Security headers"],
        technologies: ["Next.js", "Express", "Django", "Any other web framework"],
        examples: ["repeats the link", "sees only /lamp"],
        advantages: ["One template engine that escapes protects every page"],
        limitations: ["Can’t see what the front-end code does in the browser"],
      },
      talksTo: ["Reviews DB", "Ana’s browser"],
    },
    reviews: {
      name: "Reviews DB",
      kind: "Database",
      beginner: {
        summary: "The board with all the notes.",
        analogy: "Like a pinboard that takes every note, nice or not.",
        jobs: ["Keeps every note", "Doesn’t read them"],
      },
      advanced: {
        summary:
          "Keeps what people typed, unchanged. It can’t know what’s dangerous, because that depends on where the text is shown.",
        howItWorks:
          "The same review is harmless in a spreadsheet, and code in a careless page. So the database stores the original, and each place that shows it does its own escaping.",
        responsibilities: ["Store the original text"],
        inputs: ["Reviews"],
        outputs: ["The same reviews, unchanged"],
        technologies: ["PostgreSQL", "MySQL", "MongoDB"],
        examples: ["saved for everyone", "a bad review"],
        advantages: ["The original is never damaged"],
        limitations: ["Everything in it has to be treated as untrusted"],
      },
      talksTo: ["Shop"],
    },
    browser: {
      name: "Ana’s browser",
      kind: "Browser",
      beginner: {
        summary: "Brings the notes to Ana.",
        analogy: "Like a very obedient helper, who does what the paper says.",
        jobs: ["Fetches the page", "Does what’s written in it"],
      },
      advanced: {
        summary:
          "Reads the HTML, runs the scripts in it, and enforces CSP, Trusted Types and HttpOnly.",
        howItWorks:
          "It trusts whatever comes from shop.example, because it can’t know who wrote which part. That’s why the shop has to mark the difference: by escaping, and by telling the browser which scripts are its own.",
        responsibilities: [
          "Build the page from the HTML",
          "Keep different origins apart",
          "Block what the shop’s policy doesn’t allow",
        ],
        inputs: ["HTML, scripts and headers from the shop", "Links from anywhere"],
        outputs: ["The page", "Requests to the shop"],
        technologies: ["Chrome", "Edge", "Firefox", "Safari"],
        examples: ["not on the list", "unchecked: refused"],
        advantages: ["Enforces the policy, even if the page’s own code is careless"],
        limitations: ["Can’t tell the shop’s code from code that got in"],
      },
      talksTo: ["Shop", "Product page"],
    },
    page: {
      name: "Product page",
      kind: "Document (the DOM)",
      beginner: {
        summary: "What Ana sees. Here the robot reads, or obeys.",
        analogy: "Like a stage: here you see if a note is read out or acted out.",
        jobs: ["Shows the lamp and its reviews", "Shows if a note was obeyed"],
      },
      advanced: {
        summary:
          "The DOM that the browser builds. Text becomes code here, in the shop’s own origin.",
        howItWorks:
          "Text can enter in two ways: in the HTML that the server sent, or later, when front-end code adds it. Safe sinks such as textContent, and React’s { }, always make it text. Unsafe ones such as innerHTML read it as HTML.",
        responsibilities: ["Show other people’s text as text", "Clean HTML before adding it"],
        inputs: ["HTML from the server", "Values from the front-end code"],
        outputs: ["What Ana sees and clicks"],
        technologies: ["HTML", "JavaScript", "React"],
        examples: ["it ran!", "just text ✓"],
        advantages: ["React escapes by default"],
        limitations: ["One use of innerHTML can undo that"],
      },
      talksTo: ["Ana’s browser"],
    },
  },
  // Short texts shown in the scene next to a component's name; `{count}` is replaced.
  badges: {
    nice: "“Nice lamp!”",
    ran: "it ran!",
    "reads-page": "reads the page",
    "looks-like-ana": "looks like Ana",
    "fake-box": "fake sign-in box",
    saved: "saved for everyone",
    "ran-again": "ran again",
    repeats: "repeats the link",
    "nothing-saved": "nothing saved",
    "sees-lamp": "sees only /lamp",
    "own-code": "our own code adds it",
    "bad-review": "a bad review",
    "just-text": "just text ✓",
    "raw-ran": "raw HTML: it ran!",
    cleaned: "cleaned ✓",
    "link-refused": "bad link refused ✓",
    slipped: "one slipped in",
    "not-on-list": "not on the list",
    unchecked: "unchecked: refused",
    "cookie-hidden": "cookie: hidden",
    "nothing-ran": "nothing ran ✓",
    "new-escaped": "new ones: escaped",
    "old-ran": "old review ran!",
    ben: "Ben &amp; Co",
    removes: "removes <script>",
    "code-removed": "code removed ✓",
  },
  glossary: {
    xss: {
      term: "Cross-site scripting (XSS)",
      definition: "Someone else’s text ends up running as code in your page.",
    },
    "untrusted-data": {
      term: "Untrusted data",
      definition: "Anything your app didn’t create itself: forms, addresses, saved text, APIs.",
    },
    "same-origin-policy": {
      term: "Same-origin policy",
      definition: "The browser’s rule that keeps one site’s scripts out of another site’s pages.",
    },
    "stored-xss": {
      term: "Stored XSS",
      definition: "The bad text is saved, then shown to everyone who opens the page.",
    },
    "reflected-xss": {
      term: "Reflected XSS",
      definition: "The bad text is in a link, and the server repeats it in its answer.",
    },
    "dom-based-xss": {
      term: "DOM-based XSS",
      definition: "The page’s own front-end code puts the bad text into the page.",
    },
    "source-and-sink": {
      term: "Source and sink",
      definition: "Where text comes in (the address), and where it can run (innerHTML).",
    },
    "output-encoding": {
      term: "Output encoding",
      definition: "Escaping special characters, so the browser shows text as text: < as &lt;.",
    },
    "html-sanitizer": {
      term: "HTML sanitizer",
      definition: "A library that keeps safe HTML and removes everything that could run.",
    },
    "escape-hatch": {
      term: "Escape hatch",
      definition: "A way around a framework’s protection, such as dangerouslySetInnerHTML.",
    },
    csp: {
      term: "Content Security Policy (CSP)",
      definition: "A header that tells the browser which scripts may run in the page.",
    },
    nonce: {
      term: "Nonce",
      definition: "A random word, new for each page, that marks the site’s own scripts.",
    },
    "trusted-types": {
      term: "Trusted Types",
      definition: "A browser rule: dangerous sinks refuse plain strings, so values get checked.",
    },
  },
};
