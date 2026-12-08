import type { LocaleText } from "../../types";
import { enSteps } from "./en-steps";

/**
 * Clickjacking module, English. SERVER ONLY.
 * Source: docs/modules/clickjacking.md (approved 2026-12-08).
 */
export const en: LocaleText = {
  chapters: {
    "the-trick": "The trick",
    "not-in-frame": "Not in your frame",
    "real-app": "In a real app",
  },
  scenarios: {
    "guards-itself": {
      title: "The letter that guards itself",
      summary:
        "The shop uses a script to break out of frames. The trick page’s frame simply doesn’t allow scripts.",
    },
    "no-frame": {
      title: "No frame at all",
      summary:
        "Two windows and a double click: a trick that the framing headers can’t stop. The shop has to ask Ana.",
    },
  },
  steps: enSteps,
  messages: {
    "open-friend": "Ana opens her friend’s page",
    "open-trick": "Ana opens the trick page",
    "frame-tag": "The page has a frame: show the shop here",
    "frame-request": "GET the shop’s page, for a frame",
    "page-open": "The shop’s page: anyone may frame it",
    "page-none": "The shop’s page: nobody may frame it",
    "page-friend": "The shop’s page: itself and a friend may frame it",
    "click-balloon": "Ana clicks on the balloon",
    "click-order": "The click lands on the hidden button",
    "order-post": "The order, from the shop’s own page",
    "frame-request-plain": "GET the shop’s page, without the cookie",
    "page-signed-out": "The shop’s page, for someone who isn’t signed in",
    "order-plain": "The order, without the cookie",
    "buy-tag": "The page has a frame: show the Buy button here",
    "buy-request": "GET the Buy button",
    "buy-button": "The Buy button: everyone may frame it",
    "click-buy": "The click lands on the hidden Buy button",
    "confirm-request": "A window of the shop’s own opens",
    "confirm-page": "Order a lamp? (nobody may frame this)",
    "confirm-no": "Ana says no",
    "own-visit": "The shop’s page opens in a window of its own",
    "page-script": "The shop’s page, with a script as a guard",
    "click-one": "The first click",
    "order-own": "The second click: an order",
  },
  components: {
    browser: {
      name: "Ana’s browser",
      kind: "Browser",
      beginner: {
        summary: "Ana’s hand, with the pen.",
        analogy: "Like a pen: it writes on whatever lies under it.",
        jobs: ["Shows Ana the pages", "Clicks where Ana clicks"],
      },
      advanced: {
        summary:
          "Shows pages and frames, sends each click to whatever is on top, and obeys frame-ancestors.",
        howItWorks:
          "When a page has a frame, the browser fetches the framed page, reads its headers, and compares frame-ancestors with every page around it. If one doesn’t fit, the frame stays empty. A click goes to the topmost thing under the mouse, even if it’s invisible.",
        responsibilities: [
          "Check who may frame a page",
          "Keep the outer and inner page apart",
          "Hold back cookies, if SameSite says so",
        ],
        inputs: ["Pages and their headers", "Ana’s clicks"],
        outputs: ["Requests", "Filled or empty frames"],
        technologies: ["Chrome", "Edge", "Firefox", "Safari"],
        examples: ["order a lamp?", "shop: works ✓"],
        advantages: ["Enforces the header, whatever the outer page does"],
        limitations: ["Can’t know what Ana meant to click on"],
      },
      talksTo: ["Trick page", "Friend’s page", "Shop"],
    },
    trick: {
      name: "Trick page",
      kind: "Document (other.example)",
      beginner: {
        summary: "The stranger’s birthday card.",
        analogy: "Like a wrapped present with something else inside.",
        jobs: ["Looks nice", "Hides what’s underneath"],
      },
      advanced: {
        summary: "Shows Ana a harmless button, with somebody else’s page lying invisibly over it.",
        howItWorks:
          "It frames a real page of another site and makes it see-through. It can’t read that page or press its buttons. So it needs a real click from Ana, and gives her a reason to click.",
        responsibilities: ["None: it doesn’t belong to the shop"],
        inputs: ["A page that may be framed"],
        outputs: ["A click that Ana didn’t mean"],
        technologies: ["Any web page"],
        examples: ["win a balloon!", "just a balloon"],
        advantages: ["Needs no bug in the other site"],
        limitations: ["One header stops it"],
      },
      talksTo: ["Ana’s browser", "Shop, in a frame"],
    },
    friend: {
      name: "Friend’s page",
      kind: "Document (friend.example)",
      beginner: {
        summary: "The scrapbook with a window.",
        analogy: "Like a picture frame on your friend’s wall.",
        jobs: ["Shows the shop’s postcard", "Doesn’t hide anything"],
      },
      advanced: {
        summary: "Frames the shop’s page openly, because the shop allows it.",
        howItWorks:
          "It uses the same iframe as the trick page. To the browser, the only difference is its origin, which the shop has put into frame-ancestors.",
        responsibilities: ["Show the frame visibly", "Be worth the shop’s trust"],
        inputs: ["The shop’s page"],
        outputs: ["A page with the shop in it"],
        technologies: ["Blogs", "Partner sites", "Dashboards"],
        examples: ["a lamp blog"],
        advantages: ["Visitors see the lamp without leaving"],
        limitations: ["If it’s hacked, it can trick the shop’s visitors"],
      },
      talksTo: ["Ana’s browser", "Shop, in a frame"],
    },
    frame: {
      name: "Shop, in a frame",
      kind: "Frame (iframe)",
      beginner: {
        summary: "The letter underneath.",
        analogy: "Like a postcard behind a window in a page.",
        jobs: ["Shows the shop in another page", "Takes the click, seen or unseen"],
      },
      advanced: {
        summary:
          "The shop’s real page, loaded inside another one. It works as always, and can’t tell whether Ana sees it.",
        howItWorks:
          "It’s a page with a server, scripts and, perhaps, a signed-in user. Its requests come from the shop’s own origin, so they pass every CSRF check. Only the headers it came with decide whether it’s shown.",
        responsibilities: ["Do nothing that matters with a single click"],
        inputs: ["The shop’s page", "Clicks"],
        outputs: ["Real requests to the shop"],
        technologies: ["iframe", "Payment buttons", "Maps", "Video players"],
        examples: ["shows the shop", "stays empty"],
        advantages: ["Useful: one site’s service inside another"],
        limitations: ["The outer page decides how it looks"],
      },
      talksTo: ["Trick page", "Friend’s page", "Shop"],
    },
    shop: {
      name: "Shop",
      kind: "Web server (shop.example)",
      beginner: {
        summary: "The one who gets the letters, and buys the magic paper.",
        analogy: "Like a shopkeeper who believes every real signature.",
        jobs: ["Sends out its pages", "Says who may frame them", "Takes the orders"],
      },
      advanced: {
        summary:
          "Sends the page with the header that says who may frame it, and receives the orders.",
        howItWorks:
          "It sends frame-ancestors with every HTML page, and marks its cookie SameSite. When an order arrives, it can’t see what Ana saw, so for things that matter it asks her again.",
        responsibilities: [
          "Send frame-ancestors on every page",
          "Set SameSite on its cookies",
          "Confirm what matters",
        ],
        inputs: ["Requests for pages", "Orders"],
        outputs: ["Pages with headers"],
        technologies: ["Next.js", "Express with Helmet", "nginx", "A CDN"],
        examples: ["in nobody’s frame", "me + friend"],
        advantages: ["One header protects every button"],
        limitations: ["Can’t tell a tricked click from a real one"],
      },
      talksTo: ["Shop, in a frame", "Ana’s browser"],
    },
  },
  // Short texts shown in the scene next to a component's name; `{count}` is replaced.
  badges: {
    "lamp-blog": "a lamp blog",
    "shows-shop": "shows the shop",
    "me-too": "me too!",
    balloon: "win a balloon!",
    invisible: "you can’t see me",
    "clicked-order": "clicked: Order",
    ordered: "lamp ordered!",
    "cookie-ok": "cookie: Ana ✓",
    "token-ok": "token ✓",
    "own-page": "own page ✓",
    nobody: "in nobody’s frame",
    "stays-empty": "stays empty",
    "just-balloon": "just a balloon",
    "me-and-friend": "me + friend",
    forgotten: "header forgotten",
    "not-signed-in": "not signed in",
    who: "who is this?",
    buy: "Buy button",
    asks: "order a lamp?",
    "no-order": "no order",
    "every-page": "on every page ✓",
    works: "shop: works ✓",
    "script-guards": "a script guards it",
    "scripts-off": "scripts: off",
    "double-click": "double-click!",
    behind: "shop: behind it",
    gone: "gone!",
    "asks-ana": "asks Ana first",
  },
  glossary: {
    frame: {
      term: "Frame (iframe)",
      definition: "A window in a page that shows another page.",
    },
    clickjacking: {
      term: "Clickjacking",
      definition: "Tricking someone into clicking on something other than what they see.",
    },
    "csrf-token": {
      term: "CSRF token",
      definition: "A secret in a site’s own form, which shows that the form is really its own.",
    },
    "frame-ancestors": {
      term: "frame-ancestors",
      definition: "The part of a CSP that says which pages may show this one in a frame.",
    },
    ancestor: {
      term: "Ancestor",
      definition: "Every page around a frame: the one it’s in, the one around that, and so on.",
    },
    "x-frame-options": {
      term: "X-Frame-Options",
      definition:
        "The older header against framing. It can say only: nobody, or just my own origin.",
    },
    "same-site": {
      term: "SameSite",
      definition: "A cookie’s rule about whether it goes along when another site is involved.",
    },
    "top-level-window": {
      term: "Top-level window",
      definition:
        "A tab or window of its own, with its address at the top. The opposite of a frame.",
    },
    "frame-busting": {
      term: "Frame busting",
      definition: "A script that tries to break its page out of a frame. Easy to switch off.",
    },
    sandbox: {
      term: "Sandbox",
      definition:
        "A setting of a frame that takes rights away from the page in it, such as scripts.",
    },
    doubleclickjacking: {
      term: "DoubleClickjacking",
      definition:
        "A trick with two windows: the first click closes one, the second lands on the other.",
    },
  },
};
