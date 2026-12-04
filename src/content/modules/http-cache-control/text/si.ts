import type { LocaleText } from "../../types";
import { siSteps } from "./si-steps";

/**
 * HTTP Cache-Control module, Sinhala. SERVER ONLY.
 * Source: docs/modules/http-cache-control.md (approved 2026-12-04).
 */
export const si: LocaleText = {
  chapters: {
    "fresh-or-stale": "Fresh ද stale ද",
    "who-may-keep": "Copy එකක් තියාගන්න පුළුවන් කාටද",
    practice: "ප්‍රායෝගිකව",
  },
  scenarios: {
    "html-cached-a-day": {
      title: "HTML දවසකට cache කළා",
      summary:
        "Page එකේ HTML එක දවසකට cache කළා. Deploy එකකින් පරණ files අයින් කළාම, පරණ page එක cache එකෙන් open වෙනවා, ඊට පස්සේ නැති වෙච්ච file එකක් load කරන්න බැරුව fail වෙනවා.",
    },
    "personal-data-shared": {
      title: "Shared cache එකක පෞද්ගලික data",
      summary:
        "Account page එක private නැතුව යවනවා. CDN එක ඒක තියාගෙන එක shopper කෙනෙක්ගේ විස්තර ඊළඟ කෙනාට දෙනවා.",
    },
  },
  steps: siSteps,
  messages: {
    "get-product": "Product 42 GET කරනවා",
    "product-no-store": "Product 42, no-store",
    "product-max-age": "Product 42, max-age=600",
    "product-from-cache": "Product 42, browser cache එකෙන්",
    "revalidate-v7": "Version v7 තාම අලුත්ම එකද?",
    "not-modified-v7": "304 Not Modified: තාම v7",
    "product-shared": "Product 42, CDN එකට s-maxage=600",
    "product-age-42": "CDN එකෙන් Product 42, Age: 42",
    "get-me": "මගේ account එක GET කරනවා, මගේ cookie එක්ක",
    "me-private": "මගේ account එක, private",
    "get-stock": "Stock level එක GET කරනවා",
    "revalidate-stock": "Stock version s3 තාම අලුත්ම එකද?",
    "stock-not-modified": "304 Not Modified: තාම s3",
    "stock-from-cache": "Stock level එක, browser cache එකෙන්",
    "get-payment-methods": "මගේ save කරපු cards GET කරනවා",
    "payment-methods-no-store": "මගේ save කරපු cards, no-store",
    "get-index": "index.html GET කරනවා",
    "revalidate-index": "index.html version h41 තාම අලුත්ම එකද?",
    "index-new": "අලුත් index.html: version h42",
    "get-app-new": "app.8c1d.js GET කරනවා",
    "app-immutable": "app.8c1d.js, අවුරුද්දකට තියාගන්නවා",
    "fetch-product": "fetch(): product 42",
    "fetch-no-cache": 'cache: "no-cache" එක්ක fetch()',
    "index-old-cached": "ඊයේ index.html, browser cache එකෙන්",
    "get-checkout-chunk": "checkout.71ab.js GET කරනවා",
    "chunk-404": "404 Not Found: deploy එක අයින් කළා",
    "get-me-a": "GET /api/me, Shopper A ගේ cookie එක",
    "me-shared": "Shopper A ගේ account එක, max-age=60",
    "get-me-b": "GET /api/me, Shopper B ගේ cookie එක",
    "me-a-age-12": "Shopper A ගේ account එක, Shopper B ට දුන්නා",
  },
  components: {
    laptop: {
      name: "Laptop",
      kind: "Client",
      beginner: {
        summary: "Laptop එකකින් කඩේ website එක පාවිච්චි කරන shopper කෙනෙක්.",
        analogy: "ගෙදර ඉඳන් කඩේ catalogue එක කියවන්න ඕනේ ඔයා වගේ.",
        jobs: ["කඩේ pages open කරනවා", "Products සහ shopper ගේ account එක ඉල්ලනවා"],
      },
      advanced: {
        summary:
          "Browser එක: page එකයි ඒකේ fetch() calls එකයි. හැම request එකක්ම මුලින්ම යන්නේ browser එකේ HTTP cache එකට.",
        howItWorks:
          "Navigations සහ fetch() calls HTTP cache එකට යනවා. Fresh copies cache එකම උත්තර දෙනවා, ඉතුරු ඒවා network එකට යවනවා. fetch() එකේ cache option එකයි reload එකයි cache එකට කරන්න පුළුවන් දේ වෙනස් කරනවා.",
        responsibilities: [
          "Pages සහ ඒවායේ files load කරන්න",
          "Default එක හරි නැති වෙලාවට cache mode එකක් තෝරන්න",
          "පරණ deploy එකක file එකක් නැති වුණාම recover වෙන්න",
        ],
        inputs: ["Browser cache එකෙන් හරි network එකෙන් හරි එන උත්තර"],
        outputs: ["Browser cache එක හරහා යන requests"],
        technologies: [
          "ඕනම browser එකක්",
          "fetch() සහ ඒකේ cache option එක",
          "DevTools Network panel එක",
        ],
        examples: ["cache එකෙන් · request නැහැ", "DevTools: (disk cache)"],
        advantages: ["Fresh copies ගන්නවා කිසිම request එකක් නැතුව"],
        limitations: ["CDN එක තියාගන්න දේ බලන්නවත් clear කරන්නවත් බැහැ"],
      },
      talksTo: ["Browser cache"],
    },
    "browser-cache": {
      name: "Browser cache",
      kind: "Private cache",
      beginner: {
        summary: "Browser එකේම copies අල්මාරිය, මේ shopper ට විතරයි.",
        analogy: "ආයෙ ඕනේ වෙන දේවල් තියාගන්න ගෙදර අල්මාරියක් වගේ.",
        jobs: ["කඩේ තියාගන්න කියන copies තියාගන්නවා", "පරණ copies ගැන කඩෙන් අහනවා"],
      },
      advanced: {
        summary:
          "Private cache එකක්: responses URL එකෙන් (සහ Vary එකෙන්) තියාගන්නවා, fresh ඒවා ආයෙ පාවිච්චි කරනවා, stale ඒවා revalidate කරනවා, private responses තියාගන්නත් පුළුවන්.",
        howItWorks:
          "හැම request එකකටම method එකෙනුයි URL එකෙනුයි තියාගත්තු response එකක් හොයනවා. Fresh නම්: එතනම උත්තර දෙනවා. Validator එකක් එක්ක stale නම්: conditional request එකක්, 304 එකක් copy එක fresh කරනවා. no-store: මුකුත් තියාගන්නේ නැහැ.",
        responsibilities: [
          "Cache-Control අවසර දෙන දේ තියාගන්න",
          "හැම copy එකකම age එක max-age එක්ක ගණන් කරන්න",
          "Stale සහ no-cache copies revalidate කරන්න",
        ],
        inputs: ["Page එකෙන් එන requests", "Cache-Control, ETag සහ Age එක්ක responses"],
        outputs: ["තියාගත්තු copies", "Conditional requests (If-None-Match)"],
        technologies: ["හැම browser එකකම තියෙන HTTP cache එක, disk එකේ සහ memory එකේ"],
        examples: ["තියාගත්තා · තත්පර 600ක් fresh", "304 · ආයෙත් තත්පර 600ක් fresh"],
        advantages: ["Fresh copies වලට requests බිංදුවයි", "Private උත්තර තියාගන්න අවසර තියෙනවා"],
        limitations: ["තියාගත්තු copy එකක් server එකට ආපහු ගන්න බැහැ", "උදව් වෙන්නේ මේ browser එකට විතරයි"],
      },
      talksTo: ["Laptop", "CDN", "Shop server"],
    },
    cdn: {
      name: "CDN",
      kind: "Shared cache",
      beginner: {
        summary: "හැමෝටම copies තියාගන්න, ඔයාගේ පාර ළඟ තියෙන kiosk එක.",
        analogy: "පත්තර කඩේ වගේ: පත්තරේ print කරන්නේ එක පාරයි, හැමෝම ඒක හන්දියෙන් ගන්නවා.",
        jobs: ["හැමෝටම share කරන්න පුළුවන් copies තියාගන්නවා", "Private උත්තර තියාගන්නේ නැතුව ඉස්සරහට යවනවා"],
      },
      advanced: {
        summary:
          "Origin එකට ඉස්සරහින් තියෙන shared, managed cache එකක්: s-maxage, private සහ no-store පිළිපදිනවා (වෙනස් විදිහට set කරලා නැත්නම්), Age එකතු කරනවා, එකම requests එකතු කරනවා, ඕන වෙලාවක purge කරන්නත් පුළුවන්.",
        howItWorks:
          "Users ලට ළඟින් edge servers ගොඩක්. හැම එකක්ම responses URL එකෙන් (සහ Vary එකෙන්) s-maxage එකට, නැත්නම් max-age එකට තියාගන්නවා; misses සහ revalidations origin එකට යනවා.",
        responsibilities: [
          "Users ලට ළඟින් shared copies දෙන්න",
          "Private හරි no-store හරි උත්තර කවදාවත් තියාගන්නේ නැතුව ඉන්න",
          "Copy එකක age එක clients ලට කියන්න (Age)",
        ],
        inputs: ["Users ගොඩකගේ requests", "Shop server එකේ responses"],
        outputs: ["Age එක්ක shared copies", "Origin එකට අඩු requests"],
        technologies: [
          "Cloudflare",
          "Fastly",
          "Akamai",
          "Amazon CloudFront",
          "Reverse proxy එකක් විදිහට NGINX හරි Varnish හරි",
        ],
        examples: ["තියාගත්තා · තත්පර 600ක් share", "private · මෙතන තියාගන්නේ නැහැ"],
        advantages: ["එක download එකක් users ගොඩකට", "ළඟින් එන නිසා ඉක්මන් උත්තර"],
        limitations: [
          "private අමතක වුණොත් පෞද්ගලික data leak වෙන්න පුළුවන්",
          "තියාගත්තු copies අයින් වෙන්නේ expire වුණාම හරි purge කළාම හරි විතරයි",
        ],
      },
      talksTo: ["Browser cache", "Phone", "Shop server"],
    },
    server: {
      name: "Shop server",
      kind: "Origin server",
      beginner: {
        summary: "Pages හදන, copies කොච්චර කල් හොඳද කියලා තීරණය කරන කඩේම.",
        analogy: "Catalogue එකයි ඒකේ “best before” දවසයි print කරන printing press එක වගේ.",
        jobs: ["Pages සහ උත්තර හදනවා", "හැම copy එකක්ම කොච්චර කල් තියාගන්න පුළුවන්ද කියනවා"],
      },
      advanced: {
        summary:
          "Origin server එක: හැම response එකකටම Cache-Control, ETag සහ Vary දානවා, conditional requests වලට 304 කියලා උත්තර දෙනවා.",
        howItWorks:
          "හැම response එකකටම පැහැදිලි Cache-Control එකක්: hashed files වලට දිගු කාලයක්, HTML සහ අලුත්ම වෙන්න ඕනේ data වලට no-cache, පෞද්ගලික දේට private, sensitive data වලට no-store.",
        responsibilities: [
          "හැම response එකකටම Cache-Control එකක් තෝරන්න",
          "Validators (ETag) යවලා 304 උත්තර දෙන්න",
          "Deploy එකකට පස්සේ පරණ hashed files ටික කාලයක් online තියන්න",
        ],
        inputs: ["Requests සහ conditional requests"],
        outputs: ["Cache-Control, ETag සහ Vary එක්ක responses", "304 Not Modified"],
        technologies: [
          "ඕනම web framework එකක් හරි static host එකක් හරි",
          "Next.js සහ Vite builds (දිගු කාලෙකට hashed files)",
        ],
        examples: ["deploy කළා · app.8c1d.js", "request 1 · shoppers 2"],
        advantages: ["පාරේ තියෙන හැම cache එකකම caching තීරණය කරනවා"],
        limitations: ["Copy එකක් තියාගත්තට පස්සේ, stale වෙනකම් ඒක වෙනස් කරන්න බැහැ"],
      },
      talksTo: ["Browser cache", "CDN"],
    },
    phone: {
      name: "Phone",
      kind: "Client",
      beginner: {
        summary: "Phone එකකින් එන තවත් shopper කෙනෙක්.",
        analogy: "එකම kiosk එකෙන් එකම catalogue එක ඉල්ලන ඔයාගේ අල්ලපු ගෙදර කෙනා වගේ.",
        jobs: ["එකම product එක ඉල්ලනවා", "තමන්ගේම account එක ඉල්ලනවා"],
      },
      advanced: {
        summary:
          "තමන්ගේම (මෙතන හිස්) cache එකක් තියෙන දෙවෙනි browser එකක්; shared cache එකක් අනිත් users ලට දෙන දේ, හොඳටත් නරකටත්, පෙන්නනවා.",
        howItWorks:
          "ඒකේ requests CDN එකට යනවා, CDN එක fresh shared copy එකක් තියෙනවා නම් ඒකෙන් උත්තර දීලා Age එකතු කරනවා. ඒකේම browser cache එක Age එක max-age එක්ක ගණන් කරනවා.",
        responsibilities: ["අනිත් ඕනම shopper කෙනෙක් වගේම pages load කරන්න"],
        inputs: ["CDN එකේ උත්තර"],
        outputs: ["තමන්ගේම cookie එක්ක requests"],
        technologies: ["Mobile browser එකක්"],
        examples: ["CDN එකෙන් · Age: 42", "Shopper A ගේ account එක"],
        advantages: ["වෙන shopper කෙනෙක් නිසා CDN එකට ආපු copies ගන්නවා"],
        limitations: ["ඒ URL එකට CDN එක තියාගත්තු ඕනම දෙයක් ගන්නවා"],
      },
      talksTo: ["CDN"],
    },
  },
  // Short texts shown in the scene next to a component's name; `{count}` is replaced.
  badges: {
    "not-stored": "no-store · තියාගත්තේ නැහැ",
    "downloaded-again": "දෙවෙනි පාර · ආයෙත් download",
    "stored-fresh": "තියාගත්තා · තත්පර 600ක් fresh",
    "from-cache": "cache එකෙන් · request නැහැ",
    stale: "විනාඩි 10කට පස්සේ · stale",
    "fresh-again": "304 · ආයෙත් තත්පර 600ක් fresh",
    "cdn-stored": "තියාගත්තා · තත්පර 600ක් share",
    "browser-60": "browser එකේ තත්පර 60යි",
    "from-cdn": "CDN එකෙන් · Age: 42",
    "one-request": "request 1 · shoppers 2",
    "private-skipped": "private · මෙතන තියාගන්නේ නැහැ",
    "private-kept": "මේ browser එකට විතරයි",
    "no-cache-checked": "no-cache · ඇහුවා · 304",
    deployed: "deploy කළා · app.8c1d.js",
    "index-checked": "index.html check කළා · අලුත්",
    "kept-a-year": "app.8c1d.js · අවුරුද්දකට",
    "disk-cache": "DevTools: (disk cache)",
    "fetch-no-cache": 'cache: "no-cache" · 304',
    "old-files-deleted": "deploy · පරණ files අයින් කළා",
    purged: "deploy එකේදී purge කළා",
    "old-html": "පරණ index.html · දවසක් fresh",
    "chunk-404": "404 · checkout.71ab.js නැහැ",
    "stored-for-all": "තියාගත්තා · හැමෝටම තත්පර 60",
    "wrong-account": "Shopper A ගේ account එක",
  },
  glossary: {
    "cache-control": {
      term: "Cache-Control",
      definition: "Copy එකක් තියාගන්න පුළුවන්ද, කොච්චර කල්ද, කොහේද කියලා හැම cache එකකටම කියන header එක.",
    },
    "heuristic-caching": {
      term: "Heuristic caching",
      definition:
        "Cache-Control නැති response එකක් අනුමාන කරපු කාලයකට cache කරන එක (Last-Modified එකේ ඉඳන් ගිය කාලෙන් 10% වගේ).",
    },
    "private-cache": {
      term: "Private cache",
      definition: "එක user කෙනෙකුට විතරක් තියෙන cache එකක්, browser එකේ HTTP cache එක වගේ.",
    },
    fresh: {
      term: "Fresh",
      definition: "max-age එකට වඩා අලුත් තියාගත්තු copy එකක්: අහන්නේ නැතුව පාවිච්චි කරන්න පුළුවන්.",
    },
    "max-age": {
      term: "max-age",
      definition: "Copy එකක් හැදුවට පස්සේ තත්පර කීයක් fresh ද කියන එක.",
    },
    stale: {
      term: "Stale",
      definition: "max-age එකට වඩා පරණ තියාගත්තු copy එකක්: ආයෙ පාවිච්චි කරන්න කලින් check කරන්න ඕනේ.",
    },
    revalidation: {
      term: "Revalidation",
      definition:
        "තියාගත්තු copy එක තාම අලුත්ම එකද කියලා server එකෙන් අහන එක; 304 කියන්නේ ඔව්, body එකක් නැහැ.",
    },
    "shared-cache": {
      term: "Shared cache",
      definition: "Users ගොඩකට සේවය කරන cache එකක්, CDN එකක් හරි reverse proxy එකක් හරි වගේ.",
    },
    cdn: {
      term: "CDN",
      definition:
        "Content delivery network: site එකක responses වල shared copies තියාගන්න, users ලට ළඟ තියෙන servers.",
    },
    "s-maxage": {
      term: "s-maxage",
      definition: "Shared caches වලට විතරක් max-age; එතනදී ඒක max-age එක override කරනවා.",
    },
    age: {
      term: "Age",
      definition: "Shared caches දාන header එකක්: copy එක තත්පර කීයක් තියාගෙන හිටියද කියන එක.",
    },
    "cache-key": {
      term: "Cache key",
      definition:
        "Cache එකක් copy එකක් file කරන්නේ මොකෙන්ද කියන එක: method එකයි URL එකයි, Vary එකේ නම් කරපු headers එක්ක.",
    },
    vary: {
      term: "Vary",
      definition: "Cache key එකට අයිති request headers නම් කරන header එකක්.",
    },
    private: {
      term: "private (directive)",
      definition:
        "මේ response එක තියාගන්න පුළුවන් user ගේම browser එකට විතරයි, shared cache එකකට කවදාවත් නැහැ.",
    },
    "no-cache": {
      term: "no-cache",
      definition: "ඕන නම් copy එකක් තියාගන්න, හැබැයි හැම පාරම පාවිච්චි කරන්න කලින් server එකෙන් check කරන්න.",
    },
    "no-store": {
      term: "no-store",
      definition: "මේ response එකේ කිසිම copy එකක් කිසිම cache එකකට තියාගන්න බැහැ.",
    },
    "cache-busting": {
      term: "Cache busting",
      definition:
        "File එකක නමට version එකක් හරි content hash එකක් හරි දාන එක, ඒ නිසා වෙනස් වුණු file එකකට අලුත් URL එකක්.",
    },
    immutable: {
      term: "immutable",
      definition:
        "මේ file එක fresh කාලේ කවදාවත් වෙනස් වෙන්නේ නැහැ, ඒ නිසා reload එකේදීවත් check කරන්න එපා.",
    },
    "cache-mode": {
      term: "Cache mode",
      definition:
        "fetch() එකේ cache option එක: request එකකට HTTP cache එක පාවිච්චි කරන්න පුළුවන් විදිහ, no-cache හරි reload හරි වගේ.",
    },
  },
};
