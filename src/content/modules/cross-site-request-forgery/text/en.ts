import type { LocaleText } from "../../types";
import { enSteps } from "./en-steps";

/**
 * Cross-Site Request Forgery module, English. SERVER ONLY.
 * Source: docs/modules/cross-site-request-forgery.md (approved 2026-12-08).
 */
export const en: LocaleText = {
  chapters: {
    happens: "How it happens",
    "keep-out": "Keeping it out",
    "real-app": "In a real app",
  },
  scenarios: {
    "signed-in-as-someone-else": {
      title: "Signed in as someone else",
      summary:
        "Another site signs Ana in to the attacker’s account, and she saves her card there. The sign-in form needs protection too.",
    },
    "blog-next-door": {
      title: "The blog next door",
      summary:
        "The shop’s own blog is hacked. SameSite lets its requests through, but a strict check of the sender doesn’t.",
    },
  },
  steps: enSteps,
  messages: {
    "own-submit": "The shop’s page sends its form",
    "other-submit": "Another site’s page sends the same form",
    "blog-submit": "The blog’s page sends the same form",
    "own-post": "POST /address, from the shop’s page",
    "forged-post": "POST /address, from another site’s page",
    "saved-200": "The address is saved",
    "json-try": "Another site’s page wants to send JSON",
    preflight: "The browser asks: may other.example send this?",
    "preflight-no": "No permission",
    "other-link": "A link on another site’s page",
    "link-get": "GET /address/change, from another site’s link",
    "address-page": "The address page, unchanged",
    "token-page": "The shop’s form, with a token",
    "token-post": "POST /address, with the token",
    "refused-403": "403: refused",
    "action-post": "A Server Action, called by the shop’s page",
    "action-200": "The action’s answer",
    "forged-action": "A Server Action, called by another site’s page",
    "action-refused": "Next.js refuses",
    "forged-api": "POST /api/address, from another site’s page",
    "no-cookie-post": "POST /address, from another site’s page, without the cookie",
    "ask-password": "Please enter your password",
    "own-password": "Ana enters her password",
    "password-post": "POST /address, with the password",
    "other-sign-in": "Another site’s page sends the sign-in form",
    "forged-sign-in": "POST /sign-in, with the attacker’s password",
    "wrong-cookie": "A cookie for the attacker’s account",
    "own-card": "Ana saves her card",
    "card-post": "POST /cards, with the attacker’s cookie",
    "card-200": "The card is saved",
    "same-site-post": "POST /address, from the blog’s page",
  },
  components: {
    "shop-page": {
      name: "Shop’s page",
      kind: "Page from shop.example",
      beginner: {
        summary: "Ana’s own note.",
        analogy: "Like a note in your own handwriting.",
        jobs: ["Says what Ana wants", "Knows the secret word"],
      },
      advanced: {
        summary:
          "A page from the shop’s own origin. It can read the token, and its requests are same-origin.",
        howItWorks:
          "The shop delivers it, with a token in the form if it uses one. When Ana sends the form, the browser adds her cookie and Sec-Fetch-Site: same-origin. No other page can read what’s in it.",
        responsibilities: ["Send the token back", "Change things only with POST and the like"],
        inputs: ["HTML from the shop", "What Ana types"],
        outputs: ["Requests that Ana meant to send"],
        technologies: ["HTML forms", "fetch()", "React"],
        examples: ["knows: k7Q2"],
        advantages: ["The same-origin policy protects its content"],
        limitations: ["A script that gets in (XSS) has the same rights"],
      },
      talksTo: ["Ana’s browser"],
    },
    "other-page": {
      name: "Another site’s page",
      kind: "Page from other.example",
      beginner: {
        summary: "The stranger’s note.",
        analogy: "Like someone who talks to your dog behind your back.",
        jobs: ["Slips a note into the bag", "Never hears the answer"],
      },
      advanced: {
        summary:
          "Any page from another site. It can make the browser send requests to the shop, but it can’t read the answers.",
        howItWorks:
          "It may hold a link, a picture or a form that points to the shop. The web has always allowed that. The browser sends the request with what it knows about the shop, cookies included, unless SameSite says no.",
        responsibilities: ["None: it doesn’t belong to the shop"],
        inputs: ["A visit from Ana"],
        outputs: ["Requests that Ana didn’t make"],
        technologies: ["Any web page"],
        examples: ["can’t read the answer", "JSON: never sent"],
        advantages: ["Links between sites are what makes the web work"],
        limitations: ["Doesn’t know the token, and can’t hide where it comes from"],
      },
      talksTo: ["Ana’s browser"],
    },
    "blog-page": {
      name: "Blog’s page",
      kind: "Page from blog.shop.example",
      beginner: {
        summary: "A note from a neighbour in the same house.",
        analogy: "Like someone who lives on your floor, behind another door.",
        jobs: ["Tells stories about the shop", "Looks like family"],
      },
      advanced: {
        summary: "A page from a subdomain: the same site as the shop, but another origin.",
        howItWorks:
          "Its requests to the shop are same-site, so SameSite cookies go along. But the origin is different, so it can’t read the shop’s pages, and Sec-Fetch-Site says same-site instead of same-origin.",
        responsibilities: ["Be as safe as the shop, or not be trusted by it"],
        inputs: ["A visit from Ana"],
        outputs: ["Same-site requests"],
        technologies: ["WordPress", "Any other web server"],
        examples: ["from: same-site"],
        advantages: ["Can be run by another team"],
        limitations: ["If it’s hacked, SameSite is no protection"],
      },
      talksTo: ["Ana’s browser"],
    },
    browser: {
      name: "Ana’s browser",
      kind: "Browser",
      beginner: {
        summary: "The dog that carries every note.",
        analogy: "Like a friendly dog that takes notes from anyone.",
        jobs: ["Carries the notes", "Always wears Ana’s collar"],
      },
      advanced: {
        summary:
          "Sends the requests, adds the cookies, and tells the server where each request came from.",
        howItWorks:
          "For each request it looks up the cookies of the target, whichever page asked. It also adds Origin and Sec-Fetch-Site, which pages can’t change. For anything a form couldn’t send, it asks the server first.",
        responsibilities: [
          "Add the cookies that SameSite allows",
          "Say truthfully who caused the request",
          "Keep answers from pages of other origins",
        ],
        inputs: ["Pages from many sites"],
        outputs: ["Requests with cookies, Origin and Sec-Fetch-Site"],
        technologies: ["Chrome", "Edge", "Firefox", "Safari"],
        examples: ["adds the cookie", "from: cross-site"],
        advantages: ["Its headers can’t be faked by a page"],
        limitations: ["Doesn’t know what Ana wants"],
      },
      talksTo: ["Shop", "Shop’s page", "Another site’s page", "Blog’s page"],
    },
    shop: {
      name: "Shop",
      kind: "Web server (shop.example)",
      beginner: {
        summary: "The shopkeeper, who has to find out who really wrote the note.",
        analogy: "Like a teacher who checks if a note is really from your parents.",
        jobs: ["Looks at the collar", "Asks for the secret word, or where the note comes from"],
      },
      advanced: {
        summary: "The server. Before it changes something, it checks more than the cookie.",
        howItWorks:
          "The cookie says who’s signed in. A token, or Sec-Fetch-Site and Origin, say whether the shop’s own page asked. Only if both fit does it change anything. GET requests only show things.",
        responsibilities: [
          "Change nothing on GET",
          "Check a token or the sender for every change",
          "Ask for the password again for what matters most",
        ],
        inputs: ["Requests with a cookie"],
        outputs: ["Pages with tokens", "403 for requests it doesn’t trust"],
        technologies: ["Next.js", "Express", "Django", "Rails"],
        examples: ["no word: refused", "cross-site: refused"],
        advantages: ["One check in one place can cover every route"],
        limitations: ["One forgotten route is enough for an attack"],
      },
      talksTo: ["Ana’s browser"],
    },
  },
  // Short texts shown in the scene next to a component's name; `{count}` is replaced.
  badges: {
    "address-ana": "address: Ana’s",
    "address-changed": "address: changed!",
    adds: "adds the cookie",
    "adds-again": "adds it again",
    found: "8f3a = Ana ✓",
    "cant-read": "can’t read the answer",
    "form-arrived": "form: arrived",
    "asks-first": "asks first",
    "json-never": "JSON: never sent",
    "link-changed": "a link changed it!",
    "only-looked": "only looked ✓",
    knows: "knows: k7Q2",
    "word-ok": "k7Q2 ✓",
    "no-word": "no word: refused",
    "from-origin": "from: same-origin",
    "origin-ok": "same-origin ✓",
    "from-cross": "from: cross-site",
    "cross-refused": "cross-site: refused",
    "host-ok": "Origin = Host ✓",
    "host-refused": "Origin ≠ Host: refused",
    "api-unchecked": "API route: not checked",
    "no-cookie": "SameSite: no cookie",
    password: "password, please",
    "wrong-cookie": "cookie: the attacker’s",
    "wrong-account": "card: attacker’s account",
    "from-same": "from: same-site",
    "same-accepted": "same-site: accepted!",
    "same-refused": "same-site: refused",
  },
  glossary: {
    csrf: {
      term: "Cross-site request forgery (CSRF)",
      definition: "Another site makes your browser send a request that you didn’t want.",
    },
    "state-changing-request": {
      term: "State-changing request",
      definition: "A request that changes something on the server, such as saving an address.",
    },
    "ambient-authority": {
      term: "Ambient authority",
      definition: "A right that’s used by itself, like a cookie the browser always adds.",
    },
    "confused-deputy": {
      term: "Confused deputy",
      definition: "Someone with the power to act, who’s tricked into using it for another.",
    },
    "simple-request": {
      term: "Simple request",
      definition: "A request like those a form can send. Any site may cause one.",
    },
    "preflight-request": {
      term: "Preflight request",
      definition: "The browser’s question to the server, before it sends anything unusual.",
    },
    "safe-method": {
      term: "Safe method",
      definition: "An HTTP method that should only read, not change anything, such as GET.",
    },
    "csrf-token": {
      term: "CSRF token",
      definition: "A secret random value in the site’s own forms, which other sites don’t know.",
    },
    "fetch-metadata": {
      term: "Fetch metadata",
      definition:
        "Headers from the browser, such as Sec-Fetch-Site, that say who caused a request.",
    },
    origin: {
      term: "Origin",
      definition: "The scheme, host and port of a page. Also the header that names it.",
    },
    "server-action": {
      term: "Server Action",
      definition: "A Next.js function that runs on the server and is called from a page.",
    },
    "defence-in-depth": {
      term: "Defence in depth",
      definition: "Several layers of protection, so one mistake isn’t enough.",
    },
    "re-authentication": {
      term: "Re-authentication",
      definition: "Asking for the password again before something important.",
    },
  },
};
