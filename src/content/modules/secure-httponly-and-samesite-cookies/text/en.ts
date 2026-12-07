import type { LocaleText } from "../../types";
import { enSteps } from "./en-steps";

/**
 * Secure, HttpOnly and SameSite Cookies module, English. SERVER ONLY.
 * Source: docs/modules/secure-httponly-and-samesite-cookies.md (approved 2026-12-07).
 */
export const en: LocaleText = {
  chapters: {
    secret: "Keeping it secret",
    asks: "When another site asks",
    belongs: "Where it belongs",
  },
  scenarios: {
    "script-that-stayed": {
      title: "The script that stayed",
      summary:
        "A bad script can’t read the HttpOnly cookie. But while the page is open, it can still act as Ana.",
    },
    "signed-out-after-paying": {
      title: "Signed out after paying",
      summary:
        "The payment site sends Ana back with a form. Lax holds her cookie back, and the shop’s new one replaces it.",
    },
  },
  steps: enSteps,
  messages: {
    "http-cookie": "GET /orders over plain HTTP, with the cookie",
    "stolen-cookie": "The cookie, read by a script",
    "bad-page": "A page that causes a request",
    "forced-request": "POST /account/email, caused by another site, with the cookie",
    "http-no-cookie": "GET /orders over plain HTTP, without the cookie",
    "to-https": "301: use HTTPS",
    "https-cookie": "GET /orders over HTTPS, with the cookie",
    "orders-200": "The orders page",
    "empty-copy": "What the script could read: nothing",
    "orders-cookie": "GET /orders, with the cookie",
    "blog-request": "GET the blog, without the shop’s cookie",
    "blog-page": "The blog’s page, with a picture from the shop",
    "picture-cookie": "GET the picture, with the cookie",
    picture: "The picture",
    "other-request": "GET another site’s page",
    "other-page": "Another site’s page, with a picture from the shop",
    "picture-no-cookie": "GET the picture, without the cookie",
    "link-page": "A page with a link to Ana’s order",
    "order-no-cookie": "GET the order, without the cookie",
    "sign-in-page": "Please sign in",
    "order-cookie": "GET the order, with the cookie",
    "order-200": "Ana’s order",
    "form-page": "A page with a hidden form",
    "form-no-cookie": "POST /account/email, without the cookie",
    refused: "401: refused",
    "page-request": "GET the shop’s home page",
    "page-with-chat": "The shop’s page, with a chat box from another site",
    "chat-no-cookie": "The chat box calls home, without its cookie",
    "chat-cookie": "The chat box calls home, with its cookie",
    "chat-partitioned": "The chat box calls home, with this shop’s own copy",
    "chat-answer": "The chat box",
    "set-domain": "A cookie for shop.example and all its subdomains",
    "blog-with-cookie": "GET the blog, with the shop’s cookie",
    "set-host": "A __Host- cookie, and the old one deleted",
    "orders-host-cookie": "GET /orders, with the __Host- cookie",
    "email-change": "POST /account/email, sent by the script, with the cookie",
    "email-200": "200: the email address is changed",
    pay: "POST /pay: Ana pays",
    "return-form": "A form that goes back to the shop",
    "paid-post": "POST /paid, without the cookie",
    "guest-cookie": "Please sign in, and a new guest cookie",
  },
  components: {
    browser: {
      name: "Ana’s browser",
      kind: "Browser",
      beginner: {
        summary: "Wears the sticker and follows the rules on it.",
        analogy: "Like a child who remembers when to keep a hand in the pocket.",
        jobs: ["Keeps the sticker", "Reads its rules before showing it to anyone"],
      },
      advanced: {
        summary:
          "Stores each cookie with its attributes, and decides for every request whether to send it.",
        howItWorks:
          "For each request it goes through its cookies: does the host match, and the path? Is it HTTPS, if the cookie is Secure? Is it same-site, or may SameSite let it pass? Only cookies that pass every check go along. Scripts get the same list without the HttpOnly ones.",
        responsibilities: [
          "Keep each cookie’s attributes",
          "Check them on every request",
          "Reject cookies that break the rules of their name",
        ],
        inputs: ["Set-Cookie headers", "Pages from any site"],
        outputs: ["Requests, with or without cookies"],
        technologies: ["Chrome", "Edge", "Firefox", "Safari"],
        examples: ["http: cookie stays here", "Strict: cookie stays here"],
        advantages: ["The rules hold, even if the page’s own code is careless"],
        limitations: ["Browsers differ in their defaults and in what they block"],
      },
      talksTo: ["Shop", "Shop blog", "Another site", "Café Wi-Fi"],
    },
    wifi: {
      name: "Café Wi-Fi",
      kind: "Network",
      beginner: {
        summary: "The open path between you and the desk, where others can look.",
        analogy: "Like passing a note through a busy classroom.",
        jobs: ["Carries your messages", "Can read the ones that aren’t sealed"],
      },
      advanced: {
        summary:
          "Any network in between. Over HTTP it can read and change everything; over HTTPS it can’t.",
        howItWorks:
          "Every packet passes through it. Plain HTTP is readable text, cookies included, and can even be answered with a redirect. HTTPS encrypts the whole request, so only the host’s name and the amount of data can be guessed.",
        responsibilities: ["Forward packets"],
        inputs: ["Packets from the browser"],
        outputs: ["Packets to the shop"],
        technologies: ["Wi-Fi hotspots", "Company networks", "Internet providers"],
        examples: ["overheard: 8f3a", "sees only scramble"],
        advantages: ["It’s how you get online at all"],
        limitations: ["You can’t know who runs it, or who’s listening"],
      },
      talksTo: ["Ana’s browser", "Shop"],
    },
    shop: {
      name: "Shop",
      kind: "Web server (shop.example)",
      beginner: {
        summary: "The desk that gave you the sticker, and wrote the rules on it.",
        analogy: "Like the lady at the play centre’s desk.",
        jobs: ["Writes the rules on the sticker", "Recognises you by its number"],
      },
      advanced: {
        summary: "Sets the session cookie and its attributes, and reads it on each request.",
        howItWorks:
          "The attributes travel once, in Set-Cookie. After that the browser sends only the name and the value, so the shop can’t see how a cookie was set. A __Host- name is the exception: the browser wouldn’t have kept it otherwise.",
        responsibilities: [
          "Set Secure, HttpOnly and SameSite on every session cookie",
          "Leave Domain out",
          "Check each request that changes something",
        ],
        inputs: ["Requests, with or without the cookie"],
        outputs: ["Pages", "Set-Cookie headers"],
        technologies: ["Any web server or framework"],
        examples: ["8f3a = Ana ✓", "form: without the cookie"],
        advantages: ["One line of configuration protects every request"],
        limitations: ["Relies on the browser to follow the rules"],
      },
      talksTo: ["Ana’s browser"],
    },
    blog: {
      name: "Shop blog",
      kind: "Web server (blog.shop.example)",
      beginner: {
        summary: "Another room in the same play centre.",
        analogy: "Like the reading corner next to the ball pit.",
        jobs: ["Tells stories about the shop", "Counts as family"],
      },
      advanced: {
        summary: "A subdomain: the same site as the shop, but another origin.",
        howItWorks:
          "Its pages can cause same-site requests to the shop, so SameSite doesn’t stop them. Whether it also receives the shop’s cookies depends on Domain: without it, they stay with the shop.",
        responsibilities: ["Serve the blog", "Be as safe as the shop, or be kept apart from it"],
        inputs: ["Requests for pages"],
        outputs: ["Pages, with pictures and links to the shop"],
        technologies: ["WordPress", "Any other web server"],
        examples: ["same site", "gets 8f3a too"],
        advantages: ["Works with the shop without special cookies"],
        limitations: ["If it’s hacked, SameSite is no protection"],
      },
      talksTo: ["Ana’s browser"],
    },
    other: {
      name: "Another site",
      kind: "Web server (other.example)",
      beginner: {
        summary: "Any other place. It may be friendly or not, and your sticker can’t tell.",
        analogy: "Like a house across the road.",
        jobs: ["Shows you its own pages", "May point you to the shop, or try to trick you"],
      },
      advanced: {
        summary:
          "A different registrable domain. Links, forms, frames and scripts from it cause cross-site requests.",
        howItWorks:
          "It never talks to the shop itself. Its page runs in Ana’s browser and makes that send requests, and the browser would add Ana’s cookies. SameSite decides whether it may. The rule is the same for a search engine, a payment page and an attacker.",
        responsibilities: ["Serve its own pages"],
        inputs: ["Visits from Ana"],
        outputs: ["Pages with links, forms, pictures and frames"],
        technologies: ["Any website"],
        examples: ["not the same site", "chat: who are you?"],
        advantages: ["The web lives from links between sites"],
        limitations: ["The browser can’t tell good intentions from bad ones"],
      },
      talksTo: ["Ana’s browser"],
    },
  },
  // Short texts shown in the scene next to a component's name; `{count}` is replaced.
  badges: {
    overheard: "overheard: 8f3a",
    read: "read: 8f3a",
    "for-someone": "sent for someone else",
    "stays-http": "http: cookie stays here",
    "nothing-heard": "nothing to overhear",
    scramble: "sees only scramble",
    found: "8f3a = Ana ✓",
    "script-nothing": "script reads: nothing",
    "got-none": "got no cookie",
    "same-site": "same site",
    "another-site": "not the same site",
    with: "with the cookie",
    without: "without the cookie",
    "strict-stays": "Strict: cookie stays here",
    who: "who are you?",
    "link-with": "link: with the cookie",
    "form-without": "form: without the cookie",
    "chat-who": "chat: who are you?",
    "none-hello": "None: hello again",
    blocked: "blocked here",
    "own-jar": "Partitioned: own jar",
    "gets-too": "gets 8f3a too",
    "no-cookie": "no cookie",
    "only-here": "only here ✓",
    "all-rules": "all rules on ✓",
    "email-changed": "email changed · 200 OK",
    "page-closed": "page closed",
    "post-stays": "POST: cookie stays here",
    guest: "cookie: guest",
  },
  glossary: {
    "cookie-attribute": {
      term: "Cookie attribute",
      definition: "A rule the server adds to a cookie, which the browser follows.",
    },
    "secure-cookie": {
      term: "Secure cookie",
      definition: "A cookie the browser sends only over HTTPS.",
    },
    eavesdropper: {
      term: "Eavesdropper",
      definition: "Someone on the network who listens to what passes by.",
    },
    "httponly-cookie": {
      term: "HttpOnly cookie",
      definition: "A cookie that scripts in the page can’t read.",
    },
    "injected-script": {
      term: "Injected script",
      definition: "An attacker’s code that runs in a site’s own page (XSS).",
    },
    site: {
      term: "Site",
      definition: "The scheme and the registrable domain, such as https and shop.example.",
    },
    "registrable-domain": {
      term: "Registrable domain",
      definition: "The part of a name that one owner registers: shop.example, shop.co.uk.",
    },
    "samesite-cookie": {
      term: "SameSite cookie",
      definition: "A cookie whose SameSite rule says if it’s sent when another site asks.",
    },
    "cross-site-request": {
      term: "Cross-site request",
      definition: "A request to one site that a page of another site caused.",
    },
    "top-level-navigation": {
      term: "Top-level navigation",
      definition: "Going to a new page, so the address bar changes.",
    },
    "safe-method": {
      term: "Safe method",
      definition: "An HTTP method that should only read, not change anything, such as GET.",
    },
    "third-party-cookie": {
      term: "Third-party cookie",
      definition: "A cookie of another site than the one in the address bar.",
    },
    "partitioned-cookie": {
      term: "Partitioned cookie",
      definition: "A third-party cookie kept in a separate jar for each site it’s used on.",
    },
    "host-only-cookie": {
      term: "Host-only cookie",
      definition: "A cookie without Domain: only the exact host that set it gets it back.",
    },
    "cookie-prefix": {
      term: "Cookie prefix",
      definition:
        "The start of a cookie’s name, such as __Host-, that makes browsers insist on rules.",
    },
  },
};
