import type { ComponentDoc, LocaleText } from "../../types";
import { siSteps } from "./si-steps";

/** Request Deduplication module, Sinhala (technical terms in English). SERVER ONLY. */

/** The three page components have the same job and differ only in what they show. */
const widget = (name: string, shows: string, extra: string): ComponentDoc => ({
  name,
  kind: "UI component",
  beginner: {
    summary: `කඩේ page එකේ ${shows} පෙන්නන කොටසක්. ඒකට ඔයා කවුද කියලා දැනගන්න ඕනේ.`,
    analogy: "“රෑට කන්නේ මොනවද?” කියලා අහන ළමයෙක් වගේ: ඒකට ඕනේ උත්තරේ, උයන්න නෙවෙයි.",
    jobs: [`${shows} පෙන්නනවා`, "/me ගැන Query cache එකෙන් අහනවා", "උත්තරේ එනකම් ඉඳලා, ඒක පෙන්නනවා"],
  },
  advanced: {
    summary: `${shows} පෙන්නන, තනියම වැඩ කරන React component එකක්. තමන්ම fetch කරනවා වෙනුවට useMe() එකෙන් තමන්ට ඕනේ data කියනවා.`,
    howItWorks: `ඒක useMe() call කරනවා, ඒකෙන් Query cache එකේ ['me', locale] query එක observe කරනවා. Data fresh නම් එකපාරටම render වෙනවා; නැත්නම් shared request එක ඉවර වෙනකම් loading state එකක් පෙන්නනවා. ${extra}`,
    responsibilities: [
      "තමන්ට ඕනේ data එක (query key එකක්) කියනවා",
      "Loading, error සහ data states render කරනවා",
      "Unmount වෙද්දී query එක observe කරන එක නවත්වනවා",
    ],
    inputs: ["Query එකේ data, status සහ error"],
    outputs: ["useMe() calls (query එකේ observer කෙනෙක්)"],
    technologies: ["React", "TanStack Query's useQuery", "SWR's useSWR"],
    examples: ["const { data: me } = useMe();"],
    advantages: [
      "තනියම වැඩ කරනවා: parent කෙනෙක්ගෙන් props එන්න ඕනේ නැහැ",
      "Data fetch කරන විදිහ වෙනස් නොකර ගෙනියන්නත්, ආයෙත් පාවිච්චි කරන්නත් පුළුවන්",
    ],
    limitations: [
      "Shared data layer එකක් නැත්නම්, හැම copy එකක්ම තමන්ගේම request එකක් යවනවා",
      "උත්තරේ වෙනස් කරන හැම දෙයක්ම එකේ key එකේ තියෙන්න ඕනේ",
    ],
  },
  talksTo: ["Query cache"],
});

const shopper = (name: string): ComponentDoc => ({
  name,
  kind: "Client",
  beginner: {
    summary: "Sale එකේ තමන්ගේම phone එකෙන් බඩු ගන්න තවත් කෙනෙක්.",
    analogy: "කඩේ දොර ඇරපු ගමන් එකම රාක්කෙට දුවන සීය දෙනාගෙන් කෙනෙක් වගේ.",
    jobs: ["හැමෝම එක්කම එකම වෙලාවේ product 42 open කරනවා"],
  },
  advanced: {
    summary:
      "වෙනම browser එකක්, ඒ නිසා browser deduplication එකට එයාගේ requests වෙන කාගෙවත් ඒවා එක්ක එකතු කරන්න බැහැ. අනිත් shopper එක්ක එකතු වෙලා එයා සීය දෙනාගේ සෙනඟ නියෝජනය කරනවා.",
    howItWorks:
      "එයාගේම Query cache එක requests share කරන්නේ මේ phone එක ඇතුළේ විතරයි. API එකට පේන්නේ හැම shopper කෙනෙක්ගෙන්ම එක GET /products/42 එකක්, ඒ නිසා ඒවා එකතු කරන්න පුළුවන් එකම තැන server එක.",
    responsibilities: ["Product 42 ඉල්ලනවා"],
    inputs: ["Product එකේ උත්තරේ, නැත්නම් error එකක්"],
    outputs: ["GET /products/42"],
    technologies: ["Mobile browser එකක්"],
    examples: ["12:00:00.005 ට GET /products/42"],
    advantages: ["Server එක coalesce කරනකොට ඉක්මනට උත්තරේ ලැබෙනවා"],
    limitations: ["දැනටමත් යන request එකකට එකතු වුණොත් ටිකක් වැඩිපුර ඉන්න වෙනවා"],
  },
  talksTo: ["API"],
});

export const si: LocaleText = {
  chapters: {
    "many-times": "එකම request එක, ගොඩක් පාරවල්",
    browser: "Browser එකේදී එකතු කරනවා",
    server: "Server එකේදී එකතු කරනවා",
  },
  scenarios: {
    "shared-fails": {
      title: "Shared request එක fail වෙනවා",
      summary:
        "Share කරපු එකම request එකට 503 එකක් එනවා, ඒ නිසා components තුනේම error එක පේනවා. ඊට පස්සේ එක retry එකකින් තුනටම හරි යනවා.",
    },
    "broad-key": {
      title: "ඕනෑවට වඩා පළල key එකක්",
      summary:
        "Key එකේ භාෂාව නැහැ, ඒ නිසා සිංහල page එකට ඉංග්‍රීසි උත්තරේ එනවා. ඊට පස්සේ විසඳුම: භාෂාවත් key එකට දානවා.",
    },
  },
  steps: siSteps,
  messages: {
    "get-me": "Component එකක් sign in වෙලා ඉන්න shopper ගේ data ඉල්ලනවා",
    "select-me": "API එක shopper වයි cart එකයි කියවනවා",
    "me-row": "Shopper ගේ row එක",
    "me-ok": "Shopper ගේ data, ඉංග්‍රීසියෙන්",
    "cache-hit": "Query cache එකේ fresh: request එකක් නැහැ",
    "add-to-cart": "Cart badge එක tea kettle එකක් එකතු කරනවා",
    "insert-cart-item": "API එක item එක cart එකට දානවා",
    "cart-item-row": "Item එක එකතු වුණා",
    "item-added": "Item එක එකතු කළා",
    unavailable: "503: API එක දැන් වැඩ නැහැ",
    "get-me-si": "Cart badge එක ආයෙත් අහනවා, සිංහලෙන්",
    "select-me-si": "API එක සිංහල නම් එක්ක cart එක කියවනවා",
    "me-row-si": "Shopper ගේ row එක, සිංහල නම් එක්ක",
    "me-ok-si": "Shopper ගේ data, සිංහලෙන්",
    "get-product": "Shopper කෙනෙක් product 42 open කරනවා",
    "cache-get": "API එක Product cache එකේ බලනවා: miss එකක්",
    "select-product": "API එක product 42 කියවනවා",
    "product-row": "Product 42 ගේ row එක",
    "cache-set": "API එක product 42 තත්පර 60කට තියාගන්නවා",
    "product-ok": "Product 42",
    "db-timeout": "Share කරපු query එක time out වෙනවා",
    "product-unavailable": "503: හැමෝටම error එක එනවා",
  },
  components: {
    header: widget(
      "Header",
      "shopper ගේ නම",
      "Account page එකේ ඒක උඩින්ම render වෙන නිසා, සාමාන්‍යයෙන් මුලින්ම අහන්නේ ඒක.",
    ),
    "cart-badge": widget(
      "Cart badge",
      "cart එකේ items කීයක් තියෙනවද, dropdown එකක ඒවගේ නම් එක්ක,",
      "ඒක mutation එකකින් (POST /cart/items) items එකතු කරනවත් එක්ක, ඒ request එක කවදාවත් share වෙන්නේ නැහැ.",
    ),
    "account-menu": widget(
      "Account menu",
      "avatar එකයි loyalty points ටිකයි",
      "ඒක වැහිලා ආයෙත් ඇරෙනවා, ඒකෙන් observer කෙනෙක් අයින් වෙලා ආපහු ආවම මොකද වෙන්නේ කියලා පේනවා.",
    ),
    "query-cache": {
      name: "Query cache",
      kind: "In-browser data layer",
      beginner: {
        summary:
          "කුස්සියේ දොරේ ඉන්න උදව්කාරයා. එකම දේ ඕනේ හැමෝටම වෙනුවෙන් එයා එක පාරයි අහන්නේ, උත්තරේ ටික වෙලාවකට මතක තියාගන්නවා.",
        analogy: "Pizza shop එකට එක කෙනෙක් call කරලා, pizza එක එන වෙලාව මුළු ගෙදරටම කියනවා වගේ.",
        jobs: [
          "Page එකේ කොටස් ගොඩක් එකම දේ අහනකොට එක request එකයි යවන්නේ",
          "බලාගෙන හිටපු හැමෝටම උත්තරේ දෙනවා",
          "උත්තරේ ටික වෙලාවක් තියාගන්නවා, ඒ නිසා පස්සේ අහන අයට request එකක් ඕනේ නැහැ",
        ],
      },
      advanced: {
        summary:
          "Client එකේ data layer එක: key එකෙන් in-flight requests (shared promises) තියාගන්න map එකක්, සහ fresh ද නැද්ද කියලා දන්න උත්තර cache එකක්.",
        howItWorks:
          "හැම query එකකටම key එකක් තියෙනවා. මුලින්ම call කරන කෙනා queryFn එක පටන් අරන් ඒකේ promise එක තියාගන්නවා; එකම key එකෙන් පස්සේ එන අයට ඒ promise එකම ලැබෙනවා. ඒක ඉවර වුණාම හැම observer කෙනෙක්ම re-render වෙනවා. උත්තරේ staleTime එක යනකම් fresh; ඊට පස්සේ ඊළඟට අහන කෙනා අලුත් request එකක් පටන් ගන්නවා. Retries key එකකට එක පාරයි, observers කවුරුත් නැති වුණාම request එක cancel වෙනවා.",
        responsibilities: [
          "Key එකකට එක in-flight request එකක් share කරනවා",
          "උත්තර තියාගෙන, ඒවා stale වෙන්නේ කවද්ද කියලා දන්නවා",
          "Retry කරන්නේ key එකකට, component එකකට නෙවෙයි",
          "කවුරුත් බලාගෙන නැති වුණාම request එක cancel කරනවා",
          "Mutations කවදාවත් share කරන්නේ නැහැ",
        ],
        inputs: ["Components වලින් එන useQuery calls (key එකක් සහ queryFn එකක්)"],
        outputs: [
          "එක වෙලාවකට key එකකට එක request එකක්",
          "හැම observer කෙනෙක්ටම data, error සහ status",
        ],
        technologies: ["TanStack Query (QueryClient)", "SWR", "Apollo Client", "RTK Query"],
        examples: ["queryKey: ['me', 'en']  ·  1 in flight  ·  observers 3"],
        advantages: [
          "Duplicate requests යවන්නේ නැතුව components වලට තනියම වැඩ කරන්න පුළුවන්",
          "Page එක පුරාම loading සහ error states එක වගේ",
        ],
        limitations: [
          "වැඩ කරන්නේ එක browser tab එකක් ඇතුළේ විතරයි",
          "ඕනෑවට වඩා පළල key එකක් වැරදි උත්තරේ share කරනවා",
          "Cache කරපු උත්තර පරණ වෙන්න පුළුවන් (stale time බලන්න)",
        ],
      },
      talksTo: ["Header", "Cart badge", "Account menu", "API"],
    },
    api: {
      name: "API",
      kind: "Backend service",
      beginner: {
        summary: "කුස්සියේ ඉස්සරහ counter එක: ප්‍රශ්න අරගෙන උත්තර හොයලා දෙනවා.",
        analogy: "ගොඩක් අය එකම දේ ඉල්ලනකොට, store room එකට එක පාරක් ගිහින් ගේන shop assistant කෙනෙක් වගේ.",
        jobs: [
          "/me සහ /products/42 ට උත්තර දෙනවා",
          "මුලින්ම Product cache එකේ බලනවා",
          "ගොඩක් අය එකම product එක ඉල්ලනකොට, database එකෙන් අහන්නේ එක පාරයි",
        ],
      },
      advanced: {
        summary:
          "/me සහ /products/42 දෙනවා. තුන්වෙනි පරිච්ඡේදයේදී එකම key එකට එකම වෙලාවේ එන cache misses ඒක coalesce කරනවා, ඒ නිසා database එකට යන්නේ එක load එකයි.",
        howItWorks:
          "Product එකකට ඒක Product cache එක කියවනවා. Miss එකක් වුණොත්, product:42 key එකෙන් singleflight group එකක් call කරනවා: මුලින්ම එන කෙනා load එක run කරලා cache එක පුරවනවා, අනිත් අය ඒ result එක එනකම් ඉන්නවා. Load එක run වෙන්නේ තමන්ගේම context එකකින්, ඒ නිසා එක caller කෙනෙක් disconnect වුණාට හැමෝටම ඒක cancel වෙන්නේ නැහැ.",
        responsibilities: [
          "පුළුවන් හැම වෙලාවකම cache එකෙන් reads දෙනවා",
          "Key එකකට එකම වෙලාවේ එන misses coalesce කරනවා",
          "බලාගෙන ඉන්න හැම caller කෙනෙක්ටම එකම result එක, නැත්නම් එකම error එක දෙනවා",
        ],
        inputs: ["GET /me", "GET /products/42", "POST /cart/items"],
        outputs: ["උත්තර", "එක වෙලාවකට key එකකට එක database query එකක්"],
        technologies: ["Go singleflight", "Node.js promise maps", "Nginx proxy_cache_lock"],
        examples: ['group.Do("product:42", load)  →  query 1යි, උත්තර 100යි'],
        advantages: ["Stampedes වලින් database එක බේරගන්නවා", "හරිම කාර්යබහුල වෙලාවේ load එක අඩුයි"],
        limitations: [
          "Coalescing වැඩ කරන්නේ එක process එකක් ඇතුළේ; servers ගොඩක් නම් හැම එකක්ම එක query එක ගානේ යවනවා",
          "බලාගෙන ඉන්න අයට failures ත් share වෙනවා",
        ],
      },
      talksTo: ["Query cache", "Shopper B", "Shopper C", "Product cache", "Products DB"],
    },
    "product-cache": {
      name: "Product cache",
      kind: "Server-side cache",
      beginner: {
        summary: "උත්තර ටික වෙලාවකට ලියලා තියන board එක, ඒ නිසා කෝකියාගෙන් අහන්න ඕනේ නැහැ.",
        analogy: "කඩේ දොරේ තියෙන sign එකක් වගේ: ඒක මකනකම් හැමෝම අහනවා වෙනුවට ඒක කියවනවා.",
        jobs: ["Product 42 තත්පර 60කට තියාගන්නවා", "Database එක නැතුව API එකට උත්තර දෙන්න ඉඩ දෙනවා"],
      },
      advanced: {
        summary:
          "Product 42 තත්පර 60කට තියාගන්න shared server-side cache එකක් (උදාහරණයක් විදිහට Redis). ජනප්‍රිය entry එකක් expire වුණාම stampede එකක් එන්න පුළුවන්.",
        howItWorks:
          "API එක product:42 කියවනවා; hit එකක් නම් එකපාරටම උත්තර දෙනවා. Entries ඒවගේ TTL එකෙන් පස්සේ (EX 60) expire වෙනවා. Miss එකකින් පස්සේ API එක product එක load කරලා SET … EX 60 එකෙන් ආපහු ලියනවා.",
        responsibilities: ["ජනප්‍රිය data ඉක්මනට දෙනවා", "TTL එකෙන් පස්සේ entries expire කරනවා"],
        inputs: ["API එකෙන් GET සහ SET"],
        outputs: ["Cache කරපු products, නැත්නම් miss එකක්"],
        technologies: ["Redis", "Memcached", "Valkey"],
        examples: ["SET product:42 '{…}' EX 60"],
        advantages: ["ගොඩක් reads කවදාවත් database එකට යන්නේ නැහැ"],
        limitations: [
          "ජනප්‍රිය entry එකක් expire වුණාම හැම request එකක්ම එකපාරටම miss වෙනවා",
          "Stampedes නවත්වන්න කලින් refresh කරන්න හරි coalesce කරන්න හරි ඕනේ",
        ],
      },
      talksTo: ["API"],
    },
    "products-db": {
      name: "Products DB",
      kind: "Database",
      beginner: {
        summary: "කෝකියා: ඇත්තටම උත්තර දන්නේ එයා, ඒත් හැම ප්‍රශ්නෙකටම වෙලාව යනවා.",
        analogy: "කවුරුහරි ප්‍රශ්නයක් අහන හැම පාරම උයන එක නවත්වන්න වෙන කෝකියෙක් වගේ.",
        jobs: ["Shoppers, carts සහ products තියාගන්නවා", "Queries වලට උත්තර දෙනවා, ගොඩක් ආවොත් හෙමින්"],
      },
      advanced: {
        summary:
          "ඇත්ත තියෙන තැන, සහ වියදම් වැඩිම කොටස: ඒකට එන හැම query එකක්ම වෙලාවයි connection එකකුයි වැය කරනවා.",
        howItWorks:
          "ඒකට තියෙන්නේ සීමිත connections pool එකක්. එකට එන එකම වගේ queries ඒවා වෙනුවෙන් තරග කරනවා, ඒ නිසා හැම එකක්ම හෙමින් යනවා, හෙමින් එන උත්තර නිසා තවත් cache misses වෙනවා.",
        responsibilities: ["Users, carts, products සහ පරිවර්තනය කරපු නම් තියාගන්නවා"],
        inputs: ["API එකෙන් SQL queries"],
        outputs: ["Rows"],
        technologies: ["PostgreSQL", "MySQL"],
        examples: ["SELECT id, name, price, stock FROM products WHERE id = 42;"],
        advantages: ["හැම වෙලාවෙම හරි"],
        limitations: ["එකම වගේ queries ගොඩක් එකපාර ආවොත් හෙමින් යනවා", "Connections ගාණ සීමිතයි"],
      },
      talksTo: ["API"],
    },
    "shopper-b": shopper("Shopper B"),
    "shopper-c": shopper("Shopper C"),
  },
  // Short texts shown in the scene next to a component's name; `{count}` is replaced.
  badges: {
    "dedup-off": "dedup off",
    requests: "requests {count}",
    queries: "queries {count}",
    "dev-requests": "requests {count} · development",
    "effect-twice": "effect එක දෙපාරක්",
    "got-it": "ලැබුණා",
    waiting: "බලාගෙන",
    "in-flight": "key ['me'] · 1 in flight",
    "in-flight-waiting": "1 in flight · {count} බලාගෙන",
    "one-request": "request 1",
    "one-query": "query 1",
    "one-request-answers": "request 1 · උත්තර {count}",
    unavailable: "503",
    error: "error",
    closed: "වැහුවා",
    "cache-hit": "fresh · request නැහැ",
    fresh: "key ['me'] · තත්පර 30ක් fresh",
    "plus-10": "+10 s · ආයෙත් ඇරියා",
    "plus-40": "+40 s · ආයෙත් ඇරියා",
    stale: "stale · request 1",
    "double-tap": "දෙපාරක් tap කළා",
    "post-not-shared": "POST · share කරන්නේ නැහැ",
    "items-added": "items {count}ක් එකතු වුණා",
    "items-in-cart": "cart එකේ {count}",
    "full-key": "key ['me', 'en']",
    expired: "product 42 · expire වෙලා",
    "slow-queries": "queries {count} · හෙමින්",
    loading: "product 42 load කරනවා",
    "waiting-many": "query 1 · {count} බලාගෙන",
    filled: "product 42 · පිරෙව්වා",
    "one-query-answers": "query 1 · උත්තර {count}",
    "query-failed": "query එක fail වුණා",
    "failure-errors": "failure 1 · errors {count}",
    "retry-once": "retry 1 · තත්පර 1කට පස්සේ",
    "requests-answers": "requests {count} · උත්තර 3",
    "without-sharing": "share නොකළා නම්: requests 6",
    "key-me": "key ['me']",
    "key-me-locale": "key ['me', locale]",
    "switched-si": "page → සිංහල",
    "shared-wrong": "key ['me'] · share කළා",
    "english-names": "ඉංග්‍රීසි නම්",
    "two-keys": "['me','en'] · ['me','si']",
    "sinhala-names": "සිංහල නම්",
  },
  glossary: {
    "duplicate-request": {
      term: "Duplicate request",
      definition:
        "එකම උත්තරේට එකම request එක එක පාරකට වඩා යවන එක, උදාහරණයක් විදිහට /me තමන්ම fetch කරන components තුනකින්.",
    },
    "network-panel": {
      term: "Network panel",
      definition:
        "හැම request එකක්ම, ඒක යවපු code එක (initiator) සහ ඒකට ගිය වෙලාවත් එක්ක පෙන්නන browser DevTools tab එක.",
    },
    "strict-mode": {
      term: "StrictMode",
      definition:
        "හැම component එකක්ම mount කරලා, unmount කරලා, ආයෙත් mount කරන React development mode එකක්, ඒ නිසා හැම effect එකක්ම දෙපාරක් run වෙනවා. Clean up නොකරන effects හොයාගන්න ඒක උදව් වෙනවා; production එකට බලපාන්නේ නැහැ.",
    },
    "colocated-fetching": {
      term: "Co-located data fetching",
      definition: "Parent කෙනෙක්ගෙන් ගන්නවා වෙනුවට, හැම component එකක්ම තමන්ට ඕනේ data තමන්ම fetch කරනවා.",
    },
    "request-deduplication": {
      term: "Request deduplication",
      definition:
        "එකම වෙලාවේ යන එකම වගේ requests එකකට එකතු කරලා, ඒකේ උත්තරේ හැම caller කෙනෙක්ටම දෙන එක.",
    },
    "in-flight-request": {
      term: "In-flight request",
      definition: "යවලා තියෙන, තවම උත්තරයක් ආවේ නැති request එකක්.",
    },
    "query-key": {
      term: "Query key",
      definition:
        "['me', 'en'] වගේ query එකක් හඳුනගන්න value එක. එකම key එකෙන් එන calls එක request එකකුයි එක cache entry එකකුයි share කරනවා.",
    },
    "shared-promise": {
      term: "Shared promise",
      definition:
        "එකම key එක තියෙන හැම caller කෙනෙක්ටම දෙන එක promise එකක්; ඒ හැමෝම එකට resolve වෙනවා, නැත්නම් එකට reject වෙනවා.",
    },
    cache: {
      term: "Cache",
      definition:
        "Request එකක් ඉවර වුණාට පස්සේ උත්තර තියාගන්න තැනක්, ඒ නිසා පස්සේ එන අයට ඒවා ආයෙත් පාවිච්චි කරන්න පුළුවන්.",
    },
    "stale-time": {
      term: "Stale time",
      definition:
        "TanStack Query's staleTime: උත්තරයක් කොච්චර වෙලාවක් fresh ද කියන එක. Fresh කාලේ අහන අයට cache කරපු data ලැබෙනවා, request එකක් යන්නේ නැහැ. Default එක 0.",
    },
    "deduping-interval": {
      term: "Deduping interval",
      definition:
        "SWR's dedupingInterval: එකම key එකට එන අලුත් requests නොයවා ඉන්න කාලයක් (default එක තත්පර 2).",
    },
    "request-memoization": {
      term: "Request memoization",
      definition:
        "Next.js වල, එක server render එකක් ඇතුළේ එකම URL එකයි options ටිකයි තියෙන fetch calls යවන්නේ එක පාරයි. React's cache() අනිත් functions වලට ඒ දේම කරනවා.",
    },
    "safe-methods": {
      term: "Safe methods",
      definition:
        "GET සහ HEAD වගේ කියවන්න විතරක් පාවිච්චි කරන HTTP methods. Callers අතරේ share කරන්න පුළුවන් ඒවගේ requests විතරයි.",
    },
    mutation: {
      term: "Mutation",
      definition:
        "POST /cart/items වගේ server එකේ දෙයක් වෙනස් කරන request එකක්. Mutations කවදාවත් deduplicate කරන්නේ නැහැ.",
    },
    "cache-key": {
      term: "Cache key",
      definition:
        "Request එකක් share කරන්නෙයි cache කරන්නෙයි යටතේ තියෙන key එක. උත්තරේ වෙනස් කරන හැම දෙයක්ම ඒකේ තියෙන්න ඕනේ: URL, parameters, user, භාෂාව.",
    },
    "cache-stampede": {
      term: "Cache stampede",
      definition:
        "ජනප්‍රිය cache entry එකක් expire වෙලා, requests ගොඩක් එකපාරටම miss වෙලා, හැම එකක්ම එකම වියදම් වැඩි load එක කරන එක. Dog-pile කියලත් කියනවා.",
    },
    "thundering-herd": {
      term: "Thundering herd",
      definition: "Clients හරි requests හරි ගොඩක් එකම මොහොතේ ඇහැරිලා එකම resource එකට එකට පහර දෙන එක.",
    },
    "request-coalescing": {
      term: "Request coalescing",
      definition:
        "Server එකේ deduplication: එකම key එකට එකම වෙලාවේ එන requests එක in-flight load එකක් එනකම් ඉඳලා ඒකේ result එක share කරගන්නවා.",
    },
    singleflight: {
      term: "singleflight",
      definition:
        "Go's golang.org/x/sync/singleflight package එක: group.Do(key, fn) එක වෙලාවකට key එකකට fn එක එක පාරයි run කරලා, ඒකේ result එක හැම caller කෙනෙක්ටම දෙනවා.",
    },
    "cache-lock": {
      term: "Cache lock",
      definition:
        "අනිත් අය බලාගෙන ඉද්දී, cache entry එකක් පුරවන්න එක request එකකට විතරක් ඉඩ දෙන එක, Nginx's proxy_cache_lock වගේ.",
    },
    "request-collapsing": {
      term: "Request collapsing",
      definition:
        "Object එකකට origin එකට එක request එකයි යවලා, බලාගෙන ඉන්න හැම client කෙනෙක්ටම උත්තරේ දෙන CDN feature එකක්.",
    },
    "shared-failure": {
      term: "Shared failure",
      definition:
        "Share කරපු request එකක් fail වුණාම, ඒක එනකම් බලාගෙන හිටපු හැම caller කෙනෙක්ටම එකම error එක ලැබෙනවා.",
    },
    "reference-counting": {
      term: "Reference counting",
      definition:
        "Shared request එකක් තවම ඕනේ කාටද කියලා ගණන් කරලා, ඒ ගාණ බිංදුවට ආවම විතරක් ඒක cancel කරන එක.",
    },
    "abort-signal": {
      term: "AbortSignal",
      definition:
        "Fetch එකක් cancel කරන browser එකේ විදිහ: fetch එකට signal එකක් දෙනවා, ඒක abort කළාම request එක නවතිනවා.",
    },
  },
};
