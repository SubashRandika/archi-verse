import type { ComponentDoc, LocaleText } from "../../types";
import { siSteps } from "./si-steps";

/**
 * In-Memory Caching module, Sinhala. SERVER ONLY. Friendly spoken style; technical terms and the
 * parts' names stay in English (docs/CONVENTIONS.md → Writing module text).
 * Source: docs/modules/in-memory-caching.md (approved 2026-12-10).
 */

const appServer = (n: 1 | 2, examples: string[]): ComponentDoc => ({
  name: `App server ${n}`,
  kind: "App server",
  beginner: {
    summary:
      n === 1 ? "තමන්ගේ station එකේ ඉන්න කෝකියෙක්." : "එකම walk-in fridge එක පාවිච්චි කරන තව කෝකියෙක්.",
    analogy:
      n === 1
        ? "Storeroom එකට යන්න කලින් walk-in fridge එක බලන කෝකියෙක් වගේ."
        : "එකම walk-in fridge එක අරින, පළවෙනි කෝකියා දාපු දේ හොයාගන්න දෙවෙනි කෝකියෙක් වගේ.",
    jobs: ["තමන්ට එවන හැම order එකක්ම උයනවා", "මුලින්ම walk-in fridge එක බලනවා"],
  },
  advanced: {
    summary:
      n === 1
        ? "Shop එකේ app එක. Cache code එක දුවවනවා: get කරනවා, miss එකකදී load කරනවා, lifetime එකක් එක්ක set කරනවා, write එකකට පස්සේ delete කරනවා, cache එක fail වුණත් දිගටම වැඩ කරනවා."
        : "App එකේ දෙවෙනි copy එකක්. ඒක App server 1 කියවන cache එකමයි කියවන්නේ, ඉතින් ඒකටත් එකම data පේනවා.",
    howItWorks:
      "හැම lookup එකකටම ඒක network එක හරහා shared cache එකට GET එකක් යවනවා. Miss එකක් නම් database එක කියවලා, උත්තරය lifetime එකක් එක්ක JSON විදිහට තියලා, ඒක දෙනවා. Write එකකට පස්සේ key එක delete කරනවා.",
    responsibilities: [
      "Keys සහ lifetimes තෝරන්න",
      "Objects strings වලට හරවලා ආපහු ගන්න",
      "Write එකකට පස්සේ key එක delete කරන්න",
      "Cache එක fail වුණත් දිගටම වැඩ කරන්න",
    ],
    inputs: ["Load balancer එකෙන් එන requests"],
    outputs: ["උත්තර", "Shared cache එකට commands", "Cache එක miss කරපු දේවල් වලට queries"],
    technologies: ["Node.js with node-redis, Spring, ASP.NET Core, Django"],
    examples,
    advantages: ["වෙන server එකක් load කරපු data වලට HIT ලැබෙනවා"],
    limitations: ["හැම cache read එකක්ම network එක හරහා ගමනක්"],
  },
  talksTo: ["Load balancer", "Shared cache", "Products DB"],
});

export const si: LocaleText = {
  chapters: {
    "one-fridge": "හැමෝටම එක fridge එකක්",
    "not-free": "වේගවත්, ඒත් නොමිලේ නෙවෙයි",
    "running-it": "තෝරන එකයි run කරන එකයි",
  },
  scenarios: {
    "full-fridge": {
      title: "පිරිච්ච fridge එක",
      summary:
        "Cache එක පිරිලා, මොනවා අයින් කරන්නද කියලා rule එකක් නැහැ. ඉතින් cache write එකක් fail වෙනවා, page එකත් fail වෙනවා.",
    },
    "cache-down": {
      title: "Cache එක down වුණා",
      summary:
        "Shared cache එක උත්තර දෙන එක නවත්තනවා. Database එක හොඳින් තිබුණත්, හැම request එකක්ම cache එක එනකම් බලන් ඉන්නවා.",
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
    "redis-ping": "Cache එක ඉන්නවද?",
    "redis-pong": "ඔව්: cache එක උත්තර දෙනවා",
    "redis-get": "Product 42 shared cache එකේ තියෙනවද?",
    "redis-nil": "Cache එකේ නැහැ (MISS)",
    "redis-set": "Product 42 විනාඩි පහකට තියාගන්න",
    "redis-ok": "තියාගත්තා",
    "redis-hit": "Product 42, string එකක් විදිහට (HIT)",
    "redis-set-json": "Product 42 JSON text වලට හරවලා තියාගන්න",
    "redis-json": "Product 42 JSON text විදිහට: date එක දැන් string එකක්",
    "redis-get-43": "Product 43 cache එකේ තියෙනවද?",
    "redis-hit-43": "Product 43 (HIT)",
    "redis-get-44": "Product 44 cache එකේ තියෙනවද?",
    "redis-hit-44": "Product 44 (HIT)",
    "redis-mget": "Products 42, 43, 44 එක command එකකින් ගන්න",
    "redis-mget-reply": "Products තුනම, එක reply එකක",
    "patch-price": "Kettle එකේ price එක 80 කරන්න",
    "update-price": "අලුත් price එක ලියන්න",
    updated: "Price එක ලිව්වා",
    "redis-del": "Shared cache එකෙන් product 42 delete කරන්න",
    "redis-del-1": "Delete කළා: key එකක්",
    "ok-updated": "Price එක වෙනස් කළා",
    "redis-set-80": "80 ට තියෙන product 42 විනාඩි පහකට තියාගන්න",
    "get-search": "Shop එකේ search කරන්න",
    "read-search": "ගැළපෙන products හොයන්න",
    "search-rows": "ගැළපෙන products",
    "redis-get-search": "මේ search results cache එකේ තියෙනවද?",
    "redis-set-search": "Search results විනාඩි පහකට තියාගන්න",
    "ok-search": "Search results",
    "redis-hset": "Product 42 ගේ price field එක විතරක් වෙනස් කරන්න",
    "redis-hset-reply": "Field එක update කළා",
    "redis-incr": "Kettle එකේ view count එකට එකක් එකතු කරන්න",
    "redis-incr-reply": "අලුත් count එක: 1013",
    "redis-oom": "ප්‍රතික්ෂේප කළා: cache එකේ memory ඉවරයි",
    "err-500": "Cache write එක throw කරපු නිසා page එක fail වුණා",
    "err-timeout": "Cache එක එනකම් බලන් ඉඳලා page එක fail වුණා",
  },
  components: {
    kai: {
      name: "Kai’s browser",
      kind: "Browser",
      beginner: {
        summary: "Kettle soup එක order කරන Kai.",
        analogy: "Restaurant counter එකේ soup එකට බලන් ඉන්න Kai වගේ.",
        jobs: ["Pages order කරනවා", "Shop එකේ search කරනවා"],
      },
      advanced: {
        summary: "Shopper කෙනෙක්. ඒක කතා කරන්නේ load balancer එකත් එක්ක, කවදාවත් cache එකත් එක්ක නෙවෙයි.",
        howItWorks: "ඒකේ requests load balancer එකට එනවා, ඒක app server එකක් තෝරනවා.",
        responsibilities: ["Shop එකට requests යවන්න"],
        inputs: ["App servers වලින් එන උත්තර"],
        outputs: ["Requests"],
        technologies: ["Any modern browser"],
        examples: ["cache එකට යන්න බැහැ ✓", "page එක load වුණා ✓"],
        advantages: ["Shared cache එක hit වුණාම ඉක්මනට උත්තර ලැබෙනවා"],
        limitations: ["App එක මැරිච්ච cache එකකට බලන් ඉන්නවා නම්, මේකත් බලන් ඉන්නවා"],
      },
      talksTo: ["Load balancer"],
    },
    mia: {
      name: "Mia’s browser",
      kind: "Browser",
      beginner: {
        summary: "එකම soup එක order කරන Mia.",
        analogy: "Queue එකේ ඊළඟට ඉන්න, හැමෝම order කරන දේම order කරන කෙනෙක් වගේ.",
        jobs: ["එකම pages order කරනවා"],
      },
      advanced: {
        summary: "දෙවෙනි shopper කෙනෙක්. එක server එකක load එකක් අනිත් එකේ hit එකක් වෙනවා කියලා පෙන්නනවා.",
        howItWorks: "එයාගේ requests ඕනෑම app server එකකට යන්න පුළුවන්; දෙකම එකම cache එක පාවිච්චි කරනවා.",
        responsibilities: ["Shop එකට requests යවන්න"],
        inputs: ["App servers වලින් එන උත්තර"],
        outputs: ["Requests"],
        technologies: ["Any modern browser"],
        examples: ["80 ✓", "page එක time out ✗"],
        advantages: ["මොන server එකට ගියත්, warm cache එකකින් ඉක්මන් උත්තර"],
        limitations: ["App එක මැරිච්ච cache එකකට බලන් ඉන්නවා නම්, මුකුත් ලැබෙන්නේ නැහැ"],
      },
      talksTo: ["Load balancer"],
    },
    lb: {
      name: "Load balancer",
      kind: "Load balancer",
      beginner: {
        summary: "හැම order එකක්ම කෝකියෙක්ට යවන counter එකේ ඉන්න කෙනා.",
        analogy: "Orders මාරුවෙන් මාරුවට කෝකියන්ට දෙන counter එකේ කෙනා වගේ.",
        jobs: ["හැම order එකක්ම ගන්නවා", "මාරුවෙන් මාරුවට කෝකියෙක්ට දෙනවා"],
      },
      advanced: {
        summary:
          "Requests app servers අතරේ බෙදනවා. Shared cache එකක් එක්ක, request එක මොන server එකට ගියත් කමක් නැහැ.",
        howItWorks:
          "හැම request එකක්ම එක app server එකකට යවනවා, මෙතන මාරුවෙන් මාරුවට (round robin). මේ module එකේ ඒක තනියම මුකුත් cache කරන්නේ නැහැ.",
        responsibilities: ["Load එක බෙදන්න", "Down වෙලා තියෙන servers මඟහරින්න"],
        inputs: ["Browsers වලින් එන requests"],
        outputs: ["App servers වලට requests"],
        technologies: ["nginx", "HAProxy", "AWS Application Load Balancer", "Envoy"],
        examples: ["app 1, ඊට පස්සේ app 2"],
        advantages: ["Servers වැඩියි, capacity වැඩියි, ඒ ඔක්කොටම එක cache එකයි"],
        limitations: ["Apps පිටිපස්සේ තියෙන cache එක up ද කියලා දන්නේ නැහැ"],
      },
      talksTo: ["Kai’s browser", "Mia’s browser", "App server 1", "App server 2"],
    },
    app1: appServer(1, ["shared cache පාවිච්චි", "price 100 → 80", "SET → OOM error"]),
    app2: appServer(2, ["app 1 load කළ එක HIT", "updatedAt දැන් string"]),
    redis: {
      name: "Shared cache",
      kind: "In-memory store",
      beginner: {
        summary: "හැම කෝකියෙක්ම share කරන walk-in fridge එක.",
        analogy:
          "කුස්සියට ළඟින්ම තියෙන walk-in fridge එකක් වගේ: storeroom එකට වඩා ළඟයි, හැම කෝකියෙක්ටම එකයි, ඒත් කරන්ට් ගියාම හිස් වෙනවා.",
        jobs: ["හැම කෝකියෙක්ටම label ගහපු boxes තියාගන්නවා", "පිරුණාම පරණ boxes එළියට දානවා"],
      },
      advanced: {
        summary:
          "තමන්ගේම server එකක තියෙන in-memory store එකක්. හැම app server එකටම හැම key එකකම එක copy එකයි; network එක හරහා ගමනක්; memory limit එකකුයි eviction policy එකකුයි; disk එකට save කරන්නේ නැත්නම් restart එකකට පස්සේ හිස්.",
        howItWorks:
          "ඒක keys සහ values RAM එකේ තියාගෙන, TCP හරහා commands වලට උත්තර දෙනවා. Keys අයින් වෙන්නේ lifetime එක ඉවර වුණාම, memory පිරුණාම (eviction policy එක අනුව), නැත්නම් app එක delete කළාම.",
        responsibilities: [
          "Lifetime එකක් එක්ක key එකෙන් values තියාගන්න",
          "maxmemory ඇතුළේ ඉන්න",
          "විශ්වාස කරන clients වලට විතරක් උත්තර දෙන්න",
        ],
        inputs: ["App servers වලින් එන commands: GET, SET, DEL, MGET"],
        outputs: ["Strings විදිහට values, නැත්නම් nil (miss එකක්)"],
        technologies: ["Redis", "Valkey", "Memcached", "Amazon ElastiCache", "Azure Managed Redis"],
        examples: ["app 1 load කළ එක HIT", "allkeys-lru: අයින් වෙනවා"],
        advantages: [
          "හැම server එකටම එක copy එකයි: එක delete එකක් ඔක්කොටම යනවා",
          "Database එකට වඩා ගොඩක් වේගවත්",
        ],
        limitations: [
          "හැම read එකකටම network එක හරහා ගමනක්",
          "Run කරන්න, secure කරන්න, බලාගන්න තව service එකක්",
          "Memory විතරයි: restart එකකින් හිස් වෙන්න පුළුවන්",
        ],
      },
      talksTo: ["App server 1", "App server 2"],
    },
    db: {
      name: "Products DB",
      kind: "Database",
      beginner: {
        summary: "ගොඩක් ඈතින් තියෙන ලොකු storeroom එක.",
        analogy: "ඔක්කොම ඇත්තටම තියෙන, පිටිපස්සේ තියෙන storeroom එක වගේ.",
        jobs: ["ඇත්ත products සහ prices තියාගන්නවා"],
      },
      advanced: {
        summary:
          "Products ඇත්තටම තියෙන තැන, හැම වෙලේම දිනන copy එක. ඒක misses වලට උත්තර දෙනවා, cache එක cold හෝ down වෙලා තියෙන කාලේ හැම read එකකටම.",
        howItWorks: "Cache miss එකකදී app servers ඒකෙන් query කරනවා, වෙනසක් වුණාම ඒකට ලියනවා.",
        responsibilities: ["Products තියාගන්න", "App එකේ queries වලට උත්තර දෙන්න", "Writes ගන්න"],
        inputs: ["App servers වලින් එන queries සහ updates"],
        outputs: ["Product rows"],
        technologies: ["PostgreSQL, MySQL"],
        examples: ["query 1යි · 50 ms", "හැම read එකම මෙතනින්"],
        advantages: ["හැම වෙලේම ඇත්ත value එක තියෙනවා"],
        limitations: ["Cache එක හිස් හෝ down නම් හැම read එකක්ම මෙතනට"],
      },
      talksTo: ["App server 1", "App server 2"],
    },
  },
  badges: {
    turns: "app 1, ඊට පස්සේ app 2",
    "uses-shared": "shared cache පාවිච්චි",
    "same-cache": "එකම cache එක",
    "one-copy": "හැමෝටම එක copy එකයි",
    "real-data": "ඇත්ත data තාම මෙතන",
    "miss-42": "MISS: product:42",
    "query-50": "query 1යි · 50 ms",
    "set-ex": "SET … EX 300",
    "hit-from-app1": "app 1 load කළ එක HIT",
    "not-asked": "ඇහුවේ නැහැ ✓",
    stringify: "JSON.stringify(p)",
    bytes: "objects නෙවෙයි, bytes",
    "date-string": "updatedAt දැන් string",
    "in-process": "in-process: ~0 ms",
    trip: "trip එකකට ~0.2 ms",
    "db-50": "50 ms විතර",
    "three-trips": "keys 3, trips 3",
    mget: "MGET: trip 1යි",
    "price-change": "price 100 → 80",
    "price-80": "price = 80",
    "del-42": "DEL product:42",
    "loads-80": "MISS → 80 load කරනවා",
    "eighty-ok": "80 ✓",
    searches: "searches 200,000",
    maxmemory: "maxmemory 100mb",
    "lru-goes": "allkeys-lru: අයින් වෙනවා",
    "load-again": "ගියාද? ආයෙත් load",
    hset: "HSET: price එක විතරයි",
    incr: "INCR views:42",
    types: "strings, hashes, sets…",
    "no-reach": "cache එකට යන්න බැහැ ✓",
    restarted: "restart වුණා: හිස්",
    misses: "MISS, MISS, MISS",
    "every-read": "දැනට හැම read එකම",
    refilled: "reads එක්ක පිරෙනවා",
    noeviction: "noeviction: පිරිලා",
    oom: "SET → OOM error",
    "page-failed": "page එක fail ✗",
    "get-works": "GET නම් වැඩ ✓",
    "room-made": "allkeys-lru: ඉඩ හැදුණා",
    "log-go-on": "set fail? log, දිගටම",
    "page-loads": "page එක load වුණා ✓",
    "not-answering": "උත්තර දෙන්නේ නැහැ ✗",
    "waits-5s": "5 s ඉඳලා fail වෙනවා",
    "timed-out": "page එක time out ✗",
    "up-not-asked": "වැඩ, ඒත් අහන්නේ නැහැ",
    "short-wait": "cache: 50 ms, පස්සේ DB",
    "serving-all": "හැම read එකම මෙතනින්",
    slower: "page ✓, ටිකක් හෙමින්",
  },
  glossary: {
    "in-memory-store": {
      term: "In-memory store",
      definition:
        "Data RAM එකේ තියාගෙන network එක හරහා උත්තර දෙන server එකක්, Redis හෝ Memcached වගේ.",
    },
    "shared-cache": {
      term: "Shared cache",
      definition: "හැම app instance එකක්ම පාවිච්චි කරන එක cache එකක්, ඉතින් ඔක්කොටම එකම copy එක පේනවා.",
    },
    "cache-aside": {
      term: "Cache-aside",
      definition:
        "Cache එක බලන්න; miss එකක් නම් database එකෙන් load කරලා, copy එකක් තියාගෙන, ඒක දෙන්න. Lazy loading කියලත් කියනවා.",
    },
    ttl: {
      term: "TTL",
      definition:
        "Time to live: cache කරපු entry එකක් expire වෙන්න කලින් කොච්චර වෙලා පාවිච්චි කරන්න පුළුවන්ද කියන එක.",
    },
    serialization: {
      term: "Serialization",
      definition:
        "Object එකක් තියාගන්න හෝ යවන්න text හෝ bytes වලට හරවන එක, පස්සේ ආපහු parse කරන එක, උදාහරණයක් විදිහට JSON එක්ක.",
    },
    "round-trip": {
      term: "Round trip",
      definition:
        "Request එකක් server එකකට ගිහින් ඒකේ reply එක ආපහු එන එක. හැම cache command එකකටම එකක් යනවා.",
    },
    pipelining: {
      term: "Pipelining",
      definition:
        "හැම reply එකකටම බලන් නොඉඳ commands කීපයක් යවන එක, ඉතින් ඒවා එක round trip එකක් share කරනවා.",
    },
    "cache-invalidation": {
      term: "Cache invalidation",
      definition: "ඇත්ත data වෙනස් වුණාම cache කරපු copy එක අයින් කරන එක හෝ මාරු කරන එක.",
    },
    "eviction-policy": {
      term: "Eviction policy",
      definition:
        "පිරිච්ච cache එකක් ඉඩ හදන්න මොනවා අයින් කරනවද කියන rule එක, allkeys-lru වගේ. Redis ගේ default එක, noeviction, මුකුත් අයින් කරන්නේ නැහැ.",
    },
    lru: {
      term: "LRU eviction",
      definition: "Cache එක පිරුණාම, අඩුවෙන්ම මෑතකදී පාවිච්චි කරපු entries මුලින්ම අයින් කරන එක.",
    },
    hash: {
      term: "Hash",
      definition:
        "Field–value pairs වලින් හැදිච්ච Redis value එකක්, පොඩි object එකක් වගේ, ඉතින් එක field එකක් තනියම වෙනස් කරන්න පුළුවන්.",
    },
    acl: {
      term: "Access control list (ACL)",
      definition:
        "තමන්ගේම passwords සහ අවසර තියෙන commands එක්ක නම් තියෙන users. Redis 6 ඉඳන් authenticate කරන්න Redis නිර්දේශ කරන විදිහ.",
    },
    ephemeral: {
      term: "Ephemeral data",
      definition: "ඕනෑම වෙලාවක නැති වෙන්න පුළුවන් data, restart එකකට පස්සේ cache එකක තියෙන දේවල් වගේ.",
    },
    "cold-cache": {
      term: "Cold cache",
      definition:
        "Restart එකකට හෝ deploy එකකට පස්සේ හිස් cache එකක්. ආයෙ පිරෙනකම් හැම read එකක්ම miss වෙනවා.",
    },
    oom: {
      term: "Out of memory (OOM)",
      definition:
        "Command එකකට maxmemory ඉඩ දෙනවට වඩා memory ඕනේ වෙලා, අයින් කරන්න මුකුත් නැති වුණාම Redis දෙන error එක.",
    },
    "critical-dependency": {
      term: "Critical dependency",
      definition:
        "App එකට නැතුව වැඩ කරන්න බැරි දෙයක්. Cache එකක් එහෙම වෙන්න හොඳ නැහැ: ඇත්ත data තාමත් database එකේ තියෙනවා.",
    },
    fallback: {
      term: "Fallback",
      definition: "මොකක් හරි fail වුණාම app එක කරන දේ, cache එක උත්තර නොදෙනකොට database එක කියවනවා වගේ.",
    },
    "circuit-breaker": {
      term: "Circuit breaker",
      definition:
        "Failures කීපයකට පස්සේ, service එකක් ටික වෙලාවකට call කරන එක නවත්තලා කෙලින්ම fallback එක පාවිච්චි කරන එක.",
    },
  },
};
