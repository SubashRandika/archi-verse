import type { LocaleText } from "../../types";
import { siSteps } from "./si-steps";

/**
 * Content Security Policy module, Sinhala. SERVER ONLY.
 * Source: docs/modules/content-security-policy.md (approved 2026-12-08).
 */
export const si: LocaleText = {
  chapters: {
    list: "Guest list එක",
    who: "List එකේ ඉන්නේ කවුද?",
    "real-app": "ඇත්ත app එකක",
  },
  scenarios: {
    "quick-fix": {
      title: "ඉක්මන් විසඳුම",
      summary:
        "Chat box එක කැඩෙනවා, ඒ නිසා කවුරුහරි 'unsafe-inline' දානවා. ඒක ආයෙත් වැඩ, attacker ගේ code එකත් වැඩ.",
    },
    "wristband-never-changed": {
      title: "කවදාවත් මාරු නොවුණ wristband එක",
      summary: "Pages cache කරන්න ඕන නිසා shop එක හැමදාම එකම nonce එක දානවා. Attacker ඒක copy කරනවා.",
    },
  },
  steps: siSteps,
  messages: {
    "page-request": "Lamp එකේ page එක GET කරනවා",
    "chat-request": "Chat box එකේ script එක GET කරනවා",
    "chat-script": "Chat box එකේ script එක",
    "bad-request": "නරක script එක GET කරනවා",
    "bad-script": "නරක script එක",
    "page-open": "Policy එකක් නැති page එක",
    "page-list": "Addresses list එකක් තියෙන page එක",
    "stolen-data": "Script එක කියවපු දේ යවන්න හදනවා",
    "picture-request": "Helper site එකෙන් පින්තූරයක් GET කරනවා",
    picture: "පින්තූරේ",
    "page-upload": "ඉඩ තියෙන address එකක නරක script එකක් තියෙන page එක",
    "upload-request": "කවුරුහරි upload කරපු script එකක් GET කරනවා",
    "upload-script": "Upload කරපු script එක",
    "page-nonce": "Nonce එක 4Xb2 වෙන page එක",
    "page-nonce-next": "අලුත් nonce එකක් තියෙන page එක: 9Km7",
    "wants-more": "Chat box එක දෙවෙනි script එකක් ගේන්න හදනවා",
    "page-dynamic": "Nonce එකකුයි strict-dynamic එකයි තියෙන page එක",
    "more-request": "දෙවෙනි script එක GET කරනවා",
    "more-script": "Chat box එකේ දෙවෙනි script එක",
    "page-report": "Test කරන policy එකක් තියෙන page එක",
    report: "Report එකක්: මේක block වෙන්න තිබුණා",
    "page-hash": "Hash එකක් තියෙන, කලින් හදපු page එකක්",
    "page-inline-chat": "Chat එකට inline code තියෙන page එක",
    "page-unsafe": "'unsafe-inline' තියෙන page එක",
    "page-copied": "Review එකක copy කරපු nonce එකක් තියෙන page එක",
  },
  components: {
    shop: {
      name: "Shop",
      kind: "Web server (shop.example)",
      beginner: {
        summary: "Ana ගේ අම්මා. කාටද invite කරන්නේ කියලා තීරණය කරන්නේ එයා.",
        analogy: "School trip එකට list එක හදන teacher කෙනෙක් වගේ.",
        jobs: ["List එක ලියනවා", "Wristbands දෙනවා"],
      },
      advanced: {
        summary: "හැම response එකක් එක්කම policy එක යවනවා, තමන්ගේ scripts ලකුණු කරනවා.",
        howItWorks:
          "හැම page එකකටම nonce එකක් හදලා, Content-Security-Policy header එකටයි තමන්ගේ template එකේ script tags වලටයි දානවා. කලින් හදපු pages වලට ඒ වෙනුවට hashes. Reports එන්නෙත් මෙතනට.",
        responsibilities: [
          "හැම response එකක් එක්කම policy එකක් යවනවා",
          "හැම පාරම අලුත් nonce එකක් හදනවා",
          "Reports කියවනවා",
        ],
        inputs: ["Pages ඉල්ලන requests", "Violation reports"],
        outputs: ["Policy එකක් තියෙන pages"],
        technologies: ["Next.js (proxy.ts)", "Express with Helmet", "nginx", "CDN එකක්"],
        examples: ["දැන් හැදුවා: nonce", "නවත්තනවා: chat"],
        advantages: ["එක header එකකින් මුළු page එකම ආරක්ෂා වෙනවා"],
        limitations: ["Script එක ඇතුළට ආපු bug එක නැති වෙන්නේ නැහැ"],
      },
      talksTo: ["Ana’s browser"],
    },
    browser: {
      name: "Ana’s browser",
      kind: "Browser",
      beginner: {
        summary: "List එක පිළිපදින, දොර ළඟ ඉන්න මාමා.",
        analogy: "කතා කරලා රවට්ටන්න බැරි, දොර ළඟ ඉන්න කෙනෙක් වගේ.",
        jobs: ["දොර ළඟදී හැමෝම check කරනවා", "නවත්තපු අය ලියාගන්නවා"],
      },
      advanced: {
        summary: "Policy එක කියවලා, හැම script එකක්ම, පින්තූරයක්ම, connection එකක්ම ඒකත් එක්ක බලනවා.",
        howItWorks:
          "මොනවාහරි ගේන්න, run කරන්න කලින් ගැළපෙන directive එක, නැත්නම් default-src බලනවා. Script එකක nonce එක හෝ hash එක, allowlist එකක නම් address එක, තියෙනවා නම් ඒක ඇතුළට ගන්නවා. නැති ඒවා block කරනවා, policy එකේ තැනක් කියලා තියෙනවා නම් report කරනවා.",
        responsibilities: [
          "Policy එක බලාත්මක කරනවා",
          "ලකුණක් නැති inline code ගන්නේ නැහැ",
          "Reports යවනවා",
        ],
        inputs: ["Page එකකුයි ඒකේ policy එකයි"],
        outputs: ["ඉඩ තියෙන දේ විතරයි", "Violation reports"],
        technologies: ["Chrome", "Edge", "Firefox", "Safari"],
        examples: ["list: shop + helper", "nonce හරි ✓"],
        advantages: ["Page එකේ code එක නොසැලකිලිමත් වුණත් වැඩ කරනවා"],
        limitations: ["හොඳ වෙන්නේ ලැබෙන policy එක හොඳ තරමට විතරයි"],
      },
      talksTo: ["Shop", "Product page", "Helper site", "Attacker’s site"],
    },
    page: {
      name: "Product page",
      kind: "Document",
      beginner: {
        summary: "Party එක තියෙන තැන.",
        analogy: "Guests ලා පිරුණු සාලයක් වගේ.",
        jobs: ["විනෝදේ තියෙන්නේ මෙතන", "වැරදි guest කෙනෙක් ආවොත් නරක් වෙනවා"],
      },
      advanced: {
        summary:
          "Policy එක ආරක්ෂා කරන document එක. ඇතුළට ආපු scripts මෙතන run වෙනවා, shop එකේ අයිති ඔක්කොම එක්ක.",
        howItWorks:
          "හැදෙන්නේ shop එකේ HTML වලින්, ඒකේ අනිත් අයගේ text ත් තියෙන්න පුළුවන්. ඇතුළේ තියෙන හැම script එකකටම එකම අයිති, ඒ නිසා policy එක දොර ළඟදී තීරණය කරනවා: script එකක් සම්පූර්ණයෙන්ම run වෙනවා, නැත්නම් run වෙන්නෙම නැහැ.",
        responsibilities: ["ඉඩ තියෙන scripts run කරනවා"],
        inputs: ["Shop එකෙන් එන HTML", "ඇතුළට ආපු scripts"],
        outputs: ["Ana ට පේන, click කරන දේ"],
        technologies: ["HTML", "JavaScript", "React"],
        examples: ["chat: run වෙනවා", "නරක script එක run වුණා!"],
        advantages: ["Strict policy එකකට වෙනස් කරන්න වෙන්නේ ටිකයි"],
        limitations: ["onclick code සහ javascript: links අයින් කරන්න වෙනවා"],
      },
      talksTo: ["Ana’s browser"],
    },
    helper: {
      name: "Helper site",
      kind: "Third party (helper.example)",
      beginner: {
        summary: "Ana ගේ අම්මා invite කරපු magician.",
        analogy: "Party එකකට ගෙන්නන clown කෙනෙක් වගේ: guest කෙනෙක්, හැබැයි පවුලේ නෙවෙයි.",
        jobs: ["වැඩක් ඇති දෙයක් කරනවා", "හාවෙක් ගේනවා"],
      },
      advanced: {
        summary:
          "Shop එකට ඕන script එකක් දෙන third party එකක්: chat, analytics, payment. තව scripts ගේන්නත් පුළුවන්.",
        howItWorks:
          "ඒකේ script එක run වෙන්නේ shop එකේ page එකේ, shop එකේ අයිති එක්ක, ඒ නිසා invite කරන එක විශ්වාසය ගැන දෙයක්. Nonce එකකින් shop එක invite කරන්නේ ඒ script එක විතරයි. strict-dynamic නම් ඒ script එක ගේන ඒවාත් එනවා.",
        responsibilities: ["පොරොන්දු වුණ script එක විතරක් දෙනවා"],
        inputs: ["Browser එකෙන් එන requests"],
        outputs: ["Scripts", "පින්තූර"],
        technologies: ["Chat widgets", "Analytics", "Tag managers", "Public script CDNs"],
        examples: ["2වෙනි script: නැවැත්තුවා", "address එක list එකේ"],
        advantages: ["Shop එකට වැඩ ගොඩක් අඩු වෙනවා"],
        limitations: ["ඒක hack වුණොත් shop එකේ page එකත් hack වෙනවා"],
      },
      talksTo: ["Ana’s browser"],
    },
    attacker: {
      name: "Attacker’s site",
      kind: "Web server (bad.example)",
      beginner: {
        summary: "කවුරුත් invite නොකරපු දඟ ළමයා.",
        analogy: "පාරේ හැම දොරක්ම ඇරෙනවද කියලා බලන කෙනෙක් වගේ.",
        jobs: ["ඇතුළට එන්න හදනවා", "පුළුවන් නම් cake එක කනවා"],
      },
      advanced: {
        summary:
          "Inject කරපු tag එකක් පෙන්නන script එක තියෙන තැන. හොඳ policy එකක් තියෙනවා නම් browser එක එතනට යන්නෙම නැහැ.",
        howItWorks:
          "Attacker, review එකකින් වගේ, shop එකේ page එකට script tag එකක් දාලා බලාගෙන ඉන්නවා. Policy එකක් නැත්නම් browser එක script එක ගෙනල්ලා run කරනවා. තියෙනවා නම් request එකට කලින්ම නවතිනවා.",
        responsibilities: ["මුකුත් නැහැ: මේක shop එකේ නෙවෙයි"],
        inputs: ["Inject කරපු tag එකක් නිසා එන requests"],
        outputs: ["Shop එකට ඕන නැති script එකක්"],
        technologies: ["ඕනම web server එකක්"],
        examples: ["list එකේ නැහැ", "wristband නැහැ"],
        advantages: ["Policy එකක් නැති එක page එකක් ඇති"],
        limitations: ["හැම පාරම අලුත් වෙන nonce එකක් දැනගන්න බැහැ"],
      },
      talksTo: ["Ana’s browser"],
    },
  },
  badges: {
    "chat-runs": "chat: run වෙනවා",
    "bad-ran": "නරක script එක run වුණා!",
    list: "list: shop + helper",
    "not-on-list": "list එකේ නැහැ",
    "one-in": "එකක් ඇතුළට ආවා",
    "may-not-send": "එතනට යවන්න බැහැ",
    "picture-ok": "පින්තූරේ: පුළුවන්",
    "address-ok": "address එක list එකේ",
    "band-one": "wristband: 4Xb2",
    "band-two": "wristband: 9Km7",
    "no-band": "wristband නැහැ",
    "second-stopped": "2වෙනි script: නැවැත්තුවා",
    "may-bring": "guests ලට guests ගේන්න පුළුවන්",
    "chat-works": "chat: වැඩ ✓",
    test: "test: නවත්තන්නේ නැහැ",
    "would-stop": "නවත්තනවා: chat",
    "for-real": "දැන් ඇත්තටම ✓",
    "built-now": "දැන් හැදුවා: nonce",
    "nonce-ok": "nonce හරි ✓",
    "ready-made": "කලින් හදපු: hash",
    "hash-ok": "hash හරි ✓",
    "no-match": "ගැළපෙන්නේ නැහැ",
    "chat-broken": "chat: කැඩිලා",
    "inline-all": "inline: ඔක්කොම පුළුවන්",
    "bad-code-ran": "නරක code එක run වුණා!",
    always: "හැමදාම: 4Xb2",
    copied: "copy කළා: 4Xb2",
    "band-copied": "wristband: 4Xb2?",
  },
  glossary: {
    csp: {
      term: "Content Security Policy (CSP)",
      definition: "Page එකකට ගේන්න, run කරන්න පුළුවන් මොනවද කියලා browser එකට කියන header එකක්.",
    },
    "injected-script": {
      term: "Injected script",
      definition: "Site එකක තමන්ගේම page එකට ඇතුළු වෙන attacker කෙනෙක්ගේ code එකක් (XSS).",
    },
    directive: {
      term: "Directive",
      definition: "Policy එකක එක නීතියක්, scripts වලට script-src වගේ.",
    },
    "inline-script": {
      term: "Inline script",
      definition: "වෙනම file එකක නෙවෙයි, page එක ඇතුළේම ලියපු code.",
    },
    "fetch-directive": {
      term: "Fetch directive",
      definition: "එක වර්ගයක දේවල් එන්න පුළුවන් කොහෙන්ද කියන නීතියක්, img-src වගේ.",
    },
    allowlist: {
      term: "Allowlist",
      definition: "ඉඩ තියෙන දේවල් list එකක්. CSP එකක නම්: scripts එන්න පුළුවන් addresses.",
    },
    "strict-csp": {
      term: "Strict CSP",
      definition: "විශ්වාස කරන හැම script එකක්ම nonce එකකින් හෝ hash එකකින් ලකුණු කරන policy එකක්.",
    },
    nonce: {
      term: "Nonce",
      definition: "Site එකේම scripts ලකුණු කරන, හැම response එකකටම අලුත් වෙන random වචනයක්.",
    },
    "strict-dynamic": {
      term: "strict-dynamic",
      definition: "Policy එකක වචනයක්: විශ්වාස කරන script එකකට තව scripts ගේන්න පුළුවන්.",
    },
    "report-only-mode": {
      term: "Report-only mode",
      definition: "Test එකක්: block වෙන්න තියෙන දේ browser එක report කරනවා, block කරන්නේ නැහැ.",
    },
    "violation-report": {
      term: "Violation report",
      definition: "මොනවාහරි policy එක කැඩුවා කියලා browser එක site එකට යවන පණිවිඩයක්.",
    },
    hash: {
      term: "Hash",
      definition: "Script එකක ඇතුළේ තියෙන දේ fingerprint එක. එක අකුරක් මාරු වුණොත් ඒකත් මාරුයි.",
    },
    sri: {
      term: "Subresource Integrity (SRI)",
      definition: "Script tag එකේ තියෙන hash එකක්, ගැළපෙනවා නම් විතරක් browser එක file එක run කරන්න.",
    },
  },
};
