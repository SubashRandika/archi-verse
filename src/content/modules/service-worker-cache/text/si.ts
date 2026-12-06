import type { LocaleText } from "../../types";
import { siSteps } from "./si-steps";

/**
 * Service Worker Cache module, Sinhala. SERVER ONLY.
 * Source: docs/modules/service-worker-cache.md (approved 2026-12-06).
 */
export const si: LocaleText = {
  chapters: {
    proxy: "Page එක ඇතුළේ proxy එකක්",
    strategies: "Strategies",
    updates: "Updates සහ සීමා",
  },
  scenarios: {
    "stuck-old-version": {
      title: "පරණ version එකේ හිරවෙලා",
      summary:
        "අතින් ලියපු worker එකක් index.html cache-first විදිහට cache කරනවා. කඩේ deploy කරනවා, හැබැයි sw.js වෙනස් වුණේ නැහැ, ඒ නිසා අලුත් worker එකක් install වෙන්නේ නැහැ, users ලට පරණ page එකමයි.",
    },
    "offline-no-fallback": {
      title: "Fallback එකක් නැතුව offline",
      summary:
        "Network එක fail වෙනවා, worker එකට වැටෙන්න තැනක් නැහැ, ඒ නිසා shopper ට browser එකේම offline error page එක පේනවා.",
    },
  },
  steps: siSteps,
  messages: {
    "register-sw": 'register("/sw.js")',
    "get-sw-js": "GET /sw.js",
    "sw-js-v1": "sw.js, version 1",
    "get-shell": "install: app shell එක fetch කරනවා",
    "shell-files": "App-shell files හතර",
    "put-shell": "ඒවා shop-v1 එකේ තියනවා",
    "get-product": "Product 42 GET කරනවා",
    "product-200": "Product 42",
    "get-app-js": "GET /app.js",
    "match-app-js": "Cache Storage එකේ /app.js හොයනවා",
    "app-js-cached": "/app.js, shop-v1 එකෙන්",
    "put-product": "shop-api එකේ copy එකක් තියනවා",
    "get-image": "Kettle image එක GET කරනවා",
    "match-image": "Cache Storage එකේ image එක හොයනවා",
    "image-cached": "Cache කරපු image එක, එතනම",
    "image-200": "Network එකෙන් image එක",
    "put-image": "shop-img එකේ copy එක replace කරනවා",
    "get-index": "GET / (app shell එක)",
    "match-index": "Cache Storage එකේ / හොයනවා",
    "index-cached": "App shell එක, shop-v1 එකෙන්",
    "match-product": "Network fail: Cache Storage එකේ හොයනවා",
    "product-saved": "Product 42, online තියාගත්තු copy එක",
    "get-orders": "GET /orders",
    "match-offline": "Cache කරලා නැහැ: offline.html හොයනවා",
    "offline-html": "offline.html",
    "get-page": "GET / (navigation එකක්)",
    "check-sw": "Update check: GET /sw.js",
    "sw-js-v2": "sw.js, version 2: byte-different",
    "get-shell-v2": "install (v2): app shell එක fetch කරනවා",
    "shell-files-v2": "අලුත් app-shell files",
    "put-shell-v2": "ඒවා shop-v2 එකේ තියනවා",
    "delete-v1": "activate (v2): shop-v1 delete කරනවා",
    "product-http-fresh": "Product 42, HTTP cache එකෙන්",
    "sw-js-same": "sw.js, වෙනසක් නැහැ: byte-identical",
    "index-old": "පරණ index.html, shop-v1 එකෙන්",
    "network-error": "Fallback නැහැ: network error එකක්",
  },
  components: {
    laptop: {
      name: "Laptop",
      kind: "Client",
      beginner: {
        summary: "Browser tab එකක තියෙන කඩේ page එක.",
        analogy: "Counter එකේ දේවල් ඉල්ලන customer කෙනෙක් වගේ.",
        jobs: ["Pages, files සහ data ඉල්ලනවා", "කඩේ පෙන්නනවා"],
      },
      advanced: {
        summary:
          "Service worker එක register කරන, control වුණාට පස්සේ හැම request එකක්ම ඒක හරහා යවන page එකක්.",
        howItWorks:
          "ඒක navigator.serviceWorker.register() call කරනවා. Register කරපු page එක control වෙන්නේ නැහැ; ඊළඟ load එක control වෙනවා, එතැන් ඉඳන් scope එක ඇතුළේ ඒකේ requests worker එකේ fetch event එක fire කරනවා.",
        responsibilities: ["Worker එක register කරන්න", "අලුත් version එකක් බලන් ඉන්නවා නම් user ට කියන්න"],
        inputs: ["Service worker එකේ උත්තර"],
        outputs: ["Service worker එක හරහා requests"],
        technologies: ["HTTPS (හරි localhost) හරහා ඕනම modern browser එකක්"],
        examples: ["තාම control කරන්නේ නැහැ", "offline · save කරපු data"],
        advantages: ["Worker එක ආවට පස්සේ offline වැඩ කරනවා"],
        limitations: ["Reload කරනකම් පටන් ගත්ත worker එකමයි"],
      },
      talksTo: ["Service worker"],
    },
    worker: {
      name: "Service worker",
      kind: "Proxy in the browser",
      beginner: {
        summary: "Page එක ළඟ ඉඳන් උත්තර එන්නේ කොහෙන්ද කියලා තීරණය කරන කඩේ උදව්කාරයා.",
        analogy: "Counter එක පිටිපස්සේ shelf එක පුරවන shop assistant කෙනෙක් වගේ.",
        jobs: ["කඩේ කෑලි ඒකේ shelf එකේ තියාගන්නවා", "හැම උත්තරයක්ම ගන්න හොඳම තැන තෝරනවා"],
      },
      advanced: {
        summary:
          "Scope එක ඇතුළේ requests අල්ලගෙන strategy එකකින් උත්තර දෙන script එකක්; versions වෙනස් වෙද්දී install වෙනවා, බලන් ඉන්නවා, activate වෙනවා.",
        howItWorks:
          "ඒක main thread එකෙන් පිට, DOM නැතුව run වෙනවා. install files pre-cache කරනවා, activate පරණ caches අයින් කරනවා, fetch හැම request එකකටම උත්තර දෙනවා: cache first, network first හරි stale-while-revalidate, offline fallback එකක් එක්ක.",
        responsibilities: [
          "App shell එක pre-cache කරන්න",
          "Request එකකට strategy එකක් තෝරන්න",
          "Offline වුණාම fallback වෙන්න",
          "activate එකේදී පරණ caches delete කරන්න",
        ],
        inputs: ["Control කරන pages වල requests", "Updates වලට check කරන ඒකේම sw.js"],
        outputs: ["Cache Storage එකෙන් හරි network එකෙන් හරි උත්තර"],
        technologies: ["Service Worker API එක", "Workbox"],
        examples: ["network first · copy එකක්", "v2 install කළා · බලන් ඉන්නවා"],
        advantages: [
          "Offline වැඩ කරනවා",
          "Cache කරපු files වලට ක්ෂණික උත්තර",
          "Request එකකට strategy එකක්",
        ],
        limitations: [
          "HTTPS විතරයි",
          "අලුත් version එකක් හැම tab එකක්ම වහනකම් බලන් ඉන්නවා",
          "Bugs නිසා users පරණ version එකක හිරවෙන්න පුළුවන්",
        ],
      },
      talksTo: ["Laptop", "Cache Storage", "HTTP cache", "Shop server"],
    },
    storage: {
      name: "Cache Storage",
      kind: "Service worker cache",
      beginner: {
        summary: "උදව්කාරයාගේම shelf එක.",
        analogy: "Assistant විතරක් පාවිච්චි කරන, counter එක පිටිපස්සේ shelf එක වගේ.",
        jobs: ["උදව්කාරයා තියන ඕනම දෙයක් තියාගන්නවා", "ඉල්ලුවාම ආපහු දෙනවා"],
      },
      advanced: {
        summary:
          "ඔයාගේ code එක manage කරන, request/response pairs වල නම් දාපු caches (caches.open()); HTTP expiry නැහැ; best-effort storage.",
        howItWorks:
          "caches.open(name) cache එකක් දෙනවා; put(), addAll(), match() සහ delete() ඒක manage කරනවා. ඔයාගේ code එක delete කරනකම් හරි browser එක මුළු site එකේම data evict කරනකම් හරි entries තියෙනවා.",
        responsibilities: [
          "Version දාපු caches තියාගන්න (shop-v1, shop-v2)",
          "Worker එකට match() වලට උත්තර දෙන්න",
        ],
        inputs: ["Worker එක තියන responses"],
        outputs: ["Cache කරපු responses"],
        technologies: ["Cache API එක"],
        examples: ["shop-v1 · files 4", "best-effort · evict වෙයි"],
        advantages: ["මුළුමනින්ම ඔයාගේ පාලනයේ", "Offline ලැබෙනවා"],
        limitations: [
          "HTTP caching headers නොසලකා හරිනවා",
          "තනියම කවදාවත් entries expire කරන්නේ නැහැ",
          "Storage pressure එකේදී evict වෙන්න පුළුවන්",
        ],
      },
      talksTo: ["Service worker"],
    },
    "http-cache": {
      name: "HTTP cache",
      kind: "Browser cache",
      beginner: {
        summary: "උදව්කාරයා එළියට යන ගමන් පහු කරන browser එකේම අල්මාරිය.",
        analogy: "කඩේට යන්න කලින් check කරන fridge එක වගේ.",
        jobs: ["Fresh copy එකක් තියෙනවා නම් උදව්කාරයාගේ requests වලට උත්තර දෙනවා"],
      },
      advanced: {
        summary:
          "HTTP Cache-Control module එකේ browser cache එක; service worker එකේ fetch() එක ඒක හරහා යනවා.",
        howItWorks:
          "Worker එක fetch() call කරද්දී, HTTP cache එක සාමාන්‍ය විදිහටම fresh copies වලට උත්තර දෙනවා (max-age), ඒ නිසා “network first” request එකක් කවදාවත් network එකට නොයන්න පුළුවන්.",
        responsibilities: ["Worker එකේ fetches වලට Cache-Control පිළිපදින්න"],
        inputs: ["Worker එකේ fetch() requests"],
        outputs: ["Fresh copies, නැත්නම් network එකට requests"],
        technologies: ["හැම browser එකකම තියෙන HTTP cache එක"],
        examples: ["HTTP cache එකෙන් උත්තර"],
        advantages: ["Worker එකටත් network requests ඉතුරු කරනවා"],
        limitations: ["Network-first worker එකකින් අලුත් version එකක් හංගන්න පුළුවන්"],
      },
      talksTo: ["Service worker", "Shop server"],
    },
    server: {
      name: "Shop server",
      kind: "Origin server",
      beginner: {
        summary: "කඩේම, හැම දෙයක්ම එන තැන.",
        analogy: "Assistant stock ඉල්ලලා call කරන ගබඩාව වගේ.",
        jobs: ["Pages, files සහ data යවනවා", "උදව්කාරයාගේම උපදෙස් (sw.js) යවනවා"],
      },
      advanced: {
        summary:
          "Origin එක; sw.js (ඒකේ bytes තමයි users update වෙන්නේ කවදාද කියලා තීරණය කරන්නේ), app shell එක, API එක සහ images දෙනවා.",
        howItWorks:
          "ඔක්කොම HTTPS හරහා දෙනවා. Pre-cache කරපු ඕනම file එකක් වෙනස් කරන deploy එකක් sw.js එකත් වෙනස් කරන්න ඕනේ, නැත්නම් අලුත් files පරණ worker එකේ users ලට කවදාවත් ලැබෙන්නේ නැහැ.",
        responsibilities: ["sw.js සහ app එක දෙන්න", "අදාළ හැම deploy එකකදීම sw.js වෙනස් කරන්න"],
        inputs: ["Worker එකේ requests"],
        outputs: ["sw.js, app shell එක, data සහ images"],
        technologies: ["HTTPS හරහා ඕනම web server එකක්"],
        examples: ["sw.js v2 deploy කළා", "deploy: අලුත් index.html"],
        advantages: ["Users ලට අලුත් worker එකක් ලැබෙන්නේ කවදාද කියලා තීරණය කරනවා"],
        limitations: ["හැම දෙයකටම cache එකෙන් උත්තර දෙන worker එකක් තියෙන page එකකට යන්න බැහැ"],
      },
      talksTo: ["Service worker", "HTTP cache"],
    },
  },
  // Short texts shown in the scene next to a component's name; `{count}` is replaced.
  badges: {
    registered: "register කළා · scope /",
    "shell-v1": "shop-v1 · files 4",
    "not-controlled": "තාම control කරන්නේ නැහැ",
    "controls-tab": "මේ tab එක control කරනවා",
    "from-storage": "Cache Storage · network නැහැ",
    "copy-kept": "network first · copy එකක්",
    "image-at-once": "image එක එතනම",
    "refreshed-img": "shop-img එකේ refresh කළා",
    "offline-data": "offline · save කරපු data",
    "offline-page": "offline.html පෙන්නුවා",
    "deployed-v2": "sw.js v2 deploy කළා",
    "v2-waiting": "v2 install කළා · බලන් ඉන්නවා",
    "still-v1": "මේ tab එක · තාම v1",
    "tabs-closed": "හැම tab එකක්ම වැහුවා",
    "v2-active": "v2 active · shop-v1 delete කළා",
    "http-answered": "HTTP cache එකෙන් උත්තර",
    "best-effort": "best-effort · evict වෙයි",
    "deployed-index": "deploy: අලුත් index.html",
    "sw-unchanged": "sw.js එකම · update නැහැ",
    "old-index": "පරණ index.html · shop-v1 එකෙන්",
    "no-fallback": "fallback නැහැ · browser error",
  },
  glossary: {
    "service-worker": {
      term: "Service worker",
      definition:
        "Browser එක background එකේ run කරන, proxy එකක් වගේ ඒකේ pages වල requests වලට උත්තර දෙන්න පුළුවන් script එකක්.",
    },
    scope: {
      term: "Scope",
      definition:
        "Service worker එක control කරන site එකේ කොටස: default විදිහට, sw.js තියෙන folder එක.",
    },
    precaching: {
      term: "Precaching",
      definition: "කවුරුත් ඉල්ලන්න කලින්, worker එක install වෙද්දී Cache Storage එකේ files තියන එක.",
    },
    "app-shell": {
      term: "App shell",
      definition: "Page එකකට පටන් ගන්න ඕනේ HTML, CSS සහ JavaScript, offline load වෙන්න cache කරලා.",
    },
    "controlled-page": {
      term: "Controlled page",
      definition: "Requests service worker එකක් හරහා යන page එකක්; සාමාන්‍යයෙන් ඒකේ ඊළඟ load එකේ ඉඳන්.",
    },
    "fetch-handler": {
      term: "Fetch handler",
      definition:
        "හැම request එකකටම උත්තර දෙන්නේ කොහොමද කියලා තීරණය කරන, fetch event එකට worker එකේ code එක.",
    },
    "cache-first": {
      term: "Cache first",
      definition: "Cache එකෙන් උත්තර දෙන්න; මුකුත් cache කරලා නැත්නම් විතරක් network එක පාවිච්චි කරන්න.",
    },
    "network-first": {
      term: "Network first",
      definition: "Network එකෙන් අහලා copy එකක් තියාගන්න; network එක fail වුණාම copy එක පාවිච්චි කරන්න.",
    },
    "swr-strategy": {
      term: "Stale-while-revalidate (strategy)",
      definition: "Cache එකෙන් එතනම උත්තර දීලා background එකේ network එකෙන් ඒක refresh කරන්න.",
    },
    "offline-fallback": {
      term: "Offline fallback",
      definition: "Page එකක් load කරන්න බැරි වුණාම පෙන්නන, offline.html වගේ cache කරපු page එකක්.",
    },
    "waiting-worker": {
      term: "Waiting worker",
      definition: "කිසිම tab එකක් පරණ එක පාවිච්චි නොකරනකම් බලන් ඉන්න, install කරපු අලුත් version එකක්.",
    },
    "skip-waiting": {
      term: "skipWaiting",
      definition: "බලන් ඉන්න worker එකකට open pages අරගෙන එතනම activate වෙන්න ඉඩ දෙන call එකක්.",
    },
    "activate-event": {
      term: "Activate event",
      definition: "Worker එකක් භාර ගනිද්දී ලැබෙන event එක; පරණ caches delete කරන්න තැන.",
    },
    "cache-layers": {
      term: "Cache layers",
      definition:
        "පේළියට caches: service worker එකේ cache එක, ඊට පස්සේ HTTP cache එක, ඊට පස්සේ network එක.",
    },
    "best-effort-storage": {
      term: "Best-effort storage",
      definition: "Browser එකට ඉඩ තියෙනකම් විතරක් තියාගන්න site data; default එක.",
    },
    eviction: {
      term: "Eviction",
      definition: "ඉඩ නිදහස් කරන්න browser එක site එකක තියාගත්තු data එකපාරටම delete කරන එක.",
    },
  },
};
