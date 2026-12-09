import type { ComponentDoc, LocaleText } from "../../types";
import { siSteps } from "./si-steps";

/**
 * Reverse Proxy Caching module, Sinhala. SERVER ONLY. Friendly spoken style; technical terms and
 * the parts' names stay in English (docs/CONVENTIONS.md → Writing module text).
 * Source: docs/modules/reverse-proxy-caching.md (approved 2026-12-09).
 */

const appServer = (n: 1 | 2, examples: string[]): ComponentDoc => ({
  name: `App server ${n}`,
  kind: "App server",
  beginner: {
    summary: n === 1 ? "කුස්සියේ ඉන්න කෝකියෙක්." : "එකම කෑම හදන තව කෝකියෙක්.",
    analogy: "හැම කෑමක්ම මුල ඉඳන් හදන, ඒකට ටිකක් වෙලා යන කෝකියෙක් වගේ.",
    jobs: ["Counter එක එවන හැම order එකක්ම උයනවා", "කෑමක් shelf එකේ කොච්චර වෙලා තියන්න පුළුවන්ද කියනවා"],
  },
  advanced: {
    summary:
      n === 1
        ? "Shop එකේ app එක. Pages සහ API උත්තර හදනවා, හැම එකක්ම කොච්චර වෙලා cache කරන්න පුළුවන්ද කියලා කියන්න ඕනේ."
        : "App එකේ දෙවෙනි copy එකක්. App server 1 එක්ක proxy එකේ cache එක share කරගන්නවා.",
    howItWorks:
      "ඒකට ලැබෙන්නේ proxy එකට cache එකෙන් උත්තර දෙන්න බැරි වුණු requests විතරයි. ඒකේ Cache-Control, Expires සහ Set-Cookie headers තමයි proxy එකට තියාගන්න පුළුවන් මොනවද කියලා තීරණය කරන්නේ.",
    responsibilities: [
      "Pages සහ උත්තර හදන්න",
      "හරි caching headers යවන්න",
      "පෞද්ගලික උත්තර private කියලා mark කරන්න",
    ],
    inputs: ["Cache එක miss කරපු හෝ bypass කරපු requests"],
    outputs: ["Caching headers තියෙන උත්තර"],
    technologies: ["Node.js, Next.js, Spring, Django, Rails"],
    examples,
    advantages: ["Cache එක වැඩ කරනකොට traffic එකෙන් වැඩි කොටසකින් බේරෙනවා"],
    limitations: ["Lock එකක් නැතුව කාර්යබහුල copy එකක් expire වුණාම හැම request එකක්ම එකපාරටම එනවා"],
  },
  talksTo: ["Reverse proxy", "Products DB"],
});

export const si: LocaleText = {
  chapters: {
    "in-front": "ඔයාගේ servers ඉස්සරහින්",
    rules: "ඔයාගේ config එකේ නීති",
    running: "ඒක දුවවන එක",
  },
  scenarios: {
    "unkeyed-header": {
      title: "Key එකේ නැති header එකක්",
      summary:
        "අමුතු request header එකක් cache කරපු page එකක් වෙනස් කරනවා, හැම visitor කෙනෙක්ටම ඒක ලැබෙනවා.",
    },
    "rush-hour": {
      title: "Expire වෙන වෙලාවේ rush hour එක",
      summary: "කාර්යබහුල තත්පර එකේ copy එකක් expire වෙලා, requests පනහක් එකපාරටම app එකට යනවා.",
    },
  },
  steps: siSteps,
  messages: {
    "get-page": "Kettle එකේ page එක දෙන්න",
    "read-product": "Product 42 කියවන්න",
    "product-row": "Kettle එක, 3900",
    "ok-page": "Page එක, caching headers නැතුව",
    "ok-page-cacheable": "Page එක",
    "ok-page-miss": "Page එක, app එක හැදුවා (MISS)",
    "ok-page-hit": "Page එක, proxy එකේ cache එකෙන් (HIT)",
    "lookup-page": "Page එක cache එකේ තියෙනවද?",
    "store-page": "Page එක තියාගන්න",
    "not-found": "Cache එකේ නැහැ",
    "get-42": "Product 42 දෙන්න",
    "lookup-42": "Product 42 cache එකේ තියෙනවද?",
    "ok-42-app": "Product 42, තත්පර 60 තියාගන්න",
    "store-42": "Product 42 තත්පර 60 තියාගන්න",
    "ok-42-miss": "Product 42, app එකෙන් (MISS)",
    "ok-42-hit": "Product 42, proxy එකේ cache එකෙන් (HIT)",
    "get-42-via-cdn": "Product 42, CDN miss එකකට පස්සේ",
    "get-cart": "Kai ගේ cart එක දෙන්න",
    "ok-cart": "Kai ගේ cart එක, cookie එකක් set කරනවා: තියාගන්නේ නැහැ",
    "get-account": "Kai ගේ account page එක දෙන්න",
    "ok-account": "Kai ගේ account page එක, private: තියාගන්නේ නැහැ",
    "post-order": "Order එකක් දාන්න",
    "ok-order": "Order එක දැම්මා: කවදාවත් cache කරන්නේ නැහැ",
    "get-page-session": "Page එක දෙන්න, log in වෙලා",
    "ok-page-kai": "Kai ගේම page එක, cache එක පහු කරලා (BYPASS)",
    "get-shell": "Page shell එක දෙන්න",
    "lookup-shell": "Shell එක cache එකේ තියෙනවද?",
    "ok-shell-hit": "Shell එක, හැමෝටම එකම එක (HIT)",
    "get-me": "Kai ගේ නම දෙන්න",
    "ok-me": "Kai ගේ නම, private",
    "ok-page-1s": "Page එක, තත්පරයක් තියාගත්තා",
    "get-page-odd": "Page එක, අමුතු X-Forwarded-Host එකක් එක්ක",
    "ok-page-bad": "other.example ට links තියෙන page එකක්",
    "store-bad": "අමුතු page එක සාමාන්‍ය key එක යටතේ තියාගන්න",
    "ok-page-bad-hit": "අමුතු page එක, හැමෝටම (HIT)",
    "get-page-fixed": "Page එක, proxy එක දාපු host එක එක්ක",
    "ok-page-good": "shop.example ට links තියෙන page එකක්",
    "ok-page-slow": "Page එක, build එකකට ඉඳලා (EXPIRED)",
    "ok-page-stale": "තත්පරයක් පරණ page එක, එකපාරටම (UPDATING)",
  },
  components: {
    kai: {
      name: "Kai’s browser",
      kind: "Browser",
      beginner: {
        summary: "Counter එකේ order කරන Kai.",
        analogy: "Restaurant counter එකේ soup එනකම් ඉන්න Kai වගේ.",
        jobs: ["Pages order කරනවා", "පස්සේ log in වෙලා special orders ගන්නවා"],
      },
      advanced: {
        summary:
          "Shopper කෙනෙක්, පස්සේ session cookie එකක් එක්ක log in වෙනවා. ඒකේ DevTools වල X-Cache-Status පේනවා.",
        howItWorks:
          "ඒකේ requests proxy එකේ public address එකට යනවා. Session cookie එකක් එක්ක ඒවා cache එක bypass කරනවා.",
        responsibilities: ["Shop එකේ address එකට requests යවන්න"],
        inputs: ["Proxy එකෙන් උත්තර"],
        outputs: ["Requests, සමහර ඒවා session cookie එකක් එක්ක"],
        technologies: ["ඕනම අලුත් browser එකක්"],
        examples: ["X-Cache-Status: MISS", "shell cache, නම live"],
        advantages: ["Cache කරපු pages ඉක්මනට ලැබෙනවා"],
        limitations: ["Cache එකේ තියෙන දේ හොඳ වුණත් නරක වුණත් ලැබෙනවා"],
      },
      talksTo: ["Reverse proxy"],
    },
    mia: {
      name: "Mia’s browser",
      kind: "Browser",
      beginner: {
        summary: "එකම soup එක order කරන guest කෙනෙක් වන Mia.",
        analogy: "Queue එකේ ඊළඟට ඉන්න, හැමෝම order කරන දේ order කරන කෙනා වගේ.",
        jobs: ["Guest කෙනෙක් විදිහට pages order කරනවා"],
      },
      advanced: {
        summary: "Cache කරපු pages ලැබෙන guest කෙනෙක්, cache එකේ තියෙන දේ හොඳ වුණත් නරක වුණත් දකිනවා.",
        howItWorks:
          "එයාගේ requests වල session cookie එකක් නැහැ, ඉතින් proxy එක ඒවට cache එකෙන් උත්තර දෙනවා.",
        responsibilities: ["Shop එකේ address එකට requests යවන්න"],
        inputs: ["Proxy එකෙන් උත්තර"],
        outputs: ["Requests"],
        technologies: ["ඕනම අලුත් browser එකක්"],
        examples: ["X-Cache-Status: HIT", "guest page: HIT"],
        advantages: ["Cache එකෙන් ඉක්මන් pages"],
        limitations: ["විෂ වුණු page එකක් cache වෙලා නම් ඒක දකිනවා"],
      },
      talksTo: ["Reverse proxy"],
    },
    proxy: {
      name: "Reverse proxy",
      kind: "Reverse proxy",
      beginner: {
        summary: "Restaurant counter එකේ ඉන්න කෙනා.",
        analogy: "හැම order එකක්ම ගන්න, මුලින්ම warming shelf එක බලන counter එකේ කෙනා වගේ.",
        jobs: ["හැම order එකක්ම ගන්නවා", "මුලින්ම shelf එක බලනවා", "ඉතුරු ඒවා කෝකියෙක්ට යවනවා"],
      },
      advanced: {
        summary:
          "Shop එකේ එකම public address එක. TLS ඉවර කරනවා, app server එකක් තෝරනවා, මුලින්ම තමන්ගේ cache එක බලනවා, cache කරන්න පුළුවන් මොනවද තීරණය කරනවා, app එක විශ්වාස කරන headers set කරනවා.",
        howItWorks:
          "හැම request එකකටම cache key එක ($scheme$proxy_host$request_uri) හදලා, cache එක බලලා, miss එකකදී upstream group එකේ app server එකකට request එක යවනවා. නීති ඉඩ දෙන උත්තර තියාගන්නවා.",
        responsibilities: [
          "පුළුවන් වෙලාවට cache එකෙන් උත්තර දෙන්න",
          "Log in වෙච්ච users ලට cache එක bypass කරන්න",
          "X-Forwarded-Host වගේ headers තමන්ම set කරන්න",
          "Expire වුණු copy එකක් refresh කරන්න එක request එකකට විතරක් ඉඩ දෙන්න",
        ],
        inputs: ["Browsers ගෙන් (හෝ CDN එකෙන්) requests", "App servers වලින් උත්තර"],
        outputs: ["X-Cache-Status එක්ක උත්තර", "App servers වලට requests"],
        technologies: ["nginx", "Varnish", "HAProxy", "Apache HTTP Server (mod_cache)", "Envoy"],
        examples: ["key: scheme+host+URI", "session cookie → BYPASS"],
        advantages: ["හැම app server එකක් ඉස්සරහම එක cache එකක්", "ඔයා config එකේ පාලනය කරන නීති"],
        limitations: ["Open-source nginx ට තනි pages purge කරන්න බැහැ"],
      },
      talksTo: ["Kai’s browser", "Mia’s browser", "Proxy cache", "App server 1", "App server 2"],
    },
    pcache: {
      name: "Proxy cache",
      kind: "Cache",
      beginner: {
        summary: "Notebook එකත් එක්ක warming shelf එක.",
        analogy: "ඒකේ තියෙන හැම bowl එකක්ම ලියපු notebook එකක් තියෙන warming shelf එකක් වගේ.",
        jobs: ["කෑම රස්නෙට තියනවා", "Shelf එකේ තියෙන දේ මතක තියාගන්නවා", "කාටවත් ඕනේ නැති දේ අයින් කරනවා"],
      },
      advanced: {
        summary:
          "Proxy එකේ store එක: keys සහ metadata shared memory එකේ (keys_zone), pages disk එකේ files විදිහට, max_size සහ inactive වලින් සීමා කරලා.",
        howItWorks:
          "max_size එකට ආවම cache manager එක අඩුවෙන්ම මෑතකදී පාවිච්චි කරපු pages අයින් කරනවා, inactive (default විනාඩි 10) ඇතුළත ඉල්ලුවේ නැති pages ත් අයින් කරනවා.",
        responsibilities: [
          "Key එක අනුව pages තියාගන්න",
          "අඩුවෙන්ම පාවිච්චි කරපු ඒවා අයින් කරන්න",
          "පාවිච්චි නොකරන pages අමතක කරන්න",
        ],
        inputs: ["තියාගන්න pages"],
        outputs: ["Hits වලට pages"],
        technologies: ["nginx proxy_cache_path", "Varnish memory හෝ file storage"],
        examples: ["තත්පර 60 තියාගත්තා", "පිරුණා? අඩුම ඉල්ලුම යයි"],
        advantages: ["App restarts වලින් බේරෙනවා", "Zone එකේ megabyte එකකට keys 8,000 ක් විතර"],
        limitations: ["දෙන ඕනම දෙයක් තියාගන්නවා, විෂ වුණු page එකකුත්"],
      },
      talksTo: ["Reverse proxy"],
    },
    app1: appServer(1, ["page එක හදනවා: 300 ms", "තත්පරයට build 1යි"]),
    app2: appServer(2, ["ආයෙත්: 300 ms", "ඇහුවේ නැහැ ✓"]),
    db: {
      name: "Products DB",
      kind: "Database",
      beginner: {
        summary: "කෝකියෝ අමුද්‍රව්‍ය ගන්න pantry එක.",
        analogy: "කුස්සිය පිටිපස්සේ තියෙන pantry එක වගේ.",
        jobs: ["Products තියාගන්නවා"],
      },
      advanced: {
        summary: "App එක කියවන products. හැම cache hit එකක්ම ඒකට run කරන්න ඕනේ නැති query එකක්.",
        howItWorks: "App servers page එකක් හෝ උත්තරයක් හදනකොට ඒකෙන් query කරනවා.",
        responsibilities: ["Products ගබඩා කරන්න", "App එකේ queries වලට උත්තර දෙන්න"],
        inputs: ["App servers වලින් queries"],
        outputs: ["Product rows"],
        technologies: ["PostgreSQL, MySQL"],
        examples: ["Kettle · 3900"],
        advantages: ["Cache එක වැඩ කරනකොට නිශ්ශබ්දයි"],
        limitations: ["Cache එක ඇතුළට එන හැම stampede එකක්ම දැනෙනවා"],
      },
      talksTo: ["App server 1", "App server 2"],
    },
  },
  badges: {
    "one-address": "shop එකට එක address එකයි",
    "builds-300": "page එක හදනවා: 300 ms",
    "takes-turns": "app 1, ඊට පස්සේ 2 ට",
    "and-again": "ආයෙත්: 300 ms",
    empty: "තාම හිස්",
    key: "key: scheme+host+URI",
    "miss-not-stored": "MISS · තාම තියාගෙන නැහැ",
    "stored-60": "තත්පර 60 තියාගත්තා",
    "xcs-miss": "X-Cache-Status: MISS",
    "xcs-hit": "X-Cache-Status: HIT",
    "not-asked": "ඇහුවේ නැහැ ✓",
    "built-once-app2": "app 2 එක පාරක් හැදුවා",
    "hit-app1-not-asked": "HIT, app 1 ඇහුවේ නැහැ",
    restarting: "deploy නිසා restart",
    "hit-during-deploy": "deploy අතරෙත් HIT",
    "set-cookie-not-kept": "Set-Cookie → තියාගන්නෑ",
    "private-not-kept": "private → තියාගන්නෑ",
    "post-never": "POST → කවදාවත් cache නෑ",
    "valid-10m": "proxy_cache_valid 10m",
    "kept-10-min": "config එකෙන් විනාඩි 10",
    "session-bypass": "session cookie → BYPASS",
    "builds-kai-page": "Kai ගේම page එක හදනවා",
    "guest-hit": "guest page: HIT",
    "shell-name-live": "shell cache, නම live",
    "cached-1s": "page එක තත්පර 1 cache",
    "hits-second": "මේ තත්පරේ hits ×{count}",
    "one-build-per-sec": "තත්පරයට build 1යි",
    "at-most-1s-old": "උපරිම තත්පර 1 පරණයි",
    "ram-keys-disk-pages": "RAM: keys · disk: pages",
    "full-least-used": "පිරුණා? අඩුම ඉල්ලුම යයි",
    "unused-removed": "විනාඩි 10 නැත්නම් අයින්",
    "purge-varnish-plus": "purge: Varnish හෝ Plus",
    "browser-cache-60": "browser cache: 60 s",
    "via-cdn-miss": "CDN හරහා: MISS",
    "cdn-miss-proxy-hit": "CDN miss → proxy HIT",
    "only-proxy-misses": "proxy misses විතරයි",
    "odd-request": "කවුරුහරි අමුතු request",
    "odd-xfh": "අමුතු X-Forwarded-Host",
    "links-other": "other.example ට links",
    "stored-normal-key": "සාමාන්‍ය key එකේ දැම්මා",
    "same-bad-page": "එකම නරක page: HIT",
    "sets-xfh": "X-Forwarded-Host දානවා",
    "odd-no-effect": "අමුතු header: බලපෑම නෑ",
    "correct-links": "හරි links ✓",
    expired: "EXPIRED ×{count}",
    "builds-25": "එකපාර builds 25",
    "slow-waited": "හිමින්: build එකට ඉන්නා",
    "lock-stale": "lock + stale දෙනවා",
    "stale-updating": "STALE ×1 · UPDATING ×49",
    "one-build": "build 1යි",
    "old-then-new": "පරණ copy, ඊට පස්සේ අලුත්",
  },
  glossary: {
    "reverse-proxy": {
      term: "Reverse proxy",
      definition:
        "ඔයාගේ app servers ඉස්සරහින් තියෙන server එකක්: clients කතා කරන්නේ ඒකත් එක්ක විතරයි, ඒක requests ඒවට යවනවා.",
    },
    upstream: {
      term: "Upstream",
      definition: "Proxy එකක් requests යවන app servers group එක.",
    },
    "cache-key": {
      term: "Cache key",
      definition:
        "Cache එකක් උත්තරයක් තියාගන්න නම. nginx වල default විදිහට scheme එක, host එක, query එකත් එක්ක path එක.",
    },
    "cache-status": {
      term: "Cache status",
      definition:
        "Cache එක request එකක් එක්ක කළේ මොකක්ද: MISS, HIT, BYPASS, EXPIRED, STALE, UPDATING හෝ REVALIDATED. nginx ඒක $upstream_cache_status එකේ දානවා.",
    },
    "shared-cache": {
      term: "Shared cache",
      definition: "ඒකේ copies ගොඩක් users ලට, මෙතන ගොඩක් app servers වලටත් සේවය කරන cache එකක්.",
    },
    "proxy-cache-valid": {
      term: "proxy_cache_valid",
      definition: "තමන්ගේම caching headers නැති උත්තර වලට lifetime එකක් දෙන nginx setting එකක්.",
    },
    "cache-bypass": {
      term: "Cache bypass",
      definition:
        "Cache එක පාවිච්චි නොකර request එකක් කෙලින්ම app එකට යවන එක, උදාහරණයක් විදිහට log in වෙච්ච users ලට.",
    },
    "hole-punching": {
      term: "Hole-punching",
      definition:
        "Page එකක් හැමෝටම cache කරලා, ඒකේ පෞද්ගලික කොටස වෙනම පුරවන එක (ESI, හෝ browser fetch එකක්).",
    },
    microcaching: {
      term: "Microcaching",
      definition: "Dynamic, පෞද්ගලික නොවන pages තත්පරයක් වගේ හරිම කෙටි වෙලාවකට cache කරන එක.",
    },
    "cache-zone": {
      term: "Cache zone",
      definition:
        "nginx cache එකේ keys සහ metadata තියාගන්න shared memory එක (keys_zone). Pages තියෙන්නේ disk එකේ.",
    },
    lru: {
      term: "LRU eviction",
      definition: "Cache එක පිරුණාම, අඩුවෙන්ම මෑතකදී පාවිච්චි කරපු entries මුලින්ම අයින් කරන එක.",
    },
    "cache-layers": {
      term: "Cache layers",
      definition:
        "Browser, CDN සහ reverse proxy වගේ, එකකට පිටිපස්සේ එකක් තියෙන caches. හැම එකක්ම දකින්නේ ඊට කලින් එකේ misses විතරයි.",
    },
    "unkeyed-input": {
      term: "Unkeyed input",
      definition:
        "උත්තරය වෙනස් කරන, ඒත් cache key එකේ කොටසක් නොවන request එකක කොටසක්, ගොඩක් වෙලාවට header එකක්.",
    },
    "cache-poisoning": {
      term: "Cache poisoning",
      definition:
        "හානිකර හෝ වැරදි උත්තරයක් shared cache එකක තියාගන්න සලස්වන එක, ඉතින් හැම visitor කෙනෙක්ටම ඒක ලැබෙනවා.",
    },
    "cache-stampede": {
      term: "Cache stampede",
      definition:
        "කාර්යබහුල cache කරපු copy එකක් expire වුණාම හෝ නැති වුණාම, requests ගොඩක් එකපාරටම app එකට යන එක.",
    },
    "cache-lock": {
      term: "Cache lock",
      definition: "නැති copy එකක් ගේන්න එක request එකකට විතරක් ඉඩ දීලා, අනිත් ඒවා ඒක එනකම් ඉන්න සලස්වන එක.",
    },
    "stale-while-updating": {
      term: "Stale while updating",
      definition: "එක request එකක් background එකේ අලුත් එක ගේනකම් පරණ copy එක දෙන එක.",
    },
  },
};
