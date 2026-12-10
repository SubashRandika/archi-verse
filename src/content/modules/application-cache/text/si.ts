import type { ComponentDoc, LocaleText } from "../../types";
import { siSteps } from "./si-steps";

/**
 * Application Cache module, Sinhala. SERVER ONLY. Friendly spoken style; technical terms and the
 * parts' names stay in English (docs/CONVENTIONS.md → Writing module text).
 * Source: docs/modules/application-cache.md (approved 2026-12-09).
 */

const appServer = (n: 1 | 2, examples: string[]): ComponentDoc => ({
  name: `App server ${n}`,
  kind: "App server",
  beginner: {
    summary: n === 1 ? "තමන්ගේ station එකේ ඉන්න කෝකියෙක්." : "එකම කෑම හදන තව කෝකියෙක්.",
    analogy:
      n === 1
        ? "Storeroom එකට යන්න කලින් තමන්ගේ පොඩි fridge එක බලන කෝකියෙක් වගේ."
        : "තමන්ගේම fridge එකක් තියෙන, පළවෙනි එකේ මොනවා තියෙනවද කියලා දන්නේ නැති දෙවෙනි කෝකියෙක් වගේ.",
    jobs: ["තමන්ට එවන හැම order එකක්ම උයනවා", "මුලින්ම තමන්ගේ fridge එක බලනවා"],
  },
  advanced: {
    summary:
      n === 1
        ? "Shop එකේ app එක. Cache code එක දුවවනවා: බලනවා, load කරනවා, තියාගන්නවා, write එකකට පස්සේ delete කරනවා."
        : "App එකේ දෙවෙනි copy එකක්, තමන්ගේම cache එකක් එක්ක. ඒකට App server 1 ගේ cache එක පේන්නේ නැහැ.",
    howItWorks:
      "හැම lookup එකකදීම ඒක මුලින්ම තමන්ගේ in-process cache එක බලනවා. Miss එකක් නම් database එක කියවලා, key එකක් යටතේ copy එකක් තියාගෙන, ඒක දෙනවා. Write එකකට පස්සේ copy එක delete කරනවා.",
    responsibilities: [
      "Keys සහ lifetimes තෝරන්න",
      "Write එකකට පස්සේ cache කරපු copies delete කරන්න",
      "Copies දෙන්න, නැත්නම් කවුරුත් වෙනස් නොකරන data දෙන්න",
    ],
    inputs: ["Load balancer එකෙන් එන requests"],
    outputs: ["උත්තර", "තමන්ගේ cache එකේ lookups", "Cache එක miss කරපු දේවල් වලට queries"],
    technologies: ["Node.js, Next.js, Spring, ASP.NET Core, Django"],
    examples,
    advantages: ["Database එකට යන්නේ නැතුව memory එකෙන් උත්තර දෙනවා"],
    limitations: ["ඒකේ cache එක private: අනිත් servers වල වෙනස් copies තියෙන්න පුළුවන්"],
  },
  talksTo: [n === 1 ? "App 1 cache" : "App 2 cache", "Load balancer", "Products DB"],
});

const appCache = (n: 1 | 2, examples: string[]): ComponentDoc => ({
  name: `App ${n} cache`,
  kind: "In-process cache",
  beginner: {
    summary: n === 1 ? "කෝකියාගේම පොඩි fridge එක." : "අනිත් කෝකියාගේ fridge එක.",
    analogy:
      "කෝකියෙක්ගේ station එකේ තියෙන පොඩි fridge එකක් වගේ: ඉක්මනට අරින්න පුළුවන්, ඒත් ඒක පාවිච්චි කරන්නේ ඒ කෝකියා විතරයි.",
    jobs: ["Jars අතළඟ තියාගන්නවා", "පරණ හෝ පාවිච්චි නොකරන jars එළියට දානවා"],
  },
  advanced: {
    summary:
      n === 1
        ? "App server 1 ගේ process එක ඇතුළේ memory: Map එකක්, නැත්නම් lifetime එකක් තියෙන LRU එකක්. වේගවත්, ඒත් මේ server එකට විතරයි."
        : "App server 2 ගේම in-process cache එක. ඒක වෙනම පිරෙනවා, expire වෙනවා, පරණ වෙනවා.",
    howItWorks:
      "App එකේ memory එකේ තියෙන key–value store එකක්. Entries අයින් වෙන්නේ lifetime එක ඉවර වුණාම, cache එක පිරුණාම (අඩුවෙන්ම මෑතකදී පාවිච්චි කරපු එක මුලින්ම), නැත්නම් code එක delete කළාම.",
    responsibilities: ["Key එකෙන් values තියාගන්න", "ඒවා expire කරන්න", "Size limit එක ඇතුළේ ඉන්න"],
    inputs: ["තමන්ගේ app server එකෙන් එන get, set, delete calls"],
    outputs: ["Cache කරපු value එකක්, නැත්නම් මුකුත් නැහැ (miss එකක්)"],
    technologies: [
      "lru-cache (Node)",
      "Caffeine (Java)",
      "IMemoryCache (.NET)",
      "functools.lru_cache (Python)",
    ],
    examples,
    advantages: ["Network hop එකක් නැහැ: microseconds වලින් උත්තරයක්"],
    limitations: [
      "Server එකකට එකයි, ඉතින් copies එකඟ නොවෙන්න පුළුවන්",
      "හැම deploy එකකටම, restart එකකටම පස්සේ හිස්",
      "App එකේම memory පාවිච්චි කරනවා",
    ],
  },
  talksTo: [n === 1 ? "App server 1" : "App server 2"],
});

export const si: LocaleText = {
  chapters: {
    inside: "ඔයාගේ app එක ඇතුළේ",
    "keeping-right": "ඒක හරියට තියාගන්න එක",
    "using-well": "ඒක හොඳට පාවිච්චි කරන එක",
  },
  scenarios: {
    "shared-object": {
      title: "Share වෙන object එක",
      summary:
        "එක request එකක් cache එකෙන් ලැබුණු object එක වෙනස් කරනවා, පස්සේ එන හැම visitor කෙනෙක්ටම ඒ වෙනස පේනවා.",
    },
    "many-misses": {
      title: "එකපාර misses ගොඩක්",
      summary: "ජනප්‍රිය entry එකක් expire වෙලා, requests පනහක් එකම මොහොතේ එකම query එක දුවවනවා.",
    },
  },
  steps: siSteps,
  messages: {
    "get-page": "Kettle එකේ page එක දෙන්න",
    "read-product": "Database එකෙන් product 42 කියවන්න",
    "product-row": "Kettle එක, price 100",
    "product-row-80": "Kettle එක, price 80",
    "ok-page": "Kettle එකේ page එක, 100 ට",
    "ok-page-80": "Kettle එකේ page එක, 80 ට",
    "ok-page-100": "Kettle එකේ page එක, 100 ට",
    "cache-get": "Product 42 cache එකේ තියෙනවද?",
    "cache-miss": "Cache එකේ නැහැ (MISS)",
    "cache-set": "Product 42 තියාගන්න",
    "cache-hit": "Product 42, memory එකෙන් (HIT)",
    "memo-lookup": "100 ට 8% උත්තරය ලියලා තියෙනවද?",
    "memo-lookup-15": "100 ට 15% උත්තරය ලියලා තියෙනවද?",
    "memo-miss": "ලියලා නැහැ: හදලා බලන්න",
    "memo-store": "ලියලා තියන්න: 108",
    "memo-store-15": "ලියලා තියන්න: 115",
    "memo-hit": "108, memo එකෙන්",
    "memo-object": "එක වගේ පේන අලුත් object එකකින් හොයන්න",
    "get-search": "Shop එකේ search කරන්න",
    "cache-set-search": "Search results තියාගන්න (LRU)",
    "map-set-search": "Search results තියාගන්න (limit නැති Map එකක)",
    "patch-price": "Kettle එකේ price එක 80 කරන්න",
    "update-price": "අලුත් price එක ලියන්න",
    updated: "Price එක ලිව්වා",
    "cache-delete": "Product 42 cache එකෙන් delete කරන්න",
    "ok-updated": "Price එක වෙනස් කළා",
    "cache-hit-100": "100 ට product 42: පරණ copy එක (HIT)",
    "get-cart": "Kai ගේ cart එක දෙන්න",
    "get-cart-mia": "Mia ගේ cart එක දෙන්න",
    "set-cart-bad": "Cart එක “cart” යටතේ තියාගන්න",
    "get-cart-bad": "“cart” දෙන්න",
    "cart-kai": "Kai ගේ cart එක",
    "ok-cart-kai": "Kai ගේ cart එක",
    "ok-cart-wrong": "Kai ගේ cart එක, Mia ට යැව්වා",
    "set-cart-kai": "Kai ගේ cart එක “cart:kai” යටතේ තියාගන්න",
    "get-cart-mia-key": "“cart:mia” දෙන්න",
    "ok-cart-mia": "Mia ගේම cart එක",
    "post-checkout": "Checkout කරන්න",
    "read-price": "Checkout එකට ඇත්ත price එක කියවන්න",
    "price-80": "Price එක: 80",
    "ok-checkout": "Order එක දැම්මා",
    "rcache-call": "Product 42 දෙන්න (React cache)",
    "rcache-hit": "එකම result එක, මේ request එකට",
    "get-page-vip": "VIP කෙනෙක් විදිහට page එක දෙන්න",
    "cache-ref": "Cache කරපු object එකමයි, copy එකක් නෙවෙයි",
    mutate: "Cache කරපු object එකේම price එක අඩු කරන්න",
    "ok-page-vip": "VIP price එකට page එක, 80",
    "cache-hit-80": "80 ට product 42: Kai ගේ request එක වෙනස් කළා (HIT)",
    "cache-copy": "Cache කරපු product එකේ copy එකක්",
    "ok-page-slow": "Database එකට ඉඳලා ආපු page එක",
    "load-shared": "දැනටමත් යන load එකට ඉන්න",
    "load-done": "Load එක ඉවරයි: උත්තර 50",
  },
  components: {
    kai: {
      name: "Kai’s browser",
      kind: "Browser",
      beginner: {
        summary: "Kettle soup එක order කරන Kai.",
        analogy: "Restaurant counter එකේ soup එකට ඉන්න Kai වගේ.",
        jobs: ["Pages order කරනවා", "පස්සේ cart එකක් එක්ක VIP කෙනෙක් විදිහට shopping කරනවා"],
      },
      advanced: {
        summary:
          "Shopper කෙනෙක්; පස්සේ cart එකක් තියෙන VIP කෙනෙක්. ඒක යවන හැම request එකක්ම දැනටමත් තමන්ගේ browser cache එක miss කරලා.",
        howItWorks: "ඒකේ requests load balancer එකට යනවා, ඒක app server එකක් තෝරනවා.",
        responsibilities: ["Shop එකට requests යවන්න"],
        inputs: ["App servers වලින් එන උත්තර"],
        outputs: ["Requests, සමහර ඒවා session cookie එකක් එක්ක"],
        technologies: ["ඕනෑම අලුත් browser එකක්"],
        examples: ["80 ✓", "VIP: 80"],
        advantages: ["App එකේ cache එක hit වුණාම උත්තර ඉක්මනට ලැබෙනවා"],
        limitations: ["උත්තරයක් cache එකකින් ආවද කියලා කියන්න බැහැ"],
      },
      talksTo: ["Load balancer"],
    },
    mia: {
      name: "Mia’s browser",
      kind: "Browser",
      beginner: {
        summary: "එකම soup එක order කරන Mia.",
        analogy: "හැමෝම order කරන දේම order කරන, queue එකේ ඊළඟ කෙනා වගේ.",
        jobs: ["එකම pages order කරනවා"],
      },
      advanced: {
        summary: "වෙන කෙනෙක්ට cache කරපු data එයාට ලැබෙනවද කියලා පෙන්නන දෙවෙනි shopper කෙනෙක්.",
        howItWorks: "එයාගේ requests ඕනෑම app server එකකට, ඕනෑම cache එකකට යන්න පුළුවන්.",
        responsibilities: ["Shop එකට requests යවන්න"],
        inputs: ["App servers වලින් එන උත්තර"],
        outputs: ["Requests"],
        technologies: ["ඕනෑම අලුත් browser එකක්"],
        examples: ["100 පේනවා", "Kai ගේ cart එක ✗"],
        advantages: ["පිරිච්ච cache එකකින් ඉක්මන් උත්තර"],
        limitations: ["Cache එකේ තියෙන දේ පේනවා: පරණ එකක් හරි, වෙන කෙනෙක්ගේ එකක් හරි"],
      },
      talksTo: ["Load balancer"],
    },
    lb: {
      name: "Load balancer",
      kind: "Load balancer",
      beginner: {
        summary: "හැම order එකක්ම කෝකියෙක්ට යවන counter එකේ කෙනා.",
        analogy: "Orders මාරුවෙන් මාරුවට කෝකියන්ට දෙන counter එකේ කෙනා වගේ.",
        jobs: ["හැම order එකක්ම ගන්නවා", "මාරුවෙන් මාරුවට කෝකියෙක්ට දෙනවා"],
      },
      advanced: {
        summary:
          "App servers අතර requests බෙදනවා, ඉතින් එකම දේට එන requests දෙකක් වෙනස් cache තියෙන වෙනස් servers වලට යන්න පුළුවන්.",
        howItWorks:
          "ඒක හැම request එකක්ම එක app server එකකට යවනවා, මෙතන මාරුවෙන් මාරුවට (round robin). මේ module එකේ ඒක තනියම මුකුත් cache කරන්නේ නැහැ.",
        responsibilities: ["බර බෙදන්න", "Down වෙලා තියෙන servers මඟ අරින්න"],
        inputs: ["Browsers වලින් එන requests"],
        outputs: ["App servers වලට requests"],
        technologies: ["nginx", "HAProxy", "AWS Application Load Balancer", "Envoy"],
        examples: ["app 1, ඊට පස්සේ app 2"],
        advantages: ["Servers වැඩි වුණාම, capacity වැඩියි"],
        limitations: ["ඒක එකතු කරන හැම server එකක්ම තව වෙනම cache එකක් ගේනවා"],
      },
      talksTo: ["Kai’s browser", "Mia’s browser", "App server 1", "App server 2"],
    },
    app1: appServer(1, ["product 42 කියවනවා", "price 100 → 80"]),
    cache1: appCache(1, ["product:42 තියාගත්තා", "HIT · 0 ms"]),
    app2: appServer(2, ["ආයෙත් එකම query එක"]),
    cache2: appCache(2, ["තාමත් 100", "limit නැහැ: +45 MB"]),
    db: {
      name: "Products DB",
      kind: "Database",
      beginner: {
        summary: "ගොඩක් දුර තියෙන ලොකු storeroom එක.",
        analogy: "හැමදේම ඇත්තටම තියෙන, පිටිපස්සේ තියෙන storeroom එක වගේ.",
        jobs: ["ඇත්ත products සහ prices තියාගන්නවා"],
      },
      advanced: {
        summary:
          "Products ඇත්තටම ඉන්න තැන. හැම cache hit එකක්ම ඒකට දුවවන්න ඕනේ නැති query එකක්, checkout එක තාමත් මෙතනින් කියවනවා.",
        howItWorks: "App servers cache miss එකකදී ඒකෙන් query කරනවා, වෙනසක් වුණාම ඒකට ලියනවා.",
        responsibilities: ["Products තියාගන්න", "App එකේ queries වලට උත්තර දෙන්න", "Writes ගන්න"],
        inputs: ["App servers වලින් එන queries සහ updates"],
        outputs: ["Product rows"],
        technologies: ["PostgreSQL, MySQL"],
        examples: ["query: 50 ms", "price = 80"],
        advantages: ["හැමවෙලේම ඇත්ත value එක තියෙනවා"],
        limitations: ["හැම miss එකක්ම එනවා, එකපාර පනහක් වුණත්"],
      },
      talksTo: ["App server 1", "App server 2"],
    },
  },
  badges: {
    turns: "app 1, ඊට පස්සේ app 2",
    "reads-42": "product 42 කියවනවා",
    "query-50": "query: 50 ms",
    "same-query": "ආයෙත් එකම query එක",
    "not-used": "තාම පාවිච්චි කරලා නැහැ",
    "both-app1": "දැනට දෙන්නම app 1 ට",
    "miss-42": "MISS: product:42",
    "one-query": "query 1යි",
    "stored-42": "product:42 තියාගත්තා",
    "hit-0ms": "HIT · 0 ms",
    "not-asked": "ඇහුවේ නැහැ ✓",
    ptax: "priceWithTax(100, 0.08)",
    "three-two": "calls 3, runs 2",
    "new-object-miss": "අලුත් {id:42}: MISS",
    "max-ttl": "max 1,000 · TTL 5 min",
    searches: "searches 200,000ක්",
    "full-least-used": "පිරුණා? අඩුම ඉල්ලුම යයි",
    "no-limit": "limit නැහැ: +45 MB",
    "price-change": "price 100 → 80",
    "price-80": "price = 80",
    "deleted-42": "product:42 delete කළා",
    "eighty-ok": "80 ✓",
    "still-100": "තාමත් 100",
    "sees-100": "100 පේනවා",
    "eighty-fresh": "80, අලුත්",
    "until-ttl": "TTL ඉවර වෙනකම් 100",
    "delete-both": "දෙකටම delete යැව්වා",
    "deleted-too": "මේකත් delete කළා ✓",
    "key-cart-bad": "key: cart (user නැහැ!)",
    "kais-cart": "Kai ගේ cart එක ✗",
    "key-cart-kai": "key: cart:kai ✓",
    "own-cart": "එයාගේම cart එක ✓",
    "checkout-db": "checkout මෙතනින් කියවයි",
    "three-parts": "කොටස් 3ක් 42 ඉල්ලනවා",
    "one-lookup": "request එකට lookup 1යි",
    "new-request": "අලුත් request: මුල ඉඳන්",
    "vip-x08": "VIP: price × 0.8",
    "cached-now-80": "cache copy එක දැන් 80",
    "eighty-not-100": "80, 100 නෙවෙයි ✗",
    "copy-read": "හැම read එකටම copy",
    "vip-80": "VIP: 80",
    "hundred-ok": "100 ✓",
    "miss-count": "MISS ×{count}",
    "fifty-queries": "එකම queries 50ක්",
    "slow-db": "හෙමින්: DB එකට හිටියා",
    "share-pending": "යන load එක share කරනවා",
    "one-load-fifty": "load 1, උත්තර 50",
  },
  glossary: {
    "application-cache": {
      term: "Application cache",
      definition:
        "App එකේ memory එකේ, දැනටමත් load කරපු හෝ හදපු data වලට ඔයාගේම code එක manage කරන cache එකක්.",
    },
    "cache-aside": {
      term: "Cache-aside",
      definition:
        "Cache එක බලන්න; miss එකක් නම් database එකෙන් load කරලා, copy එකක් තියාගෙන, ඒක දෙන්න. Lazy loading කියලත් කියනවා.",
    },
    "cache-key": {
      term: "Cache key",
      definition: "Value එකක් තියාගන්න නම, product:42 වගේ. උත්තරය වෙනස් කරන හැමදේම ඒකේ තියෙන්න ඕනේ.",
    },
    memoization: {
      term: "Memoization",
      definition:
        "Function එකක result එක ඒකේ arguments වලින් cache කරන එක, එකම call එක දෙපාරක් හදන්නේ නැති වෙන්න.",
    },
    "pure-function": {
      term: "Pure function",
      definition: "එකම arguments වලට හැමවෙලේම එකම result එක දෙන, වෙන මුකුත් වෙනස් නොකරන function එකක්.",
    },
    ttl: {
      term: "TTL",
      definition:
        "Time to live: cache කරපු entry එකක් expire වෙන්න කලින් කොච්චර වෙලා පාවිච්චි කරන්න පුළුවන්ද කියන එක.",
    },
    lru: {
      term: "LRU eviction",
      definition: "Cache එක පිරුණාම, අඩුවෙන්ම මෑතකදී පාවිච්චි කරපු entries මුලින්ම අයින් කරන එක.",
    },
    "cache-invalidation": {
      term: "Cache invalidation",
      definition: "ඇත්ත data වෙනස් වුණාම cache කරපු copy එකක් අයින් කරන එක හෝ මාරු කරන එක.",
    },
    "write-through": {
      term: "Write-through",
      definition: "හැම write එකකදීම database එකත් එක්කම එකම පියවරේදී cache එකත් update කරන එක.",
    },
    "local-cache": {
      term: "Local cache",
      definition:
        "එක app instance එකක memory එක ඇතුළේ තියෙන cache එකක්. හැම instance එකකටම තමන්ගේම එකක් තියෙනවා, ඒවා එකඟ නොවෙන්න පුළුවන්.",
    },
    "shared-cache": {
      term: "Shared cache",
      definition:
        "හැම app instance එකක්ම පාවිච්චි කරන එක cache එකක්, Redis වගේ, ඉතින් හැමෝටම එකම copy එක පේනවා.",
    },
    "negative-caching": {
      term: "Negative caching",
      definition:
        "“හම්බුණේ නැහැ” කියන උත්තරයත් cache කරන එක, නැති item එකක් නිසා හැම request එකක්ම database එකට යන එක නවත්තන්න.",
    },
    "request-scoped-cache": {
      term: "Request-scoped cache",
      definition:
        "එක request එකකට විතරක් ජීවත් වෙන cache එකක්, React ගේ cache() හෝ request එකකට හදන DataLoader එකක් වගේ.",
    },
    "shared-reference": {
      term: "Shared reference",
      definition: "Code එකේ කොටස් දෙකක් එකම object එක අල්ලන් ඉන්න එක, ඉතින් එකක් කරන වෙනසක් අනිත් එකටත් පේනවා.",
    },
    "deep-copy": {
      term: "Deep copy",
      definition: "Object එකක සහ ඒක ඇතුළේ තියෙන හැමදේකම copy එකක්, structuredClone() හදනවා වගේ.",
    },
    "thundering-herd": {
      term: "Thundering herd",
      definition:
        "Requests ගොඩක් එකපාර එකම key එක miss කරලා, හැම එකක්ම එකම query එක දුවවන එක. Dog piling කියලත් කියනවා.",
    },
    "request-coalescing": {
      term: "Request coalescing",
      definition:
        "එකම key එක එකපාර ඉල්ලන අයට, හැමෝම තමන්ගේම එකක් පටන් ගන්නේ නැතුව, එක load එකක් share කරගන්න දෙන එක.",
    },
  },
};
