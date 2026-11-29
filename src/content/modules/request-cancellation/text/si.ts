import type { LocaleText } from "../../types";
import { QUERIES } from "./shared";
import { siSteps } from "./si-steps";

/** Request Cancellation module, Sinhala (technical terms in English). SERVER ONLY. */

const perQuery = (
  caption: (q: string) => string,
  prefix: string,
  queries: readonly string[] = QUERIES,
) => Object.fromEntries(queries.map((q) => [`${prefix}-${q}`, caption(q)]));
/** The newest query's answer has its own badge ("පෙන්නනවා: kettle ✓"). */
const OLDER = QUERIES.filter((q) => q !== "kettle");

export const si: LocaleText = {
  chapters: {
    "nobody-needs": "කාටවත් ඕනේ නැති requests",
    browser: "Browser එකේදී cancel කරන එක",
    server: "Server එකේදී cancel කරන එක",
  },
  scenarios: {
    "just-ignore": {
      title: "පරණ උත්තරේ නොසලකා හරින්න",
      summary:
        "Ignore flag එකෙන් හරි list එක පෙන්නනවා, ඒත් හැම search එකක්ම server එකේ දිගටම run වෙනවා, හැම උත්තරයක්ම download වෙනවා.",
    },
    deadline: {
      title: "Deadline එක ඉවර වෙනවා",
      summary:
        "Pricing හරිම හෙමින්, ඒ නිසා API එක prices නැතුව උත්තර දෙනවා. ඊට පස්සේ deadline එක පහළට යවනවා, ඒ නිසා Pricing ත් නවතිනවා.",
    },
  },
  steps: siSteps,
  messages: {
    ...perQuery((q) => `Search box එක "${q}" හොයනවා`, "search"),
    ...perQuery((q) => `API එක "${q}" ට products හොයනවා`, "query"),
    ...perQuery((q) => `"${q}" ට ගැලපෙන products`, "rows"),
    ...perQuery((q) => `"${q}" ගේ results`, "results"),
    "get-prices": "API එක Pricing ගෙන් prices සහ stock ඉල්ලනවා",
    "prices-ok": "Prices සහ stock",
    abort: "Browser එක request එක abort කරනවා",
    "cancel-query": "API එක තමන් පටන් ගත්ත search එක cancel කරනවා",
    "answer-for-nobody": "කවුරුත් බලාගෙන නැති උත්තරයක්",
    timeout: "තත්පර 5 timeout එක request එක abort කරනවා",
    "post-order": "Results order එකක් දානවා (Buy now)",
    "abort-order": "Shopper Cancel ඔබනවා: browser එක abort කරනවා",
    "insert-order": "API එක order එක save කරනවා",
    "order-row": "Order එක save වුණා",
    "order-created": "Order එක දැම්මා (කාටවත් ඇහෙන්නේ නැහැ)",
    "post-order-retry": "Results එකම key එකෙන් ආයෙත් අහනවා",
    "key-lookup": "API එක key එක හොයනවා",
    "key-found": "හම්බුණා: order 1043",
    "order-replayed": "Order එක දැම්මා (save කරපු උත්තරේ)",
    "get-prices-deadline": "API එක තව කොච්චර වෙලා තියෙනවද කියලා Pricing ගෙන් අහනවා",
    "results-no-prices": "Prices නැති results",
    "cancel-pricing": "තත්පර 2 deadline එක: API එක Pricing එනකම් ඉන්න එක නවත්වනවා",
    "prices-late": "Pricing ගේ පරක්කු වෙච්ච උත්තරේ, කාටවත් නැහැ",
  },
  components: {
    "search-box": {
      name: "Search box",
      kind: "UI component",
      beginner: {
        summary: "ඔයා හොයන දේ type කරන තැන. ඔයා type කරන ගමන් ඒක results ඉල්ලනවා.",
        analogy: "කඩෙන් ගේන්න ඕනේ දේ යාළුවෙක්ට එක වචනයක් ගානේ කියනවා වගේ.",
        jobs: [
          "ඔයා type කරන හැම දේකටම search එකක් යවනවා",
          "ඔයා තව type කරනකොට පරණ search එකට “අමතක කරන්න!” කියනවා",
        ],
      },
      advanced: {
        summary:
          "වෙනස් වෙන හැම පාරම search එකක් යවනවා, කලින් එක abort කරනවා, AbortError එක කරන්න දෙයක් නැති එකක් විදිහට සලකනවා.",
        howItWorks:
          "හැම search එකකටම තමන්ගේම AbortController එකක් තියෙනවා. ඊළඟ search එක පටන් ගන්න කලින් සහ page එකෙන් යනකොට effect එකේ cleanup එක abort() call කරනවා. AbortSignal.any ඒ signal එක timeout එකක් එක්ක එකතු කරනවා.",
        responsibilities: [
          "Query එකකට තමන්ගේම signal එකක් එක්ක එක request එකක්",
          "Query එක වෙනස් වුණාම කලින් request එක abort කරනවා",
          "Timeout එකක් (retry) abort එකකින් (ignore) වෙන් කරලා අඳුනගන්නවා",
        ],
        inputs: ["Shopper type කරන දේ"],
        outputs: ["GET /search?q=…", "Aborts (connection එක වහනවා, නැත්නම් stream එක reset කරනවා)"],
        technologies: ["AbortController", "AbortSignal.timeout / any", "TanStack Query"],
        examples: ["fetch(url, { signal: controller.signal })"],
        advantages: ["Race එකක් නැහැ: පරණ උත්තර කවදාවත් එන්නේ නැහැ", "Network එකට වැඩ අඩුයි"],
        limitations: [
          "Server එක නවතින්නේ ඒක disconnect එකට ඇහුම්කන් දෙනවා නම් විතරයි",
          "Write එකක් abort කළාට ඒක undo වෙන්නේ නැහැ",
        ],
      },
      talksTo: ["API"],
    },
    results: {
      name: "Results",
      kind: "UI component",
      beginner: {
        summary: "ඔයා type කරපු දේට ගැලපෙන දේවල් list එක. ඒකේ Buy now button එකකුත් තියෙනවා.",
        analogy: "යාළුවා කඩෙන් ගෙනාපු දේවල් තියන මේසය වගේ.",
        jobs: ["අලුත්ම search එකේ උත්තරේ පෙන්නනවා", "Buy now එබුවාම order එකක් දානවා"],
      },
      advanced: {
        summary:
          "දැන් තියෙන query එකේ උත්තරේ විතරයි පෙන්නන්නේ. Unmount වෙද්දී ඒකේ cleanup එක යන ගමන් තියෙන දේ abort කරනවා; Buy now එක idempotency key එකක් එක්ක write එකක් යවනවා.",
        howItWorks:
          "ඒක search state එක render කරනවා. Unmount වුණාම (navigation), cleanup එක request එක abort කරනවා. Orders වලදී abort එකකින් පස්සේ ප්‍රතිඵලය නොදන්නා නිසා, එකම idempotency key එකෙන් retry කරලා බලනවා.",
        responsibilities: [
          "දැන් තියෙන query එකේ උත්තරේ පෙන්නනවා",
          "Timeout එකකින් පස්සේ retry එකක් පෙන්නනවා",
          "Abort කරපු write එකක් cancel වුණා නෙවෙයි, නොදන්නා දෙයක් විදිහට සලකනවා",
        ],
        inputs: ["Search උත්තර", "Order උත්තර"],
        outputs: ["Idempotency-Key එකක් එක්ක POST /orders"],
        technologies: ["React", "TanStack Query mutations", "crypto.randomUUID()"],
        examples: ["showing: kettle ✓", "order 1043 placed"],
        advantages: ["කවදාවත් පරණ list එකක් පෙන්නන්නේ නැහැ"],
        limitations: ["Server එකට ගිය order එකක් ආපහු ගන්න බැහැ"],
      },
      talksTo: ["API"],
    },
    api: {
      name: "API",
      kind: "Backend service",
      beginner: {
        summary: "කඩේ හොයලා prices බලන උදව්කාරයා.",
        analogy: "Store room එකෙන් බඩු ගේන shop assistant කෙනෙක් වගේ.",
        jobs: [
          "Products හොයනවා",
          "Prices ගැන Pricing ගෙන් අහනවා",
          "කවුරුත් බලාගෙන නැති වුණාම වැඩේ නවත්වනවා",
        ],
      },
      advanced: {
        summary:
          "/search සහ /orders දෙනවා. තුන්වෙනි පරිච්ඡේදයේදී disconnects ගැන බලාගෙන ඉඳලා cancellation සහ deadlines Shop DB එකටයි Pricing ටයි යවනවා.",
        howItWorks:
          "හැම request එකකටම cancellation signal එකක් ලැබෙනවා (Go: r.Context(); Node.js: response එක ඉවර වෙන්න කලින් වැහුණොත් abort වෙන AbortController එකක්). ඒක කරන හැම call එකකටම ඒ signal එක යනවා, Pricing ට යන calls වලට තමන්ගේම deadline එකකුත් ලැබෙනවා.",
        responsibilities: [
          "Client යනකොට ඒක දැනගන්නවා",
          "Cancellation එක database query එකටයි downstream calls වලටයි යවනවා",
          "Downstream calls වලට deadlines දාලා, තියෙන දේ එක්ක උත්තර දෙනවා",
        ],
        inputs: ["GET /search", "POST /orders"],
        outputs: ["Search queries", "Pricing calls", "උත්තර"],
        technologies: ["Go context", "Node.js AbortController", "gRPC deadlines", "Envoy timeouts"],
        examples: ["db.QueryContext(r.Context(), …)"],
        advantages: ["කවුරුත් බලාගෙන නැති requests වලට වැඩ නැහැ"],
        limitations: [
          "ඒක කරන හැම call එකක්ම signal එක ගන්නවා නම් විතරයි වැඩ කරන්නේ",
          "Database driver එක cancellation එකක් එක්ක කරන දේ වෙනස් වෙනවා",
        ],
      },
      talksTo: ["Search box", "Results", "Shop DB", "Pricing"],
    },
    "shop-db": {
      name: "Shop DB",
      kind: "Database",
      beginner: {
        summary: "කඩේ රාක්ක සහ order පොත.",
        analogy: "Store room එක වගේ: එතන දේවල් හොයන්න වෙලාව යනවා.",
        jobs: ["ගැලපෙන products හොයනවා", "Orders තියාගන්නවා"],
      },
      advanced: {
        summary:
          "Products වලට full-text search එක්ක PostgreSQL, සහ orders table එක. හැම request එකකම වියදම් වැඩිම කොටස searches.",
        howItWorks:
          "හැම search එකක්ම relevance එකෙන් rank කරපු full-text query එකක්. Query එකක connection එක කැඩුණාම, නැත්නම් driver එක PostgreSQL ට cancel request එකක් යැව්වාම ඒක නවත්වන්න පුළුවන්.",
        responsibilities: ["Products හොයනවා", "Orders ඒවගේ idempotency keys එක්ක තියාගන්නවා"],
        inputs: ["API එකෙන් SQL"],
        outputs: ["Rows"],
        technologies: ["PostgreSQL full-text search", "pgx", "node-postgres"],
        examples: ["WHERE search @@ to_tsquery('english', 'kettle:*')"],
        advantages: ["Products සහ orders වලට එක තැනක්"],
        limitations: ["කවුරුත් cancel නොකළොත් හෙමින් යන searches ගොඩ ගැහෙනවා"],
      },
      talksTo: ["API"],
    },
    pricing: {
      name: "Pricing",
      kind: "Downstream service",
      beginner: {
        summary: "මිල බලන කෙනා: හැම දේකම මිලයි ඉතුරු ගාණයි එයා දන්නවා.",
        analogy: "හැම මිලක්ම පොතක බලන්න ඕනේ shop assistant කෙනෙක් වගේ.",
        jobs: ["Search results වලට prices සහ stock හොයනවා"],
      },
      advanced: {
        summary:
          "හැම search එකකටම call කරන downstream service එකක්. ඒකේ deadline එක හරි caller ගේ cancellation එක හරි ආවම ඒක වැඩේ නවත්වනවා.",
        howItWorks:
          "ඒක request එකෙන් ඉතුරු වෙලාව කියවනවා (උදාහරණයක් විදිහට Envoy's x-envoy-expected-rq-timeout-ms), ඒකෙන් තමන්ගේම deadline එක හදාගන්නවා, ඒ නිසා caller අත්හැරියාට පස්සේ වැඩ කරන්නේ නැහැ.",
        responsibilities: ["Prices සහ stock දෙනවා", "වෙලාව ඉවර වුණාම නවතිනවා"],
        inputs: ["GET /prices?ids=…"],
        outputs: ["Prices සහ stock"],
        technologies: ["gRPC deadlines", "Envoy", "HTTP timeouts"],
        examples: ["x-envoy-expected-rq-timeout-ms: 1800"],
        advantages: ["Caller අත්හැරියාට පස්සේ වැඩ නැහැ"],
        limitations: ["කලින් නවතින්නේ deadline එක දන්නවා නම් විතරයි"],
      },
      talksTo: ["API"],
    },
  },
  // Short texts shown in the scene next to a component's name; `{count}` is replaced.
  badges: {
    ...perQuery((q) => `type කළා: ${q}`, "typed"),
    ...perQuery((q) => `පෙන්නනවා: ${q}`, "showing", OLDER),
    "showing-ok": "පෙන්නනවා: kettle ✓",
    "showing-wrong": "පෙන්නනවා: kett ✗",
    aborted: "abort කළා × {count}",
    searches: "searches {count}",
    calls: "calls {count}",
    "for-nobody": "කාටවත් නැති උත්තර {count}",
    cancelled: "cancel කළා {count}",
    "one-search-cancelled": "search 1 · cancel කළා {count}",
    "one-call": "call 1",
    ignored: "නොසලකපු උත්තර {count}",
    closed: "වැහුවා",
    "page-left": "page එකෙන් ගියා · abort",
    overloaded: "හෙමින් · overloaded",
    "timed-out": "තත්පර 5 · time out · retry",
    "buy-now": "Buy now · kettle",
    "cancel-pressed": "Cancel එබුවා",
    "cancelled-unknown": "cancel වුණාද?",
    "order-placed": "order 1043 · දැම්මා",
    checking: "එකම key · බලනවා",
    "order-placed-ok": "order 1043 දැම්මා ✓",
    slow: "හෙමින්",
    deadline: "deadline තත්පර 2",
    "deadline-passed": "තත්පර 2 · deadline ඉවරයි",
    "prices-unavailable": "prices නැහැ",
    "finished-for-nobody": "කාටවත් නැතුව ඉවර කළා",
    stopped: "නැවැත්තුවා · වෙලාව ඉවරයි",
  },
  glossary: {
    "search-as-you-type": {
      term: "Search as you type",
      definition: "User තවම type කරන ගමන් results ඉල්ලන search box එකක්.",
    },
    "stale-request": {
      term: "Stale request",
      definition: "ප්‍රශ්නේ වෙනස් වුණ නිසා, කාටවත් තවදුරටත් උත්තරේ ඕනේ නැති request එකක්.",
    },
    "race-condition": {
      term: "Race condition",
      definition:
        "වෙලාව මත රඳා පවතින bug එකක්: මෙතනදී, හෙමින් එන පරණ උත්තරයක් අන්තිමට ඇවිත් හරි එක replace කරන එක.",
    },
    "out-of-order-responses": {
      term: "Out-of-order responses",
      definition: "උත්තර එන්නේ requests යවපු පිළිවෙළට නෙවෙයි, ඒවා ඉවර වෙන පිළිවෙළට.",
    },
    "abort-controller": {
      term: "AbortController",
      definition:
        "දේවල් cancel කරන browser object එක: ඒකේ signal එක fetch එකට යනවා, abort() එකෙන් fetch එක cancel වෙනවා.",
    },
    "abort-signal": {
      term: "AbortSignal",
      definition:
        "AbortController එකක් (නැත්නම් AbortSignal.timeout) දෙන signal එක; abort වුණාට පස්සේ ආයෙත් පාවිච්චි කරන්න බැහැ.",
    },
    "abort-error": {
      term: "AbortError",
      definition:
        "Signal එක abort වුණාම fetch එකක් reject වෙන error එක. සාමාන්‍යයෙන් පෙන්නන්න ඕනේ error එකක් නෙවෙයි.",
    },
    "effect-cleanup": {
      term: "Effect cleanup",
      definition:
        "React effect එකක් return කරන function එක. Effect එක ආයෙත් run වෙන්න කලින් සහ component එක unmount වෙද්දී ඒක run වෙනවා.",
    },
    unmount: {
      term: "Unmount",
      definition: "Component එකක් page එකෙන් අයින් වෙන එක, උදාහරණයක් විදිහට navigation එකකින් පස්සේ.",
    },
    timeout: {
      term: "Timeout",
      definition: "කොච්චර වෙලා ඉන්නවද කියන සීමාවක්. fetch එකට තමන්ගේම එකක් නැහැ; signal එකකින් ඒක දානවා.",
    },
    "timeout-error": {
      term: "TimeoutError",
      definition:
        "AbortSignal.timeout() signal එකක් ක්‍රියාත්මක වුණාම fetch එකක් reject වෙන error එක, ඒ නිසා ඒක AbortError එකෙන් වෙන් කරලා අඳුනගන්න පුළුවන්.",
    },
    "client-disconnect": {
      term: "Client disconnect",
      definition:
        "උත්තරේ ඉවර වෙන්න කලින් client එක තමන්ගේ connection එක වහන එක (HTTP/1.1) නැත්නම් stream එක reset කරන එක (HTTP/2, HTTP/3).",
    },
    "wasted-work": {
      term: "Wasted work",
      definition: "කවුරුත් තවදුරටත් බලාගෙන නැති requests වලට server එක කරන වැඩ.",
    },
    "cancellation-propagation": {
      term: "Cancellation propagation",
      definition:
        "එක request එකක cancellation එක ඒක පටන් ගත්ත හැම දේකටම යවන එක: database queries සහ downstream calls.",
    },
    context: {
      term: "Context",
      definition:
        "Go's context.Context: request එකක cancellation එකයි deadline එකයි ඒක කරන හැම call එකක් හරහාම අරන් යනවා.",
    },
    "unknown-outcome": {
      term: "Unknown outcome",
      definition:
        "Abort කරපු, time out වෙච්ච, නැත්නම් උත්තරේ නැති වෙච්ච write එකක්: ඒක වුණාද නැද්ද කියලා දන්නේ නැහැ.",
    },
    "idempotency-key": {
      term: "Idempotency key",
      definition:
        "Write එකක් එක්ක යවන unique value එකක්, ඒ නිසා retry එකකින් හරි status check එකකින් හරි දෙපාරක් නොකර මොකද වුණේ කියලා හොයාගන්න පුළුවන්.",
    },
    deadline: {
      term: "Deadline",
      definition: "ඊට පස්සේ request එකක උත්තරේ තවදුරටත් ප්‍රයෝජනවත් නැති වෙලාවක්.",
    },
    "partial-response": {
      term: "Partial response",
      definition: "තියෙන දේ එක්ක උත්තරයක්, prices නැති results වගේ.",
    },
    "deadline-propagation": {
      term: "Deadline propagation",
      definition: "ඊළඟ service එකට ඉතුරු වෙලාව කියන එක, ඒ නිසා caller අත්හැරියාම ඒකත් නවතිනවා.",
    },
  },
};
