import type { LocaleText } from "../../types";
import { siSteps } from "./si-steps";

/**
 * Cache Invalidation module, Sinhala. SERVER ONLY. Friendly spoken style; technical terms and
 * the parts' names stay in English (docs/CONVENTIONS.md → Writing module text).
 * Source: docs/modules/cache-invalidation.md (approved 2026-12-11).
 */
export const si: LocaleText = {
  chapters: {
    copies: "හැම තැනම copies",
    "getting-right": "හරියටම කරන එක",
    "to-the-screen": "Screen එක වෙනකම්ම",
  },
  scenarios: {
    "wrong-order": {
      title: "වැරදි පිළිවෙළ",
      summary: "එළියේ copy එක මුලින්ම clear කරනවා, ඒක ආයෙත් පරණ price එකෙන් පිරෙනවා.",
    },
    "back-door": {
      title: "පිටිපස්සේ දොර",
      summary: "Price එක කෙලින්ම database එකේ වෙනස් කරනවා, app එක ඒක දැනගන්නේම නැහැ.",
    },
  },
  steps: siSteps,
  messages: {
    "get-42": "Kettle එක දෙන්න",
    "ok-100": "Kettle එක, 100 ට",
    "ok-80": "Kettle එක, 80 ට",
    "ok-70": "Kettle එක, 70 ට",
    "if-none-match": "මගේ copy එක තාම හරිද?",
    "not-modified": "ඔව්, වෙනස් වෙලා නැහැ",
    "tagged-42": "Kettle එක, ඒකේ tag එකත් එක්ක",
    "tagged-sale": "Sale list එක, හැම product එකකටම tag එකක් එක්ක",
    "purge-42": "මේ tag එක තියෙන හැම copy එකක්ම අයින් කරන්න",
    "live-42": "Product 42 වෙනස් වුණා",
    "page-100": "Page එකේ තියෙන Kettle copy එක, 100 ට",
    "page-80": "Page එකේ අලුත් copy එක, 80 ට",
    "page-70": "Page එකේ අලුත් copy එක, 70 ට",
    "page-review": "Page එකේ අලුත් copy එක, review එකත් එක්ක",
    invalidate: "Page එකේ copy එක පරණයි කියලා mark කරන්න",
    "patch-90": "Kettle එකේ price එක 90 කරන්න",
    "patch-80": "Kettle එකේ price එක 80 කරන්න",
    "patch-70": "Kettle එකේ price එක 70 කරන්න",
    "hand-sql": "අතින් වෙනස් කරපු price එක",
    "update-90": "Price එක save කරන්න: 90",
    "update-80": "Price එක save කරන්න: 80",
    "update-70": "Price එක save කරන්න: 70",
    "read-42": "Database එකෙන් Kettle එක කියවන්න",
    "row-100": "Kettle එක, price 100",
    "row-80": "Kettle එක, price 80",
    "row-70": "Kettle එක, price 70",
    "row-review": "Kettle එක, review එකක් එක්ක",
    "insert-review": "Kai ගේ review එක save කරන්න",
    "change-log": "Database එකේ log එකෙන්: product 42 වෙනස් වුණා",
    "get-key": "Kettle එක shared cache එකේ තියෙනවද?",
    nil: "Shared cache එකේ නැහැ (MISS)",
    "hit-100": "Kettle එක, shared cache එකෙන්, 100 ට (HIT)",
    "set-100": "Copy එකක් තියාගන්න, 100 ට",
    "set-90": "Copy එක 90 කරන්න",
    "set-80": "Copy එකක් තියාගන්න, 80 ට",
    "del-42": "Kettle එකේ copy එක delete කරන්න",
    "take-ticket": "Copy එකක් නැත්නම් ticket එකක් තියන්න",
    "set-if-ticket": "මගේ ticket එක තාම තියෙනවා නම්, 100 ට copy එකක් තියාගන්න",
    refused: "ප්‍රතික්ෂේප කළා: ticket එක නැහැ",
    "post-review": "Kai ගේ review එක",
    "review-saved": "Review එක save කළා",
    "ok-review": "Kettle එක, review එකක් එක්ක",
  },
  components: {
    kai: {
      name: "Kai’s browser",
      kind: "Browser",
      beginner: {
        summary: "Menu එක කියවන Kai.",
        analogy: "Menu එකේ තියෙන price එක විතරක් දන්න customer කෙනෙක් වගේ.",
        jobs: ["Price එක පෙන්නනවා", "Kai ගේ reviews දානවා"],
      },
      advanced: {
        summary:
          "Kettle එකේ page එක ඇරගෙන ඉන්න shopper කෙනෙක්. පේන දේ මුලින්ම එන්නේ page එකේම memory එකෙන්.",
        howItWorks:
          "Page එක කියවන්නේ තමන්ගේ Query cache එකෙන්. ඒකේ මුකුත් නැත්නම්, නැත්නම් පරණ නම්, CDN එක හරහා product එක ඉල්ලනවා.",
        responsibilities: ["Product එක පෙන්නන්න", "Kai මොනවා හරි වෙනස් කළාම තමන්ගේ copy එක අලුත් කරන්න"],
        inputs: ["CDN එකෙන් එන answers", "App server එකෙන් එන live messages"],
        outputs: ["Requests", "Kai කරන වෙනස්කම්, review එකක් වගේ"],
        technologies: ["Any modern browser"],
        examples: ["review එකක් දානවා", "70 ✓"],
        advantages: ["Kai කරන වෙනස්කම් ගැන එවෙලේම දන්නවා"],
        limitations: ["වෙන කෙනෙක් price එක වෙනස් කළාම, කියනකම් හෝ අහනකම් දන්නේ නැහැ"],
      },
      talksTo: ["Query cache", "CDN"],
    },
    page: {
      name: "Query cache",
      kind: "Page එකේ cache එක",
      beginner: {
        summary: "Kai අතේ තියෙන menu එක.",
        analogy: "Print කරපු menu එකක් වගේ: ඉක්මනට බලන්න පුළුවන්, ඒත් ඉබේ වෙනස් වෙන්නේ නැහැ.",
        jobs: ["Page එක load කරපු දේවල් මතක තියාගන්නවා"],
      },
      advanced: {
        summary:
          "Kai ඇරලා තියෙන page එකේ memory එකේ, key එකෙන් තියාගත්තු answers. Server එකේ කිසිම දෙයකට ඒක ඇතුළට ඇවිත් clear කරන්න බැහැ: page එකට කියන්න ඕනේ, නැත්නම් page එක අහන්න ඕනේ.",
        howItWorks:
          'හැම answer එකක්ම තියෙන්නේ query key එකක් යටතේ, ["products", 42] වගේ. Key එකක් invalidate කළාම ඒ answer එක stale කියලා mark වෙනවා, screen එකේ තියෙනවා නම් ආයෙත් ගේනවා.',
        responsibilities: [
          "Page එක දෙපාරක් අහන්නේ නැති වෙන්න answers තියාගන්න",
          "Page එක කිව්වම ඒවා stale කියලා mark කරන්න",
        ],
        inputs: ["Page එක load කරපු answers", "invalidateQueries සහ setQueryData calls"],
        outputs: ["Screen එකට data", "Copy එකක් stale නම් refetch එකක්"],
        technologies: ["TanStack Query", "SWR", "Apollo Client", "RTK Query"],
        examples: ["දැන් පරණයි", "lifetime: විනාඩි 1"],
        advantages: ["දැනටමත් තියෙන දේවල් වලට network එක ඕනේම නැහැ"],
        limitations: [
          "ඇරලා තියෙන හැම page එකකටම තමන්ගේ එකක්, ඕනෑම එකක් පරණ වෙන්න පුළුවන්",
          "Page එක වැහුවම හෝ reload කළාම නැති වෙනවා",
        ],
      },
      talksTo: ["Kai’s browser"],
    },
    cdn: {
      name: "CDN",
      kind: "Edge cache",
      beginner: {
        summary: "Restaurant එකෙන් එළියේ තියෙන board එක.",
        analogy: "ඇතුළට ගිහින් අහන්න ඕනේ නැති වෙන්න තියෙන board එකක් වගේ.",
        jobs: ["එළියේ ඉන්න අයට prices පෙන්නනවා", "මැකුවට පස්සේ ආයෙත් පිරෙනවා"],
      },
      advanced: {
        summary:
          "Shoppers ළඟින්ම තියෙන shop එකේ answers වල copies, URL එකෙන් හෝ tag එකෙන් clear කරන්න පුළුවන්. නැති වුණ දේවල් app server එකෙන් ආයෙත් ගන්නවා.",
        howItWorks:
          "App server එක දාපු tags එක්ක answers තියාගන්නවා. Purge එකකින් ඒ tag එක තියෙන හැම copy එකක්ම අයින් වෙනවා, ඊළඟ request එක miss එකක් වෙලා app server එකට යනවා.",
        responsibilities: ["Shopper ළඟින්ම උත්තර දෙන්න", "කිව්වම copies අයින් කරන්න"],
        inputs: ["Browsers වලින් එන requests", "App server එකෙන් එන answers සහ purges"],
        outputs: ["Answers", "App server එකට යන misses"],
        technologies: ["Cloudflare", "Fastly", "Amazon CloudFront"],
        examples: ["අහන්න: තාම ඒකමද?", "දෙකම ගියා ✓"],
        advantages: ["එක purge එකකින් හැම shopper කෙනෙක්ටම තියෙන copies clear වෙනවා"],
        limitations: ["පිරෙන්නේ පිටිපස්සෙන්, ඉතින් එතන පරණ copy එකක් තිබ්බොත් ඒක ආපහු එනවා"],
      },
      talksTo: ["Kai’s browser", "App server"],
    },
    app: {
      name: "App server",
      kind: "App server",
      beginner: {
        summary: "Prices එහාට මෙහාට ගෙනියන, පරණ ඒවා ගලවන waiter.",
        analogy: "Price එකක් ලියලා තියෙන හැම තැනක්ම දන්න waiter කෙනෙක් වගේ.",
        jobs: ["අලුත් prices price book එකට ගෙනියනවා", "පරණ ඒවා හරි පිළිවෙළට ගලවනවා"],
      },
      advanced: {
        summary:
          "වෙනස් වුණේ මොකක්ද, copies තියෙන්නේ කොහෙද කියලා දෙකම දන්න එකම තැන. වෙනස save කරලා, ඇතුළේ ඉඳන් එළියට copies clear කරනවා.",
        howItWorks:
          "Database එක update කරනවා, shared cache එකේ copy එක delete කරනවා, CDN එක purge කරනවා, ඇරලා තියෙන pages වලට වෙනස් වුණේ මොකක්ද කියලා කියනවා.",
        responsibilities: [
          "හැම වෙනසක්ම save කරන්න",
          "Database එකට ළඟම එකෙන් පටන් අරන් copies clear කරන්න",
          "තමන්ගේ answers වලට tags දාන්න",
        ],
        inputs: ["CDN එකෙන් එන requests", "Shop manager ගෙන් එන වෙනස්කම්"],
        outputs: ["Queries සහ updates", "Deletes, purges සහ live messages"],
        technologies: ["Node.js", "Next.js", "Spring", "ASP.NET Core", "Django"],
        examples: ["tag: product-42", "live: 42 වෙනස් වුණා"],
        advantages: ["Invalidation හරියට කරන්න එක තැනයි"],
        limitations: ["ඒක හරහා නොයන වෙනසක් දකින්නේ නැහැ, database එකේම කරපු එකක් වගේ"],
      },
      talksTo: ["CDN", "Shared cache", "Products DB", "Shop manager"],
    },
    shared: {
      name: "Shared cache",
      kind: "Cache server",
      beginner: {
        summary: "Prices තියෙන කෝකියන්ගේ note එක.",
        analogy: "Price book එක ළඟට යන්න ඕනේ නැති වෙන්න කුස්සියේ බිත්තියේ ගහපු note එකක් වගේ.",
        jobs: ["කෝකියන් ළඟින් prices තියාගන්නවා", "Price එකක් වෙනස් වුණාම ගලවලා දානවා"],
      },
      advanced: {
        summary:
          "App එක ළඟ තියෙන Redis server එකක්. මුලින්ම clear කරන්න ඕනේ copy එක මේක, මොකද CDN එක පිරෙන්නේ මේකෙන්.",
        howItWorks:
          "Kettle එක product:42 යටතේ විනාඩි පහක් වෙනකම් තියාගන්නවා. Delete එකකට පස්සේ ඊළඟ read එක miss එකක්, ඒකෙන් ඇත්ත value එක database එකෙන් ගන්නවා.",
        responsibilities: ["Reads වලට ඉක්මනට උත්තර දෙන්න", "Delete කළාම key එක අමතක කරන්න"],
        inputs: ["App server එකෙන් එන GET, SET සහ DEL"],
        outputs: ["Values, නැත්නම් nil (miss එකක්)"],
        technologies: ["Redis", "Valkey", "Memcached"],
        examples: ["දෙපාරක් delete ✓", "100 බැහැ කිව්වා ✓"],
        advantages: ["එක delete එකකින් හැම app server එකකටම clear වෙනවා"],
        limitations: ["හෙමින් කියවන කෙනෙක්ට පරණ value එකක් ආපහු තියන්න පුළුවන්"],
      },
      talksTo: ["App server"],
    },
    db: {
      name: "Products DB",
      kind: "Database",
      beginner: {
        summary: "අයිතිකාරයාගේ ලොකු price book එක.",
        analogy: "හැම වෙලේම හරි තියෙන එකම පොත වගේ.",
        jobs: ["ඇත්ත prices තියාගන්නවා"],
      },
      advanced: {
        summary: "Source of truth එක. කවුරු කළත් හැම වෙනසක්ම පේන එකම තැන මේකේ වෙනස්කම් log එක.",
        howItWorks:
          "හැම වෙනසක්ම තමන්ගේ transaction log එකේ ලියනවා, listener කෙනෙක්ට ඒක කියවන්න පුළුවන්. Caches miss වුණාම app server එක මේකෙන් query කරනවා.",
        responsibilities: ["Products සහ reviews තියාගන්න", "හැම වෙනසක්ම log එකේ ලියන්න"],
        inputs: ["Queries සහ updates"],
        outputs: ["Rows", "තමන්ගේ වෙනස්කම් log එක"],
        technologies: ["PostgreSQL", "MySQL"],
        examples: ["80: ඇත්ත price එක", "log: 42 වෙනස් වුණා"],
        advantages: ["හැම වෙලේම ඇත්ත value එක තියෙනවා"],
        limitations: ["Copy එකකට වඩා හෙමින්", "Copies තියෙන්නේ කොහෙද කියලා දන්නේ නැහැ"],
      },
      talksTo: ["App server", "Shop manager"],
    },
    boss: {
      name: "Shop manager",
      kind: "Admin page",
      beginner: {
        summary: "Prices තීරණය කරන අයිතිකාරයා.",
        analogy: "Price book එක වෙනස් කරන්න අවසර තියෙන එකම කෙනා වගේ.",
        jobs: ["Prices වෙනස් කරනවා"],
      },
      advanced: {
        summary:
          "Admin page එකක, app server එක හරහා prices වෙනස් කරනවා. “පිටිපස්සේ දොර” එකේදී කෙලින්ම database එකේ.",
        howItWorks:
          "Admin page එක හැම වෙනසක්ම app server එකට යවනවා, ඒකේ code එක ඒක save කරලා copies clear කරනවා.",
        responsibilities: ["දේවල් වල ගාණ තීරණය කරන්න"],
        inputs: ["Admin page එකේ පෙන්නන prices"],
        outputs: ["Price වෙනස්කම්"],
        technologies: ["An admin page", "A script", "A database console"],
        examples: ["price 100 → 80", "UPDATE, අතින්"],
        advantages: ["App එක හරහා නම්, හැම වෙනසකින්ම ඒකේ copies clear වෙනවා"],
        limitations: ["කෙලින්ම database එකේ නම්, මුකුත් clear වෙන්නේ නැහැ"],
      },
      talksTo: ["App server", "Products DB"],
    },
  },
  badges: {
    "price-100-80": "price 100 → 80",
    "real-80": "80: ඇත්ත price එක",
    "still-100": "තාම 100",
    "here-too": "මෙතනත් 100",
    "page-100": "මේකෙත් තාම 100",
    "wait-5": "ඉන්න: විනාඩි 5ක් දක්වා",
    "ask-same": "අහන්න: තාම ඒකමද?",
    told: "කිව්වා: ආයෙත් ගන්න",
    "two-prices": "90, ඊට පස්සේ 80",
    "price-80": "price = 80",
    "left-90": "ඉතුරු වුණේ 90 ✗",
    twice: "දෙපාරක් delete ✓",
    "loads-80": "80 ගත්තා",
    "slow-100": "100 කියෙව්වා, හෙමින්…",
    deleted: "delete කළා",
    "back-100": "100 ආයෙත් ආවා ✗",
    torn: "ticket එක ඉරුවා",
    refused: "100 බැහැ කිව්වා ✓",
    "gone-42": "product:42 නැහැ ✓",
    "sale-old": "sale list: තාම 100",
    "tag-42": "tag: product-42",
    "both-gone": "දෙකම ගියා ✓",
    "first-price": "1. price = 80",
    "second-del": "2. delete කළා",
    "third-purge": "3. purge කළා",
    "fourth-ask": "4. ආයෙත් ඇහුවා: 80 ✓",
    posts: "review එකක් දානවා",
    saved: "save කරලා clear කළා",
    stale: "දැන් පරණයි",
    "review-1": "review 1ක් ✓",
    "price-80-70": "price 80 → 70",
    "old-80": "පරණ price: 80",
    live: "live: 42 වෙනස් වුණා",
    seventy: "70 ✓",
    lifetime: "lifetime: විනාඩි 1",
    "purged-first": "මුලින්ම purge කළා",
    "not-cleared": "තාම clear නැහැ: 100",
    "again-100": "ආයෙත් 100 ✗",
    "sees-100": "පේන්නේ 100 ✗",
    "too-late": "clear කළා, පරක්කුයි",
    "in-first": "1: delete කළා",
    "in-second": "2: purge කළා",
    loaded: "ගත්තා: 80",
    eighty: "80 ✓",
    "by-hand": "UPDATE, අතින්",
    nobody: "මට කිව්වේ නැහැනේ",
    "for-now": "දැනට තාම 100",
    log: "log: 42 වෙනස් වුණා",
    heard: "ඇහුණා: 42 clear කරන්න",
    cleared: "clear කළා ✓",
    purged: "purge කළා ✓",
    "at-last": "අන්තිමට 80 ✓",
  },
  glossary: {
    "cache-invalidation": {
      term: "Cache invalidation",
      definition: "ඇත්ත data වෙනස් වුණාම cache කරපු copy එක අයින් කරන එක හෝ මාරු කරන එක.",
    },
    "source-of-truth": {
      term: "Source of truth",
      definition: "Data හැම වෙලේම හරි තියෙන එකම තැන. අනිත් ඔක්කොම ඒකේ copies.",
    },
    expiration: {
      term: "Expiration",
      definition: "Copy එකකට lifetime එකක් දෙන එක. ඒක ඉවර වුණාම copy එක තවදුරටත් පාවිච්චි කරන්නේ නැහැ.",
    },
    revalidation: {
      term: "Revalidation",
      definition: "Copy එකක් පාවිච්චි කරන්න කලින්, ඒක තාම හරිද කියලා source එකෙන් අහන එක.",
    },
    idempotent: {
      term: "Idempotent",
      definition: "දෙපාරක් කළත් එක පාරක් කළා වගේම ප්‍රතිඵලයක් එන එක, key එකක් delete කරනවා වගේ.",
    },
    "write-through": {
      term: "Write-through",
      definition: "හැම write එකකදීම database එකත් එක්කම එකම පියවරේදී cache එකත් update කරන එක.",
    },
    "race-condition": {
      term: "Race condition",
      definition: "දේවල් දෙකෙන් මුලින්ම වෙන්නේ මොකක්ද කියන එක මත තීරණය වෙන bug එකක්.",
    },
    lease: {
      term: "Lease",
      definition:
        "Miss වුණ reader කෙනෙක්ට cache එක දෙන ticket එකක්. ඒ අතරේ data වෙනස් වුණොත් ticket එක cancel වෙනවා, reader ට තමන්ගේ පරණ value එක store කරන්න බැහැ.",
    },
    "cache-tag": {
      term: "Cache tag",
      definition:
        "Copy එකක් හැදිලා තියෙන්නේ මොනවයින්ද කියන label එකක්, ඉතින් එක command එකකින් ඒ label එක තියෙන හැම copy එකක්ම clear කරන්න පුළුවන්.",
    },
    purge: {
      term: "Purge",
      definition: "Copies expire වෙන්න කලින් අයින් කරන්න CDN එකට කියන එක: URL එකෙන්, tag එකෙන්, හෝ ඔක්කොම.",
    },
    "query-key": {
      term: "Query key",
      definition:
        'Page එකේ cache එකේ answer එකක නම, ["products", 42] වගේ. කෙටි key එකක් clear කළාම, ඒකෙන් පටන් ගන්න හැම key එකක්ම clear වෙනවා.',
    },
    "read-your-own-writes": {
      term: "Read your own writes",
      definition: "වෙනසක් කරපු කෙනාට එවෙලේම ඒක පේන එක, අනිත් අයට ටිකක් පස්සේ පෙනුණත්.",
    },
    polling: {
      term: "Polling",
      definition: "මොනවා හරි වෙනස් වෙලාද කියලා ඉඳලා හිටලා ආයෙත් අහන එක.",
    },
    "refetch-on-focus": {
      term: "Refetch on focus",
      definition: "කෙනෙක් browser tab එකට ආපහු ආවම data ආයෙත් load කරන එක.",
    },
    cdc: {
      term: "Change data capture (CDC)",
      definition: "කවුරු කළත් හැම වෙනසක්ම දැනගන්න, database එකේම log එක බලාගෙන ඉන්න එක.",
    },
  },
};
