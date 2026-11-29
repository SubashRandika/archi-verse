import type { LocaleText } from "../../types";
import { siSteps } from "./si-steps";

/** Rate Limiting module, Sinhala (technical terms in English). SERVER ONLY. */
export const si: LocaleText = {
  chapters: {
    "why-limit": "Limit එකක් ඕනේ ඇයි",
    counting: "ගණන් කරන හැටි",
    "in-practice": "ඇත්ත ලෝකයේදී",
  },
  scenarios: {
    "ignores-429": {
      title: "Client එක 429 ගණන් ගන්නේ නැහැ",
      summary:
        "App එක හැම 429 එකක්ම ආපු ගමන් ආයෙත් try කරනවා, ඒත් ඉක්මනට මුකුත් ලැබෙන්නේ නැහැ. ඊට පස්සේ කියපු විදිහට ඉන්නවා, එක request එකකින් වැඩේ ඉවරයි.",
    },
    "each-copy-alone": {
      title: "හැම copy එකක්ම තනියම ගණන් කරනවා",
      summary:
        "Shared store එකක් නැතුව, හැම gateway copy එකක්ම bot ට requests පහක් දෙනවා, ඒ නිසා දහයක් යනවා: limit එක copies ගාණෙන් වැඩි වෙනවා.",
    },
  },
  steps: siSteps,
  messages: {
    "get-products-shopper": "Shopper products page එකක් ඉල්ලනවා",
    "get-products-app": "Shopper app එක products page එකක් ඉල්ලනවා",
    "get-products-bot": "Scraper bot products page එකක් ඉල්ලනවා",
    "load-more": "App එක තව products load කරනවා",
    "products-ok": "Products page එකක්",
    "too-many-window": "429: මේ window එකේ limit එක ඉවරයි",
    "too-many": "429: token නැහැ, ආයෙත් try කරන්න පුළුවන් වෙලාවත් එක්ක",
    "take-token": "Gateway එක Counter store එකෙන් token එකක් ඉල්ලනවා",
    "token-ok": "Token එකක් ගත්තා: යන්න දෙනවා",
    "token-none": "Token ඉතුරු නැහැ: reject කරනවා",
  },
  components: {
    shopper: {
      name: "Shopper",
      kind: "Client",
      beginner: {
        summary: "කඩේ බඩු බලන කෙනෙක්, ඉඳලා හිටලා.",
        analogy: "ඉඳලා හිටලා slide එකේ වාරයක් ගන්න ළමයෙක් වගේ.",
        jobs: ["කෙනා scroll කරනකොට products page එකක් ඉල්ලනවා"],
      },
      advanced: {
        summary: "ඉඳලා හිටලා requests යවන browser session එකක්, ඕනෑම limit එකකට ගොඩක් පහළින්.",
        howItWorks:
          "එයාගේ API key එකත් එක්ක GET /products යවනවා. එයාට limit එක දැනෙන්නේවත් නැහැ, හොඳ limit එකක් සාමාන්‍ය user කෙනෙක්ට පේන්නේ එහෙමයි.",
        responsibilities: ["Catalogue එක බලන එක"],
        inputs: ["Products pages"],
        outputs: ["GET /products?page=…"],
        technologies: ["Web browser එකක්", "fetch"],
        examples: ["තත්පර කීපයකට එක request එකක්"],
        advantages: ["Limit එකෙන් බලපෑමක් නැහැ"],
        limitations: ["Limit එකක් නැති වුණාම හැමෝටම වගේ එයාටත් හෙමින් (step 1)"],
      },
      talksTo: ["API gateway"],
    },
    app: {
      name: "Shopper app",
      kind: "Client",
      beginner: {
        summary: "Phone එකේ තියෙන කඩේ app එක. එක screen එකක් එක පාර දේවල් කීපයක් ඉල්ලනවා.",
        analogy: "Tickets ඉතුරු කරලා එක දිගට slide කීප පාරක් යන ළමයෙක් වගේ.",
        jobs: ["Requests හතරක් එක්ක screen එකක් load කරනවා", "කිව්වොත් ඉන්නවා"],
      },
      advanced: {
        summary:
          "පොඩි bursts යවනවා (screen එකකට requests හතරයි), Retry-After අහනවා, ඉන්න ගමන් සන්සුන් notice එකක් පෙන්නනවා.",
        howItWorks:
          "හැම screen එකක්ම එයාගේ කොටස් එකට load කරනවා. Token bucket එකේ capacity එක ඒ burst එකට යන්න දෙනවා. 429 එකක් ආවොත් Retry-After කියවලා, පොඩි jitter එකකුත් එක්ක ඉඳලා, තව එක පාරක් try කරනවා.",
        responsibilities: [
          "තමන්ගේම bursts පොඩියට තියාගන්න එක",
          "Retry-After කියන තරම් ඉන්න එක",
          "ඉන්න ගමන් user ට සන්සුන්ව කියන එක",
        ],
        inputs: ["Products pages", "Retry-After එක්ක 429 උත්තර"],
        outputs: ["GET /products?page=…"],
        technologies: ["fetch", "TanStack Query", "Request queue එකක්"],
        examples: ["Busy, trying again in 2 s"],
        advantages: ["අඩුම requests ගාණකින් data ගන්නවා"],
        limitations: ["Screen එකක් එක පාර ගොඩක් ඉල්ලුවොත් තවමත් limit එකට වදින්න පුළුවන්"],
      },
      talksTo: ["API gateway"],
    },
    bot: {
      name: "Scraper bot",
      kind: "Client",
      beginner: {
        summary: "පුළුවන් තරම් ඉක්මනට හැමදේම අල්ලගන්න robot කෙනෙක්.",
        analogy: "ආයෙ ආයෙත් slide එකේ යන්න ඕනේ ලොකු ළමයා වගේ.",
        jobs: ["නවත්තන්නේ නැතුව page එකට පස්සේ page එක ඉල්ලනවා"],
      },
      advanced: {
        summary: "Catalogue එක copy කරන script එකක්: limit එක තියෙන්නේ මේ noisy neighbour නිසයි.",
        howItWorks:
          "Network එකට පුළුවන් තරම් ඉක්මනට pages ඉල්ලනවා, තත්පරයකට 20 ක් විතර, එයාගේම API key එකෙන්. Limit එකක් තිබුණාම තත්පර 10 කට requests 5 ක් ලැබෙනවා, ඉතුරු ඒවට 429.",
        responsibilities: ["හැම product page එකක්ම copy කරන එක"],
        inputs: ["Products pages", "429 උත්තර"],
        outputs: ["GET /products?page=…, තත්පරයකට ගොඩක් පාරවල්"],
        technologies: ["HTTP client එකක් තියෙන script එකක්"],
        examples: ["Limit එකක් නැත්නම් තත්පරයකට requests 400"],
        advantages: ["කඩේට කිසිම වාසියක් නැහැ: load එක විතරයි වැඩි කරන්නේ"],
        limitations: ["Limit එකෙන් එයාගේ කොටසට සීමා කරනවා"],
      },
      talksTo: ["API gateway", "Gateway copy"],
    },
    gateway: {
      name: "API gateway",
      kind: "Edge component",
      beginner: {
        summary: "Slide එක ළඟ ඉඳන් වාර ගණන් කරන ලොකු කෙනා.",
        analogy: "“එක්කෙනෙක්ට වාර පහයි, ඊට පස්සේ ඉන්න” කියන උදව්කාරයෙක් වගේ.",
        jobs: ["අහන්නේ කවුද කියලා හොයාගන්නවා", "එයාගේ requests ගණන් කරනවා", "වැඩි වුණාම “ඉන්න” කියනවා"],
      },
      advanced: {
        summary:
          "Caller ව හඳුනාගන්නවා, Rate limit station එකේදී limit එක check කරනවා, Retry-After එක්ක 429 දෙනවා, අවසර ලැබුණු requests Route station එකේදී යවනවා.",
        howItWorks:
          "හැම request එකකටම rate-limit key එකක් හදනවා (මෙතන API key එක), ඒ key එකට ගණන් කරනවා හරි token එකක් ගන්නවා හරි, ඊට පස්සේ request එක Products ට යවනවා, නැත්නම් තනියම 429 දෙනවා. මෙතනදී reject කරන එකට Products ට කිසිම වියදමක් නැහැ.",
        responsibilities: [
          "Caller ව හඳුනාගන්න එක",
          "Caller කෙනෙක්ට requests ගණන් කරන එක (fixed window හරි token bucket හරි)",
          "Retry-After එක්ක 429 දෙන එක",
          "අවසර ලැබුණු requests යවන එක",
        ],
        inputs: ["හැම caller කෙනෙක්ගෙන්ම requests"],
        outputs: ["Products ට අවසර ලැබුණු requests", "429 Too Many Requests"],
        technologies: ["Kong", "Envoy", "NGINX", "AWS API Gateway", "Cloudflare"],
        examples: ["key_bot_7f3a: 5 of 5 → 429"],
        advantages: [
          "පිටිපස්සේ තියෙන හැම service එකක්ම එක තැනකින් ආරක්ෂා කරනවා",
          "ලාභෙට, කලින්ම reject කරනවා",
        ],
        limitations: ["Copies ගොඩක් පුරා එක limit එකක් තියාගන්න shared store එකක් ඕනේ"],
      },
      talksTo: [
        "Shopper",
        "Shopper app",
        "Scraper bot",
        "Products",
        "Token bucket",
        "Counter store",
      ],
    },
    "gateway-b": {
      name: "Gateway copy",
      kind: "Edge component",
      beginner: {
        summary: "Slide එකේ අනිත් කෙළවරේ ඉඳන් ඒ වැඩේම කරන දෙවෙනි ලොකු කෙනා.",
        analogy: "ඒ “එක්කෙනෙක්ට එකයි” නීතියම check කරන දෙවෙනි cashier කෙනෙක් වගේ.",
        jobs: ["වාර ගණන් කරනවා", "පළවෙනි කෙනා එක්ක list එක share කරනවා"],
      },
      advanced: {
        summary:
          "Load balancer එක පිටිපස්සේ තියෙන gateway එකේ තව copy එකක්. පළවෙනි copy එක එක්ක counters share කරන්නම ඕනේ, නැත්නම් limit එක දෙගුණ වෙනවා.",
        howItWorks:
          "API gateway එකේ code එකමයි run කරන්නේ. Step 7 එකේ copies දෙකම Counter store එකේ තියෙන එකම bucket එකෙන් tokens ගන්නවා; scenario එකේ හැම copy එකක්ම තනියම ගණන් කරනවා.",
        responsibilities: ["API gateway එකේ වැඩම"],
        inputs: ["Load balancer එක එවන requests"],
        outputs: ["Products ට අවසර ලැබුණු requests", "429 Too Many Requests"],
        technologies: ["Kong", "Envoy", "NGINX"],
        examples: ["Copies දෙකයි, share කරන එක bucket එකයි"],
        advantages: ["වැඩි capacity, single point of failure එකක් නැහැ"],
        limitations: ["තමන්ගේම memory එකේ ගණන් කළොත් limit එක ගුණ වෙනවා"],
      },
      talksTo: ["Scraper bot", "Products", "Counter store"],
    },
    bucket: {
      name: "Token bucket",
      kind: "Rate-limit state",
      beginner: {
        summary: "Tickets පහක් දාන්න පුළුවන්, හෙමින් හෙමින් ආයෙත් පිරෙන භාජනයක්.",
        analogy: "Slide tickets භාජනයක් වගේ: එක slide එකකට එක ticket එකයි.",
        jobs: ["Tickets පහක් වෙනකම් තියාගන්නවා", "තත්පර දෙකකට සැරයක් අලුත් ticket එකක් ලැබෙනවා"],
      },
      advanced: {
        summary:
          "එක caller කෙනෙක්ගේ allowance එක: token ගාණක් සහ අන්තිමට update කරපු වෙලාව. Capacity 5, තත්පර 2 කට එක token එකක් ආපහු.",
        howItWorks:
          "හැම request එකකදීම limiter එක අන්තිම update එකට පස්සේ ලැබුණු tokens එකතු කරනවා (5 ට වඩා කවදාවත් නැහැ), තියෙනවා නම් එකක් ගන්නවා. Token නැත්නම් 429. පිටිපස්සේ කිසිම දෙයක් tick වෙන්නේ නැහැ.",
        responsibilities: ["Capacity එක වෙනකම් bursts වලට ඉඩ දෙන එක", "දිගුකාලීන rate එක සීමා කරන එක"],
        inputs: ["හැම request එකකටම “token එකක් ගන්න”"],
        outputs: ["යන්න දෙනවා, නැත්නම් ඊළඟ token එකට තියෙන වෙලාවත් එක්ක 429"],
        technologies: ["Gateway එකේ memory එකේ", "Redis එකේ hash එකක්"],
        examples: ["app: tokens × 1", "bot: empty"],
        advantages: ["සාමාන්‍ය bursts වලට යන්න දෙනවා", "Caller කෙනෙක්ට අංක දෙකයි"],
        limitations: ["API එකට අනුව capacity සහ rate tune කරන්න ඕනේ"],
      },
      talksTo: ["API gateway", "Counter store"],
    },
    "counter-store": {
      name: "Counter store",
      kind: "Shared store",
      beginner: {
        summary: "ලොකු දෙන්නම ලියන board එකේ තියෙන share කරන list එක.",
        analogy: "Cashiers දෙන්නම ලියන, දොර ළඟ තියෙන එකම notebook එක වගේ.",
        jobs: ["හැම caller කෙනෙක්ටම එක ගාණක් තියාගන්නවා", "එක පාරකට ලියන්න දෙන්නේ එක්කෙනෙක්ට විතරයි"],
      },
      advanced: {
        summary:
          "හැම gateway copy එකකටම counters සහ buckets තියාගන්න in-memory store එකක් (Redis වගේ), atomic විදිහට update කරනවා.",
        howItWorks:
          "හැම gateway copy එකක්ම request එකකට එක Lua script එකක් run කරනවා, ඒකෙන් refill, check සහ take එක පාරටම කරනවා, ඒ නිසා copies දෙකකට අන්තිම token එක දෙපාරක් ගන්න බැහැ. Caller කෙනෙක් නිහඬ වුණාම keys expire වෙනවා.",
        responsibilities: [
          "හැම copy එකකටම caller කෙනෙක්ට එක bucket එකක් තියාගන්න එක",
          "ඒක atomic විදිහට update කරන එක",
          "වැඩ නැති callers ව අමතක කරන එක",
        ],
        inputs: ["හැම gateway copy එකකින්ම “token එකක් ගන්න”"],
        outputs: ["1 (යන්න දෙනවා) හරි 0 (reject)"],
        technologies: ["Redis", "Memcached", "Rate-limit service එකක්"],
        examples: ["rl:key_bot_7f3a → tokens 3"],
        advantages: ["Copies කීයක් තිබුණත් එක limit එකයි"],
        limitations: [
          "Request එකකට අමතර round trip එකක්",
          "ඒක down වුණාම මොකද කරන්නේ කියලා gateways තීරණය කරන්න ඕනේ",
        ],
      },
      talksTo: ["API gateway", "Gateway copy"],
    },
    products: {
      name: "Products",
      kind: "Backend service",
      beginner: {
        summary: "හැමෝටම වාරයක් ඕනේ slide එක.",
        analogy: "Playground එකේ තියෙන එකම slide එක වගේ.",
        jobs: ["Products pages වලින් උත්තර දෙනවා"],
      },
      advanced: {
        summary:
          "Limit එකෙන් ආරක්ෂා කරන backend service එක. තත්පරයකට requests 200 ක් විතර පහසුවෙන් බලාගන්නවා.",
        howItWorks:
          "එයාගේ database එකෙන් products කියවලා උත්තර දෙනවා. Capacity එකට වඩා ආවොත්, හැම උත්තරයක්ම හෙමින් වෙනවා, හැම caller කෙනෙක්ටම.",
        responsibilities: ["Product pages දෙන එක"],
        inputs: ["අවසර ලැබුණු requests"],
        outputs: ["Products pages"],
        technologies: ["ඕනෑම web framework එකක්", "Database එකක්"],
        examples: ["GET /products?page=3 → 200"],
        advantages: ["Gateway එක reject කරන requests කවදාවත් දකින්නේ නැහැ"],
        limitations: ["Capacity එක ස්ථාවරයි"],
      },
      talksTo: ["API gateway", "Gateway copy"],
    },
  },
  // Short texts shown in the scene next to a component's name; `{count}` is replaced.
  badges: {
    flooded: "400 req/s · හෙමින්",
    "slow-answer": "හෙමින් · 2.4 s",
    steady: "සන්සුන්",
    "fast-answer": "200 OK · 90 ms",
    "bot-count": "bot: 5 න් {count}",
    rejected: "429 × {count}",
    "window-count": "මේ window එකේ bot: 5 න් {count}",
    "new-window": "අලුත් window · bot: 5 න් {count}",
    "last-second": "අන්තිම තත්පරේ · bot 5 න් {count}",
    "in-a-second": "තත්පරයකින් විතර {count}",
    "twice-the-limit": "1 s න් 10 · limit එක 2×",
    "app-tokens": "app: tokens × {count}",
    "app-empty": "app: හිස්",
    "bot-tokens": "bot: tokens × {count}",
    "bot-empty": "bot: හිස්",
    "retry-in": "429 · Retry-After: 2",
    shared: "එක bucket · copies දෙකටම",
    "bot-requests": "bot ගෙන් × {count}",
    notice: "Busy, තත්පර 2 කින් ආයෙත්",
    loaded: "200 OK · load වුණා",
    "wasted-checks": "නිකම් checks × {count}",
    "loaded-after": "429 × {count} ට පස්සේ load වුණා",
    allowed: "යන්න දුන්නා × {count}",
  },
  glossary: {
    capacity: {
      term: "Capacity",
      definition:
        "Service එකක් හෙමින් වෙන්න කලින් එක පාර කරන්න පුළුවන් වැඩ ප්‍රමාණය: threads, connections, CPU.",
    },
    "noisy-neighbour": {
      term: "Noisy neighbour",
      definition: "එක caller කෙනෙක් share කරන service එකක් ගොඩක් පාවිච්චි කරන නිසා අනිත් හැමෝම හෙමින් වෙන එක.",
    },
    "rate-limit": {
      term: "Rate limit",
      definition: "Caller කෙනෙක්ට යම් කාලයක් ඇතුළත කරන්න පුළුවන් requests ගාණට තියෙන සීමාව.",
    },
    "rate-limit-key": {
      term: "Rate-limit key",
      definition:
        "Limiter එක ගණන් කරන්නේ මොකෙන්ද කියන එක: API key එකක්, user ID එකක්, IP address එකක්, නැත්නම් ඒවා එකතු කරලා.",
    },
    "too-many-requests": {
      term: "429 Too Many Requests",
      definition: "“මේ caller ගොඩක් requests යැව්වා” කියන HTTP status එක; පස්සේ ආයෙත් try කරන්න.",
    },
    "fixed-window": {
      term: "Fixed window",
      definition:
        "ස්ථාවර කාල කොටස් වලට (උදාහරණයක් විදිහට තත්පර 10) caller කෙනෙක්ගේ requests ගණන් කරන එක; අලුත් කොටසක් පටන් ගත්තාම ගාණ ආයෙත් බිංදුවෙන් පටන් ගන්නවා.",
    },
    counter: {
      term: "Counter",
      definition: "හැම request එකකටම වැඩි වෙන, caller කෙනෙක්ට (සහ window එකකට) එක අංකයක්.",
    },
    "window-boundary-burst": {
      term: "Window boundary burst",
      definition:
        "එක window එකක අගදී මුළු limit එකම, ඊළඟ එකේ මුලදී ආයෙත් මුළු limit එකම: මොහොතකින් limit එක දෙගුණයක්.",
    },
    "sliding-window-log": {
      term: "Sliding window log",
      definition:
        "හැම request එකකම වෙලාව තියාගෙන අන්තිම window දිගට ඇතුළත ඒවා ගණන් කරන එක. නිවැරදියි, ඒත් request එකකට එක entry එකක් තියාගන්නවා.",
    },
    "sliding-window-counter": {
      term: "Sliding window counter",
      definition:
        "දැන් සහ කලින් windows වල ගාණෙන් අන්තිම window එකේ ගාණ estimate කරන එක, කලින් එකට තවමත් overlap වෙන ප්‍රමාණයට බර දීලා.",
    },
    "token-bucket": {
      term: "Token bucket",
      definition:
        "Caller කෙනෙක්ට tokens bucket එකක්: හැම request එකක්ම එකක් ගන්නවා, tokens ස්ථාවර වේගයකින් ආපහු එනවා, bucket එකේ තියාගන්න පුළුවන් සීමිත ගාණක් විතරයි.",
    },
    "burst-capacity": {
      term: "Burst capacity",
      definition: "Token bucket එකක් එක පාර යන්න දෙන requests ගාණ: ඒකේ ප්‍රමාණය.",
    },
    "refill-rate": {
      term: "Refill rate",
      definition: "Tokens ආපහු එන වේගය: caller කෙනෙක්ට දිගටම පවත්වාගන්න පුළුවන් rate එක.",
    },
    "leaky-bucket": {
      term: "Leaky bucket",
      definition:
        "Requests queue එකකට වැටිලා ස්ථාවර වේගයකින් යනවා, bucket එකක හිලකින් වතුර යනවා වගේ; bursts වලට ඉඩ දෙනවා වෙනුවට traffic සමතලා කරනවා.",
    },
    "retry-after": {
      term: "Retry-After",
      definition: "කොච්චර වෙලා ඉන්න ඕනෙද කියන response header එක (තත්පර, නැත්නම් HTTP date එකක්).",
    },
    "ratelimit-headers": {
      term: "RateLimit headers",
      definition:
        "Client එකට එයාගේ limit එකයි ඉතුරු ප්‍රමාණයයි කියන response headers, ඒ නිසා limit එකට වදින්න කලින් වේගය අඩු කරන්න පුළුවන්.",
    },
    "problem-details": {
      term: "Problem details",
      definition:
        "HTTP errors වලට standard JSON හැඩයක් (application/problem+json): title එකක්, status එක, මිනිහෙක්ට කියවන්න පුළුවන් detail එකක්.",
    },
    "shared-counter-store": {
      term: "Shared counter store",
      definition:
        "හැම gateway copy එකක්ම counters තියාගන්න එක store එකක් (ගොඩක් වෙලාවට Redis), ඒ නිසා limit එක හැම copy එකක් පුරාම පවතිනවා.",
    },
    "atomic-update": {
      term: "Atomic update",
      definition: "එක පියවරක් විදිහට වෙන කියවීමක් සහ වෙනස් කිරීමක්, ඒ නිසා මැද්දෙන් වෙන කිසිම දෙයක් වෙන්න බැහැ.",
    },
    "fail-open": {
      term: "Fail open",
      definition: "Limiter එකේ store එක down වුණාම, හැම request එකකටම යන්න දෙන එක.",
    },
    "fail-closed": {
      term: "Fail closed",
      definition: "Limiter එකේ store එක down වුණාම, හැම request එකක්ම reject කරන එක.",
    },
    "client-side-throttling": {
      term: "Client-side throttling",
      definition:
        "Client එක තමන්ගේම requests සීමා කරන එක: batching, caching, debouncing, එක පාර run වෙන ගාණ සීමා කරන එක.",
    },
    jitter: {
      term: "Jitter",
      definition: "පොඩි random අමතර ඉන්න වෙලාවක්, ඒ නිසා clients ගොඩක් එකම මොහොතේ ආපහු එන්නේ නැහැ.",
    },
  },
};
