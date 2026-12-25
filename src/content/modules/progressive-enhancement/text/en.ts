import type { LocaleText } from "../../types";
import { enSteps } from "./en-steps";

/**
 * Progressive Enhancement module, English. SERVER ONLY.
 * Source: docs/modules/progressive-enhancement.md (approved 2026-12-25).
 */
export const en: LocaleText = {
  chapters: {
    "bake-the-cake": "Bake the cake",
    "icing-and-candles": "Icing and candles",
    "a-slice-for-everybody": "A slice for everybody",
  },
  scenarios: {
    "half-a-script": {
      title: "Half a script",
      summary: "The script takes over the Buy button, and then it crashes.",
    },
    "nobody-tried": {
      title: "Nobody tried the plain way",
      summary: "A new server understands the script, but not the form.",
    },
  },
  steps: enSteps,
  messages: {
    "get-page": "The kettle’s page, please",
    "empty-page": "An empty page, and the name of a script",
    "full-html": "The kettle, its price and a link",
    "button-page": "The kettle, and a button for the script",
    "form-page": "The kettle, and a real form",
    drawn: "The page, drawn by the script",
    "tap-link": "To the reviews, please",
    "get-reviews": "The reviews, please",
    "reviews-page": "The reviews",
    "script-tag": "This page has a script",
    "get-script": "The script, please",
    script: "The script",
    "style-tag": "This page has styles",
    "get-css": "The styles, please",
    css: "Something simple, and something new",
    listen: "From now on, tell me when somebody buys",
    "tap-buy": "Buy!",
    "fill-it-in": "Please fill this in first",
    "order-form": "Two kettles, from the form",
    "thanks-page": "Sold! Please go to the thank-you page",
    "submit-event": "Somebody wants to buy",
    "order-fetch": "Two kettles, from the script",
    "order-json": "Two kettles, as JSON",
    "ok-json": "Sold!",
    "ordered-note": "Ordered: 2 kettles",
    unsupported: "I can’t read that",
    "ask-browser": "Which browser are you?",
    "user-agent": "I’m a new one!",
    "show-3d": "Here’s your kettle in 3D",
    "ask-3d": "Can you do 3D?",
  },
  components: {
    phone: {
      name: "Kai’s phone",
      kind: "New browser",
      beginner: {
        summary: "A guest who’d like everything: cake, icing and candles.",
        analogy: "Like a big box of crayons: every colour’s there.",
        jobs: ["Shows the page with all its extras"],
      },
      advanced: {
        summary:
          "A new browser that can do all the extras. On a slow connection, it’s also without a script for a while.",
        howItWorks:
          "It shows the HTML as soon as it arrives. Then it adds the styles, and at last the script. Until the script has run, only links and forms work.",
        responsibilities: ["Show the HTML at once", "Add each extra when it arrives"],
        inputs: ["HTML, CSS and JavaScript", "Kai’s taps"],
        outputs: ["What Kai sees", "Kai’s order"],
        technologies: ["A current version of Chrome, Safari or Firefox"],
        examples: ["yes! 3D ✓", "ordered, no new page ✓"],
        advantages: ["Gets the best version of the page"],
        limitations: ["A tap can come before the script does"],
      },
      talksTo: ["HTML"],
    },
    tablet: {
      name: "Old tablet",
      kind: "Old browser",
      beginner: {
        summary: "A guest who’s happy with a plain slice.",
        analogy: "Like an old bicycle without gears: slower, but it gets you there.",
        jobs: ["Shows the page’s words and links", "Sends the form"],
      },
      advanced: {
        summary:
          "An older browser. It reads HTML and sends forms, but it doesn’t know every new feature, and it can’t show 3D.",
        howItWorks:
          "It skips the HTML and CSS that it doesn’t know. A script is different: one line that it can’t read stops the whole script.",
        responsibilities: ["Show what it understands", "Skip the rest, without an error"],
        inputs: ["HTML, CSS and JavaScript", "Kai’s taps"],
        outputs: ["A plainer page", "The same order"],
        technologies: ["An older browser", "Reader modes and text browsers"],
        examples: ["one under the other ✓", "no. A photo ✓"],
        advantages: ["Kai can still read and buy"],
        limitations: ["Gets no new features", "What it says about itself may be wrong"],
      },
      talksTo: ["HTML"],
    },
    html: {
      name: "HTML",
      kind: "Page",
      beginner: {
        summary: "The cake itself.",
        analogy: "Like the words in a storybook: without the pictures, you still have the story.",
        jobs: ["Has the words, the links and the Buy form"],
      },
      advanced: {
        summary:
          "The content, the links and the forms. It’s the only layer that everybody gets, so everything important is here.",
        howItWorks:
          "The server puts the kettle into the HTML before it sends it. The browser knows by itself how to follow a link, and how to send a form.",
        responsibilities: [
          "Have all the content that matters",
          "Work without the two other layers",
          "Say where a form goes, with action and method",
        ],
        inputs: ["The kettle’s data, on the server"],
        outputs: ["A page that can be read and used"],
        technologies: ["HTML", "Server-side rendering", "Static site generation"],
        examples: ["kettle, price, links", "a real form"],
        advantages: ["Works nearly everywhere", "Comes first, so it can be used first"],
        limitations: ["Each order needs a new page", "No 3D, and nothing that moves by itself"],
      },
      talksTo: ["Kai’s phone", "Old tablet", "CSS", "JavaScript", "Shop server"],
    },
    css: {
      name: "CSS",
      kind: "Styles",
      beginner: {
        summary: "The icing. It makes the cake pretty.",
        analogy: "Like clothes: you can change them, and it’s still you.",
        jobs: ["Says how the page looks"],
      },
      advanced: {
        summary:
          "The looks. A browser skips what it doesn’t know, so new things can be added without breaking old browsers.",
        howItWorks:
          "The simple value comes first, and the new one after it. The last one that the browser understands wins. With @supports, whole blocks count only if the browser knows a feature.",
        responsibilities: ["Have a simple layout first", "Add new layouts on top of it"],
        inputs: ["The page’s HTML"],
        outputs: ["Colours, sizes and columns"],
        technologies: ["CSS", "@supports", "Media queries"],
        examples: ["two columns, if you can", "skip what you don’t know"],
        advantages: ["What’s unknown is skipped, without an error"],
        limitations: ["One unknown selector in a list drops the whole rule"],
      },
      talksTo: ["HTML", "Shop server"],
    },
    js: {
      name: "JavaScript",
      kind: "Script",
      beginner: {
        summary: "The candles. Lovely, but nobody’s hungry for them.",
        analogy: "Like a friend who helps you to carry: nice to have, and you can also walk alone.",
        jobs: ["Shows the kettle in 3D", "Sends the order without a new page"],
      },
      advanced: {
        summary:
          "The extras. It improves what’s already working, and takes over only when it’s ready.",
        howItWorks:
          "It arrives last. It asks what the browser can do, gets everything ready, and only then takes over the form. It sends the same fields to the same address.",
        responsibilities: [
          "Ask before it uses something new",
          "Take over last",
          "Show progress and errors for whatever it takes over",
        ],
        inputs: ["The page’s HTML", "Kai’s taps"],
        outputs: ["Orders, without a new page", "The 3D kettle"],
        technologies: ["JavaScript", "React", "Next.js"],
        examples: ["can you do 3D?", "I’ll take it from here"],
        advantages: ["Makes a page quicker and nicer to use"],
        limitations: ["It can be late, blocked or broken", "One mistake can stop all of it"],
      },
      talksTo: ["HTML", "Shop server"],
    },
    server: {
      name: "Shop server",
      kind: "Web server",
      beginner: {
        summary: "The kitchen that bakes the cake.",
        analogy: "Like a baker who listens to everybody, whether they whisper or sing.",
        jobs: ["Sends the page with the kettle in it", "Takes the orders"],
      },
      advanced: {
        summary:
          "Sends the page with its content, and takes orders at one address, whether they come from a form or from a script.",
        howItWorks:
          "It reads the order, checks it, and sells the kettle. A script gets JSON back. A browser gets a 303, and goes to the thank-you page.",
        responsibilities: [
          "Put the content into the HTML",
          "Check every order, whoever sends it",
          "Understand the form as well as the script",
        ],
        inputs: ["Requests for pages and files", "Orders"],
        outputs: ["HTML, CSS and JavaScript", "A new page, or JSON"],
        technologies: ["Node.js", "Next.js", "Any server that can send HTML"],
        examples: ["same order, same door", "2 kettles, sold ✓"],
        advantages: ["Prices, limits and checks are written only once"],
        limitations: ["If the plain way isn’t tested, nobody notices when it breaks"],
      },
      talksTo: ["HTML", "CSS", "JavaScript"],
    },
  },
  badges: {
    "nothing-yet": "nothing in it yet",
    draw: "I’ll draw the page",
    kettle: "kettle ✓",
    lost: "lost on the way ✗",
    blank: "blank page ✗",
    "has-content": "kettle, price, links",
    "not-here": "not here yet",
    "can-read": "I can read it ✓",
    reviews: "reviews ✓",
    "real-form": "a real form",
    "not-needed": "not needed for this",
    "how-many": "how many? fill it in",
    sold: "2 kettles, sold ✓",
    "thank-you": "thank you ✓",
    "two-if-you-can": "two columns, if you can",
    "two-columns": "two columns ✓",
    skip: "skip what you don’t know",
    "one-under": "one under the other ✓",
    "which-browser": "which browser are you?",
    "im-new": "I’m a new one!",
    "empty-box": "an empty box ✗",
    "can-3d": "can you do 3D?",
    "no-photo": "no. A photo ✓",
    "yes-3d": "yes! 3D ✓",
    "take-it": "I’ll take it from here",
    "no-new-page": "ordered, no new page ✓",
    "same-order": "same order, same door",
    "on-the-way": "still on the way",
    hello: "I tapped! Hello? ✗",
    bought: "bought ✓",
    "off-to-try": "off, to try it out",
    "read-look-buy": "read, look, buy ✓",
    "no-3d": "no 3D here",
    "photo-words": "a photo and words ✓",
    "a-test": "a test, every time ✓",
    mine: "the button’s mine!",
    crashed: "crashed ✗",
    "not-allowed": "I’m not allowed to ✗",
    "buy-nothing": "Buy does nothing ✗",
    "get-ready": "first, get ready",
    "ill-send": "then I’ll send it",
    "only-json": "I only read JSON",
    ordered: "ordered ✓",
    "error-415": "error 415 ✗",
    "looks-fine": "looks fine to me",
    "both-kinds": "form or JSON: both ✓",
    "tested-both": "tested both ways ✓",
  },
  glossary: {
    "progressive-enhancement": {
      term: "Progressive enhancement",
      definition:
        "Starting with a simple page that works for everybody, and adding more where the browser can do it.",
    },
    baseline: {
      term: "Baseline",
      definition:
        "The simple version that must work for everybody. In this module, the plain cake.",
    },
    "semantic-html": {
      term: "Semantic HTML",
      definition:
        "HTML that says what something is, such as a link, a button or a heading, and not only how it looks.",
    },
    "form-submission": {
      term: "Form submission",
      definition: "The browser sends a form’s fields to the address that the form names.",
    },
    "post-redirect-get": {
      term: "Post/Redirect/Get",
      definition:
        "After an order, the server sends the browser to another page, so that loading it again doesn’t order twice.",
    },
    "feature-query": {
      term: "Feature query",
      definition: "A block of CSS that counts only if the browser knows a feature: @supports.",
    },
    "css-cascade": {
      term: "CSS cascade",
      definition: "The rules for which style wins when there’s more than one.",
    },
    "feature-detection": {
      term: "Feature detection",
      definition: "Asking the browser whether it can do something, before you use it.",
    },
    "user-agent": {
      term: "User agent",
      definition: "The program that fetches the page, and the text in which it says what it is.",
    },
    polyfill: {
      term: "Polyfill",
      definition: "JavaScript that adds a feature which the browser doesn’t have by itself.",
    },
    enhancement: {
      term: "Enhancement",
      definition: "Something extra, on top of a page that already works without it.",
    },
    "content-negotiation": {
      term: "Content negotiation",
      definition:
        "The browser or script says which kind of answer it would like, and the server chooses one.",
    },
    hydration: {
      term: "Hydration",
      definition: "JavaScript makes HTML that came from the server work, by adding its own logic.",
    },
    "server-action": {
      term: "Server Action",
      definition: "A function on the server that a form in React or Next.js can call directly.",
    },
    "graceful-degradation": {
      term: "Graceful degradation",
      definition:
        "Doing less when something fails or there’s too much work, but still doing what matters most.",
    },
    "default-action": {
      term: "Default action",
      definition:
        "What the browser does by itself, such as sending a form. A script can stop it with preventDefault().",
    },
    "idempotency-key": {
      term: "Idempotency key",
      definition:
        "A number that stays the same when an order is sent again, so that it’s only done once.",
    },
    "content-type": {
      term: "Content type",
      definition: "A header that says what kind of data is being sent, such as a form or JSON.",
    },
  },
};
