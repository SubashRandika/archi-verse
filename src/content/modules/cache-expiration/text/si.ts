import type { ComponentDoc, LocaleText } from "../../types";
import { siSteps } from "./si-steps";

/**
 * Cache Expiration module, Sinhala. SERVER ONLY. Friendly spoken style; technical terms and the
 * parts' names stay in English (docs/CONVENTIONS.md → Writing module text).
 * Source: docs/modules/cache-expiration.md (approved 2026-12-11).
 */

interface Copy {
  name: string;
  simple: string;
  analogy: string;
  summary: string;
  examples: string[];
}

/** The three copies are keys in one Redis server; only their place in the story differs. */
const copyInRedis = (copy: Copy): ComponentDoc => ({
  name: copy.name,
  kind: "Shared cache එකේ copy එකක්",
  beginner: {
    summary: copy.simple,
    analogy: copy.analogy,
    jobs: ["Sticker එකේ වෙලාව ඉවර වෙනකම් ඉක්මනට උත්තර දෙනවා"],
  },
  advanced: {
    summary: copy.summary,
    howItWorks:
      "Lifetime එකක් එක්ක තියාගන්නවා, ඒක ඉවර වෙන්නේ කොයි වෙලේද කියලා Redis මතක තියාගන්නවා. ඊට පස්සේ, ඊළඟට ඉල්ලුවම හෝ background sweep එකකින් අයින් වෙනවා. Copies තුන වෙන වෙනම ඇන්දත්, තියෙන්නේ එකම Redis server එකේ, එකම memory එකේ.",
    responsibilities: ["එක product එකක් තියාගන්න", "කල් ඉවර වුණාම පාවිච්චි වෙන එක නවත්තන්න"],
    inputs: ["App server එකෙන් එන SET, HSET සහ GETEX"],
    outputs: ["Product එක, නැත්නම් nil (miss එකක්)"],
    technologies: ["Redis", "Valkey", "Memcached"],
    examples: copy.examples,
    advantages: ["Database එකට යන trip එකක් ඉතුරු කරනවා"],
    limitations: ["Lifetime එක ඉවර වෙනකම් පරණ වෙලා තියෙන්න පුළුවන්", "Memory පිරුණාම කලින් අයින් වෙන්න පුළුවන්"],
  },
  talksTo: ["App server"],
});

export const si: LocaleText = {
  chapters: {
    "how-it-works": "Use-by date එකක් වැඩ කරන හැටි",
    choosing: "Lifetime එකක් තෝරන එක",
    "real-system": "ඇත්ත system එකක",
  },
  scenarios: {
    "never-changed": {
      title: "කවදාවත් වෙනස් නොවුණ price එක",
      summary: "හැම read එකකින්ම clock එක ආයෙත් පටන් ගන්නවා, ඉතින් ජනප්‍රියම copy එක ඉවර වෙන්නේම නැහැ.",
    },
    "not-there": {
      title: "එතන නැති product එක",
      summary: "නැති product එකක් කවදාවත් cache වෙන්නේ නැහැ, ඉතින් හැම lookup එකක්ම database එකට.",
    },
  },
  steps: siSteps,
  messages: {
    "get-kettle": "Kettle එක දෙන්න",
    "get-mug": "Mug එක දෙන්න",
    "ok-100": "Kettle එක, 100 ට",
    "ok-80": "Kettle එක, 80 ට",
    "ok-60": "Kettle එක, තත්පර 60ක් තියාගන්න",
    "ok-12": "Kettle එක, ඉතුරු තත්පර 12 තියාගන්න",
    "not-found": "එහෙම product එකක් නැහැ",
    "get-42": "Kettle එකේ copy එකක් තියෙනවද?",
    "get-43": "Mug එකේ copy එකක් තියෙනවද?",
    "get-44": "Toaster එකේ copy එකක් තියෙනවද?",
    "getex-42": "Kettle එකේ copy එක කියවලා, clock එක ආයෙත් පටන් ගන්න",
    "getex-43": "Mug එකේ copy එක කියවලා, clock එක ආයෙත් පටන් ගන්න",
    "hit-42": "Kettle එක, copy එකෙන් (HIT)",
    nil: "Copy එකක් නැහැ (MISS)",
    "set-42": "Kettle එක විනාඩි පහක් තියාගන්න",
    "set-43": "Mug එක විනාඩි පහක් තියාගන්න",
    "set-44": "Toaster එක විනාඩි පහක් තියාගන්න",
    "set-42-80": "Kettle එක තියාගන්න, අලුත් price එකට",
    "set-42-random": "Kettle එක තත්පර 312ක් තියාගන්න",
    "set-43-random": "Mug එක තත්පර 341ක් තියාගන්න",
    "set-44-random": "Toaster එක තත්පර 327ක් තියාගන්න",
    "set-44-plain": "Toaster එක තියාගන්න, lifetime එකක් නැතුව",
    "set-45": "අලුත් product එකක් තියාගන්න: එකක් යන්න ඕනේ",
    "hset-43": "Mug එකේ copy එකේ එක field එකක් වෙනස් කරන්න",
    "ttl-42": "Kettle එකේ copy එකට තව කොච්චර වෙලා තියෙනවද?",
    "ttl-12": "තත්පර 12ක්",
    "set-no": "Mug එකක් නැහැ කියලා තත්පර 30ක් මතක තියාගන්න",
    "hit-no": "තියාගත්තු “නැහැ” එක (HIT)",
    "read-42": "Database එකෙන් Kettle එක කියවන්න",
    "read-43": "Database එකේ Mug එක හොයන්න",
    "read-any": "Database එකෙන් එක product එකක් කියවන්න",
    "row-100": "Kettle එක, price 100",
    "row-80": "Kettle එක, price 80",
    "row-none": "මුකුත් හම්බුණේ නැහැ",
  },
  components: {
    kai: {
      name: "Kai’s browser",
      kind: "Browser",
      beginner: {
        summary: "Soup එකක් ඕනේ Kai.",
        analogy: "කිසිම sticker එකක් නොපෙනෙන, මේසේ ඉන්න customer කෙනෙක් වගේ.",
        jobs: ["Products ඉල්ලනවා"],
      },
      advanced: {
        summary:
          "Product එකක page එකක් ඇරගෙන ඉන්න shopper කෙනෙක්. Step 7 එකේදී page එක තමන්ගේම memory එකේ copy එකක් තියාගන්නවා, තමන්ගේම lifetime එකක් එක්ක.",
        howItWorks:
          "CDN එක හරහා product එකක් ඉල්ලනවා. TanStack Query වගේ page එකේ තියෙන data library එකකට answer එක ටික වෙලාවක් තියාගන්න පුළුවන්.",
        responsibilities: ["Product එක පෙන්නන්න", "තමන්ගේ copy එක ඕනෑවට වඩා තියාගන්නේ නැතුව ඉන්න"],
        inputs: ["Answers, ඒවා කොච්චර කල් තියාගන්න පුළුවන්ද කියලත්"],
        outputs: ["Requests"],
        technologies: ["Any modern browser"],
        examples: ["පේන්නේ 100 ✗", "වැඩිම විනාඩි 5යි ✓"],
        advantages: ["තමන්ගේම copy එකක් තියෙනවා නම් request එකක් ඕනේම නැහැ"],
        limitations: ["කියන්නේ නැත්නම්, answer එකක් කොච්චර පරණද කියලා දන්නේ නැහැ"],
      },
      talksTo: ["CDN"],
    },
    cdn: {
      name: "CDN",
      kind: "Edge cache",
      beginner: {
        summary: "Soup එක විනාඩියක් තියන්න පුළුවන්, ඉස්සරහ counter එක.",
        analogy: "කුස්සියටයි මේස වලටයි මැද තියෙන rack එක වගේ.",
        jobs: ["Requests එහාට යවනවා", "Step 7 එකේදී copy එකක් තියාගන්නවා"],
      },
      advanced: {
        summary:
          "Requests app server එකට යවනවා. Step 7 එකේදී Cache-Control එකේ කියන කාලයක් copy එකකුත් තියාගන්නවා.",
        howItWorks:
          "Answer එකක් max-age එක වෙනකම් තියාගන්නවා, ගණන් කරන්නේ ඒක ආපු වෙලාවේ ඉඳන්, ඒකත් එක්ක ආපු Age එක අඩු කරලා. කතාව සරල කරන්න, step 7 වෙනකම් මෙතන මුකුත් තියාගන්නේ නැහැ.",
        responsibilities: [
          "Requests එහාට යවන්න",
          "Cache-Control එකේ කියනවට වඩා copies තියාගන්නේ නැතුව ඉන්න",
        ],
        inputs: ["Browsers වලින් එන requests", "App server එකෙන් එන answers"],
        outputs: ["Answers, copy එකක් නම් ඒකේ Age එකත් එක්ක"],
        technologies: ["Cloudflare", "Fastly", "Amazon CloudFront", "Google Cloud CDN"],
        examples: ["+ 60 s"],
        advantages: ["Shopper ළඟින්ම උත්තර දෙනවා"],
        limitations: ["Data කොච්චර පරණ වෙන්න පුළුවන්ද බලනකොට ගණන් කරන්න තව clock එකක්"],
      },
      talksTo: ["Kai’s browser", "App server"],
    },
    app: {
      name: "App server",
      kind: "App server",
      beginner: {
        summary: "Stickers ලියන කෝකියා.",
        analogy: "හැම soup එකක්ම කොච්චර කල් තියාගන්න පුළුවන්ද කියලා තීරණය කරන කෝකියෙක් වගේ.",
        jobs: ["Storeroom එකෙන් soup ගේනවා", "හැම box එකකටම sticker එකක් ලියනවා"],
      },
      advanced: {
        summary: "Copies load කරනවා, හැම lifetime එකක්ම තෝරනවා. Redis කරන්නේ කියපු දේ විතරයි.",
        howItWorks:
          "මුලින්ම copy එකක් හොයනවා. Miss එකක් නම් database එක කියවලා, data එකට ගැළපෙන lifetime එකක් සහ randomness ටිකක් එක්ක answer එක තියාගන්නවා.",
        responsibilities: [
          "හැම data වර්ගයකටම lifetime එකක් තෝරන්න",
          "Cache එකට ලියන හැම පාරම එකක් දාන්න",
          "ඉතුරු වෙලාව ඊළඟ cache එකට යවන්න",
        ],
        inputs: ["CDN එකෙන් එන requests", "Redis වලින් එන copies, database එකෙන් එන rows"],
        outputs: ["Answers", "Lifetime එකක් එක්ක copies"],
        technologies: ["Node.js with node-redis", "Spring", "ASP.NET Core", "Django"],
        examples: ["HIT: trip එකක් නැහැ", "random ටිකක් දානවා"],
        advantages: ["Lifetimes ඔක්කොම තෝරන්නේ එක තැනකදී"],
        limitations: ["Lifetime එක අමතක වුණ එක SET එකකින් copy එකක් හැමදාම ඉතුරු වෙනවා"],
      },
      talksTo: ["CDN", "Kettle’s copy", "Mug’s copy", "Toaster’s copy", "Products DB"],
    },
    kettle: copyInRedis({
      name: "Kettle’s copy",
      simple: "තමන්ගේම sticker එකක් තියෙන, fridge එකේ Kettle soup box එකක්.",
      analogy: "හැමෝම දිගටම අරින box එක වගේ.",
      summary:
        "Shared Redis server එකේ product:42 key එක, තමන්ගේම clock එකක් එක්ක. මේක තමයි ජනප්‍රිය එක, ඉතින් sliding lifetime එකකින් කවදාවත් අත නොහරින්නෙත් මේක.",
      examples: ["තව 180 s", "දවසකට පස්සේ: තාම 100"],
    }),
    mug: copyInRedis({
      name: "Mug’s copy",
      simple: "තමන්ගේම sticker එකක් තියෙන, fridge එකේ Mug soup box එකක්.",
      analogy: "පියන උඩ වැලි ඔරලෝසුවක් තියෙන box එකක් වගේ.",
      summary:
        "Shared Redis server එකේ product:43 key එක, තමන්ගේම clock එකක් එක්ක. Step 5 එකේදී slide වෙන්නේ මේක, “එතන නැති product එක” scenario එකේ විකුණන එක නවත්තන්නෙත් මේක.",
      examples: ["sliding: ආයෙත් 300 s", "Mug නැහැ, 30 s ට"],
    }),
    toaster: copyInRedis({
      name: "Toaster’s copy",
      simple: "තමන්ගේම sticker එකක් තියෙන, fridge එකේ Toaster soup box එකක්.",
      analogy: "කවුරුත් වගේ අරින්නේ නැති, පිටිපස්සේම තියෙන box එක වගේ.",
      summary:
        "Shared Redis server එකේ product:44 key එක, තමන්ගේම clock එකක් එක්ක. කවුරුත් වගේ කියවන්නේ නැහැ, ඉතින් කවුරුත් නොඉල්ලන copies වලට වෙන දේ මේකෙන් පේනවා.",
      examples: ["කවුරුත් නැහැ: ගියා", "SET: lifetime නැහැ ✗"],
    }),
    db: {
      name: "Products DB",
      kind: "Database",
      beginner: {
        summary: "Soup ඇත්තටම එන storeroom එක.",
        analogy: "ගොඩක් දුර ඇවිදන් යන්න ඕනේ storeroom එකක් වගේ.",
        jobs: ["ඇත්ත products සහ prices තියාගන්නවා"],
      },
      advanced: {
        summary:
          "Products ඇත්තටම තියෙන තැන. කල් ඉකුත් වෙන හැම copy එකකටම මේකෙන් read එකක් යනවා, ඉතින් මේක කොච්චර busy ද කියලා තීරණය කරන්නේ lifetimes.",
        howItWorks: "පාවිච්චි කරන්න copy එකක් නැති හැම වෙලේම app server එක මේකෙන් query කරනවා.",
        responsibilities: ["Products තියාගන්න", "Misses වලට උත්තර දෙන්න"],
        inputs: ["App server එකෙන් එන queries"],
        outputs: ["Product rows, නැත්නම් මුකුත් නැහැ"],
        technologies: ["PostgreSQL", "MySQL"],
        examples: ["එකපාර reads 10,000ක්", "විනාඩියට reads 2යි ✓"],
        advantages: ["හැම වෙලේම ඇත්ත value එක තියෙනවා"],
        limitations: ["Copies ගොඩක් එකපාර ඉවර වුණාම හිරවෙනවා"],
      },
      talksTo: ["App server"],
    },
  },
  // `{count}` is replaced by a number of seconds.
  badges: {
    left: "තව {count} s",
    hit: "HIT: trip එකක් නැහැ",
    expired: "0 s: කල් ඉවරයි",
    "read-again": "ආයෙත් කියවනවා",
    "new-300": "අලුත් 300 s",
    "still-here": "කල් ඉවරයි, තාම මෙතන",
    "this-too": "මේකත් එහෙමයි",
    touched: "ඇහුවා: අයින් කළා",
    swept: "sweep එකෙන් ගියා ✓",
    "not-yet": "තාම හම්බුණේ නැහැ",
    "set-ex": "SET EX: අලුත් 300 s",
    hset: "HSET: තාම තව 120 s",
    "no-use-by": "SET: lifetime නැහැ ✗",
    "ten-s": "10 s: 91%ක් ඉතුරුයි",
    "one-min": "විනාඩි 1: 98%ක් ඉතුරුයි",
    "one-h": "පැය 1: 99.97%ක් ඉතුරුයි",
    sale: "sale: prices අඩු වුණා",
    "wrong-10s": "වැරදියි ≤ 10 s",
    "wrong-1min": "වැරදියි ≤ විනාඩි 1",
    "wrong-1h": "වැරදියි ≤ පැය 1 ✗",
    fixed: "fixed: තව {count} s",
    sliding: "sliding: ආයෙත් 300 s",
    unused: "කවුරුත් නැහැ: ගියා",
    flood: "එකපාර reads 10,000ක්",
    random: "random ටිකක් දානවා",
    copes: "තත්පරේට 200ක් විතර ✓",
    "price-100-80": "price 100 → 80",
    "old-300": "පරණයි, 300 s දක්වා",
    "plus-60": "+ 60 s",
    "seven-min": "+ 60 s: විනාඩි 7ක් ✗",
    "time-left": "ඉතුරු වෙලාව යවනවා",
    "five-min": "වැඩිම විනාඩි 5යි ✓",
    full: "පිරිලා: එකක් යන්න ඕනේ",
    "reads-900": "reads 900, 2 min කලින්",
    "reads-40": "reads 40, 1 min කලින්",
    "reads-1": "read 1ක්, දැන්",
    lru: "LRU: මේක යනවා ✗",
    lfu: "LFU: මේක යනවා ✓",
    "price-80": "price = 80",
    "day-later": "දවසකට පස්සේ: තාම 100",
    "sees-100": "පේන්නේ 100 ✗",
    "hour-most": "වැඩිම පැය 1යි",
    "hour-up": "පැය 1: කල් ඉවරයි",
    "loads-80": "80 ගත්තා",
    "sees-80": "පේන්නේ 80 ✓",
    nothing: "මෙතන නැහැ: MISS",
    "for-nothing": "නිකන්ම reads 600ක්",
    "code-404": "404 Not Found",
    "no-mug": "Mug නැහැ, 30 s ට",
    "two-reads": "විනාඩියට reads 2යි ✓",
    "quick-404": "404, ඒත් ඉක්මනට ✓",
  },
  glossary: {
    ttl: {
      term: "Time to live (TTL)",
      definition:
        "Copy එකක් පාවිච්චි කරන්න පුළුවන් කාලය, සාමාන්‍යයෙන් තත්පර වලින්. ඒක ඉවර වුණාම copy එක expire වෙනවා.",
    },
    "passive-expiration": {
      term: "Passive expiration",
      definition: "කල් ඉකුත් වුණ copy එකක් කවුරුහරි ඉල්ලනකොට අයින් කරන එක.",
    },
    "active-expiration": {
      term: "Active expiration",
      definition: "කල් ඉකුත් වුණ copies background එකේදී හොයලා අයින් කරන එක.",
    },
    "volatile-key": {
      term: "Volatile key",
      definition: "Lifetime එකක් තියෙන key එකකට Redis කියන නම.",
    },
    "hit-rate": {
      term: "Hit rate",
      definition: "Cache එකටම උත්තර දෙන්න පුළුවන් lookups වල ප්‍රතිශතය.",
    },
    staleness: {
      term: "Staleness",
      definition: "ඇත්ත data එක්ක බලනකොට copy එකක් කොච්චර පරණද කියන එක.",
    },
    "absolute-expiration": {
      term: "Absolute expiration",
      definition: "කීපාරක් කියෙව්වත්, copy එක තිබ්බ වෙලාවේ ඉඳන් ගණන් කරන lifetime එකක්.",
    },
    "sliding-expiration": {
      term: "Sliding expiration",
      definition: "Copy එක කියවන හැම පාරම ආයෙත් පටන් ගන්න lifetime එකක්.",
    },
    jitter: {
      term: "Jitter",
      definition: "ඔක්කොම එකපාර වෙන්නේ නැති වෙන්න වෙලාවකට එකතු කරන randomness ටිකක්.",
    },
    "stale-time": {
      term: "staleTime",
      definition: "TanStack Query වල, answer එකක් ආයෙත් ගේන්න කලින් විශ්වාස කරන කාලය.",
    },
    "gc-time": {
      term: "gcTime",
      definition:
        "TanStack Query වල, screen එකේ මුකුත් පාවිච්චි නොකරන කොට answer එකක් memory එකේ තියාගන්න කාලය.",
    },
    eviction: {
      term: "Eviction",
      definition: "තව එකකට ඉඩ ගන්න copy එකක් කලින්ම අයින් කරන එක.",
    },
    lru: {
      term: "LRU",
      definition: "Least recently used: ඉඩ නැති වුණාම, ගත්තේ ඉස්සරම copy එක අයින් කරනවා.",
    },
    lfu: {
      term: "LFU",
      definition: "Least frequently used: ඉඩ නැති වුණාම, අඩුවෙන්ම ගන්න copy එක අයින් කරනවා.",
    },
    "cache-penetration": {
      term: "Cache penetration",
      definition: "නැති දෙයක් හොයන lookups හැම පාරම cache එක හරහා කෙලින්ම database එකට යන එක.",
    },
    "negative-caching": {
      term: "Negative caching",
      definition: "කවුරුත් ආයෙත් හොයන්න ඕනේ නැති වෙන්න, “නැහැ” කියන උත්තරය ටික වෙලාවක් තියාගන්න එක.",
    },
  },
};
