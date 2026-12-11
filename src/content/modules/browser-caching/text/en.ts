import type { LocaleText } from "../../types";
import { enSteps } from "./en-steps";

/**
 * Browser Caching module, English. SERVER ONLY.
 * Source: docs/modules/browser-caching.md (approved 2026-12-11).
 */
export const en: LocaleText = {
  chapters: {
    "three-places": "Three places to look",
    buttons: "The buttons",
    "real-app": "In a real app",
  },
  scenarios: {
    "basket-back": {
      title: "The basket that went back",
      summary: "Back shows the page as it was paused, so the basket looks empty.",
    },
    "my-computer": {
      title: "Works on my computer",
      summary: "Tested with the cache switched off, so nobody saw what visitors see.",
    },
  },
  steps: enSteps,
  messages: {
    "get-app": "Get the shop’s code",
    "get-app-hard": "Get the shop’s code, whatever’s in the cache",
    "get-logo": "Get the logo",
    "get-deals": "Get today’s deals",
    "get-deals-check": "Has the page changed?",
    "get-deals-hard": "Get the page, whatever’s in the cache",
    "get-kettle": "Get the Kettle’s page",
    "get-lib": "Get the library file",
    "get-css": "Get the styles",
    "get-css-hash": "Get the styles, by their new name",
    "get-basket": "What’s in the basket?",
    "post-basket": "Put the Mug in the basket",
    "ok-app": "The shop’s code",
    "ok-logo": "The logo",
    "ok-deals": "Today’s deals",
    "ok-kettle": "The Kettle’s page",
    "ok-lib": "The library file",
    "ok-pic": "A picture",
    "ok-basket": "One thing in the basket",
    "ok-css-new": "The new styles",
    "ok-css-old": "The old styles",
    "ok-page-new": "The new page, which uses the new name",
    "not-modified": "No, it hasn’t changed",
    pause: "The whole page, paused",
    restore: "The whole page, just as it was",
  },
  components: {
    page: {
      name: "Kai’s page",
      kind: "Web page",
      beginner: {
        summary: "Kai, doing homework at the desk.",
        analogy: "Like someone who needs a book, and looks in the nearest place first.",
        jobs: ["Asks for the files it needs", "Can be paused, and brought back"],
      },
      advanced: {
        summary:
          "The shop’s site, open in a tab. Each file it needs is looked for in the nearest cache first. It can be paused when Kai leaves, and brought back with the Back button.",
        howItWorks:
          "A request goes to the memory cache, then to the service worker if there is one, then to the disk cache, and only then to the network.",
        responsibilities: ["Ask for files", "Check for changes after it’s been paused"],
        inputs: ["Files from the caches or the server"],
        outputs: ["Requests"],
        technologies: ["Any modern browser"],
        examples: ["there in 2 ms ✓", "basket: 0 ✗"],
        advantages: ["Uses the caches without any code"],
        limitations: ["Isn’t told where a file came from, unless it looks"],
      },
      talksTo: ["Memory cache", "Back/forward cache"],
    },
    memory: {
      name: "Memory cache",
      kind: "Cache in memory",
      beginner: {
        summary: "The desk. What you’re using now is lying open on it.",
        analogy: "Like a desk that’s cleared when the homework’s done.",
        jobs: ["Keeps what this page has loaded", "Forgets it soon after"],
      },
      advanced: {
        summary:
          "Files that the page has already loaded, held in memory. It’s the fastest cache and the shortest-lived, and it doesn’t follow Cache-Control.",
        howItWorks:
          "When a page asks for something it has already loaded, the browser uses it again. The address and the kind of request both have to match.",
        responsibilities: ["Answer repeats within a page"],
        inputs: ["Files the page has loaded"],
        outputs: ["The same file, at once"],
        technologies: ["Built into every browser, each in its own way"],
        examples: ["logo: on the desk now", "(memory cache)"],
        advantages: ["Answers in under a millisecond"],
        limitations: ["Soon gone, and can’t be controlled", "Not defined in any standard"],
      },
      talksTo: ["Kai’s page", "Disk cache"],
    },
    disk: {
      name: "Disk cache",
      kind: "The HTTP cache",
      beginner: {
        summary: "The bookshelf at home. Books stay on it until there’s no more room.",
        analogy: "Like a bookshelf with a separate part for every school subject.",
        jobs: ["Keeps files for next time", "Throws some out when it’s full"],
      },
      advanced: {
        summary:
          "The HTTP cache. It follows Cache-Control, survives closing the browser, and keeps each site’s copies apart.",
        howItWorks:
          "It keeps each response on disk and finds it again by its address and by the site that asked. A fresh copy is used without asking the server. A stale one is checked first.",
        responsibilities: ["Follow Cache-Control", "Keep each site’s copies apart"],
        inputs: ["Responses, with their headers"],
        outputs: ["Fresh copies, or a request to the server"],
        technologies: ["The HTTP cache in every browser"],
        examples: ["here it is: HIT", "not for the news: MISS"],
        advantages: ["Lasts from one visit to the next", "Needs only a header, and no code"],
        limitations: ["Can throw a copy out early", "Guesses when there’s no Cache-Control"],
      },
      talksTo: ["Memory cache", "Shop server", "News page"],
    },
    bfcache: {
      name: "Back/forward cache",
      kind: "Paused pages",
      beginner: {
        summary: "The table where you leave your jigsaw, just as it is.",
        analogy: "Like pressing pause on a film.",
        jobs: ["Keeps a whole page, paused", "Brings it back when you press Back"],
      },
      advanced: {
        summary:
          "Whole pages, paused in memory with their JavaScript, ready for the Back and Forward buttons. Also called the bfcache.",
        howItWorks:
          "When Kai leaves, the browser freezes the page instead of throwing it away. Back wakes it up again, and a pageshow event says that it was restored.",
        responsibilities: ["Bring a page back exactly as it was"],
        inputs: ["A page that Kai has just left"],
        outputs: ["The same page, still running"],
        technologies: ["Chrome (since version 96)", "Firefox", "Safari"],
        examples: ["paused, just as it was"],
        advantages: ["Back is instant, and nothing is lost"],
        limitations: ["Can show something out of date", "Some pages can’t be paused"],
      },
      talksTo: ["Kai’s page"],
    },
    server: {
      name: "Shop server",
      kind: "Web server",
      beginner: {
        summary: "The library. It’s a long walk, but it has every book.",
        analogy: "Like a library on the other side of town.",
        jobs: ["Has every file", "Says how long you may keep it"],
      },
      advanced: {
        summary:
          "Where the files really come from. Its headers say how long a browser may keep them.",
        howItWorks:
          "It answers what no cache could. Asked whether a copy is still right, it can say 304, and send nothing else.",
        responsibilities: ["Serve the files", "Send Cache-Control with each one"],
        inputs: ["Requests that missed every cache"],
        outputs: ["Files, or “no change”"],
        technologies: ["Any web server, or a CDN"],
        examples: ["asked, just once", "the page: no change"],
        advantages: ["Always has the newest version"],
        limitations: ["Can’t see what’s in a browser’s caches, or change it"],
      },
      talksTo: ["Disk cache"],
    },
    news: {
      name: "News page",
      kind: "Another site’s page",
      beginner: {
        summary: "A different school subject, with a shelf of its own.",
        analogy: "Like the other person in the flat, who has their own milk.",
        jobs: ["Uses the same file as the shop", "Fetches its own copy"],
      },
      advanced: {
        summary:
          "A page from another site, in the same browser. It can use the same file as the shop, but not the shop’s copy.",
        howItWorks:
          "The disk cache’s key includes the site in the address bar, so the same address is a miss from a different site.",
        responsibilities: ["Ask for its own files"],
        inputs: ["Files from its own part of the disk cache"],
        outputs: ["Requests"],
        technologies: ["Any modern browser"],
        examples: ["its own copy ✓"],
        advantages: ["Can’t find out which other sites Kai has visited"],
        limitations: ["Downloads what the browser already has for another site"],
      },
      talksTo: ["Disk cache"],
    },
  },
  badges: {
    "needs-app": "needs app.1a2b.js",
    miss: "not here: MISS",
    "asked-once": "asked, just once",
    kept: "kept on disk ✓",
    hit: "here it is: HIT",
    "two-ms": "there in 2 ms ✓",
    "three-logos": "one logo, three times",
    "on-desk": "logo: on the desk now",
    gone: "gone with the page",
    first: "1st: the logo, here",
    second: "2nd: app.1a2b.js, here",
    third: "3rd: only the deals",
    reload: "reload",
    "no-change": "the page: no change",
    "files-here": "files: from here",
    "hard-reload": "hard reload",
    skipped: "skipped",
    "all-again": "all of it, again",
    filter: "filter: red",
    paused: "paused, just as it was",
    "filter-still": "filter: still red ✓",
    "not-asked": "not asked",
    "lib-shop": "lib.js, for the shop",
    "not-news": "not for the news: MISS",
    "asked-again": "asked again",
    "own-copy": "its own copy ✓",
    "no-room": "no more room ✗",
    "thrown-out": "app.1a2b.js: thrown out",
    "app-miss": "app.1a2b.js: MISS",
    slower: "slower, but it works ✓",
    devtools: "DevTools: open",
    "in-memory": "(memory cache)",
    "in-disk": "(disk cache)",
    size: "a size, such as 20 kB",
    "basket-empty": "basket: 0",
    "basket-one": "basket: 1",
    "basket-wrong": "basket: 0 ✗",
    "basket-right": "basket: 1 ✓",
    check: "I was paused: check!",
    "css-fixed": "style.css, fixed",
    "switched-off": "switched off",
    "looks-right": "cache off: looks right ✓",
    "old-hit": "old style.css: HIT",
    "old-style": "the old style ✗",
    "css-hash": "style.8c1d.css",
    "new-name": "new name: MISS",
    "new-style": "the new style ✓",
  },
  glossary: {
    "disk-cache": {
      term: "Disk cache",
      definition:
        "The browser’s HTTP cache. It keeps files on disk for the next visit, as long as their headers allow.",
    },
    "memory-cache": {
      term: "Memory cache",
      definition: "Files a page has just used, kept in memory so it can use them again at once.",
    },
    "cache-layers": {
      term: "Cache layers",
      definition: "Several caches, asked one after another, from the nearest to the furthest.",
    },
    "hard-reload": {
      term: "Hard reload",
      definition: "A reload that asks for the page and its files again, instead of using copies.",
    },
    revalidation: {
      term: "Revalidation",
      definition: "Asking the server whether a copy is still right, before using it.",
    },
    bfcache: {
      term: "Back/forward cache",
      definition: "Whole pages, paused in memory, so that Back and Forward are instant.",
    },
    "cache-partitioning": {
      term: "Cache partitioning",
      definition: "Keeping each site’s copies apart, so that sites can’t share or spy on them.",
    },
    eviction: {
      term: "Eviction",
      definition: "Throwing a copy out of a cache to make room.",
    },
    "transfer-size": {
      term: "transferSize",
      definition:
        "A number the browser gives for each file: how much was downloaded, or 0 if it came from a cache.",
    },
    "stale-copy": {
      term: "Stale copy",
      definition: "A saved answer that may have changed on the server since.",
    },
    "heuristic-caching": {
      term: "Heuristic caching",
      definition:
        "The browser’s own guess at how long to keep a file, when the server doesn’t say.",
    },
    "content-hash": {
      term: "Content hash",
      definition:
        "A short code worked out from a file’s content and put in its name, so a changed file gets a new name.",
    },
  },
};
