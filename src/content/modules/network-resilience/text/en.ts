import type { LocaleText } from "../../types";
import { enSteps } from "./en-steps";

/**
 * Network Resilience module, English. SERVER ONLY.
 * Source: docs/modules/network-resilience.md (approved 2026-12-11).
 */
export const en: LocaleText = {
  chapters: {
    "the-road": "The road",
    "ask-less": "Ask for less",
    "expect-bumps": "Expect bumps",
  },
  scenarios: {
    "at-the-office": {
      title: "Fast at the office",
      summary: "The page is quick where it’s made, and far too slow on the bus.",
    },
    "stopped-shop": {
      title: "The script that stopped the shop",
      summary: "Another company’s script doesn’t answer, and Kai sees a blank page.",
    },
  },
  steps: enSteps,
  messages: {
    ping: "Are you there?",
    "get-kettle": "Get the kettle",
    "get-another": "Get another kettle",
    "get-price": "Get the price",
    "get-stock": "Is it in stock?",
    "get-delivery": "When can it be delivered?",
    "get-photo": "Get the big photo",
    "get-small": "Get the small photo",
    "get-reviews": "Get the reviews",
    "get-script": "Get the reviews script",
    piece: "A piece of Kai’s video",
    "how-much": "How much of the video did you get?",
    "so-far": "3 MB so far",
    "ok-kettle": "The kettle",
    "ok-price": "The price",
    "ok-stock": "Seven in stock",
    "ok-delivery": "In two days",
    "ok-reviews": "The reviews",
    "ok-photo": "The big photo",
    "ok-small": "The small photo",
    "ok-page": "The kettle’s page",
    broken: "The Reviews site is broken",
    "no-network": "The error when the network goes",
  },
  components: {
    page: {
      name: "Kai’s page",
      kind: "Web page",
      beginner: {
        summary: "Kai, who’s a long way from the shops, and has a lot to carry home.",
        analogy: "Like someone planning a shopping trip along a bumpy road.",
        jobs: ["Asks for what it needs", "Shows what has arrived, even if some is missing"],
      },
      advanced: {
        summary:
          "The kettle’s page, on Kai’s phone. It decides what to ask for, in what order, how long to wait, and what to show when something’s missing.",
        howItWorks:
          "It asks for the important parts first and together, sets a limit on each one, and tries again when the network comes back.",
        responsibilities: ["Ask for little, in the right order", "Cope when a part fails"],
        inputs: ["Answers from the three servers", "Changes in the network"],
        outputs: ["Requests", "Kai’s video, in pieces"],
        technologies: ["Any modern browser"],
        examples: ["ready to buy ✓", "kettle ✓, reviews ✗"],
        advantages: ["Useful even on a bad network"],
        limitations: ["Can’t tell a slow network from a broken one without trying"],
      },
      talksTo: ["Bus Wi-Fi", "Mobile network"],
    },
    wifi: {
      name: "Bus Wi-Fi",
      kind: "Network",
      beginner: {
        summary: "The bumpy road.",
        analogy: "Like a drinking straw that may be too long, too thin, or have a hole in it.",
        jobs: ["Carries everything there and back", "Sometimes loses something"],
      },
      advanced: {
        summary:
          "A network that’s slow, narrow or unreliable, and can be all three at once. It looks connected even when nothing gets through.",
        howItWorks:
          "The phone is connected to the bus, and the bus to the internet. If the second part fails, the phone still looks connected.",
        responsibilities: ["Carry requests and answers"],
        inputs: ["Requests from Kai’s page"],
        outputs: ["Requests to the three servers"],
        technologies: ["Wi-Fi"],
        examples: ["long: 0.4 s for a word", "tunnel ✗"],
        advantages: ["Often free"],
        limitations: ["Shared by the whole bus", "Goes when Kai gets off"],
      },
      talksTo: ["Kai’s page", "Photo server", "Shop server", "Reviews site"],
    },
    mobile: {
      name: "Mobile network",
      kind: "Network",
      beginner: {
        summary: "The path across the field.",
        analogy: "Like the other way home, when the road’s closed.",
        jobs: ["Takes over when the Wi-Fi goes"],
      },
      advanced: {
        summary:
          "The network the phone moves to when the Wi-Fi goes. It gives the phone a different address, so connections have to be made again.",
        howItWorks:
          "The phone moves over by itself. Requests that were on their way are usually lost, so the page has to ask again.",
        responsibilities: ["Carry requests and answers, away from the bus"],
        inputs: ["Requests from Kai’s page"],
        outputs: ["Requests to the Shop server"],
        technologies: ["4G", "5G"],
        examples: ["connected ✓"],
        advantages: ["Works in more places than the Wi-Fi"],
        limitations: ["Can cost money", "Changes from one moment to the next"],
      },
      talksTo: ["Kai’s page", "Shop server"],
    },
    photos: {
      name: "Photo server",
      kind: "Server for pictures",
      beginner: {
        summary: "The shop with the heaviest things to carry.",
        analogy: "Like a piano shop that sells toy pianos too.",
        jobs: ["Has every photo, big and small"],
      },
      advanced: {
        summary: "Serves the shop’s photos, usually from a CDN, in several sizes.",
        howItWorks:
          "The page asks for the size it needs. A small photo can be a fraction of the weight of a big one.",
        responsibilities: ["Serve photos in the right size"],
        inputs: ["Requests for photos"],
        outputs: ["Photos"],
        technologies: ["A CDN, or an image service"],
        examples: ["photo: 400 KB", "photo: 60 KB"],
        advantages: ["Can send exactly what’s needed"],
        limitations: ["Photos are often the heaviest part of a page"],
      },
      talksTo: ["Bus Wi-Fi"],
    },
    server: {
      name: "Shop server",
      kind: "Web server",
      beginner: {
        summary: "The shop with the bread.",
        analogy: "Like the shop you really can’t do without.",
        jobs: ["Has the kettle, its price and the Buy button", "Receives Kai’s video"],
      },
      advanced: {
        summary:
          "Serves the kettle, its price and the Buy button: the parts that the page can’t do without.",
        howItWorks:
          "It answers the page’s requests. It also keeps the pieces of a video as they arrive, and says how much it has.",
        responsibilities: ["Serve the important parts", "Remember how far an upload got"],
        inputs: ["Requests", "Pieces of a video"],
        outputs: ["The kettle and its price", "How much has arrived"],
        technologies: ["Any web server"],
        examples: ["price and Buy: first", "3 MB so far"],
        advantages: ["The shop’s own, so the shop can mend it"],
        limitations: ["Can’t make the road any better"],
      },
      talksTo: ["Bus Wi-Fi", "Mobile network"],
    },
    reviews: {
      name: "Reviews site",
      kind: "Another company’s server",
      beginner: {
        summary: "Uncle, who’s nice to have, but sometimes late.",
        analogy: "Like a guest. Dinner can start without one.",
        jobs: ["Has what people say about the kettle"],
      },
      advanced: {
        summary:
          "Another company’s service. The shop can’t mend it or speed it up, so the page mustn’t depend on it.",
        howItWorks:
          "The page loads its script or calls its API. If it’s slow or broken, the page should carry on without it.",
        responsibilities: ["Serve the reviews"],
        inputs: ["Requests for reviews, or for its script"],
        outputs: ["Reviews, a script or an error"],
        technologies: ["Third-party widgets and APIs"],
        examples: ["503 ✗", "still no answer"],
        advantages: ["The shop doesn’t have to build it"],
        limitations: ["Out of the shop’s control"],
      },
      talksTo: ["Bus Wi-Fi"],
    },
  },
  badges: {
    connected: "connected ✓",
    waiting: "still waiting…",
    "heard-nothing": "heard nothing",
    "cant-reach": "can’t reach the shop",
    long: "long: 0.4 s for a word",
    narrow: "narrow: 8 s for a photo",
    bumpy: "bumpy: one got lost",
    "at-last": "here at last ✓",
    "one-by-one": "one by one: 1.7 s",
    "four-at-once": "four at once",
    together: "together: 0.4 s ✓",
    "photo-400": "photo: 400 KB",
    "three-secs": "3.3 seconds…",
    "photo-60": "photo: 60 KB",
    "half-sec": "0.5 seconds ✓",
    "stuck-behind": "price: stuck behind",
    first: "price and Buy: first",
    ready: "ready to buy ✓",
    second: "photos: second",
    last: "reviews: last",
    broken: "503 ✗",
    nothing: "nothing to show ✗",
    "kettle-ok": "kettle ✓, reviews ✗",
    video: "video: 5 MB",
    tunnel: "tunnel ✗",
    "so-far": "3 MB so far",
    "to-go": "only 2 MB to go",
    "got-video": "5 MB: got it ✓",
    gone: "gone ✗",
    lost: "lost: try again",
    "heres-kettle": "here’s the kettle",
    "got-kettle": "got it ✓",
    office: "office: 0.03 s ✓",
    "long-narrow": "long and narrow",
    "seventeen-bad": "17 seconds ✗",
    "on-purpose": "slow, on purpose",
    seventeen: "17 seconds",
    lighter: "2 MB → 300 KB",
    three: "3 seconds ✓",
    "heres-page": "here’s the page",
    "no-answer": "no answer",
    blank: "a blank page ✗",
    "kettle-buy": "kettle and Buy ✓",
    "still-none": "still no answer",
  },
  glossary: {
    "lie-fi": {
      term: "Lie-fi",
      definition: "A connection that looks as if it’s working, when nothing gets through.",
    },
    "captive-portal": {
      term: "Captive portal",
      definition: "The sign-in page that some Wi-Fi shows before it lets you onto the internet.",
    },
    latency: {
      term: "Latency",
      definition: "How long it takes for a message to get there and back, however small it is.",
    },
    bandwidth: {
      term: "Bandwidth",
      definition: "How much a network can carry at once.",
    },
    "packet-loss": {
      term: "Packet loss",
      definition: "Little parts of a message going missing on the way, and being sent again.",
    },
    "round-trip": {
      term: "Round trip",
      definition: "The journey of a request to the server, and of its answer back.",
    },
    "request-waterfall": {
      term: "Request waterfall",
      definition: "Requests that can’t start until the ones before them have finished.",
    },
    "save-data": {
      term: "Save-Data",
      definition: "A browser’s way of saying that this person would like less to download.",
    },
    "lazy-loading": {
      term: "Lazy loading",
      definition: "Not fetching something until it’s nearly needed.",
    },
    "fetch-priority": {
      term: "Fetch priority",
      definition: "A hint that tells the browser which files matter more, and which matter less.",
    },
    "partial-failure": {
      term: "Partial failure",
      definition: "One part not working while the others do.",
    },
    "resumable-upload": {
      term: "Resumable upload",
      definition: "An upload that carries on from where it was cut off.",
    },
    "range-request": {
      term: "Range request",
      definition: "A request for one part of a file, such as the rest of a download.",
    },
    "network-handover": {
      term: "Network handover",
      definition: "A device moving from one network to another, such as from Wi-Fi to mobile.",
    },
    throttling: {
      term: "Throttling",
      definition: "Making a network slow on purpose, to see how a page copes.",
    },
    "third-party-script": {
      term: "Third-party script",
      definition: "A script on your page that comes from another company’s server.",
    },
    "parser-blocking": {
      term: "Parser blocking",
      definition: "Making the browser stop reading the page until a script has arrived and run.",
    },
  },
};
