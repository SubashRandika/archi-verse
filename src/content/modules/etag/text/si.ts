import type { LocaleText } from "../../types";
import { siSteps } from "./si-steps";

/**
 * ETag module, Sinhala. SERVER ONLY. Friendly spoken style; technical terms and the parts' names
 * stay in English (docs/CONVENTIONS.md → Writing module text).
 * Source: docs/modules/etag.md (approved 2026-12-09).
 */
export const si: LocaleText = {
  chapters: {
    label: "හැම version එකකටම label එකක්",
    "on-the-way": "අතරමගදී labels",
    writing: "ආරක්ෂිතව ලියන එක",
  },
  scenarios: {
    "two-servers": {
      title: "Servers දෙකක්, labels දෙකක්",
      summary:
        "Servers දෙකක් එකම file එකට වෙනස් labels දෙනවා, ඉතින් හැම check එකක්ම මුළු download එකක් වෙනවා.",
    },
    "last-write-wins": {
      title: "අන්තිමට save කරපු කෙනා දිනනවා",
      summary: "If-Match නැතුව, Mia ගේ save එක Kai ගේ අලුත් මිල නිකන්ම මකලා දානවා.",
    },
  },
  steps: siSteps,
  messages: {
    "get-42": "Product 42 දෙන්න",
    "read-row": "Product 42 කියවන්න",
    "row-v7": "Kettle එක, version 7",
    "ok-v7": 'Kettle එක, "v7" label එකත් එක්ක',
    "inm-v7": '"v7" නෙවෙයි නම් විතරක් එවන්න',
    "not-modified-v7": '304: තාම "v7", body නැහැ',
    "read-version": "Product 42 මොන version එකද?",
    "version-8": "Version 8",
    "ok-v8": 'Kettle එක, "v8" label එකත් එක්ක',
    "get-br": "Product 42 දෙන්න, පුළුවන් නම් compress කරලා",
    "ok-br": 'Brotli bytes, "v8-br" label එකත් එක්ක',
    "inm-v8": '"v8" නෙවෙයි නම් විතරක් එවන්න',
    "not-modified-v8": '304: තාම "v8", body නැහැ',
    "fetch-plain": "Kai ගේ code එක fetch() call කරනවා",
    "seen-200": "Code එකට පේන්නේ 200 යි තියාගත්ත body එකයි",
    "fetch-own-inm": "Code එකම If-None-Match දාපු fetch()",
    "seen-304": "Code එකට පේන්නේ 304 යි හිස් body එකයි",
    "x-origin-get": "API එකේම origin එකෙන් product 42 දෙන්න",
    "x-origin-hidden": "උත්තරය, ETag expose කරලා නැහැ",
    "x-origin-exposed": "උත්තරය, ETag expose කරලා",
    "put-kai": 'මිල 3500 save කරන්න, තාම "v8" නම්',
    "update-v9": "Update කරන්න, row එක තාම version 8 නම් විතරක්",
    "updated-v9": "Update වුණා: version 9",
    "ok-v9": 'Save වුණා, දැන් "v9"',
    "put-mia": '“Steel kettle” save කරන්න, තාම "v8" නම්',
    "failed-412": "412: ඔයා load කළාට පස්සේ ඒක වෙනස් වුණා",
    "put-no-check": "Label එකක් නැතුව save කරන්න",
    "required-428": "428: If-Match එවන්න",
    "row-v9": "Kettle එක, version 9",
    "put-mia-v9": '“Steel kettle” save කරන්න, තාම "v9" නම්',
    "update-v10": "Update කරන්න, row එක තාම version 9 නම් විතරක්",
    "updated-v10": "Update වුණා: version 10",
    "ok-v10": 'Save වුණා, දැන් "v10"',
    "get-img": "Kettle එකේ photo එක දෙන්න",
    "ok-img-a1": 'Photo එක, "5f2-a1" label එකත් එක්ක',
    "ok-img-c7": 'Photo එක, "5f2-c7" label එකත් එක්ක',
    "inm-a1": '"5f2-a1" නෙවෙයි නම් විතරක් එවන්න',
    "inm-c7": '"5f2-c7" නෙවෙයි නම් විතරක් එවන්න',
    "inm-hash": '"3f9a" නෙවෙයි නම් විතරක් එවන්න',
    "not-modified-img": '304: තාම "3f9a", body නැහැ',
    "img-from-cache": "Photo එක, browser cache එකෙන්",
    "put-kai-no-check": "මිල 3500 save කරන්න, check නැහැ",
    "update-blind-kai": "මිල 3500 කරන්න",
    updated: "Update වුණා",
    "ok-saved": "Save වුණා",
    "put-mia-no-check": "අලුත් නම එක්ක පරණ copy එක save කරන්න, check නැහැ",
    "update-blind-mia": "නම දාන්න, පරණ මිල 3700 එකත් එක්ක",
  },
  components: {
    kai: {
      name: "Kai’s browser",
      kind: "Browser",
      beginner: {
        summary: "චිත්‍රය දිහා බලන් ඉන්න ඔයා.",
        analogy: "චිත්‍රය 7 ගේ photo එක සාක්කුවේ තියාගෙන ඉන්න ඔයා වගේ.",
        jobs: ["Kettle එකේ page එක අරිනවා", "Kettle එක edit කරනවා", "Save කරද්දී label එක ආපහු යවනවා"],
      },
      advanced: {
        summary:
          "Shop එකේ page එකයි ඒකේ code එකයි. fetch() call කරනවා, ETag එක කියවනවා (expose කරලා නම්), save කරද්දී ඒක If-Match එකේ ආපහු යවනවා.",
        howItWorks:
          "එයාගේ requests browser cache එක හරහා යනවා. තියාගත්ත copy එකක් stale නම් browser cache එක තනියම If-None-Match දානවා. Save කරද්දී code එක load කරපු ETag එක If-Match එකේ යවනවා.",
        responsibilities: [
          "ETag එක form එකේ data එක්ක තියාගන්න",
          "හැම save එකකදීම If-Match යවන්න",
          "412 ආවොත් conflict screen එකක් පෙන්නන්න",
        ],
        inputs: ["උත්තර සහ ඒවයේ ETags"],
        outputs: ["GET requests", "If-Match එක්ක PUT requests"],
        technologies: [
          "ඕනම අලුත් browser එකක්",
          "fetch(), SWR හෝ TanStack Query තියෙන Next.js page එකක්",
        ],
        examples: ["fetch() දැක්කේ 200+body", 'PUT · If-Match: "v8"'],
        advantages: ["Label එක හදන්නේ කොහොමද කියලා දැනගන්න ඕනේ නැහැ"],
        limitations: [
          "fetch() browser cache එකේ 304 එක හංගනවා",
          "Expose කරලා නැත්නම් cross-origin ETag එක කියවන්න බැහැ",
        ],
      },
      talksTo: ["Browser cache"],
    },
    "browser-cache": {
      name: "Browser cache",
      kind: "Cache",
      beginner: {
        summary: "Sticker අංකයත් එක්ක ඔයා ගත්ත චිත්‍රයේ photo එක.",
        analogy: "හැම photo එකකටම යටින් sticker අංකය ලියපු photo album එකක් වගේ.",
        jobs: [
          "Copies සහ labels තියාගන්නවා",
          "“තාම එකමද?” කියලා අහනවා",
          "304 ආවොත් තමන්ගේ copy එක දෙනවා",
        ],
      },
      advanced: {
        summary:
          "Browser එකේම private HTTP cache එක. හැම copy එකක්ම ETag එකත් එක්ක තියාගන්නවා, copy එක stale වුණාම If-None-Match යවනවා, 304 ආවොත් ඒක fresh කරනවා.",
        howItWorks:
          "ETag එකක් තියෙන stale copy එකක් conditional request එකක් වෙනවා. 304 ආවොත් තියාගත්ත headers update කරලා, තියාගත්ත body එක status 200 එක්ක page එකට දෙනවා. Last-Modified එකකුත් තියාගෙන නම් If-Modified-Since එකකුත් යවනවා.",
        responsibilities: [
          "Copies validators එක්ක තියාගන්න",
          "Stale copies revalidate කරන්න",
          "Vary අනුව copies වෙන් කරලා තියන්න",
        ],
        inputs: ["Kai ගේ requests", "200 සහ 304 උත්තර"],
        outputs: ["Conditional requests", "Page එකට තියාගත්ත copies"],
        technologies: [
          "හැම browser එකකම තියෙන HTTP cache එක",
          "DevTools Network panel එකේ ඒකේ උත්තර පේනවා",
        ],
        examples: ['If-None-Match: "v7"', "304 · body නැහැ · fresh"],
        advantages: ["Check එකකට යන්නේ headers විතරයි, මුළු body එක නෙවෙයි"],
        limitations: ["Private: වාසිය Kai ගේ browser එකට විතරයි"],
      },
      talksTo: ["Kai’s browser", "CDN"],
    },
    mia: {
      name: "Mia’s browser",
      kind: "Browser",
      beginner: {
        summary: "එකම චිත්‍රය බලන්නයි පාට කරන්නයි ඕනේ ඔයාගේ යාළුවා.",
        analogy: "එකම චිත්‍රයේ තමන්ගේම photo එකක් තියෙන ඔයාගේ යාළුවා වගේ.",
        jobs: ["Kettle එකේ page එක අරිනවා", "Kai එක්කම එකම වෙලාවේ Kettle එක edit කරනවා"],
      },
      advanced: {
        summary:
          "දෙවෙනි user කෙනෙක්. CDN එකේ copy එක share කරගන්නවා (step 5), Kai එක්කම එකම product එක edit කරනවා (step 7).",
        howItWorks:
          "එයාගේ requests CDN එකට යනවා. පරණ label එකක් එක්ක save කළොත් server එක 412 දෙනවා, එයාගේ screen එක reload කරන්න කියනවා.",
        responsibilities: ["Load කරපු label එක යවන්න", "412 ආවොත් reload කරන්න"],
        inputs: ["CDN එකෙන් එන උත්තර"],
        outputs: ["GET සහ PUT requests"],
        technologies: ["ඕනම අලුත් browser එකක්"],
        examples: ["CDN එකෙන් 200", "412: කවුරුහරි වෙනස් කළා"],
        advantages: ["Shared cache එකක් එක්කෙනෙක්ට වඩා සේවය කරන හැටි පෙන්නනවා"],
        limitations: ["If-Match නැත්නම් එයාගේ save එකට Kai ගේ එක මකන්න පුළුවන්"],
      },
      talksTo: ["CDN"],
    },
    cdn: {
      name: "CDN",
      kind: "Shared cache",
      beginner: {
        summary: "Hallway එකේ photo album එකත් එක්ක ඉන්න උදව්කාරයා.",
        analogy: "ඔයාට ඒ හැම දුරම යන්න ඕනේ නැති වෙන්න ටීචර්ගෙන් අහලා බලන උදව්කාරයෙක් වගේ.",
        jobs: ["හැමෝටම copies තියාගන්නවා", "Server එකෙන් අහලා බලනවා", "Checks වලට තනියම උත්තර දෙනවා"],
      },
      advanced: {
        summary:
          "Shared cache එකක්. තමන්ගේ stale copies If-None-Match එකෙන් check කරනවා, browsers ගේ checks වලට තනියම උත්තර දෙනවා, If-Match server එකට යවනවා, write එකකට පස්සේ තමන්ගේ copy එක අයින් කරනවා.",
        howItWorks:
          "Step 5 වෙනකම් requests ඉස්සරහට යවනවා විතරයි. Step 5 ඉඳන් product 42 තියාගන්නවා (s-maxage), stale වුණාම revalidate කරනවා, browsers ගේ If-None-Match තමන්ගේ fresh copy එකත් එක්ක සසඳනවා.",
        responsibilities: [
          "තමන්ගේ copies revalidate කරන්න",
          "Fresh copies වලින් conditional requests වලට උත්තර දෙන්න",
          "Server එකේ ETag එක වෙනස් නොකර ඉස්සරහට දෙන්න",
        ],
        inputs: ["Browsers ගෙන් requests", "Server එකෙන් 200 සහ 304"],
        outputs: ["Browsers වලට copies සහ 304", "Server එකට conditional requests"],
        technologies: [
          "Cloudflare, Fastly, Amazon CloudFront, Akamai",
          "Caching proxy එකක් විදිහට nginx",
        ],
        examples: ['stale · "v8" එක්ක අහනවා', "තනියම 304 දෙනවා"],
        advantages: ["හැමෝටම server එකට යන ගමන් ඉතුරු කරනවා"],
        limitations: ["පිටිපස්සේ ඉන්න හැම server එකක්ම එකම label එක හදන්න ඕනේ"],
      },
      talksTo: ["Browser cache", "Mia’s browser", "Shop server", "Shop server 2"],
    },
    server: {
      name: "Shop server",
      kind: "Origin server",
      beginner: {
        summary: "Stickers අලවන ටීචර්.",
        analogy: "බිත්තියේ තියෙන අලුත්ම චිත්‍රය මොකක්ද කියලා දන්න ටීචර් වගේ.",
        jobs: ["හැම උත්තරයකටම label එකක් දානවා", "“තාම එකමයි” කියනවා", "පරණ copies වල saves නවත්තනවා"],
      },
      advanced: {
        summary:
          "Origin server එක. ETag එක හදනවා, ගැළපෙන If-None-Match එකකට 304 දෙනවා, ලියන්න කලින් If-Match check කරනවා, 412 හෝ 428 දෙනවා.",
        howItWorks:
          "Label එක හදන්නේ version column එකෙන්, body එකේ hash එකකින්, නැත්නම් file එකක time එකයි size එකයි වලින්. Preconditions check කරන්නේ RFC 9110 ගේ පිළිවෙළට: මුලින්ම If-Match, ඊට පස්සේ If-None-Match.",
        responsibilities: [
          "Content එක වෙනස් වෙනකොට විතරක් වෙනස් වෙන label එකක් හදන්න",
          "හරි headers එක්ක 304 දෙන්න",
          "පරණ copies වල writes ප්‍රතික්ෂේප කරන්න",
        ],
        inputs: ["If-None-Match හෝ If-Match තියෙන requests"],
        outputs: ["ETag එක්ක 200", "304", "412 සහ 428"],
        technologies: [
          "Node.js (Express, Fastify, etag package එක)",
          "Next.js route handlers, Spring, ASP.NET Core",
          "Files වලට Apache හෝ nginx",
        ],
        examples: ['"v7" ගැළපෙනවා → 304', '"v8" ≠ "v9" → 412'],
        advantages: ["Content එක වෙනස් වෙන්නේ කවදාද කියලා දන්නේ server එකට විතරයි"],
        limitations: ["Weak label එකකට writes ආරක්ෂා කරන්න බැහැ"],
      },
      talksTo: ["CDN", "Products DB"],
    },
    "server-2": {
      name: "Shop server 2",
      kind: "Origin server",
      beginner: {
        summary: "වෙන පන්තියක එකම චිත්‍රය තියෙන දෙවෙනි ටීචර්.",
        analogy: "එකම චිත්‍රයේ copy එකක් තියෙන දෙවෙනි පන්තියක් වගේ.",
        jobs: ["Shop server එකේ තියෙන files ම දෙනවා"],
      },
      advanced: {
        summary:
          "CDN එකට පිටිපස්සේ තියෙන origin server එකේ දෙවෙනි copy එකක්. පේන්නේ “Servers දෙකක්, labels දෙකක්” එකේ විතරයි, එතනදී ඒක එකම file එකට වෙනස් label එකක් හදනවා.",
        howItWorks:
          "File time එකයි size එකයි වලින් labels හදනකොට, ඒකේ kettle.jpg copy එකට වෙනම label එකක් ලැබෙනවා. Content එකෙන් labels හදනකොට servers දෙකම එකඟයි.",
        responsibilities: ["එකම content එකට Shop server එකේ label එකම හදන්න"],
        inputs: ["CDN එකෙන් requests"],
        outputs: ["200 හෝ 304"],
        technologies: ["Shop server එකේ ඒවාමයි"],
        examples: ['time + size: "5f2-c7"', '"3f9a" ගැළපෙනවා → 304'],
        advantages: ["Servers වැඩි වෙනකොට capacity එකත් වැඩියි"],
        limitations: ["File times වලින් හදපු labels servers අතර ගැළපෙන්නේ නැහැ"],
      },
      talksTo: ["CDN"],
    },
    db: {
      name: "Products DB",
      kind: "Database",
      beginner: {
        summary: "ටීචර් ඇත්ත චිත්‍ර තියාගෙන versions ගණන් කරන පෙට්ටිය.",
        analogy: "හැම චිත්‍රයකටම අංකයක් තියෙන ටීචර්ගේ folder එක වගේ.",
        jobs: ["Products තියාගන්නවා", "හැම වෙනසක්ම ගණන් කරනවා"],
      },
      advanced: {
        summary:
          "Product rows, හැම එකකටම හැම වෙනසකදීම එකකින් වැඩි වෙන version column එකක් එක්ක. Server එක label එක හදන්නෙත්, ලියද්දී check කරන්නෙත් ඒකෙන්.",
        howItWorks:
          "හැම update එකකදීම version එකට එකක් එකතු වෙනවා. ආරක්ෂිත save එකක් කියන්නේ එක statement එකක්: UPDATE … WHERE id = 42 AND version = 8. කවුරුහරි කලින් save කළොත් ඒකෙන් මුකුත් වෙනස් වෙන්නේ නැහැ.",
        responsibilities: ["Version එක update කරලා තියන්න", "එක statement එකකින් check කරලා ලියන්න"],
        inputs: ["Server එකෙන් reads සහ updates"],
        outputs: ["Rows සහ ඒවයේ versions"],
        technologies: ["PostgreSQL, MySQL", "ORM එකක optimistic locking (version column එකක්)"],
        examples: ["version column: 8", "මිල 3500 · version 9"],
        advantages: ["Body එක හදන්නේ නැතුව ලාභ, හරියටම හරි label එකක්"],
        limitations: ["හැම වෙනසක්ම ඒක හරහා යන්න ඕනේ, නැත්නම් version එක වැරදියි"],
      },
      talksTo: ["Shop server"],
    },
  },
  badges: {
    "kettle-v7": "Kettle · version 7",
    "etag-v7-strong": 'ETag: "v7" · strong',
    "kept-v7": '"v7" එක්ක තියාගත්තා',
    "weak-same-meaning": "W/ = තේරුම විතරයි සමාන",
    "stale-10-min": "විනාඩි 10 පස්සේ · stale",
    "inm-v7": 'If-None-Match: "v7"',
    "v7-matches-304": '"v7" ගැළපෙනවා → 304',
    "304-fresh": "304 · body නැහැ · fresh",
    "price-changed-v8": "මිල වෙනස් → v8",
    "v7-not-v8-200": '"v7" ≠ "v8" → 200',
    "new-copy-v8": 'අලුත් copy එක, "v8"',
    "version-column": "version column: 8",
    "from-db-v8": 'DB එකෙන්: "v8"',
    "or-hash": 'හෝ body hash: "3f9a"',
    "or-file-time": "හෝ file time + size",
    "accepts-br": "br, gzip බාරගන්නවා",
    "br-body": 'br body: "v8-br"',
    "plain-body": 'plain body: "v8"',
    "vary-encoding": "Vary: Accept-Encoding",
    "nginx-weak": 'nginx gzip: W/"v8"',
    "cdn-may-keep": "CDN තියාගන්න: s-maxage",
    "asks-for-42": "product 42 ඉල්ලනවා",
    "cdn-stale-asks": 'stale · "v8" එක්ක අහනවා',
    "v8-matches-304": '"v8" ගැළපෙනවා → 304',
    "fresh-mia-200": "ආයෙත් fresh → Mia: 200",
    "200-from-cdn": "CDN එකෙන් 200",
    "inm-v8": 'If-None-Match: "v8"',
    "cdn-304-itself": "තනියම 304 දෙනවා",
    "304-on-wire": "wire එකේ 304",
    "fetch-saw-200": "fetch() දැක්කේ 200+body",
    "own-inm-304": "තමන්ම If-None-Match→304",
    "etag-null": "cross-origin: etag null",
    "expose-etag": "Expose-Headers: ETag",
    "etag-readable": 'etag: "v8" ✓',
    "editing-v8": 'Kettle edit කරනවා, "v8"',
    "put-if-match-v8": 'PUT · If-Match: "v8"',
    "v8-matches-saved": '"v8" ගැළපෙනවා → save',
    "price-3500-v9": "මිල 3500 · version 9",
    "v8-not-v9-412": '"v8" ≠ "v9" → 412',
    "412-changed": "412: කවුරුහරි වෙනස් කළා",
    "put-no-if-match": "PUT · If-Match නැහැ",
    "no-if-match-428": "If-Match නැහැ → 428",
    "reloads-v9": '"v9" reload, ආයෙත් දානවා',
    "put-if-match-v9": 'PUT · If-Match: "v9"',
    "v9-matches-saved": '"v9" ගැළපෙනවා → save',
    "steel-kettle-v10": "Steel kettle · v10",
    "saved-v10": 'save වුණා ✓ "v10"',
    "time-size-a1": 'time + size: "5f2-a1"',
    "time-size-c7": 'time + size: "5f2-c7"',
    "inm-a1": 'If-None-Match: "5f2-a1"',
    "no-match-200": "ගැළපෙන්නේ නැහැ → 200",
    "full-download": "මුළු download ×{count}",
    "hash-3f9a": 'hash: "3f9a"',
    "3f9a-matches-304": '"3f9a" ගැළපෙනවා → 304',
    "304-nothing": "304 · download නැහැ",
    "put-3500-no-check": "PUT මිල 3500, check නැහැ",
    "price-3500-saved": "මිල 3500 · save වුණා",
    "put-old-no-check": "PUT පරණ copy, check නැහැ",
    "price-3700-again": "ආයෙත් මිල 3700 ✗",
    "kai-change-lost": "Kai ගේ වෙනස නැති වුණා",
  },
  glossary: {
    etag: {
      term: "Entity tag (ETag)",
      definition:
        "Server එක උත්තරයක හැම version එකකටම දාන label එකක්. ETag header එකේ එනවා, “තාම එකමද?” කියලා අහන්න ආපහු යවනවා.",
    },
    "strong-validator": {
      term: "Strong validator",
      definition: "උත්තරයේ bytes වෙනස් වෙන හැම වෙලාවකම වෙනස් වෙන label එකක්.",
    },
    "weak-validator": {
      term: "Weak validator",
      definition:
        "W/ දාපු label එකක්. Server එක සමාන කියලා ගණන් ගන්න වෙනස්කම් වලදී ඒක වෙනස් නොවී තියෙන්න පුළුවන්.",
    },
    "conditional-request": {
      term: "Conditional request",
      definition: "If-None-Match හෝ If-Match වගේ කොන්දේසියක් ඇත්ත නම් විතරක් වැඩ කරන request එකක්.",
    },
    "not-modified": {
      term: "304 Not Modified",
      definition: "“ඔයාගේ copy එක තාම අලුත්”: headers තියෙන, body නැති උත්තරයක්.",
    },
    "last-modified": {
      term: "Last-Modified",
      definition:
        "දිනයක් තියෙන label එකක්, If-Modified-Since එකෙන් check කරනවා. ETag එකකට වඩා අඩුවෙන් හරියි: ඒක ගණන් කරන්නේ මුළු තත්පර වලින්.",
    },
    hash: {
      term: "Hash",
      definition: "Content එකකින් හදන කෙටි code එකක්. එකම content එකට හැමවෙලේම එකම hash එක.",
    },
    "version-column": {
      term: "Version column",
      definition: "හැම වෙනසකදීම එකකින් වැඩි වෙන, database row එකක තියෙන අංකයක්.",
    },
    "content-coding": {
      term: "Content coding",
      definition:
        "gzip හෝ br (brotli) වගේ, අතරමගදී body එක compress කරන ක්‍රමයක්. Content-Encoding එකේ නම තියෙනවා.",
    },
    vary: {
      term: "Vary",
      definition:
        "Copy එක තෝරන්නේ මොන request headers වලින්ද කියලා caches වලට කියන header එකක්, උදාහරණයක් විදිහට Accept-Encoding.",
    },
    "shared-cache": {
      term: "Shared cache",
      definition: "CDN එකක් වගේ, ගොඩක් අයට copies තියාගන්න cache එකක්.",
    },
    revalidation: {
      term: "Revalidation",
      definition: "තියාගත්ත copy එකක් තාම අලුත්ද කියලා server එකෙන් අහන එක.",
    },
    "exposed-header": {
      term: "Exposed header",
      definition:
        "වෙනත් origin එකක page එකකට කියවන්න පුළුවන් response header එකක්. Access-Control-Expose-Headers එකේ list කරනවා.",
    },
    "cache-mode": {
      term: "Cache mode",
      definition:
        "no-cache හෝ no-store වගේ fetch() ගේ cache option එක. ඔයාම If-None-Match දැම්මොත් ඒක no-store වෙනවා.",
    },
    "lost-update": {
      term: "Lost update",
      definition:
        "දෙන්නම එකම පරණ copy එක edit කරපු නිසා, එක්කෙනෙක්ගේ save එක අනිත් කෙනාගේ එක නිකන්ම මකලා දාන එක.",
    },
    "optimistic-concurrency": {
      term: "Optimistic concurrency",
      definition:
        "Edit කරද්දී locks නැහැ. හැම save එකක්ම පටන් ගත්තේ මොන version එකෙන්ද කියනවා, ගැටුමක් තියෙනවා නම් save කරද්දී හොයාගන්නවා.",
    },
    "precondition-failed": {
      term: "412 Precondition Failed",
      definition: "If-Match වගේ request එකේ තිබ්බ කොන්දේසිය ඇත්ත වුණේ නැහැ, ඉතින් මුකුත් කළේ නැහැ.",
    },
    "precondition-required": {
      term: "428 Precondition Required",
      definition: "Server එක මේ request එක බාරගන්නේ If-Match වගේ කොන්දේසියක් එක්ක විතරයි.",
    },
    "conflict-resolution": {
      term: "Conflict resolution",
      definition:
        "ගැටුමකට පස්සේ වෙන දේ: අලුත්ම copy එක reload කරලා, වෙනස් වුණු දේ පෙන්නලා, merge, overwrite හෝ cancel කරන එක.",
    },
    "file-etag": {
      term: "File ETag",
      definition:
        "Apache සහ nginx disk එකේ files වලට කරනවා වගේ, file එකක size එකෙනුයි modification time එකෙනුයි හදන label එකක්.",
    },
  },
};
