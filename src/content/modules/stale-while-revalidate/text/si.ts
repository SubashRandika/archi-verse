import type { LocaleText } from "../../types";
import { siSteps } from "./si-steps";

/**
 * Stale-While-Revalidate module, Sinhala. SERVER ONLY.
 * Source: docs/modules/stale-while-revalidate.md (approved 2026-12-06).
 */
export const si: LocaleText = {
  chapters: {
    browser: "Browser එකේ",
    cdn: "CDN එකේ",
    app: "App එකේ",
  },
  scenarios: {
    "s-maxage-off": {
      title: "s-maxage ඒක නවත්තනවා",
      summary:
        "Server එක CDN එකට s-maxage එකතු කරනවා. එතකොට shared caches වලට stale දෙන්න බැහැ, ඒ නිසා expire වුණාම හැම shopper ම ආයෙත් බලන් ඉන්නවා.",
    },
    "price-too-stale": {
      title: "ගොඩක් පරණ මිලක්",
      summary:
        "මිලට දවසක window එකක්. මිල වැඩි වෙනවා, page එක තාම පරණ එක පෙන්නනවා, checkout එක අලුත් එක අය කරනවා.",
    },
  },
  steps: siSteps,
  messages: {
    "get-product": "Product 42 GET කරනවා",
    "revalidate-v7": "Version v7 තාම අලුත්ම එකද?",
    "not-modified-v7": "304 Not Modified, 800 ms කට පස්සේ",
    "product-v7": "Product 42, බලන් ඉඳලා",
    "product-stale-v7": "Product 42, stale, එතනම: 39.00",
    "product-v8": "Product 42, version v8: 35.00",
    "revalidate-v8": "Version v8 තාම අලුත්ම එකද?",
    "not-modified-v8": "304 Not Modified, 800 ms කට පස්සේ",
    "product-cdn-stale": "CDN එකෙන් Product 42, stale: Age 70",
    "error-500": "500 Internal Server Error",
    "product-stale-900": "Product 42, stale-if-error: Age 900",
    "refetch-product": "Product 42 ආයෙ fetch කරනවා",
    "product-v8-no-cache": "Product 42, no-cache: 35.00",
    "product-fresh-http": "HTTP cache එකෙන් Product 42: 39.00",
    "get-description": "Description එක GET කරනවා",
    "description-stale": "Description එක, stale, එතනම",
    "revalidate-description": "Description d3 තාම අලුත්ම එකද?",
    "description-fresh": "304 Not Modified: තාම d3",
    "get-price": "මිල GET කරනවා",
    "revalidate-price": "මිල p12 තාම අලුත්ම එකද?",
    "price-304": "304 Not Modified: තාම p12",
    "price-from-cache": "මිල, check කළා: 35.00",
    "not-modified-s-maxage": "304 Not Modified, 800 ms කට පස්සේ",
    "product-s-maxage": "Product 42, බලන් ඉඳලා",
    "price-stale-39": "මිල, stale, එතනම: 39.00",
    "revalidate-price-old": "මිල p12 තාම අලුත්ම එකද?",
    "price-45": "අලුත් මිල: 45.00",
    checkout: "Checkout POST කරනවා",
    "charged-45": "Order එක දැම්මා: 45.00 අය කළා",
  },
  components: {
    laptop: {
      name: "Laptop",
      kind: "Client",
      beginner: {
        summary: "Laptop එකකින් කඩේ website එක පාවිච්චි කරන shopper කෙනෙක්.",
        analogy: "ගෙදර ඉඳන් කඩේ catalogue එක open කරන ඔයා වගේ.",
        jobs: ["Product page එක open කරනවා", "Checkout කරනවා"],
      },
      advanced: {
        summary:
          "Browser එක; ඒකේ requests HTTP cache එක හරහා යනවා, ඒකට stale copy එකකින් උත්තර දීලා background එකේ refresh කරන්න පුළුවන්.",
        howItWorks:
          "හැම request එකක්ම මුලින්ම browser එකේ HTTP cache එකට යනවා. stale-while-revalidate window එක ඇතුළේ page එකට stale copy එක එතනම ලැබෙනවා; refresh කරපු copy එක පාවිච්චි වෙන්නේ ඊළඟ request එකේදී.",
        responsibilities: ["Pages සහ data load කරන්න", "කවදාවත් cache නොවෙන checkout requests යවන්න"],
        inputs: ["Browser cache එකෙන් හරි network එකෙන් හරි එන උත්තර"],
        outputs: ["Browser cache එක හරහා යන requests"],
        technologies: [
          "Chrome 75+, Firefox 68+ සහ Safari 14+ stale-while-revalidate support කරනවා",
        ],
        examples: ["stale · එතනම පෙන්නුවා", "304 එකකට 800 ms බලන් හිටියා"],
        advantages: ["Window එක ඇතුළේ බලන් ඉන්න ඕනේ නැහැ"],
        limitations: ["මේ visit එකේදී පරණ copy එක පේනවා; අලුත් එක ඊළඟ පාර විතරයි"],
      },
      talksTo: ["Browser cache"],
    },
    card: {
      name: "Product card",
      kind: "Data hook",
      beginner: {
        summary: "Page එකේ kettle එකයි ඒකේ මිලයි පෙන්නන කොටුව.",
        analogy: "අන්තිම score එක පෙන්නලා, අලුත් එකක් ආවාම update වෙන scoreboard එකක් වගේ.",
        jobs: ["කලින් පාර තිබ්බ දේ එතනම පෙන්නනවා", "ආයෙ අහලා තමන්වම update කරනවා"],
      },
      advanced: {
        summary:
          "Data library එකක් පාවිච්චි කරන component එකක්: cache කරපු data එතනම පෙන්නනවා, stale data background එකේ refetch කරනවා, ප්‍රතිඵලයත් එක්ක re-render වෙනවා.",
        howItWorks:
          "Library එක උත්තර key එකෙන් memory එකේ තියාගන්නවා. Stale queries mount, window focus සහ reconnect වෙද්දී (TanStack Query) හරි focus වෙද්දී (SWR) refetch වෙනවා; අලුත් data ආවාම component එක re-render වෙනවා. ඒකේ fetch() එක තාමත් HTTP cache එක හරහා යනවා.",
        responsibilities: [
          "Spinner එකක් නැතුව cache කරපු data පෙන්නන්න",
          "Stale data background එකේ refetch කරන්න",
          "Data වෙනස් වුණාම re-render වෙන්න",
        ],
        inputs: ["Library එකේ memory cache එක", "fetch() වලට එන උත්තර"],
        outputs: ["Browser cache එක හරහා refetches", "Re-render වුණු card එකක්"],
        technologies: ["SWR (useSWR)", "TanStack Query (useQuery)"],
        examples: ["cache 39.00 · එතනම පෙන්නුවා", "re-render කළා · 35.00"],
        advantages: ["එකම visit එකේදී page එක update කරනවා", "දන්න data වලට loading spinner නැහැ"],
        limitations: [
          "Fresh HTTP copy එකකට ඒකේ refetch එකට උත්තර දෙන්න පුළුවන්, එතකොට අලුත් මුකුත් පේන්නේ නැහැ",
        ],
      },
      talksTo: ["Browser cache"],
    },
    "browser-cache": {
      name: "Browser cache",
      kind: "Private cache",
      beginner: {
        summary: "Browser එකේම copies අල්මාරිය.",
        analogy: "ඊයේ පත්තරේ තියාගන්න ගෙදර අල්මාරියක් වගේ.",
        jobs: ["ටිකක් පරණ copy එකක් එතනම දෙනවා", "ඔයා කියවන ගමන් අලුත් එකක් ගේනවා"],
      },
      advanced: {
        summary:
          "stale-while-revalidate පිළිපදින private HTTP cache එකක්: window එක ඇතුළේ stale copies එතනම දීලා background එකේ refresh කරනවා, ඊළඟ පාරට.",
        howItWorks:
          "Fresh: එතනම උත්තර දෙනවා. Window එක ඇතුළේ stale: එතනම උත්තරයක් සහ background revalidation එකක්. Window එකෙන් පස්සේ stale: request එක network එකට බලන් ඉන්නවා.",
        responsibilities: [
          "Fresh සහ window එක ඇතුළේ stale copies දෙන්න",
          "Background එකේ revalidate කරන්න",
          "Window එකෙන් පස්සේ network එකට බලන් ඉන්න",
        ],
        inputs: ["Page එකෙනුයි data library එකෙනුයි එන requests", "Cache-Control එක්ක responses"],
        outputs: ["තියාගත්තු copies", "Background revalidations"],
        technologies: ["හැම browser එකකම තියෙන HTTP cache එක"],
        examples: ["refresh කළා · v8 ඊළඟ පාරට", "HTTP cache එකෙන් උත්තර"],
        advantages: ["Window එක ඇතුළේ server එකේ latency හංගනවා"],
        limitations: [
          "උදව් වෙන්නේ මේ browser එකට විතරයි",
          "Support නැති browsers window එක නොසලකා හරිනවා",
        ],
      },
      talksTo: ["Laptop", "Product card", "CDN", "Shop server"],
    },
    cdn: {
      name: "CDN",
      kind: "Shared cache",
      beginner: {
        summary: "හැමෝටම copies තියාගන්න kiosk එක.",
        analogy: "අලුත් කේතලයක් හැදෙනකම් තියෙන කේතලයෙන්ම වත්කරන කෑම කඩයක් වගේ.",
        jobs: ["හැම shopper කෙනෙකුටම එතනම උත්තර දෙනවා", "අලුත් copy එකකට එක උදව්කාරයෙක් යවනවා"],
      },
      advanced: {
        summary:
          "එක revalidation එකක් යන ගමන් shoppers ගොඩකට stale දෙන shared cache එකක්, origin errors වලදී stale දෙන්නත් පුළුවන් (stale-if-error).",
        howItWorks:
          "Window එක ඇතුළේ requests වලට stale copy එක එතනම ලැබෙනවා, origin එකට යන්නේ එක request එකයි (Cloudflare ඒවා UPDATING කියලා, ඊට පස්සේ HIT කියලා සලකුණු කරනවා). stale-if-error ඇතුළේ 500–504 එකක් ආවොත්, error එක වෙනුවට පරණ copy එක දෙනවා.",
        responsibilities: [
          "Window එක ඇතුළේ stale දෙන්න",
          "හැම shopper කෙනෙකුටම එක පාරක් revalidate කරන්න",
          "stale-if-error ඇතුළේ origin errors වලදී stale දෙන්න",
        ],
        inputs: ["Shoppers ගොඩකගේ requests", "Shop server එකේ responses සහ errors"],
        outputs: ["Age එක්ක stale හරි fresh හරි copies", "Background revalidations"],
        technologies: [
          "Cloudflare",
          "Fastly",
          "Akamai",
          "Amazon CloudFront",
          "Reverse proxy එකක් විදිහට NGINX හරි Varnish හරි",
        ],
        examples: ["stale · shoppers 2ට එතනම", "stale-if-error · Age: 900"],
        advantages: ["Window එක ඇතුළේ කවුරුත් බලන් ඉන්නේ නැහැ", "කෙටි outages වලදී site එක දිගටම තියනවා"],
        limitations: [
          "s-maxage, must-revalidate හරි no-cache හරි stale දෙන එක නවත්තනවා",
          "Outage එකක් ඔයාගෙන් හංගන්න පුළුවන්",
        ],
      },
      talksTo: ["Browser cache", "Phone", "Shop server"],
    },
    server: {
      name: "Shop server",
      kind: "Origin server",
      beginner: {
        summary: "සමහර වෙලාවට හෙමින්, සමහර වෙලාවට වහලා තියෙන කඩේ.",
        analogy: "පුළුවන් වෙලාවට අලුත් කිරි ගෙනත් දෙන කිරි කඩේ වගේ.",
        jobs: [
          "Copy එකක් කොච්චර පරණ වෙන්න පුළුවන්ද කියනවා",
          "Checks වලට උත්තර දෙනවා, ගොඩක් වෙලාවට “තාම එහෙමමයි”",
        ],
      },
      advanced: {
        summary:
          "Origin එක: හැම resource එකකටම max-age, stale-while-revalidate සහ stale-if-error දානවා, revalidations වලට උත්තර දෙනවා (ගොඩක් වෙලාවට 304).",
        howItWorks:
          "හැම resource එකකම staleness budget එක (max-age සහ window එක) තෝරනවා, checkout සහ අනිත් writes cache නොකර තියනවා, වැඩක් කරද්දී හැමවෙලේම තමන්ගේම දැනට තියෙන data පාවිච්චි කරනවා.",
        responsibilities: [
          "හැම resource එකකටම staleness budget එකක් තෝරන්න",
          "Revalidations වලට උත්තර දෙන්න, පුළුවන් නම් 304 එකකින්",
          "Page එක පෙන්නපු මිලක් කවදාවත් විශ්වාස කරන්න එපා",
        ],
        inputs: ["Requests සහ revalidations"],
        outputs: ["Cache-Control සහ ETag එක්ක responses", "304 Not Modified", "වැටුණාම errors"],
        technologies: ["ඕනම web framework එකක් හරි host එකක් හරි"],
        examples: ["background එකේ refresh 1ක්", "45.00 අය කළා"],
        advantages: ["හැම resource එකක්ම කොච්චර stale වෙන්න පුළුවන්ද කියලා තීරණය කරනවා"],
        limitations: ["Requests අඩුවෙන් එන නිසා අලුත් data යවන්න අවස්ථා අඩුයි"],
      },
      talksTo: ["Browser cache", "CDN"],
    },
    phone: {
      name: "Phone",
      kind: "Client",
      beginner: {
        summary: "Phone එකකින් එන තවත් shopper කෙනෙක්.",
        analogy: "Kiosk එකේ එකම පෝලිමේ ඉන්න ඔයාගේ අල්ලපු ගෙදර කෙනා වගේ.",
        jobs: ["එකම product එක ඉල්ලනවා"],
      },
      advanced: {
        summary: "Laptop එකත් එක්ක CDN එකේ copy එක share කරන දෙවෙනි browser එකක්.",
        howItWorks:
          "ඒකේ requests CDN එකට යනවා, CDN එක shared copy එකෙන් උත්තර දෙනවා: fresh, window එක ඇතුළේ stale, නැත්නම් origin error එකකදී stale.",
        responsibilities: ["අනිත් ඕනම shopper කෙනෙක් වගේම pages load කරන්න"],
        inputs: ["CDN එකේ උත්තර"],
        outputs: ["CDN එකට requests"],
        technologies: ["Mobile browser එකක්"],
        examples: ["product එක පේනවා · error නැහැ", "800 ms බලන් හිටියා"],
        advantages: ["අනිත් shoppers ලගේ requests වලින් වාසි ගන්නවා"],
        limitations: ["CDN එකට දෙන්න පුළුවන් ඕනම දෙයක් ගන්නවා"],
      },
      talksTo: ["CDN"],
    },
  },
  // Short texts shown in the scene next to a component's name; `{count}` is replaced.
  badges: {
    "stale-70": "තත්පර 70කට පස්සේ · stale",
    "waited-304": "304 එකකට 800 ms බලන් හිටියා",
    "shown-at-once": "stale · එතනම පෙන්නුවා",
    "refreshed-v8": "refresh කළා · v8 ඊළඟ පාරට",
    "past-window": "විනාඩි 7 · window එක ඉවරයි",
    waited: "800 ms බලන් හිටියා",
    "first-visit": "හිස් · පළවෙනි visit එක",
    "stale-two": "stale · shoppers 2ට එතනම",
    "one-refresh": "background එකේ refresh 1ක්",
    "server-500": "500 · server error",
    "stale-if-error": "stale-if-error · Age: 900",
    "shown-not-error": "product එක පේනවා · error නැහැ",
    "cached-shown": "cache 39.00 · එතනම පෙන්නුවා",
    "re-rendered": "re-render කළා · 35.00",
    "answered-http": "HTTP cache එකෙන් උත්තර",
    "same-old": "refetch · තාම පරණ 39.00",
    "description-ok": "description · stale කමක් නැහැ",
    "price-checked": "මිල · check කළා · 304",
    expired: "EXPIRED · හැමෝම බලන් ඉන්නවා",
    "price-raised": "දැන් මිල 45.00",
    "page-39": "page එකේ 39.00",
    "charged-45": "45.00 අය කළා",
  },
  glossary: {
    stale: {
      term: "Stale",
      definition: "max-age එකට වඩා පරණ තියාගත්තු copy එකක්.",
    },
    revalidation: {
      term: "Revalidation",
      definition: "තියාගත්තු copy එක තාම අලුත්ම එකද කියලා server එකෙන් අහන එක; 304 කියන්නේ ඔව්.",
    },
    "stale-while-revalidate": {
      term: "stale-while-revalidate",
      definition:
        "Cache-Control directive එකක්: expire වුණාට පස්සේ තත්පර N කට, stale copy එක එතනම දීලා background එකේ refresh කරන්න.",
    },
    "background-revalidation": {
      term: "Background revalidation",
      definition: "කවුරුවත් බලන් ඉන්න නොකර යන, server එකත් එක්ක check එකක්.",
    },
    "staleness-budget": {
      term: "Staleness budget",
      definition:
        "කෙනෙක් දකිද්දී copy එකක් වෙන්න පුළුවන් උපරිම පරණ ගාණ: max-age සහ stale-while-revalidate එකතුව.",
    },
    age: {
      term: "Age",
      definition: "Shared caches දාන header එකක්: copy එක තත්පර කීයක් තියාගෙන හිටියද කියන එක.",
    },
    "stale-if-error": {
      term: "stale-if-error",
      definition:
        "Cache-Control directive එකක්: expire වුණාට පස්සේ තත්පර N කට, server එක fail වුණොත් stale copy එක දෙන්න.",
    },
    "data-library": {
      term: "Data library",
      definition:
        "Components වලට data fetch, cache සහ refresh කරන SWR හරි TanStack Query හරි වගේ front-end library එකක්.",
    },
    "stale-time": {
      term: "staleTime",
      definition:
        "Data කොච්චර කල් fresh ද කියන TanStack Query setting එක; default එක 0, ඒ නිසා එතනම stale.",
    },
    "refetch-on-focus": {
      term: "Refetch on focus",
      definition: "User tab එකට ආපහු ආවාම stale data ආයෙ fetch කරන එක.",
    },
    "cache-layers": {
      term: "Cache layers",
      definition:
        "එකිනෙකට උඩින් තියෙන caches, HTTP cache එකට උඩින් data library එකක memory cache එක වගේ.",
    },
  },
};
