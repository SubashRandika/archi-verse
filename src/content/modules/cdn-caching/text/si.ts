import type { ComponentDoc, LocaleText } from "../../types";
import { siSteps } from "./si-steps";

/**
 * CDN Caching module, Sinhala. SERVER ONLY. Friendly spoken style; technical terms and the
 * parts' names stay in English (docs/CONVENTIONS.md → Writing module text).
 * Source: docs/modules/cdn-caching.md (approved 2026-12-09).
 */

const edge = (town: string, user: string, examples: string[]): ComponentDoc => ({
  name: `${town} edge`,
  kind: "Edge cache",
  beginner: {
    summary: `${user} ගේ නගරයේ library branch එක.`,
    analogy: `${user} ගේ පාර අයිනේ තියෙන පොඩි library branch එක වගේ.`,
    jobs: [
      "තමන්ගේම shelf එකේ copies තියාගන්නවා",
      "නැති දේවල් order කරනවා",
      "ඔයාගේ library card එක කවදාවත් shelf එකේ තියන්නේ නැහැ",
    ],
  },
  advanced: {
    summary: `${user} ළඟ තියෙන CDN එකේ තැනක්. Key එකට fresh copy එකක් තියෙනවා නම් cache එකෙන් උත්තර දෙනවා, නැත්නම් origin එකෙන් (step 5 ඉඳන් shield එකෙන්) අහනවා. අනිත් හැම edge එකකින්ම වෙන්වුණු තමන්ගේම copies තියෙනවා.`,
    howItWorks:
      "Request එකෙන් cache key එක හදනවා (host, path, Cloudflare වල default විදිහට query එකත්), ඒක හොයලා HIT දෙනවා, නැත්නම් MISS වෙලා fetch කරනවා. CDN lifetime එක (CDN-Cache-Control, s-maxage, හෝ edge rule එකක්) අනුව යනවා, cookies set කරන හෝ private උත්තර bypass කරනවා.",
    responsibilities: [
      "පුළුවන් වෙලාවට cache එකෙන් උත්තර දෙන්න",
      "Miss එකකදී fetch කරලා copy එක තියාගන්න",
      "පුද්ගලික උත්තර කෙලින්ම යවන්න",
    ],
    inputs: ["ළඟ ඉන්න users ගෙන් requests", "Origin එකෙන් හෝ shield එකෙන් උත්තර", "Purges"],
    outputs: ["Age එක්ක cache කරපු උත්තර", "Origin එකට හෝ shield එකට requests"],
    technologies: ["Cloudflare, Fastly, Amazon CloudFront, Akamai"],
    examples,
    advantages: ["ළඟ ඉඳන් උත්තර දෙන නිසා pages ඉක්මනට load වෙනවා", "Origin එකේ බර අඩු කරනවා"],
    limitations: ["ඒකේ copies වෙන කිසිම edge එකකට උදව් වෙන්නේ නැහැ", "ලොකු වැඩි key එකක් කියන්නේ තව misses"],
  },
  talksTo: ["Shop server", "Origin shield"],
});

export const si: LocaleText = {
  chapters: {
    edges: "Edges සහ misses",
    rules: "Edge එකේ නීති",
    practice: "ප්‍රායෝගිකව",
  },
  scenarios: {
    "every-link-is-new": {
      title: "හැම link එකක්ම අලුත්",
      summary:
        "හැම email link එකකම තියෙන tracking code එකක් නිසා හැම click එකක්ම cache miss එකක් වෙනවා.",
    },
    "purge-everything": {
      title: "දවල් 12ට ඔක්කොම purge කරන එක",
      summary: "වැඩිම වෙලාවේ මුළු CDN එකම purge කළාම, ඔක්කොම traffic එකපාරටම origin එකට යනවා.",
    },
  },
  steps: siSteps,
  messages: {
    "get-42": "Product 42 දෙන්න",
    "ok-42-origin": "Kettle එක, CDN lifetime එකක් සහ tag එකක් එක්ක",
    "ok-42-miss": "Kettle එක, origin එකෙන් ගෙනාවා (MISS)",
    "ok-42-hit": "Kettle එක, edge එකේ copy එකෙන් (HIT)",
    "get-q1": "Product 42, ?lang=en&cur=lkr එක්ක",
    "get-q2": "Product 42, ?cur=lkr&lang=en එක්ක",
    "get-42-cookie": "Product 42, Kai ගේ cookie එක්ක",
    "get-html": "Page එක දෙන්න",
    "ok-html-origin": "Page එක: browsers check කරනවා, CDN එක පැයක් තියාගන්නවා",
    "ok-html": "Page එක, browser එකට",
    "get-cart": "Kai ගේ cart එක දෙන්න",
    "ok-cart-origin": "Kai ගේ cart එක, cookie එකක් set කරනවා",
    "ok-cart": "Kai ගේ cart එක, තියාගත්තේ නැහැ (BYPASS)",
    "get-43": "Product 43 දෙන්න",
    "ok-43-origin": "Product 43, origin එකෙන්",
    "ok-43-miss": "Product 43: tiers දෙකේම miss",
    "ok-43-shield-hit": "Product 43: London එකේ miss, shield එකේ hit",
    "purge-tag-42": "product-42 tag එක තියෙන ඔක්කොම purge කරන්න",
    "drop-tag-42": "product-42 tag එක තියෙන ඔක්කොම අයින් කරන්න",
    "ok-42-new": "Kettle එක, අලුත් මිලට",
    "get-app": "App file එක දෙන්න",
    "ok-app": "App file එක, අවුරුද්දක් තියාගන්න",
    "ok-app-hit-hit": "App file එක: tiers දෙකේම hit",
    "get-44": "Product 44 දෙන්න",
    "ok-44-origin": "Product 44, origin එකෙන්",
    "ok-44-miss": "Product 44: origin එකෙන් ගෙනාවා (MISS)",
    "purge-tag-html": "html tag එක තියෙන ඔක්කොම purge කරන්න",
    "drop-tag-html": "html tag එක තියෙන ඔක්කොම අයින් කරන්න",
    "get-app-new": "අලුත් app file එක දෙන්න",
    "ok-app-new": "අලුත් app file එක, අවුරුද්දක් තියාගන්න",
    "get-me": "Mia ගේ account එක දෙන්න",
    "ok-me": "Mia ගේ account එක, private",
    "get-img": "Kettle එකේ photo එක දෙන්න, AVIF හෝ WebP හරි",
    "ok-img": "Photo එක, AVIF විදිහට",
    "get-utm-a": "Home page එක, email link 8121 එකෙන්",
    "get-utm-b": "Home page එක, email link 8122 එකෙන්",
    "get-utm-c": "Home page එක, email link 8123 එකෙන්",
    "get-utm-d": "Home page එක, email link 8124 එකෙන්",
    "ok-home-origin": "Home page එක, origin එකෙන්",
    "ok-home-miss": "Home page එක, ආයෙත් ගෙනාවා (MISS)",
    "ok-home-hit": "Home page එක, edge එකේ copy එකෙන් (HIT)",
    "purge-all": "ඔක්කොම purge කරන්න",
    "drop-all": "ඔක්කොම අයින් කරන්න",
    "get-home": "Home page එක දෙන්න",
    "unavailable-503": "503: origin එකට ඉවසගන්න බැහැ",
    "soft-purge-html": "html tag එක තියෙන ඔක්කොම soft purge කරන්න",
    "mark-stale-html": "html tag එක තියෙන ඔක්කොම stale කියලා mark කරන්න",
    "ok-html-stale": "අලුත් එකක් ගේනකම් පරණ page එක",
  },
  components: {
    kai: {
      name: "Kai’s browser",
      kind: "Browser",
      beginner: {
        summary: "එයාගේ නගරයේ branch එකෙන් පොත් කියවන Kai.",
        analogy: "එයාගේ ළඟම library branch එකේ counter එක ළඟ ඉන්න Kai වගේ.",
        jobs: ["Pages සහ files ඉල්ලනවා", "හැම උත්තරයක්ම ආවේ කොහෙන්ද කියලා පෙන්නනවා"],
      },
      advanced: {
        summary:
          "Colombo edge එක ළඟ ඉන්න shopper කෙනෙක්. ඒකේ DevTools වල CDN එකේ headers පේනවා: Age, CF-Cache-Status, X-Cache, Cache-Status.",
        howItWorks:
          "ඒකේ requests යන්නේ origin එකට නෙවෙයි, ළඟම edge එකට. Cache-Control අනුව ඒකේම copies තියාගන්නවා, CDN purge එකකට ඒවා අල්ලන්න බැහැ.",
        responsibilities: ["ළඟම edge එකට requests යවන්න", "Cache-Control අනුව තමන්ගේම copies තියාගන්න"],
        inputs: ["Colombo edge එකෙන් උත්තර"],
        outputs: ["Requests"],
        technologies: ["ඕනම අලුත් browser එකක්", "DevTools Network panel එක"],
        examples: ["x-cache: HIT, HIT", "cf-cache-status: MISS"],
        advantages: ["ළඟ ඉඳන් ඉක්මන් උත්තර"],
        limitations: ["Purge කළත් නැතත්, ඒකේම copies expire වෙනකම් තියෙනවා"],
      },
      talksTo: ["Colombo edge"],
    },
    colombo: edge("Colombo", "Kai", ["MISS · origin එකට යනවා", "HIT · Age: 120"]),
    mia: {
      name: "Mia’s phone",
      kind: "Phone",
      beginner: {
        summary: "London වල එයාගේ නගරයේ branch එකෙන් පොත් කියවන Mia.",
        analogy: "Kai ගේ එකට ගොඩක් ඈතින්, එයාගේම library branch එකේ ඉන්න Mia වගේ.",
        jobs: ["Pages සහ files ඉල්ලනවා", "පෙන්නන්න පුළුවන් format එකෙන් පින්තූර ගන්නවා"],
      },
      advanced: {
        summary:
          "London edge එක ළඟ ඉන්න shopper කෙනෙක්. හැම edge එකක්ම තමන්ගේම cache එක පුරවන හැටි පෙන්නනවා, එයාගේ phone එක බාරගන්න format එකෙන් images ගන්නවා.",
        howItWorks:
          "ඒකේ requests London edge එකට යනවා. ඒකේ Accept header එක කියනවා කියවන්න පුළුවන් image formats මොනවද කියලා.",
        responsibilities: ["ළඟම edge එකට requests යවන්න"],
        inputs: ["London edge එකෙන් උත්තර"],
        outputs: ["Requests"],
        technologies: ["ඕනම mobile browser එකක්"],
        examples: ["/api/me → BYPASS", "kettle: avif හෝ webp"],
        advantages: ["ළඟ ඉඳන් ඉක්මන් උත්තර"],
        limitations: ["ජනාකීර්ණ නැති edge එකකට පළවෙනි පාර යනකොට miss එකක්"],
      },
      talksTo: ["London edge"],
    },
    london: edge("London", "Mia", ["MISS · තමන්ගේ shelf හිස්", "/api/me → BYPASS"]),
    shield: {
      name: "Origin shield",
      kind: "Upper tier",
      beginner: {
        summary: "Branches සහ ප්‍රධාන library එක අතර තියෙන ලොකු depot එක.",
        analogy: "හැම කඩේම order කරන regional warehouse එකක් වගේ.",
        jobs: ["Branches ගේ orders වලට උත්තර දෙනවා", "ප්‍රධාන library එකෙන් අහන්නේ ඒක විතරයි"],
      },
      advanced: {
        summary:
          "Origin එක ළඟ තියෙන upper tier එකක්. Miss එකකදී edges ඒකෙන් අහනවා, ඉතින් origin එකට එන්නේ edge එකකට fetch එකක් නෙවෙයි, file එකකට fetch එකයි. Tiered Cache, shielding හෝ Origin Shield කියලා කියනවා.",
        howItWorks:
          "Edge එකක miss එකක් shield එකට යනවා. එතන hit එකක් edge එකට ආපහු යවනවා, edge එකත් ඒක තියාගන්නවා. Shield එකේ miss එකක් විතරයි origin එකට යන request එක, එකම file එකට එන requests එකතු කරනවා.",
        responsibilities: [
          "Edges ගේ misses වලට උත්තර දෙන්න",
          "File එකකට origin fetch එකක් කරන්න",
          "එකම file එකට එන requests එකතු කරන්න",
        ],
        inputs: ["හැම edge එකකින්ම misses"],
        outputs: ["Edges වලට copies", "Origin එකට requests"],
        technologies: [
          "Cloudflare Tiered Cache",
          "Fastly shielding",
          "Amazon CloudFront Origin Shield",
        ],
        examples: ["MISS → origin fetch 1යි", "HIT · origin අහන්නේ නැහැ"],
        advantages: ["Origin එකේ බර ගොඩක් අඩුයි", "ජනාකීර්ණ නැති edges වලට තව hits"],
        limitations: ["Tiers දෙකේම miss එකකදී තව hop එකක්"],
      },
      talksTo: ["Colombo edge", "London edge", "Shop server"],
    },
    server: {
      name: "Shop server",
      kind: "Origin server",
      beginner: {
        summary: "ඈත තියෙන ප්‍රධාන library එක.",
        analogy: "හැම පොතක්ම මුලින්ම හදන ප්‍රධාන library එක වගේ.",
        jobs: [
          "හැම original එකක්ම ළඟ තියෙනවා",
          "Branches වලට කොච්චර කල් තියාගන්න පුළුවන්ද කියනවා",
          "Recalls වලට පොත් වලට labels දානවා",
        ],
      },
      advanced: {
        summary:
          "Origin එක. CDN එකට මොනවා කොච්චර කල් තියාගන්න පුළුවන්ද තීරණය කරනවා (s-maxage, CDN-Cache-Control), උත්තර වලට tags දානවා, CDN එක අල්ලගන්නේ නැති traffic එකට මුහුණ දෙන්න ඕනේ.",
        howItWorks:
          "CDN එකේ misses වලට, CDN lifetime එකයි tags ටයි set කරන headers එක්ක උත්තර දෙනවා. පුද්ගලික උත්තර private කියලා mark කරනවා හෝ cookies set කරනවා, ඉතින් CDN එක ඒවා කෙලින්ම යවනවා.",
        responsibilities: [
          "Browsers වලටයි CDN එකටයි lifetimes set කරන්න",
          "Purge කරන්න උත්තර වලට tags දාන්න",
          "පුද්ගලික උත්තර shared caches වලින් එළියේ තියන්න",
        ],
        inputs: ["Edges වලින් හෝ shield එකෙන් misses"],
        outputs: ["Cache-Control, CDN-Cache-Control සහ Cache-Tag තියෙන උත්තර"],
        technologies: ["ඕනම web server එකක් හෝ framework එකක්", "Files වලට object storage"],
        examples: ["CDN වලට s-maxage=600", "CDN-Cache-Control: 3600"],
        advantages: ["හැම file එකකටම caching නීති තීරණය කරනවා"],
        limitations: ["CDN එකට උදව් කරන්න බැරි වුණාම මුළු බරම එයාට"],
      },
      talksTo: ["Colombo edge", "London edge", "Origin shield"],
    },
    deploy: {
      name: "Deploy job",
      kind: "Deploy pipeline",
      beginner: {
        summary: "Recall notices යවන කෙනා.",
        analogy: "හැම branch එකකටම recall එකක් යවන librarian වගේ.",
        jobs: ["අලුත් පොත් අලුත් නම් එක්ක එළියට දානවා", "වෙනස් වුණු දේවල් වලට recalls යවනවා"],
      },
      advanced: {
        summary:
          "Shop එකේ deploy pipeline එක. අලුත් files අලුත් නම් එක්ක upload කරලා, වෙනස් වුණු tags වලට CDN එකේ purge API එක call කරනවා.",
        howItWorks:
          "Deploy එකකට පස්සේ ඒක tag එකෙන් (html) purge කරනවා, ඔක්කොම නෙවෙයි. Hash කරපු files වලට purge එකක් ඕනේ නැහැ. Soft purge එකක් අලුත් copies ගේනකම් පරණ ඒවා පාවිච්චි කරන්න ඉඩ දෙනවා.",
        responsibilities: ["Version කරපු files upload කරන්න", "වෙනස් වුණු tags විතරක් purge කරන්න"],
        inputs: ["අලුත් build එකක්"],
        outputs: ["CDN එකට purge requests"],
        technologies: ["GitHub Actions හෝ වෙනත් CI එකක්", "CDN එකේ purge API එක"],
        examples: ["purge tag: product-42", "deploy: html tag purge"],
        advantages: ["වෙනස්කම් හැම තැනම එකපාරටම පේනවා"],
        limitations: ["ඔක්කොම purge කරන එකෙන් origin එක පිරිලා යන්න පුළුවන්"],
      },
      talksTo: ["Origin shield"],
    },
  },
  badges: {
    "miss-asks-origin": "MISS · origin එකට යනවා",
    "s-maxage-cdns": "CDN වලට s-maxage=600",
    "stored-600": "තියාගත්තා · 600 s",
    "two-min-later": "විනාඩි 2න් ආයෙත් අහනවා",
    "hit-age-120": "HIT · Age: 120",
    "served-from-colombo": "Colombo එකෙන් ආවා",
    "miss-own-shelf": "MISS · තමන්ගේ shelf හිස්",
    "second-fetch": "product 42 දෙවෙනි fetch",
    "hit-later-londoners": "ඊළඟ London අයට HIT",
    "one-per-edge": "edge එකකට fetch එකයි",
    "key-host-path-query": "key: host + path + query",
    "params-swapped-miss": "params මාරු → MISS",
    "sorted-query-hit": "query sort කළා → HIT",
    "cookies-not-in-key": "cookies key එකේ නැහැ",
    "cdn-cache-control-3600": "CDN-Cache-Control: 3600",
    "html-1h": "HTML edge එකේ පැය 1",
    "browser-checks": "browser හැම වෙලේම check",
    "set-cookie-cart": "/api/cart Set-Cookie",
    "bypass-not-stored": "BYPASS · තියාගන්නේ නැහැ",
    "miss-asks-shield": "MISS → shield එකට යනවා",
    "miss-one-fetch": "MISS → origin fetch 1යි",
    "stored-for-all": "හැම edge එකකටම තියාගත්තා",
    "hit-origin-not-asked": "HIT · origin අහන්නේ නැහැ",
    "one-request-two-edges": "edges 2ට request 1යි",
    "price-changed": "මිල වෙනස් → 3700",
    "purge-tag-42": "purge tag: product-42",
    "dropped-42": "product-42: අයින් කළා",
    "new-price": "අලුත් මිල එකපාරටම",
    "no-purge-versioned": "app.9f2e.js: purge නැහැ",
    "x-cache-hit-hit": "x-cache: HIT, HIT",
    "cf-miss": "cf-cache-status: MISS",
    "cache-status-hit": "Cache-Status: CDN; hit",
    "origin-6": "origin එකට 6% විතරයි",
    "deploy-purge-html": "deploy: html tag purge",
    "app-1-year": "app.9f2e.js · අවුරුද්දක්",
    "html-purged-new": "index.html: purge, අලුත්",
    "me-bypass": "/api/me → BYPASS",
    "kettle-format": "kettle: avif හෝ webp",
    "utm-8121-miss": "utm_id=8121 → MISS",
    "utm-8122-miss": "utm_id=8122 → MISS",
    "origin-requests": "origin requests ×{count}",
    "hit-ratio-0": "hit ratio: 0%",
    "key-ignores-utm": "utm_* key එකේ නැහැ",
    "hit-same-key": "HIT · එකම key එක",
    "origin-quiet": "origin ආයෙත් සන්සුන්",
    "purge-everything": "12:00ට ඔක්කොම purge",
    "all-dropped": "ඔක්කොම අයින් · MISS",
    "503": "503 Service Unavailable",
    "soft-purge-html": "soft purge: html tag",
    "stale-served": "stale copy එක දෙනවා",
    "one-refresh": "හැමෝටම refresh 1යි",
    "origin-calm": "origin සන්සුන්",
  },
  glossary: {
    edge: {
      term: "Edge (PoP)",
      definition: "Users ට ළඟින් තියෙන, තමන්ගේම cache එකක් තියෙන CDN එකක තැනක්.",
    },
    "hit-miss": {
      term: "Cache hit and miss",
      definition:
        "Hit එකකට cache එකේ copy එකෙන් උත්තර දෙනවා. Miss එකක් ඉහළින් ගේන්න ඕනේ: shield එකෙන් හෝ origin එකෙන්.",
    },
    age: {
      term: "Age",
      definition: "Response header එකක්: copy එක cache එකේ තත්පර කීයක් තිබ්බද කියලා.",
    },
    "hit-ratio": {
      term: "Hit ratio",
      definition: "Cache එකක් ඉහළින් අහන්නේ නැතුව තනියම උත්තර දෙන requests ප්‍රමාණය.",
    },
    "cache-key": {
      term: "Cache key",
      definition:
        "Cache එකක් copy එකක් තියාගන්න නම, සාමාන්‍යයෙන් host, path සහ query, තව Vary headers. එකම key, එකම copy.",
    },
    "key-normalization": {
      term: "Cache key normalization",
      definition:
        "සමාන requests වලට එකම key එක දෙන එක: query එක sort කරලා, utm_* වගේ උත්තරය වෙනස් නොකරන parameters අයින් කරලා.",
    },
    "cdn-cache-control": {
      term: "CDN-Cache-Control",
      definition:
        "CDNs විතරක් අනුගමනය කරන Cache-Control වගේ header එකක් (RFC 9213), ඉතින් CDN එකටයි browser එකටයි copy එකක් වෙනස් කාලයක් තියාගන්න පුළුවන්.",
    },
    "edge-ttl": {
      term: "Edge TTL",
      definition: "CDN එකේම නීති වල set කරන lifetime එකක්, ඒකට origin එකේ headers override කරන්න පුළුවන්.",
    },
    bypass: {
      term: "Bypass",
      definition:
        "CDN එක උත්තරය තියාගන්නේ නැතුව කෙලින්ම යවනවා, උදාහරණයක් විදිහට ඒක cookie එකක් set කරන නිසා හෝ private නිසා.",
    },
    "origin-shield": {
      term: "Origin shield (tiered cache)",
      definition:
        "Origin එක ළඟ තියෙන අමතර cache layer එකක්. Miss එකකදී edges ඒකෙන් අහනවා, ඉතින් origin එකට එන්නේ edge එකකට එකක් නෙවෙයි, request එකයි.",
    },
    "upper-tier": {
      term: "Upper tier",
      definition: "Shield එක වගේ, origin එකට කලින් edges අහන cache layer එක.",
    },
    purge: {
      term: "Purge",
      definition: "Copies expire වෙන්න කලින් අයින් කරන්න CDN එකට කියන එක: URL එකෙන්, tag එකෙන්, හෝ ඔක්කොම.",
    },
    "cache-tag": {
      term: "Cache tag (surrogate key)",
      definition:
        "Origin එක උත්තර වලට දාන label එකක් (Cache-Tag, Surrogate-Key), ඉතින් එක purge එකකින් ඒ label එක තියෙන ඔක්කොම අයින් කරන්න පුළුවන්.",
    },
    "soft-purge": {
      term: "Soft purge",
      definition:
        "Copies මකනවා වෙනුවට stale කියලා mark කරන එක, ඉතින් අලුත් copy එකක් ගේනකම් ඒවා දෙන්න පුළුවන්.",
    },
    "cache-status": {
      term: "Cache-Status",
      definition:
        "අතරමග තියෙන හැම cache එකක්ම hit එකක්ද, නැත්නම් ඉස්සරහට ගියේ ඇයි කියලා කියන standard response header එකක් (RFC 9211).",
    },
    "versioned-url": {
      term: "Versioned URL",
      definition:
        "app.9f2e.js වගේ, file එක වෙනස් වෙනකොට වෙනස් වෙන file නමක්, ඉතින් ඒකට කවදාවත් purge එකක් ඕනේ නැහැ.",
    },
  },
};
