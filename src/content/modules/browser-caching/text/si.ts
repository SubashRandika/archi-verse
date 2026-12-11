import type { LocaleText } from "../../types";
import { siSteps } from "./si-steps";

/**
 * Browser Caching module, Sinhala. SERVER ONLY. Friendly spoken style; technical terms and the
 * parts' names stay in English (docs/CONVENTIONS.md → Writing module text).
 * Source: docs/modules/browser-caching.md (approved 2026-12-11).
 */
export const si: LocaleText = {
  chapters: {
    "three-places": "බලන්න තැන් තුනක්",
    buttons: "Buttons",
    "real-app": "ඇත්ත app එකක",
  },
  scenarios: {
    "basket-back": {
      title: "ආපස්සට ගිය basket එක",
      summary: "Back එකෙන් එන්නේ pause වුණ විදිහටම තියෙන page එක, ඉතින් basket එක හිස් වගේ.",
    },
    "my-computer": {
      title: "මගේ computer එකේ නම් වැඩ",
      summary: "Test කළේ cache එක off කරලා, ඉතින් visitors ලා දකින දේ කවුරුත් දැක්කේ නැහැ.",
    },
  },
  steps: siSteps,
  messages: {
    "get-app": "Shop එකේ code එක දෙන්න",
    "get-app-hard": "Cache එකේ මොනවා තිබ්බත්, shop එකේ code එක දෙන්න",
    "get-logo": "Logo එක දෙන්න",
    "get-deals": "අද deals දෙන්න",
    "get-deals-check": "Page එක වෙනස් වෙලාද?",
    "get-deals-hard": "Cache එකේ මොනවා තිබ්බත්, page එක දෙන්න",
    "get-kettle": "Kettle එකේ page එක දෙන්න",
    "get-lib": "Library file එක දෙන්න",
    "get-css": "Styles දෙන්න",
    "get-css-hash": "Styles දෙන්න, අලුත් නමින්",
    "get-basket": "Basket එකේ මොනවද තියෙන්නේ?",
    "post-basket": "Mug එක basket එකට දාන්න",
    "ok-app": "Shop එකේ code එක",
    "ok-logo": "Logo එක",
    "ok-deals": "අද deals",
    "ok-kettle": "Kettle එකේ page එක",
    "ok-lib": "Library file එක",
    "ok-pic": "Picture එකක්",
    "ok-basket": "Basket එකේ එකක් තියෙනවා",
    "ok-css-new": "අලුත් styles",
    "ok-css-old": "පරණ styles",
    "ok-page-new": "අලුත් නම පාවිච්චි කරන, අලුත් page එක",
    "not-modified": "නැහැ, වෙනස් වෙලා නැහැ",
    pause: "මුළු page එකම, pause කරලා",
    restore: "මුළු page එකම, තිබ්බ විදිහටම",
  },
  components: {
    page: {
      name: "Kai’s page",
      kind: "Web page",
      beginner: {
        summary: "මේසේ ළඟ ඉඳන් homework කරන Kai.",
        analogy: "පොතක් ඕනේ වුණාම, මුලින්ම ළඟම තැන බලන කෙනෙක් වගේ.",
        jobs: ["ඕනේ files ඉල්ලනවා", "Pause කරලා, ආපහු ගේන්න පුළුවන්"],
      },
      advanced: {
        summary:
          "Tab එකක ඇරලා තියෙන shop එකේ site එක. ඒකට ඕනේ හැම file එකක්ම මුලින්ම බලන්නේ ළඟම cache එකෙන්. Kai යනකොට pause කරලා, Back button එකෙන් ආපහු ගේන්න පුළුවන්.",
        howItWorks:
          "Request එකක් මුලින්ම memory cache එකට යනවා. ඊට පස්සේ service worker කෙනෙක් ඉන්නවා නම් එතනට, ඊට පස්සේ disk cache එකට, අන්තිමටම network එකට.",
        responsibilities: ["Files ඉල්ලන්න", "Pause වෙලා ආපහු ආවම, වෙනස්කම් බලන්න"],
        inputs: ["Caches වලින් හෝ server එකෙන් එන files"],
        outputs: ["Requests"],
        technologies: ["Any modern browser"],
        examples: ["2 ms න් ආවා ✓", "basket: 0 ✗"],
        advantages: ["Code එකක් නැතුවම caches පාවිච්චි වෙනවා"],
        limitations: ["හොයලා බැලුවේ නැත්නම්, file එකක් ආවේ කොහෙන්ද කියලා දන්නේ නැහැ"],
      },
      talksTo: ["Memory cache", "Back/forward cache"],
    },
    memory: {
      name: "Memory cache",
      kind: "Memory එකේ cache එක",
      beginner: {
        summary: "මේසේ. දැන් පාවිච්චි කරන දේවල් ඒක උඩ ඇරලා තියෙනවා.",
        analogy: "Homework ඉවර වුණාම අස් කරන මේසයක් වගේ.",
        jobs: ["මේ page එක load කරපු දේවල් තියාගන්නවා", "ටිකකින් ඒවා අමතක කරනවා"],
      },
      advanced: {
        summary:
          "Page එක දැනටමත් load කරපු files, memory එකේ. වේගවත්ම cache එක, ඉක්මනටම නැති වෙන එකත් මේක. Cache-Control ගණන් ගන්නේ නැහැ.",
        howItWorks:
          "Page එකක් දැනටමත් load කරපු දෙයක් ආයෙත් ඉල්ලුවම, browser එක ඒකම ආයෙත් පාවිච්චි කරනවා. Address එකයි request වර්ගයයි දෙකම ගැළපෙන්න ඕනේ.",
        responsibilities: ["එක page එකක් ඇතුළේ ආයෙත් ඉල්ලන දේවල් වලට උත්තර දෙන්න"],
        inputs: ["Page එක load කරපු files"],
        outputs: ["ඒ file එකම, එවෙලේම"],
        technologies: ["Built into every browser, each in its own way"],
        examples: ["logo: දැන් මේසේ උඩ", "(memory cache)"],
        advantages: ["Millisecond එකකටත් අඩුවෙන් උත්තර"],
        limitations: ["ඉක්මනට නැති වෙනවා, පාලනය කරන්න බැහැ", "කිසිම standard එකක විස්තර කරලා නැහැ"],
      },
      talksTo: ["Kai’s page", "Disk cache"],
    },
    disk: {
      name: "Disk cache",
      kind: "HTTP cache එක",
      beginner: {
        summary: "ගෙදර පොත් රාක්කය. ඉඩ ඉවර වෙනකම් පොත් ඒකේ ඉන්නවා.",
        analogy: "ඉස්කෝලේ හැම විෂයකටම වෙනම තට්ටුවක් තියෙන පොත් රාක්කයක් වගේ.",
        jobs: ["ඊළඟ පාරට files තියාගන්නවා", "පිරුණාම සමහර ඒවා අයින් කරනවා"],
      },
      advanced: {
        summary:
          "HTTP cache එක. Cache-Control කියන විදිහට වැඩ කරනවා, browser එක වැහුවත් ඉන්නවා, හැම site එකකම copies වෙන වෙනම තියාගන්නවා.",
        howItWorks:
          "හැම response එකක්ම disk එකේ තියාගෙන, ඒකේ address එකෙනුයි ඉල්ලපු site එකෙනුයි ආයෙත් හොයාගන්නවා. Fresh copy එකක් server එකෙන් අහන්නේ නැතුව දෙනවා. Stale එකක් මුලින් අහලා බලනවා.",
        responsibilities: ["Cache-Control කියන දේ කරන්න", "හැම site එකකම copies වෙන වෙනම තියන්න"],
        inputs: ["Responses, ඒවායේ headers"],
        outputs: ["Fresh copies, නැත්නම් server එකට request එකක්"],
        technologies: ["The HTTP cache in every browser"],
        examples: ["මෙන්න තියෙනවා: HIT", "news එකට නැහැ: MISS"],
        advantages: ["එක visit එකක ඉඳන් ඊළඟ එකට තියෙනවා", "ඕනේ header එකක් විතරයි, code නැහැ"],
        limitations: ["Copy එකක් කලින්ම අයින් කරන්න පුළුවන්", "Cache-Control නැති වුණාම අනුමාන කරනවා"],
      },
      talksTo: ["Memory cache", "Shop server", "News page"],
    },
    bfcache: {
      name: "Back/forward cache",
      kind: "Pause කරපු pages",
      beginner: {
        summary: "ඔයා jigsaw එක තියෙන විදිහටම තියලා යන මේසේ.",
        analogy: "Film එකක් pause කරනවා වගේ.",
        jobs: ["මුළු page එකම pause කරලා තියාගන්නවා", "Back එබුවම ඒක ආපහු ගේනවා"],
      },
      advanced: {
        summary:
          "Back සහ Forward buttons වලට ලෑස්ති කරලා, JavaScript එක්කම memory එකේ pause කරපු සම්පූර්ණ pages. මේකට bfcache කියලත් කියනවා.",
        howItWorks:
          "Kai යනකොට, browser එක page එක විසි කරන්නේ නැතුව freeze කරනවා. Back එකෙන් ඒක ආයෙත් ඇහැරෙනවා, ආපහු ගෙනාවා කියලා pageshow event එකක් කියනවා.",
        responsibilities: ["Page එකක් තිබ්බ විදිහටම ආපහු ගේන්න"],
        inputs: ["Kai දැන්ම දාලා ගිය page එකක්"],
        outputs: ["ඒ page එකම, තාම දුවනවා"],
        technologies: ["Chrome (since version 96)", "Firefox", "Safari"],
        examples: ["තිබ්බ විදිහටම pause"],
        advantages: ["Back එවෙලේම, මුකුත් නැති වෙන්නේ නැහැ"],
        limitations: ["පරණ වෙච්ච දෙයක් පෙන්නන්න පුළුවන්", "සමහර pages pause කරන්න බැහැ"],
      },
      talksTo: ["Kai’s page"],
    },
    server: {
      name: "Shop server",
      kind: "Web server",
      beginner: {
        summary: "Library එක. ගොඩක් දුරයි, ඒත් හැම පොතක්ම තියෙනවා.",
        analogy: "නගරේ අනිත් පැත්තේ තියෙන library එකක් වගේ.",
        jobs: ["හැම file එකක්ම තියෙනවා", "කොච්චර කල් තියාගන්න පුළුවන්ද කියලා කියනවා"],
      },
      advanced: {
        summary:
          "Files ඇත්තටම එන තැන. Browser එකකට ඒවා කොච්චර කල් තියාගන්න පුළුවන්ද කියලා මේකේ headers කියනවා.",
        howItWorks:
          "කිසිම cache එකකට බැරි වුණ ඒවාට මේක උත්තර දෙනවා. Copy එකක් තාම හරිද කියලා ඇහුවම, වෙන මුකුත් නොඑවා 304 කියන්න පුළුවන්.",
        responsibilities: ["Files දෙන්න", "හැම එකක් එක්කම Cache-Control යවන්න"],
        inputs: ["හැම cache එකකින්ම miss වුණ requests"],
        outputs: ["Files, නැත්නම් “වෙනසක් නැහැ”"],
        technologies: ["Any web server, or a CDN"],
        examples: ["එක පාරක් ඇහුවා", "page: වෙනසක් නැහැ"],
        advantages: ["හැම වෙලේම අලුත්ම version එක තියෙනවා"],
        limitations: ["Browser එකක caches වල තියෙන දේ බලන්නවත් වෙනස් කරන්නවත් බැහැ"],
      },
      talksTo: ["Disk cache"],
    },
    news: {
      name: "News page",
      kind: "වෙන site එකක page එකක්",
      beginner: {
        summary: "තමන්ගේම රාක්කයක් තියෙන, වෙන විෂයක්.",
        analogy: "ගෙදර ඉන්න අනිත් කෙනා වගේ. ඒ කෙනාට තමන්ගේම කිරි තියෙනවා.",
        jobs: ["Shop එකේ file එකම පාවිච්චි කරනවා", "තමන්ගේම copy එකක් ගේනවා"],
      },
      advanced: {
        summary:
          "ඒ browser එකේම ඇරලා තියෙන, වෙන site එකක page එකක්. Shop එකේ file එකම පාවිච්චි කරන්න පුළුවන්, ඒත් shop එකේ copy එක නෙවෙයි.",
        howItWorks:
          "Disk cache එකේ key එකට address bar එකේ site එකත් අයිතියි, ඉතින් වෙන site එකකින් ඒ address එකම miss එකක්.",
        responsibilities: ["තමන්ගේම files ඉල්ලන්න"],
        inputs: ["Disk cache එකේ තමන්ගේ කොටසෙන් එන files"],
        outputs: ["Requests"],
        technologies: ["Any modern browser"],
        examples: ["තමන්ගේම copy එක ✓"],
        advantages: ["Kai ගිය අනිත් sites මොනවද කියලා හොයාගන්න බැහැ"],
        limitations: ["වෙන site එකකට දැනටමත් තියෙන දෙයක් ආයෙත් download කරනවා"],
      },
      talksTo: ["Disk cache"],
    },
  },
  badges: {
    "needs-app": "app.1a2b.js ඕනේ",
    miss: "මෙතන නැහැ: MISS",
    "asked-once": "එක පාරක් ඇහුවා",
    kept: "disk එකේ තිබ්බා ✓",
    hit: "මෙන්න තියෙනවා: HIT",
    "two-ms": "2 ms න් ආවා ✓",
    "three-logos": "එක logo එක තුන්පාරක්",
    "on-desk": "logo: දැන් මේසේ උඩ",
    gone: "page එකත් එක්ක ගියා",
    first: "1: logo එක, මෙතන",
    second: "2: app.1a2b.js, මෙතන",
    third: "3: deals විතරයි",
    reload: "reload",
    "no-change": "page: වෙනසක් නැහැ",
    "files-here": "files: මෙතනින්",
    "hard-reload": "hard reload",
    skipped: "මගහැරියා",
    "all-again": "ඔක්කොම, ආයෙත්",
    filter: "filter: රතු",
    paused: "තිබ්බ විදිහටම pause",
    "filter-still": "filter: තාම රතු ✓",
    "not-asked": "ඇහුවේ නැහැ",
    "lib-shop": "lib.js, shop එකට",
    "not-news": "news එකට නැහැ: MISS",
    "asked-again": "ආයෙත් ඇහුවා",
    "own-copy": "තමන්ගේම copy එක ✓",
    "no-room": "තව ඉඩ නැහැ ✗",
    "thrown-out": "app.1a2b.js: අයින් කළා",
    "app-miss": "app.1a2b.js: MISS",
    slower: "හෙමින්, ඒත් වැඩ ✓",
    devtools: "DevTools ඇරියා",
    "in-memory": "(memory cache)",
    "in-disk": "(disk cache)",
    size: "size එකක්: 20 kB",
    "basket-empty": "basket: 0",
    "basket-one": "basket: 1",
    "basket-wrong": "basket: 0 ✗",
    "basket-right": "basket: 1 ✓",
    check: "pause වෙලා: බලමු!",
    "css-fixed": "style.css, හැදුවා",
    "switched-off": "off කරලා",
    "looks-right": "cache off: හරි ✓",
    "old-hit": "පරණ style.css: HIT",
    "old-style": "පරණ style එක ✗",
    "css-hash": "style.8c1d.css",
    "new-name": "අලුත් නම: MISS",
    "new-style": "අලුත් style එක ✓",
  },
  glossary: {
    "disk-cache": {
      term: "Disk cache",
      definition:
        "Browser එකේ HTTP cache එක. Headers ඉඩ දෙන කල්, ඊළඟ visit එකට files disk එකේ තියාගන්නවා.",
    },
    "memory-cache": {
      term: "Memory cache",
      definition: "Page එකක් දැන්ම පාවිච්චි කරපු files, එවෙලේම ආයෙත් ගන්න memory එකේ තියාගන්න එක.",
    },
    "cache-layers": {
      term: "Cache layers",
      definition: "ළඟම එකේ ඉඳන් දුරම එකට, එකින් එක අහගෙන යන caches කිහිපයක්.",
    },
    "hard-reload": {
      term: "Hard reload",
      definition: "Copies පාවිච්චි කරන්නේ නැතුව, page එකයි ඒකේ files ටිකයි ආයෙත් ඉල්ලන reload එකක්.",
    },
    revalidation: {
      term: "Revalidation",
      definition: "Copy එකක් පාවිච්චි කරන්න කලින්, ඒක තාම හරිද කියලා server එකෙන් අහන එක.",
    },
    bfcache: {
      term: "Back/forward cache",
      definition: "Back සහ Forward එවෙලේම වෙන්න, memory එකේ pause කරලා තියෙන සම්පූර්ණ pages.",
    },
    "cache-partitioning": {
      term: "Cache partitioning",
      definition:
        "Sites වලට copies බෙදාගන්නවත් ඒවායින් ඔත්තු බලන්නවත් බැරි වෙන්න, හැම site එකකම copies වෙන වෙනම තියන එක.",
    },
    eviction: {
      term: "Eviction",
      definition: "ඉඩ හදන්න, cache එකකින් copy එකක් අයින් කරන එක.",
    },
    "transfer-size": {
      term: "transferSize",
      definition:
        "Browser එක හැම file එකකටම දෙන ගාණක්: කොච්චර download වුණාද කියලා, cache එකකින් ආවා නම් 0.",
    },
    "stale-copy": {
      term: "Stale copy",
      definition: "තියාගත්තට පස්සේ server එකේ වෙනස් වුණා වෙන්න පුළුවන් උත්තරයක්.",
    },
    "heuristic-caching": {
      term: "Heuristic caching",
      definition: "Server එක නොකියපුවම, file එකක් කොච්චර කල් තියාගන්නවද කියලා browser එක කරන අනුමානය.",
    },
    "content-hash": {
      term: "Content hash",
      definition:
        "File එකක content එකෙන් හදලා නමට දාන කෙටි code එකක්, ඉතින් වෙනස් වුණ file එකකට අලුත් නමක් ලැබෙනවා.",
    },
  },
};
