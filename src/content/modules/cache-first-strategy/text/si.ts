import type { ComponentDoc, LocaleText } from "../../types";
import { siSteps } from "./si-steps";

/**
 * Cache-First Strategy module, Sinhala. SERVER ONLY. Friendly spoken style; technical terms and
 * the parts' names stay in English (docs/CONVENTIONS.md → Writing module text).
 * Source: docs/modules/cache-first-strategy.md (approved 2026-12-11).
 */

interface VersionedCache {
  name: string;
  simple: string;
  analogy: string;
  summary: string;
  examples: string[];
}

/** The two caches do the same job, for two versions of the site. */
const versionedCache = (cache: VersionedCache): ComponentDoc => ({
  name: cache.name,
  kind: "Cache Storage එකේ cache එකක්",
  beginner: {
    summary: cache.simple,
    analogy: cache.analogy,
    jobs: ["Helper දාන දේවල් තියාගන්නවා", "ඉබේ කවදාවත් මුකුත් විසි කරන්නේ නැහැ"],
  },
  advanced: {
    summary: cache.summary,
    howItWorks:
      "Requests සහ responses ජෝඩු විදිහට තියාගන්නවා, URL එකෙන් ආයෙත් හොයාගන්නවා. Cache-Control ගණන් ගන්නේ නැහැ, ඉතින් service worker delete කරනකම්, නැත්නම් browser එක site එකේ storage clear කරනකම් එකක් එතනම ඉන්නවා.",
    responsibilities: ["Site එකේ files වල copies තියාගන්න", "URL එකෙන් ඒවා ආපහු දෙන්න"],
    inputs: ["Service worker ගෙන් එන put(), addAll() සහ delete()"],
    outputs: ["Response එකක්, නැත්නම් undefined (miss එකක්)"],
    technologies: ["Cache Storage (the Cache API)"],
    examples: cache.examples,
    advantages: ["Network එකක් නැතුව, millisecond එකකින් දෙකකින් උත්තර"],
    limitations: [
      "කවදාවත් මුකුත් expire කරන්නේ නැහැ, copy එක තාම හරිද කියලා බලන්නෙත් නැහැ",
      "ඉඩ මදි වුණාම browser එක delete කරන්න පුළුවන්",
    ],
  },
  talksTo: ["Service worker"],
});

export const si: LocaleText = {
  chapters: {
    "look-first": "මුලින්ම මෙතන බලන්න",
    "getting-right": "හරියට කරන එක",
    "real-app": "ඇත්ත app එකක",
  },
  scenarios: {
    "error-stayed": {
      title: "ඉතුරු වුණ error එක",
      summary: "එක නරක උත්තරයක් store වෙනවා, server එක හැදුවට පස්සෙත් ගොඩක් කල් දෙන්නේ ඒක.",
    },
    "half-half": {
      title: "බාගයක් පරණ, බාගයක් අලුත්",
      summary: "File නම් වෙනස් නොවුණ නිසා පරණ styles අලුත් code එකත් එක්ක එකතු වෙනවා.",
    },
  },
  steps: siSteps,
  messages: {
    "get-app": "App එකේ code එක දෙන්න",
    "get-app-new": "App එකේ අලුත් code එක දෙන්න",
    "get-kettle": "Kettle එකේ picture එක දෙන්න",
    "get-mug": "Mug එකේ picture එක දෙන්න",
    "get-style": "Styles දෙන්න",
    "get-style-hash": "අලුත් styles දෙන්න, අලුත් නමින්",
    "get-checkout": "Checkout එකේ code එක දෙන්න",
    "get-checkout-hash": "Checkout එකේ code එක දෙන්න, අලුත් නමින්",
    "get-logo": "Logo එක දෙන්න",
    "get-me": "Kai ගේ account එක දෙන්න",
    "get-page": "Page එකම දෙන්න",
    "get-font": "Font එක දෙන්න",
    "get-files": "Version 2 එකේ files ඔක්කොම දෙන්න",
    "ok-app": "App එකේ code එක",
    "ok-app-new": "App එකේ code එක, version 2",
    "ok-kettle": "Kettle එකේ picture එක",
    "ok-pic": "තව picture එකක්",
    "ok-blank": "ඒ වෙනුවට හිස් picture එකක්",
    "ok-style-old": "පරණ styles",
    "ok-style-new": "අලුත් styles",
    "ok-checkout": "Checkout එකේ අලුත් code එක",
    "ok-logo": "Logo එක",
    "ok-me": "Kai ගේ account එක",
    "ok-files": "Version 2 එකේ files ඔක්කොම",
    "ok-page": "Page එක, server එකෙන්ම අලුතින්",
    "ok-font": "Font එක, අවුරුද්දක් තියාගන්න",
    "err-500": "Error එකක්",
    failed: "Network එකට යන්න බැහැ",
    "match-app": "App එකේ code එක cache එකේ තියෙනවද?",
    "match-app-new": "Version 2 එකේ code එක cache එකේ තියෙනවද?",
    "match-kettle": "Kettle එකේ picture එක cache එකේ තියෙනවද?",
    "match-mug": "Mug එකේ picture එක cache එකේ තියෙනවද?",
    "match-blank": "ඒ වෙනුවට දෙන picture එක ගන්න",
    "match-style": "Styles cache එකේ තියෙනවද?",
    "match-style-hash": "අලුත් නමින් මොනවා හරි තියෙනවද?",
    "match-checkout": "Checkout එකේ code එක cache එකේ තියෙනවද?",
    "match-checkout-hash": "Checkout එකේ අලුත් code එක cache එකේ තියෙනවද?",
    "match-logo": "Logo එක cache එකේ තියෙනවද?",
    hit: "ඔව්, මෙන්න (HIT)",
    "hit-old": "ඔව්, මෙන්න: පරණ එක (HIT)",
    "hit-500": "ඔව්, මෙන්න: error එක (HIT)",
    none: "නැහැ, මෙතන නැහැ (MISS)",
    "put-kettle": "Kettle එකේ picture එකේ copy එකක් තියාගන්න",
    "put-pic": "තව picture එකක් තියාගන්න",
    "put-style-hash": "අලුත් නමින් copy එකක් තියාගන්න",
    "put-logo": "Logo එකේ copy එකක් තියාගන්න",
    "put-500": "වැරදිලා error එකේ copy එකක් තියාගන්න",
    "put-files": "Version 2 එකේ files ඔක්කොම තියාගන්න",
    "delete-v1": "Version 1 එකේ cache එක delete කරන්න",
    "delete-old": "මේ ළඟදි කවුරුත් නොඉල්ලපු pictures delete කරන්න",
  },
  components: {
    page: {
      name: "Kai’s page",
      kind: "Web page",
      beginner: {
        summary: "ගෙදර ඉන්න, දැන්ම දෙයක් ඕනේ Kai.",
        analogy: "කුස්සියේ ඉඳන් සීනි ඉල්ලන කෙනෙක් වගේ.",
        jobs: ["Files, pictures සහ data ඉල්ලනවා"],
      },
      advanced: {
        summary:
          "Kai ගේ browser එකේ ඇරලා තියෙන shop එකේ site එක. ඒකේ requests මුලින්ම යන්නේ service worker ට, උත්තරයක් ආවේ කොහෙන්ද කියලා හොයලා බැලුවේ නැත්නම් ඒකට කියන්න බැහැ.",
        howItWorks:
          "Script tag එකක ඉඳන් fetch() එකක් වෙනකම්, page එක කරන හැම request එකක්ම ඒක control කරන service worker ට fetch event එකක් වෙනවා.",
        responsibilities: ["ඕනේ දේවල් ඉල්ලන්න", "උත්තරයක් ආවේ නැත්නම් ඒකට මුහුණ දෙන්න"],
        inputs: ["Service worker ගෙන් එන උත්තර"],
        outputs: ["Requests"],
        technologies: ["Any modern browser"],
        examples: ["2 ms න් ආවා ✓", "කැඩිලා වගේ ✗"],
        advantages: ["Cache-first පාවිච්චි කරන්න මුකුත් වෙනස් කරන්න ඕනේ නැහැ"],
        limitations: ["පරණ file එකක් ලැබුණත් ඒක දන්නේ නැති වෙන්න පුළුවන්"],
      },
      talksTo: ["Service worker"],
    },
    worker: {
      name: "Service worker",
      kind: "Browser එකේ proxy එක",
      beginner: {
        summary: "කඩේට යන්න කලින් cupboard එක බලන, ගෙදර ඉන්න helper.",
        analogy: "සපත්තු දාගන්න කලින් හැම වෙලේම cupboard එක බලන කෙනෙක් වගේ.",
        jobs: ["මුලින්ම cupboard එක බලනවා", "බැරිම වුණොත් කඩේට යනවා", "තියාගන්නේ මොනවද කියලා තීරණය කරනවා"],
      },
      advanced: {
        summary:
          "Page එකටයි network එකටයි මැද browser එක දුවවන script එකක්. හැම request එකකටම උත්තරය කොහෙන්ද, තියාගන්නේ මොනවද කියලා තීරණය කරනවා.",
        howItWorks:
          "Fetch events අහගෙන ඉඳලා respondWith() එකෙන් උත්තර දෙනවා. Cache-first වලදී මුලින්ම cache එක, ඊට පස්සේ network එක බලලා, හොඳ උත්තර ඊළඟ පාරට තියාගන්නවා.",
        responsibilities: [
          "හැම request එකකටම strategy එකක් තෝරන්න",
          "හොඳ උත්තර විතරක් තියාගන්න",
          "පරණ versions delete කරන්න",
        ],
        inputs: ["Page එකෙන් එන requests", "Cache එකෙනුයි network එකෙනුයි එන උත්තර"],
        outputs: ["Page එකට උත්තර", "Cache එකට copies"],
        technologies: ["Service Worker API", "Workbox"],
        examples: ["cache first", "500: තියාගන්න එපා"],
        advantages: ["Cache වෙන දේ සම්පූර්ණයෙන්ම ඔයාගේ අතේ, offline ත් වැඩ"],
        limitations: ["අලුත් version එකකින් හදනකම් වැරදි මිනිස්සුන්ගේ devices වල ඉතුරු වෙනවා"],
      },
      talksTo: ["Kai’s page", "shop-v1", "shop-v2", "HTTP cache"],
    },
    "cache-v1": versionedCache({
      name: "shop-v1",
      simple: "Cupboard එක.",
      analogy: "හැමදේම label එකෙන් හොයාගන්න කුස්සියේ cupboard එකක් වගේ.",
      summary:
        "Site එකේ version 1 එකට, browser එකේ Cache Storage එකේ තියෙන cache එකක්. Service worker දාන ඕනෑම දෙයක්, අයින් කරනකම් තියාගන්නවා.",
      examples: ["මෙන්න තියෙනවා: HIT", "error එක තියාගත්තා ✗"],
    }),
    "cache-v2": versionedCache({
      name: "shop-v2",
      simple: "පරණ එක වෙනුවට එන අලුත් cupboard එක.",
      analogy: "පදිංචි වෙන්න කලින් බඩු පුරවන අලුත් කුස්සියක් වගේ.",
      summary:
        "Site එකේ version 2 එකට තියෙන cache එක. අලුත් service worker install වෙන ගමන් ඒක පුරවනවා, version 2 භාරගන්නකම් පාවිච්චි වෙන්නේ නැහැ.",
      examples: ["පිරෙනවා…", "අලුත් set එක, සම්පූර්ණයි"],
    }),
    http: {
      name: "HTTP cache",
      kind: "Browser එකේම cache එක",
      beginner: {
        summary: "ඉස්සරහ දොර ළඟ තියෙන පොඩි රාක්කයක්. කඩේට යන ගමන් helper ඒක පහු කරගෙන යනවා.",
        analogy: "Date එකක් ගහපු දේවල් postman තියලා යන රාක්කයක් වගේ.",
        jobs: ["Date එකේ කියන කල් දේවල් තියාගන්නවා"],
      },
      advanced: {
        summary:
          "Cache-Control කියන විදිහට වැඩ කරන, browser එකේම cache එක. Service worker ගේ requests මේක හරහා යනවා.",
        howItWorks:
          "Headers වලින් ඉඩ දෙන කාලයක් response එකක් තියාගන්නවා. Service worker ගේ fetch() එකකට server එකට යන්නේ නැතුව මෙතනින් උත්තර එන්න පුළුවන්.",
        responsibilities: ["Cache-Control කියන දේ කරන්න", "තාම fresh දේවල් වලින් උත්තර දෙන්න"],
        inputs: ["Requests, server එකේ headers"],
        outputs: ["Fresh copies, නැත්නම් server එකට request එකක්"],
        technologies: ["Built into every browser"],
        examples: ["font: අවුරුද්දකට"],
        advantages: ["එක header එකකින් cache-first, code නැහැ"],
        limitations: ["Network එක අවුල් හෝ නැති වෙලාවට විශ්වාස කරන්න බැහැ (web.dev)"],
      },
      talksTo: ["Service worker", "Shop server"],
    },
    server: {
      name: "Shop server",
      kind: "Web server",
      beginner: {
        summary: "හැමදේකම අලුත්ම එක හැම වෙලේම තියෙන කඩේ.",
        analogy: "ඇවිදන් යන්න ඕනේ, සමහර වෙලාවට වහලා තියෙන කඩයක් වගේ.",
        jobs: ["ඇත්ත files තියෙන්නේ මෙතන"],
      },
      advanced: {
        summary: "Files ඇත්තටම එන තැන. Cache-first එක්ක, මේකෙන් අහන්නේ cache එකේ නැති දේවල් විතරයි.",
        howItWorks: "හැම version එකකම files දෙනවා, හොඳම විදිහ content එකේ hash එකක් තියෙන නම් වලින්.",
        responsibilities: ["Files දෙන්න", "වෙනස් වුණ files වලට අලුත් නම් දෙන්න"],
        inputs: ["හැම cache එකකින්ම miss වුණ requests"],
        outputs: ["Files, data, ඉඳලා හිටලා errors"],
        technologies: ["Any web server, or a CDN"],
        examples: ["ඇහුවේ නැහැ", "style.8c1d.css"],
        advantages: ["ගොඩක් ඒවාට copies උත්තර දෙන නිසා requests අඩුයි"],
        limitations: ["කාගේහරි device එකක දැනටමත් තියෙන copy එකක් ආපහු ගන්න බැහැ"],
      },
      talksTo: ["HTTP cache"],
    },
  },
  badges: {
    "needs-app": "app.1a2b.js ඕනේ",
    "cache-first": "cache first",
    hit: "මෙන්න තියෙනවා: HIT",
    "two-ms": "2 ms න් ආවා ✓",
    "not-asked": "ඇහුවේ නැහැ",
    "needs-kettle": "kettle.png ඕනේ",
    miss: "මෙතන නැහැ: MISS",
    "asked-once": "එක පාරක් ඇහුවා",
    "one-each": "එකක් තියලා, එකක් දෙනවා",
    kept: "copy එක තියාගත්තා ✓",
    "style-changed": "style.css, වෙනස් වුණා",
    "old-forever": "හැමදාම පරණ style.css ✗",
    "style-hash": "style.8c1d.css",
    "new-name": "අලුත් නමක්: මෙතන නැහැ",
    "new-look": "අලුත් පෙනුම ✓",
    "keep-200": "200 OK: තියාගන්න ✓",
    "skip-500": "500: තියාගන්න එපා",
    "skip-me": "/api/me: තියාගන්න එපා",
    "good-only": "හොඳ ඒවා විතරයි ✓",
    "v2-out": "version 2 ආවා",
    filling: "පිරෙනවා…",
    "in-use": "තාම පාවිච්චි වෙනවා",
    "takes-over": "version 2 භාරගන්නවා",
    deleted: "delete කළා",
    "now-in-use": "දැන් මේක ✓",
    rising: "pictures 500, තව එනවා",
    full: "පිරිලා ✗",
    limit: "60ක් විතරක් තියාගන්න",
    sixty: "pictures 60යි ✓",
    unreachable: "යන්න බැහැ ✗",
    "app-hit": "app.1a2b.js: HIT",
    "mug-miss": "mug.png: MISS",
    "stand-in": "ඒ වෙනුවට මේක දෙන්න",
    blank: "හිස් picture එකක් ✓",
    "from-cache": "app.1a2b.js: මෙතනින්",
    "from-server": "page එක: මෙතනින්",
    year: "font: අවුරුද්දකට",
    oops: "500, තත්පරේකට",
    "error-kept": "error එක තියාගත්තා ✗",
    fixed: "හැදුවා ✓",
    "no-logo": "සති ගාණක් logo නැහැ ✗",
    "not-kept": "500: තියාගත්තේ නැහැ",
    "again-200": "ආයෙත් ඇහුවා: 200 ✓",
    "logo-kept": "ඇත්ත logo එක තිබ්බා ✓",
    "logo-back": "logo එක ආවා ✓",
    "new-design": "අලුත් design, පරණ නම්",
    "style-old": "style.css: පරණ",
    "checkout-new": "checkout.js: අලුත්",
    broken: "කැඩිලා වගේ ✗",
    "old-set": "පරණ set එක, සම්පූර්ණයි",
    "new-set": "අලුත් set එක, සම්පූර්ණයි",
    "one-set": "එකපාරට එක set එකයි",
    matches: "ඔක්කොම ගැළපෙනවා ✓",
  },
  glossary: {
    "cache-first": {
      term: "Cache-first",
      definition: "Copy එකක් තියෙනවා නම් ඒකෙන් උත්තර දීලා, නැත්නම් විතරක් network එකෙන් අහන එක.",
    },
    "runtime-caching": {
      term: "Runtime caching",
      definition: "ඕනේ වෙන වෙලාවට copies තියාගන්න එක, ඉතින් බලාගෙන ඉන්නේ පළවෙනි request එක විතරයි.",
    },
    precaching: {
      term: "Precaching",
      definition: "කවුරුත් ඉල්ලන්න කලින්ම files ගෙනල්ලා තියාගන්න එක.",
    },
    "cache-key": {
      term: "Cache key",
      definition: "Copy එකක් හොයාගන්න පාවිච්චි කරන දේ. Cache Storage එකේ ඒක ගොඩක් වෙලාවට URL එක.",
    },
    "content-hash": {
      term: "Content hash",
      definition:
        "File එකක content එකෙන් හදලා නමට දාන කෙටි code එකක්, ඉතින් වෙනස් වුණ file එකකට අලුත් නමක් ලැබෙනවා.",
    },
    "opaque-response": {
      term: "Opaque response",
      definition:
        "ඔයාගේ code එකට පාවිච්චි කරන්න පුළුවන්, ඒත් ඇතුළ බලන්න බැරි, වෙන site එකකින් ආපු උත්තරයක්. ඉතින් error එකක්ද කියලා කියන්න බැහැ.",
    },
    "versioned-cache": {
      term: "Versioned cache",
      definition: "නමේ version එකක් තියෙන cache එකක්, ඉතින් අලුත් version එකක් පටන් ගන්නේ හිස් එකකින්.",
    },
    "storage-quota": {
      term: "Storage quota",
      definition: "එක site එකකට store කරන්න browser එකක් ඉඩ දෙන උපරිම ප්‍රමාණය.",
    },
    fallback: {
      term: "Fallback",
      definition: "Cache එකෙත් network එකෙත් ඇත්ත උත්තරයක් නැති වුණාම, ඒ වෙනුවට දෙන උත්තරයක්.",
    },
    immutable: {
      term: "Immutable",
      definition:
        "File එකක් කවදාවත් වෙනස් වෙන්නේ නැහැ කියලා පොරොන්දු වෙන Cache-Control value එකක්, ඉතින් ආයෙත් බලන්න ඕනේ නැහැ.",
    },
  },
};
