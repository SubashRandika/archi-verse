import type { ComponentDoc, LocaleText } from "../../types";
import { siSteps } from "./si-steps";

/**
 * Distributed Caching module, Sinhala. SERVER ONLY. Friendly spoken style; technical terms and
 * the parts' names stay in English (docs/CONVENTIONS.md → Writing module text).
 * Source: docs/modules/distributed-caching.md (approved 2026-12-11).
 */

interface CacheServer {
  name: string;
  simple: string;
  analogy: string;
  summary: string;
  examples: string[];
  talksTo?: string[];
}

/** The cache servers do the same job; only their place in the story differs. */
const cacheServer = (server: CacheServer): ComponentDoc => ({
  name: server.name,
  kind: "Cache server",
  beginner: {
    summary: server.simple,
    analogy: server.analogy,
    jobs: ["තමන්ගේ boxes කොටස තියාගන්නවා", "Box එක තමන්ගේ නෙවෙයි නම් හරි fridge එක පෙන්නනවා"],
  },
  advanced: {
    summary: server.summary,
    howItWorks:
      "තමන් ළඟ තියෙන slots වල commands වලට උත්තර දෙනවා, අනිත් slots වලට MOVED කියනවා. Servers හැම වෙලේම එකිනෙකා එක්ක කතා කරනවා, ඉතින් එකක් නැති වුණාම ඒවාට දැනෙනවා.",
    responsibilities: [
      "තමන්ගේ slots වල keys තියාගන්න",
      "Clients ව හරි server එකට යවන්න",
      "තව server එකක් down ද කියලා තීරණය කරන්න උදව් වෙන්න",
    ],
    inputs: ["App servers වලින් එන commands: GET, SET, DEL"],
    outputs: ["Values, nil (miss එකක්), නැත්නම් MOVED redirect එකක්"],
    technologies: [
      "Redis Cluster",
      "Valkey Cluster",
      "Memcached",
      "Amazon ElastiCache",
      "Azure Managed Redis",
    ],
    examples: server.examples,
    advantages: ["Keys වලිනුත් traffic වලිනුත් කොටසක් විතරයි ගන්නේ"],
    limitations: [
      "එක key එකක traffic ඔක්කොම එක server එකකට",
      "Replica එකක් නැත්නම්, නැවතුණාම ඒකේ keys නැහැ",
    ],
  },
  talksTo: server.talksTo ?? ["App server"],
});

export const si: LocaleText = {
  chapters: {
    splitting: "Fridge එක බෙදන එක",
    "redis-cluster": "Redis Cluster එක ඒක කරන විදිහ",
    breaking: "Fridge එකක් කැඩුණාම",
  },
  scenarios: {
    "hot-key": {
      title: "Hot key එක",
      summary: "හැමෝටම ඕනේ එකම දේ, ඉතින් එක cache server එකක් හිරවෙනවා, අනිත් ඒවා නිකන් ඉන්නවා.",
    },
    "no-spare": {
      title: "අමතර fridge එකක් නැහැ",
      summary: "Replica එකක් නැති server එකක් නවතිනවා, මුළු cluster එකම උත්තර දෙන එක නවත්තනවා.",
    },
  },
  steps: siSteps,
  messages: {
    "get-kettle": "Kettle එකේ page එක දෙන්න",
    "get-mug": "Mug එකේ page එක දෙන්න",
    "get-toaster": "Toaster එකේ page එක දෙන්න",
    "get-three": "Products තුනක් සසඳන්න",
    "ok-kettle": "Kettle එකේ page එක, 100 ට",
    "ok-mug": "Mug එකේ page එක",
    "ok-toaster": "Toaster එකේ page එක",
    "ok-three": "සසඳන page එක",
    "read-42": "Database එකෙන් Kettle එක කියවන්න",
    "row-42": "Kettle එක, price 100",
    "read-44": "Database එකෙන් Toaster එක කියවන්න",
    "row-44": "Toaster එක, price 60",
    "get-42": "Kettle එක මේ cache එකේ තියෙනවද?",
    "hit-42": "Kettle එක, cache එකෙන් (HIT)",
    "get-43": "Mug එක මේ cache එකේ තියෙනවද?",
    "hit-43": "Mug එක, cache එකෙන් (HIT)",
    "get-44": "Toaster එක මේ cache එකේ තියෙනවද?",
    "hit-44": "Toaster එක, cache එකෙන් (HIT)",
    "get-50": "Product 50 මේ cache එකේ තියෙනවද?",
    "hit-50": "Product 50, cache එකෙන් (HIT)",
    nil: "මේ cache එකේ නැහැ (MISS)",
    "set-key": "Cache D එකේ copy එකක් තියාගන්න",
    "moved-43": "ඒ slot එක දැන් Cache D එකේ",
    "mget-three": "Products තුනක් එක command එකකින් ගන්න",
    crossslot: "ප්‍රතික්ෂේප කළා: keys තියෙන්නේ වෙනස් slots වල",
    "mget-tag": "එකම tag එක තියෙන keys දෙකක් ගන්න",
    "hit-tag": "Values දෙකම, එක reply එකක",
    "copy-42": "Replica එකට Kettle එකේ copy එකක්",
    "patch-price": "Kettle එකේ price එක 80 කරන්න",
    "update-price": "අලුත් price එක ලියන්න",
    updated: "Price එක ලිව්වා",
    "del-42": "Cache එකෙන් Kettle එක delete කරන්න",
    "del-1": "Delete කළා: key එකක්",
    "ok-updated": "Price එක වෙනස් කළා",
    clusterdown: "ප්‍රතික්ෂේප කළා: cluster එක down",
    "err-500": "Page එක fail වුණා: කිසිම cache server එකක් උත්තර දුන්නේ නැහැ",
  },
  components: {
    kai: {
      name: "Kai’s browser",
      kind: "Browser",
      beginner: {
        summary: "Kettle soup එක order කරන Kai.",
        analogy: "Soup එක විතරක් දකින, fridges කවදාවත් දකින්නේ නැති customer කෙනෙක් වගේ.",
        jobs: ["Pages order කරනවා"],
      },
      advanced: {
        summary:
          "Shopper කෙනෙක්. ඒක කතා කරන්නේ app server එකත් එක්ක, caches කීයක් තියෙනවද කියලා දන්නේ නැහැ.",
        howItWorks: "ඒක page එකක් ඉල්ලනවා, app server එක page එකට ඕනේ දේවල් එකතු කරනවා.",
        responsibilities: ["Shop එකට requests යවන්න"],
        inputs: ["App server එකෙන් එන pages"],
        outputs: ["Requests"],
        technologies: ["Any modern browser"],
        examples: ["Kettle එක TV එකේ!", "page එක load වුණා ✓"],
        advantages: ["Cache එක ලොකු වුණාට මේකට මුකුත් වෙනස් වෙන්නේ නැහැ"],
        limitations: ["පරණ copy එකක්ද අලුත් එකක්ද කියලා කියන්න බැහැ"],
      },
      talksTo: ["App server"],
    },
    app: {
      name: "App server",
      kind: "App server",
      beginner: {
        summary: "බිත්තියේ fridges chart එක තියෙන කෝකියෙක්.",
        analogy: "Label එක කියවලා, chart එක බලලා, හරි fridge එක අරින කෝකියෙක් වගේ.",
        jobs: ["කොයි fridge එකද අරින්නේ කියලා හොයනවා", "Rack එකක් මාරු වුණාම chart එක හදනවා"],
      },
      advanced: {
        summary:
          "Shop එකේ app එක, ඒකේ හැම copy එකක් වෙනුවෙන්ම. Cluster client එක හැම key එකකම slot එක හොයනවා, slots සහ servers map එක තියාගන්නවා, redirects පස්සේ යනවා.",
        howItWorks:
          "හැම key එකකටම slot එක ගණන් හදලා, ඒක තියෙන server එක බලලා, කෙලින්ම ඒකෙන් අහනවා. උත්තරය MOVED නම්, හරි තැනින් ආයෙත් අහලා map එක අලුත් කරනවා.",
        responsibilities: [
          "හැම key එකකටම හරි cache server එක තෝරන්න",
          "Slot map එක අලුත් ව තියාගන්න",
          "Cache server එකක් fail වුණාම database එකට යන්න",
        ],
        inputs: ["Browsers වලින් එන requests", "Caches වලින් එන values සහ redirects"],
        outputs: ["Cache servers වලට commands", "ඒවා miss කරපු දේවල් වලට queries"],
        technologies: [
          "Node.js with node-redis’s createCluster",
          "Cluster clients in most languages",
        ],
        examples: ["hash(product:42) → C", "map එක update කළා"],
        advantages: ["මැද proxy එකක් නැතුව කෙලින්ම හරි server එකට"],
        limitations: [
          "Map එක පොඩි වෙලාවකට පරණ වෙන්න පුළුවන්",
          "Slots කීපයකට එක command එකක් පාවිච්චි කරන්න බැහැ",
        ],
      },
      talksTo: ["Kai’s browser", "Cache A", "Cache B", "Cache C", "Cache D", "Products DB"],
    },
    "cache-a": cacheServer({
      name: "Cache A",
      simple: "පළවෙනි walk-in fridge එක.",
      analogy: "පේළියක තියෙන, තමන්ගේම racks කොටසක් තියෙන fridge එකක් වගේ.",
      summary:
        "Slots 0–5460 තියෙන primary එකක්, keys වලින් තුනෙන් එකක් විතර. තව primary එකක් නැති වුණාම ඡන්දෙකුත් දෙනවා.",
      examples: ["keys වලින් 1/3", "C නැහැ: එකඟයි"],
    }),
    "cache-b": cacheServer({
      name: "Cache B",
      simple: "දෙවෙනි walk-in fridge එක.",
      analogy: "අලුත් එකට racks ටිකක් දෙන, පේළියේ මැද fridge එක වගේ.",
      summary: "Slots 5461–10922 තියෙන primary එකක්, ඒවායින් සමහරක් Cache D එකට යනකම්.",
      examples: ["තව 1/3ක්", "MOVED 8329 → D"],
    }),
    "cache-c": cacheServer({
      name: "Cache C",
      simple: "තුන්වෙනි walk-in fridge එක, Kettle එක ඉන්න තැන.",
      analogy: "හැමෝගෙම ප්‍රියතම soup එක තියෙන fridge එක වගේ.",
      summary:
        "Slots 10923–16383 තියෙන primary එකක්, Kettle එකේ එකත් ඒ අතරේ. Rush එක එන්නෙත් මේකට, කැඩෙන්නෙත් මේක.",
      examples: ["Kettle එක: HIT", "ඔක්කොම product:42 ට"],
      talksTo: ["App server", "Cache C replica"],
    }),
    "cache-d": cacheServer({
      name: "Cache D",
      simple: "අලුත් fridge එක.",
      analogy: "අනිත් හැම එකකින්ම racks ටිකක් ගන්න අලුත් fridge එකක් වගේ.",
      summary: "පස්සේ එකතු කරපු primary එකක්. හිස්ව පටන් අරන්, අනිත් ඒවායින් slots හතරෙන් එකක් ගන්නවා.",
      examples: ["අලුත්, හිස්", "slot 8329 දැන් මෙතන"],
    }),
    replica: {
      name: "Cache C replica",
      kind: "Replica",
      beginner: {
        summary: "Fridge C එක copy කරන අමතර fridge එක.",
        analogy: "හැම line එකක්ම පාඩම් කරගෙන, වේදිකාවට යන්න ලෑස්ති වෙලා ඉන්න understudy කෙනෙක් වගේ.",
        jobs: ["Fridge C එකේ හැම box එකක්ම copy කරනවා", "Fridge C කැඩුණාම භාරගන්නවා"],
      },
      advanced: {
        summary:
          "Cache C එකේ replica එකක්. හැම වෙනසක්ම පොඩ්ඩකට පස්සේ copy කරනවා, reads වලට උත්තර දෙන්න පුළුවන්, Cache C නැති වුණාම භාරගන්නවා.",
        howItWorks:
          "Cache C client එකට උත්තර දීලා, ඊට පස්සේ හැම වෙනසක්ම මේකට යවනවා. Cache C නැහැ කියලා primaries වලින් වැඩි ගාණක් එකඟ වුණොත්, replica එක තෝරගෙන ඒකේ slots දෙනවා.",
        responsibilities: ["Cache C එක්ක අලුත් ව ඉන්න", "Failover එකකදී ඒකේ slots භාරගන්න"],
        inputs: ["Cache C එකෙන් එන වෙනස්කම්"],
        outputs: ["ටිකක් පරණ data කමක් නැත්නම් reads", "භාරගත්තට පස්සේ හැමදේම"],
        technologies: [
          "Redis Cluster",
          "Valkey Cluster",
          "Amazon ElastiCache",
          "Azure Managed Redis",
        ],
        examples: ["Cache C copy කරනවා", "දැන් භාරගත්තා ✓"],
        advantages: ["Server එකක් නැති වුණත් cache එක ඉන්නවා", "කියවන වැඩේ බෙදාගන්න පුළුවන්"],
        limitations: [
          "හැම වෙලේම පොඩ්ඩක් පිටිපස්සෙන්, ඉතින් failover එකකදී අලුත්ම වෙනස්කම් නැති වෙන්න පුළුවන්",
          "සල්ලි ගෙවන්න තව server එකක්",
        ],
      },
      talksTo: ["Cache C", "App server"],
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
          "Products ඇත්තටම තියෙන තැන. Keys මාරු වෙනකොට misses මේකට එනවා, කැඩුණ server එකක් උත්තර දීපු reads ත් මේකට.",
        howItWorks: "Cache miss එකකදී app servers ඒකෙන් query කරනවා, වෙනසක් වුණාම ඒකට ලියනවා.",
        responsibilities: ["Products තියාගන්න", "App එකේ queries වලට උත්තර දෙන්න", "Writes ගන්න"],
        inputs: ["App servers වලින් එන queries සහ updates"],
        outputs: ["Product rows"],
        technologies: ["PostgreSQL, MySQL"],
        examples: ["misses ගොඩක්!", "reads වලින් 1/3"],
        advantages: ["හැම වෙලේම ඇත්ත value එක තියෙනවා"],
        limitations: ["Keys ගොඩක් එකපාර miss වුණොත් හිරවෙන්න පුළුවන්"],
      },
      talksTo: ["App server"],
    },
  },
  badges: {
    "full-busy": "පිරිලා, busy",
    "third-a": "keys වලින් 1/3",
    "third-b": "තව 1/3ක්",
    "third-c": "අන්තිම 1/3",
    "hash-c": "hash(product:42) → C",
    "kettle-hit": "Kettle එක: HIT",
    "toaster-hit": "Toaster එක: HIT",
    "new-empty": "අලුත්, හිස්",
    "mod-4": "% 4: keys 75% මාරුයි",
    flood: "misses ගොඩක්!",
    better: "මේක හොඳයි: 25% විතරයි",
    takes: "1/4ක් ගන්නවා",
    "slots-a": "slots 0–5460",
    "slots-b": "slots 5461–10922",
    "slots-c": "slots 10923–16383",
    "slot-42": "product:42 → slot 12456",
    "slot-moved": "slot 8329 දැන් මෙතන",
    moved: "MOVED 8329 → D",
    map: "map එක update කළා",
    "mug-hit": "Mug එක: HIT",
    mget: "MGET 42, 43, 44",
    crossslot: "CROSSSLOT ✗",
    "three-gets": "GET 3ක් එකපාර",
    tag: "{42}: slot එකයි ✓",
    copies: "Cache C copy කරනවා",
    stopped: "නැවතුණා ✗",
    agreed: "C නැහැ: එකඟයි",
    "in-charge": "දැන් භාරගත්තා ✓",
    "price-80": "price = 80",
    "del-ok": "DEL: OK",
    "old-100": "තාම 100",
    "until-ttl": "100, TTL ඉවර වෙනකම්",
    "on-tv": "Kettle එක TV එකේ!",
    "all-42": "ඔක්කොම product:42 ට",
    idle: "වැඩ නැහැ",
    "idle-too": "මෙතනත් වැඩ නැහැ",
    "own-copy": "තමන්ගේ copy, 1 s ට",
    calm: "ආයෙ නිදහස් ✓",
    "reads-too": "reads වලටත් උත්තර",
    "stopped-none": "නැවතුණා, replica නැහැ",
    "down-a": "CLUSTERDOWN ✗",
    "down-b": "CLUSTERDOWN මෙතනත් ✗",
    failed: "page එක fail ✗",
    answering: "තාම උත්තර දෙනවා ✓",
    "here-too": "මෙතනත් ✓",
    "third-reads": "reads වලින් 1/3",
    loads: "page එක load වුණා ✓",
  },
  glossary: {
    "distributed-cache": {
      term: "Distributed cache",
      definition: "Servers කීපයකට බෙදපු, app එකට එකක් වගේ පේන එක cache එකක්.",
    },
    sharding: {
      term: "Sharding",
      definition: "Data servers කීපයකට බෙදන එක, එතකොට එක එකා තියාගන්නේ කොටසක් විතරයි.",
    },
    "hash-function": {
      term: "Hash function",
      definition: "Key එකක් ඉලක්කමකට හරවන ගණනක්. එකම key එකට හැම වෙලේම එකම ඉලක්කම එනවා.",
    },
    "consistent-hashing": {
      term: "Consistent hashing",
      definition: "හැම key එකකටම server එකක් තෝරන විදිහක්. Server එකක් ආවත් ගියත් මාරු වෙන්නේ keys ටිකක් විතරයි.",
    },
    "hash-slot": {
      term: "Hash slot",
      definition:
        "Redis Cluster එකේ keys වලට තියෙන අංක දාපු තැන් 16,384න් එකක්. Key එකක් slot එක මාරු කරන්නේ නැහැ, ඒත් slot එකක් server එක මාරු කරන්න පුළුවන්.",
    },
    "redis-cluster": {
      term: "Redis Cluster",
      definition:
        "Redis servers ගොඩක් විදිහට දුවවන විදිහ: keys slots වලට බෙදනවා, fail වෙන servers මාරු කරනවා.",
    },
    resharding: {
      term: "Resharding",
      definition: "Slots, ඒවායේ keys ත් එක්කම, එක cache server එකක ඉඳන් තව එකකට ගෙනියන එක.",
    },
    "moved-redirect": {
      term: "MOVED redirect",
      definition:
        "Redis Cluster server එකක් “මෙතන නැහැ” කියන විදිහ, key එක තියෙන server එකේ address එකත් එක්ක.",
    },
    "hash-tag": {
      term: "Hash tag",
      definition:
        "Key එකක {…} ඇතුළේ තියෙන කොටස. Hash කරන්නේ ඒ කොටස විතරයි, ඉතින් එකම tag එක තියෙන keys එකම slot එකේ.",
    },
    replica: {
      term: "Replica",
      definition: "තව server එකක copy එකක් තියාගෙන, ඒක භාරගන්න ලෑස්ති වෙලා ඉන්න server එකක්.",
    },
    failover: {
      term: "Failover",
      definition: "Fail වුණ server එකක් ඉබේම ඒකේ replica එකෙන් මාරු කරන එක.",
    },
    "async-replication": {
      term: "Asynchronous replication",
      definition:
        "මුලින් වෙනස confirm කරලා, පස්සේ replicas වලට copy කරන එක. වේගවත්, ඒත් අලුත්ම වෙනස්කම් නැති වෙන්න පුළුවන්.",
    },
    "hot-key": {
      term: "Hot key",
      definition: "තමන් ඉන්න server එකට දරාගන්න බැරි තරම් traffic එන එක key එකක්.",
    },
    "local-cache": {
      term: "Local cache",
      definition:
        "එක app instance එකක memory එක ඇතුළේ තියෙන cache එකක්. හැම instance එකකටම තමන්ගේ එකක්, ඒවා එකඟ නොවෙන්න පුළුවන්.",
    },
    "full-coverage": {
      term: "Full coverage",
      definition:
        "හැම slot එකකටම server එකක් තියෙන එක. ඒක නැත්නම් Redis Cluster එකක් default විදිහට සම්පූර්ණයෙන්ම උත්තර දෙන එක නවත්තනවා.",
    },
    fallback: {
      term: "Fallback",
      definition: "මොකක් හරි fail වුණාම app එක කරන දේ, cache එක උත්තර නොදෙනකොට database එක කියවනවා වගේ.",
    },
  },
};
