import type { LocaleText } from "../../types";
import { siSteps } from "./si-steps";

/**
 * Cross-Site Scripting module, Sinhala. SERVER ONLY.
 * Source: docs/modules/cross-site-scripting.md (approved 2026-12-08).
 */
export const si: LocaleText = {
  chapters: {
    happens: "මේක වෙන්නේ කොහොමද",
    "ways-in": "එන පාරවල් තුනක්",
    "keep-out": "එන්න දෙන්නේ නැහැ",
  },
  scenarios: {
    "cleaned-on-the-way-in": {
      title: "ඇතුළට එද්දීම clean කරනවා",
      summary:
        "Shop එක reviews escape කරන්නේ පෙන්නද්දී නෙවෙයි, save කරද්දී. පරණ ඒවා තාම run වෙනවා, නම් වැරදියට පේනවා.",
    },
    "home-made-filter": {
      title: "තමන්ම හදපු filter එක",
      summary:
        "Shop එක <script> තමන්ම අයින් කරනවා, තව පාරක් මඟ ඇරෙනවා. Test කරපු library එකකට ඒක අහුවෙනවා.",
    },
  },
  steps: siSteps,
  messages: {
    "page-request": "Lamp එකේ page එක GET කරනවා",
    "reviews-query": "Shop එක reviews ඉල්ලනවා",
    "good-rows": "සාමාන්‍ය review එකක්",
    "good-page": "සාමාන්‍ය review එකක් තියෙන page එක",
    "bad-rows": "Reviews දෙකක්, එකක් නරකයි",
    "bad-page": "Run වෙන review එකක් තියෙන page එක",
    "script-request": "Script එක යවපු GET /account, Ana ගේ cookie එකත් එක්ක",
    "script-200": "Ana ගේ account page එක",
    "bad-review": "ඇත්තටම code එකක් වෙන “review” එකක්",
    "insert-review": "Shop එක නරක review එක save කරනවා",
    "bad-link": "නරක text එකක් තියෙන, shop එකට යන link එකක්",
    "search-request": "Address එකේ නරක text එක තියෙන search එක",
    "search-page": "Results page එක නරක text එක ආපහු කියනවා",
    "hash-link": "# එකට පස්සේ නරක text එකක් තියෙන, shop එකට යන link එකක්",
    "lamp-request": "Lamp එකේ page එක GET කරනවා, # එකට පස්සේ කොටස නැතුව",
    "lamp-page": "පිරිසිදු page එකක්",
    "escaped-page": "නරක review එක escape කරපු page එක",
    "html-rows": "HTML තියෙන review එකක්",
    "html-page": "Review එකේ HTML තියෙන page එක",
    "clean-html": "Clean කරපු, review එකේ HTML",
    "bad-address": "ඇත්තටම code එකක් වෙන link එකක්",
    "csp-page": "Content Security Policy එකක් තියෙන page එක",
    "insert-escaped": "Shop එක review එක escape කරලාම save කරනවා",
    "old-rows": "වෙනස් කරන්න කලින් save කරපු reviews",
    "name-twice": "දෙපාරක් escape වුණ නමක්",
    "html-review": "HTML තියෙන review එකක්",
    "insert-html": "Filter එකට <script> හම්බවුණේ නැහැ, ඒ නිසා save කරනවා",
  },
  components: {
    attacker: {
      name: "Attacker",
      kind: "Internet එකේ ඕනම කෙනෙක්",
      beginner: {
        summary: "නරක කොළ ලියන කෙනෙක්.",
        analogy: "හැම කොළයකම “Simon says” කියලා ලියන ළමයෙක් වගේ.",
        jobs: ["Board එකේ නරක කොළයක් ගහනවා", "නැත්නම් අරන් යන්න ඔයාට දෙනවා"],
      },
      advanced: {
        summary:
          "Form එකකින්, link එකකින්, නැත්නම් තව system එකකින් ඔයාගේ pages වලට text දාන්න පුළුවන් ඕනම කෙනෙක්.",
        howItWorks:
          "Attacker shop එකේ servers වල මුකුත් run කරන්නේ නැහැ, Ana ගේ computer එකට කඩාගෙන යන්නෙත් නැහැ. Text එකක් ලියලා බලාගෙන ඉන්න එක ඇති: shop එක ඒක ගෙනියනවා, Ana ගේ browser එක ඒක run කරනවා.",
        responsibilities: ["Text escape නොකරන තැනක් හොයනවා"],
        inputs: ["Shop එක ආපහු පෙන්නන ඕනම form එකක්, address එකක්, message එකක්"],
        outputs: ["Browser එකකට code වගේ පේන text"],
        technologies: ["Browser එකක් ඇති"],
        examples: ["Run වෙන review එකක්", "නරක text එකක් තියෙන link එකක්"],
        advantages: ["මඟ ඇරුණු එක තැනක් ඇති"],
        limitations: ["හැම තිස්සෙම text විදිහට පෙන්නන තැනක මුකුත් කරන්න බැහැ"],
      },
      talksTo: ["Shop", "Ana’s browser"],
    },
    shop: {
      name: "Shop",
      kind: "Web server (shop.example)",
      beginner: {
        summary: "කොළ කියවන robot ඉන්න play centre එක.",
        analogy: "හැමදාම උදේ පණිවිඩ කියවන school එකක් වගේ.",
        jobs: ["කොළ එකතු කරනවා", "එන හැමෝටම ඒවා දෙනවා"],
      },
      advanced: {
        summary: "Reviews save කරනවා, pages හදනවා, security headers යවනවා.",
        howItWorks:
          "අනිත් අයගේ text අරගෙන, ඒවා HTML වල ආපහු දෙනවා. HTML එකට දාන හැමදේම ඒ තැනට ගැළපෙන විදිහට escape කරන්න ඕනේ. CSP සහ Trusted Types on කරන headers යවන්නෙත්, cookies වලට HttpOnly දාන්නෙත් ඒකමයි.",
        responsibilities: [
          "Reviews type කරපු විදිහටම තියාගන්නවා",
          "HTML එකට දාන හැමදේම escape කරනවා",
          "Content Security Policy එකක් යවනවා",
        ],
        inputs: ["Reviews", "Pages ඉල්ලන requests"],
        outputs: ["HTML pages", "Security headers"],
        technologies: ["Next.js", "Express", "Django", "ඕනම web framework එකක්"],
        examples: ["link එකම ආපහු කියනවා", "පේන්නේ /lamp විතරයි"],
        advantages: ["Escape කරන එක template engine එකකින් හැම page එකක්ම ආරක්ෂා වෙනවා"],
        limitations: ["Browser එකේදී front-end code එක කරන දේ පේන්නේ නැහැ"],
      },
      talksTo: ["Reviews DB", "Ana’s browser"],
    },
    reviews: {
      name: "Reviews DB",
      kind: "Database",
      beginner: {
        summary: "කොළ ඔක්කොම තියෙන board එක.",
        analogy: "හොඳ නරක බලන්නේ නැතුව හැම කොළයක්ම ගහන pinboard එකක් වගේ.",
        jobs: ["හැම කොළයක්ම තියාගන්නවා", "ඒවා කියවන්නේ නැහැ"],
      },
      advanced: {
        summary:
          "Type කරපු දේ වෙනස් කරන්නේ නැතුව තියාගන්නවා. අනතුරුදායක මොකක්ද කියලා ඒකට දැනගන්න බැහැ, ඒක තීරණය වෙන්නේ text එක පෙන්නන තැනින්.",
        howItWorks:
          "එකම review එක spreadsheet එකකදී කරදරයක් නැහැ, නොසැලකිලිමත් page එකකදී code. ඒ නිසා database එක original එක තියාගන්නවා, පෙන්නන හැම තැනක්ම තමන්ගේ escaping එක කරනවා.",
        responsibilities: ["Original text එක තියාගන්නවා"],
        inputs: ["Reviews"],
        outputs: ["ඒ reviews ම, වෙනස් නොකර"],
        technologies: ["PostgreSQL", "MySQL", "MongoDB"],
        examples: ["හැමෝටම save වුණා", "නරක review එකක්"],
        advantages: ["Original එක කවදාවත් නරක් වෙන්නේ නැහැ"],
        limitations: ["ඇතුළේ තියෙන හැමදේම untrusted විදිහට ගන්න වෙනවා"],
      },
      talksTo: ["Shop"],
    },
    browser: {
      name: "Ana’s browser",
      kind: "Browser",
      beginner: {
        summary: "කොළ Ana ට ගේනවා.",
        analogy: "කොළේ ලියලා තියෙන දේ එහෙම්මම කරන, හරිම කීකරු උදව්කාරයෙක් වගේ.",
        jobs: ["Page එක ගේනවා", "ඒකේ ලියලා තියෙන දේ කරනවා"],
      },
      advanced: {
        summary: "HTML කියවලා, scripts run කරලා, CSP, Trusted Types, HttpOnly බලාත්මක කරනවා.",
        howItWorks:
          "shop.example එකෙන් එන ඕනම දෙයක් විශ්වාස කරනවා, මොකද කොයි කොටස ලිව්වේ කවුද කියලා දැනගන්න බැහැ. ඒ නිසා වෙනස පෙන්නන්න ඕනේ shop එක: escape කරලා, තමන්ගේ scripts මොනවද කියලා browser එකට කියලා.",
        responsibilities: [
          "HTML වලින් page එක හදනවා",
          "Origins වෙන වෙනම තියනවා",
          "Shop එකේ policy එකෙන් ඉඩ නොදෙන දේ block කරනවා",
        ],
        inputs: ["Shop එකෙන් එන HTML, scripts, headers", "ඕනම තැනකින් එන links"],
        outputs: ["Page එක", "Shop එකට යන requests"],
        technologies: ["Chrome", "Edge", "Firefox", "Safari"],
        examples: ["list එකේ නැහැ", "check නැත්නම් බැහැ"],
        advantages: ["Page එකේ code එක නොසැලකිලිමත් වුණත් policy එක වැඩ කරනවා"],
        limitations: ["Shop එකේ code එකයි, ඇතුළට ආපු code එකයි වෙන් කරගන්න බැහැ"],
      },
      talksTo: ["Shop", "Product page"],
    },
    page: {
      name: "Product page",
      kind: "Document (the DOM)",
      beginner: {
        summary: "Ana ට පේන දේ. Robot කියවන්නේ, නැත්නම් කීකරු වෙන්නේ මෙතන.",
        analogy: "Stage එකක් වගේ: කොළයක් කියවනවද, ඒක කරනවද කියලා මෙතන පේනවා.",
        jobs: ["Lamp එකයි reviews ටයි පෙන්නනවා", "කොළයකට කීකරු වුණාද කියලා පෙන්නනවා"],
      },
      advanced: {
        summary: "Browser එක හදන DOM එක. Text එකක් code වෙන්නේ මෙතන, shop එකේම origin එකේ.",
        howItWorks:
          "Text එන්න පුළුවන් විදිහ දෙකයි: server එක එවපු HTML වල, නැත්නම් පස්සේ front-end code එක දාද්දී. textContent වගේ ආරක්ෂිත sinks, React ගේ { }, හැම තිස්සෙම text කරනවා. innerHTML වගේ ආරක්ෂිත නැති ඒවා HTML විදිහට කියවනවා.",
        responsibilities: ["අනිත් අයගේ text, text විදිහටම පෙන්නනවා", "HTML දාන්න කලින් clean කරනවා"],
        inputs: ["Server එකෙන් එන HTML", "Front-end code එකෙන් එන values"],
        outputs: ["Ana ට පේන, click කරන දේ"],
        technologies: ["HTML", "JavaScript", "React"],
        examples: ["run වුණා!", "text විතරයි ✓"],
        advantages: ["React කොහොමත් escape කරනවා"],
        limitations: ["එක innerHTML එකකින් ඒක නැති වෙන්න පුළුවන්"],
      },
      talksTo: ["Ana’s browser"],
    },
  },
  badges: {
    nice: "“Nice lamp!”",
    ran: "run වුණා!",
    "reads-page": "page එක කියවනවා",
    "looks-like-ana": "Ana වගේමයි",
    "fake-box": "බොරු sign-in එකක්",
    saved: "හැමෝටම save වුණා",
    "ran-again": "ආයෙත් run වුණා",
    repeats: "link එකම ආපහු කියනවා",
    "nothing-saved": "save වුණේ නැහැ",
    "sees-lamp": "පේන්නේ /lamp විතරයි",
    "own-code": "අපේම code එක දානවා",
    "bad-review": "නරක review එකක්",
    "just-text": "text විතරයි ✓",
    "raw-ran": "raw HTML: run වුණා!",
    cleaned: "clean කළා ✓",
    "link-refused": "නරක link එක ගත්තේ නැහැ ✓",
    slipped: "එකක් ඇතුළට ආවා",
    "not-on-list": "list එකේ නැහැ",
    unchecked: "check නැත්නම් බැහැ",
    "cookie-hidden": "cookie එක හංගලා",
    "nothing-ran": "මුකුත් run වුණේ නැහැ ✓",
    "new-escaped": "අලුත් ඒවා: escape කළා",
    "old-ran": "පරණ එකක් run වුණා!",
    ben: "Ben &amp; Co",
    removes: "<script> අයින් කරනවා",
    "code-removed": "code එක අයින් ✓",
  },
  glossary: {
    xss: {
      term: "Cross-site scripting (XSS)",
      definition: "වෙන කෙනෙක්ගේ text එකක් ඔයාගේ page එකේ code විදිහට run වෙන එක.",
    },
    "untrusted-data": {
      term: "Untrusted data",
      definition: "ඔයාගේ app එක තමන්ම හදපු නැති ඕනම දෙයක්: forms, addresses, save කරපු text, APIs.",
    },
    "same-origin-policy": {
      term: "Same-origin policy",
      definition: "එක site එකක scripts තව site එකක pages වලට යන්න නොදෙන browser නීතිය.",
    },
    "stored-xss": {
      term: "Stored XSS",
      definition: "නරක text එක save වෙලා, page එක open කරන හැමෝටම පෙන්නනවා.",
    },
    "reflected-xss": {
      term: "Reflected XSS",
      definition: "නරක text එක link එකක තියෙනවා, server එක ඒක උත්තරේ ආපහු කියනවා.",
    },
    "dom-based-xss": {
      term: "DOM-based XSS",
      definition: "Page එකේම front-end code එක නරක text එක page එකට දානවා.",
    },
    "source-and-sink": {
      term: "Source and sink",
      definition: "Text එන තැන (address එක), ඒක run වෙන්න පුළුවන් තැන (innerHTML).",
    },
    "output-encoding": {
      term: "Output encoding",
      definition: "Text එක text විදිහටම පෙන්නන්න විශේෂ අකුරු escape කරන එක: < එක &lt; විදිහට.",
    },
    "html-sanitizer": {
      term: "HTML sanitizer",
      definition: "ආරක්ෂිත HTML තියාගෙන, run වෙන්න පුළුවන් හැමදේම අයින් කරන library එකක්.",
    },
    "escape-hatch": {
      term: "Escape hatch",
      definition: "Framework එකක ආරක්ෂාව මඟ අරින පාරක්, dangerouslySetInnerHTML වගේ.",
    },
    csp: {
      term: "Content Security Policy (CSP)",
      definition: "Page එකේ run වෙන්න පුළුවන් scripts මොනවද කියලා browser එකට කියන header එකක්.",
    },
    nonce: {
      term: "Nonce",
      definition: "Site එකේම scripts ලකුණු කරන, හැම page එකකටම අලුත් වෙන random වචනයක්.",
    },
    "trusted-types": {
      term: "Trusted Types",
      definition: "Browser නීතියක්: අනතුරුදායක sinks නිකන් strings ගන්නේ නැහැ, ඒ නිසා values check වෙනවා.",
    },
  },
};
