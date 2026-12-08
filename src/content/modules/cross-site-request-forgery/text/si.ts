import type { LocaleText } from "../../types";
import { siSteps } from "./si-steps";

/**
 * Cross-Site Request Forgery module, Sinhala. SERVER ONLY.
 * Source: docs/modules/cross-site-request-forgery.md (approved 2026-12-08).
 */
export const si: LocaleText = {
  chapters: {
    happens: "මේක වෙන්නේ කොහොමද",
    "keep-out": "එන්න දෙන්නේ නැහැ",
    "real-app": "ඇත්ත app එකක",
  },
  scenarios: {
    "signed-in-as-someone-else": {
      title: "වෙන කෙනෙක් විදිහට sign in",
      summary:
        "වෙන site එකක් Ana ව attacker ගේ account එකට sign in කරනවා, එයා card එක එතන save කරනවා. Sign-in form එකටත් ආරක්ෂාව ඕනේ.",
    },
    "blog-next-door": {
      title: "අල්ලපු ගෙදර blog එක",
      summary:
        "Shop එකේම blog එක hack වෙලා. SameSite ඒකේ requests වලට ඉඩ දෙනවා, තද check එකක් දෙන්නේ නැහැ.",
    },
  },
  steps: siSteps,
  messages: {
    "own-submit": "Shop එකේ page එක form එක යවනවා",
    "other-submit": "වෙන site එකක page එකක් ඒ form එකම යවනවා",
    "blog-submit": "Blog එකේ page එක ඒ form එකම යවනවා",
    "own-post": "Shop එකේ page එකෙන් POST /address",
    "forged-post": "වෙන site එකක page එකකින් POST /address",
    "saved-200": "Address එක save වුණා",
    "json-try": "වෙන site එකක page එකක් JSON යවන්න හදනවා",
    preflight: "Browser එක අහනවා: other.example එකට මේක යවන්න පුළුවන්ද?",
    "preflight-no": "අවසර නැහැ",
    "other-link": "වෙන site එකක page එකක link එකක්",
    "link-get": "වෙන site එකක link එකකින් GET /address/change",
    "address-page": "Address page එක, වෙනස් වෙලා නැහැ",
    "token-page": "Token එකක් තියෙන, shop එකේ form එක",
    "token-post": "Token එකත් එක්ක POST /address",
    "refused-403": "403: බැහැ",
    "action-post": "Shop එකේ page එක call කරපු Server Action එකක්",
    "action-200": "Action එකේ උත්තරේ",
    "forged-action": "වෙන site එකක page එකක් call කරපු Server Action එකක්",
    "action-refused": "Next.js බැහැ කියනවා",
    "forged-api": "වෙන site එකක page එකකින් POST /api/address",
    "no-cookie-post": "වෙන site එකක page එකකින් POST /address, cookie එක නැතුව",
    "ask-password": "ඔයාගේ password එක දෙන්න",
    "own-password": "Ana password එක දෙනවා",
    "password-post": "Password එකත් එක්ක POST /address",
    "other-sign-in": "වෙන site එකක page එකක් sign-in form එක යවනවා",
    "forged-sign-in": "Attacker ගේ password එකෙන් POST /sign-in",
    "wrong-cookie": "Attacker ගේ account එකට cookie එකක්",
    "own-card": "Ana card එක save කරනවා",
    "card-post": "Attacker ගේ cookie එකත් එක්ක POST /cards",
    "card-200": "Card එක save වුණා",
    "same-site-post": "Blog එකේ page එකෙන් POST /address",
  },
  components: {
    "shop-page": {
      name: "Shop’s page",
      kind: "shop.example එකේ page එකක්",
      beginner: {
        summary: "Ana ගේම කොළේ.",
        analogy: "ඔයාගේම අකුරින් ලියපු කොළයක් වගේ.",
        jobs: ["Ana ට ඕන දේ කියනවා", "රහස් වචනේ දන්නවා"],
      },
      advanced: {
        summary: "Shop එකේම origin එකේ page එකක්. Token එක කියවන්න පුළුවන්, requests same-origin.",
        howItWorks:
          "Shop එක මේක යවනවා, token එකක් පාවිච්චි කරනවා නම් form එකේ ඒකත් තියෙනවා. Ana form එක යවද්දී browser එක එයාගේ cookie එකයි Sec-Fetch-Site: same-origin ඒකයි දානවා. ඇතුළේ තියෙන දේ වෙන කිසිම page එකකට කියවන්න බැහැ.",
        responsibilities: ["Token එක ආපහු යවනවා", "දේවල් වෙනස් කරන්නේ POST වගේ ඒවායින් විතරයි"],
        inputs: ["Shop එකෙන් එන HTML", "Ana type කරන දේ"],
        outputs: ["Ana යවන්න හිතපු requests"],
        technologies: ["HTML forms", "fetch()", "React"],
        examples: ["දන්නවා: k7Q2"],
        advantages: ["Same-origin policy එක ඇතුළේ තියෙන දේ ආරක්ෂා කරනවා"],
        limitations: ["ඇතුළට එන script එකකටත් (XSS) ඒ අයිතිම තියෙනවා"],
      },
      talksTo: ["Ana’s browser"],
    },
    "other-page": {
      name: "Another site’s page",
      kind: "other.example එකේ page එකක්",
      beginner: {
        summary: "නාඳුනන කෙනාගේ කොළේ.",
        analogy: "ඔයාට හොරෙන් ඔයාගේ බල්ලාට කතා කරන කෙනෙක් වගේ.",
        jobs: ["Bag එකට කොළයක් දානවා", "උත්තරේ ඇහෙන්නේ නැහැ"],
      },
      advanced: {
        summary:
          "වෙන site එකක ඕනම page එකක්. Browser එකෙන් shop එකට requests යවන්න පුළුවන්, උත්තර කියවන්න බැහැ.",
        howItWorks:
          "ඒකේ shop එකට යන link එකක්, පින්තූරයක්, form එකක් තියෙන්න පුළුවන්. Web එකේ හැමදාම ඒකට ඉඩ තියෙනවා. SameSite බැහැ කියන්නේ නැත්නම්, browser එක shop එකේ cookies එක්කම request එක යවනවා.",
        responsibilities: ["මුකුත් නැහැ: මේක shop එකේ නෙවෙයි"],
        inputs: ["Ana ගේ visit එකක්"],
        outputs: ["Ana යවපු නැති requests"],
        technologies: ["ඕනම web page එකක්"],
        examples: ["උත්තරේ පේන්නේ නැහැ", "JSON: ගියේ නැහැ"],
        advantages: ["Web එක වැඩ කරන්නේ sites අතර links වලින්"],
        limitations: ["Token එක දන්නේ නැහැ, ආපු තැන හංගන්නත් බැහැ"],
      },
      talksTo: ["Ana’s browser"],
    },
    "blog-page": {
      name: "Blog’s page",
      kind: "blog.shop.example එකේ page එකක්",
      beginner: {
        summary: "එකම building එකේ අල්ලපු ගෙදරින් ආපු කොළයක්.",
        analogy: "ඔයාගේ තට්ටුවේම, වෙන දොරක් පිටිපස්සේ ඉන්න කෙනෙක් වගේ.",
        jobs: ["Shop එක ගැන කතා කියනවා", "පවුලේ කෙනෙක් වගේ පේනවා"],
      },
      advanced: {
        summary: "Subdomain එකක page එකක්: shop එකේම site එක, හැබැයි වෙන origin එකක්.",
        howItWorks:
          "Shop එකට යන ඒකේ requests same-site, ඒ නිසා SameSite cookies ත් යනවා. හැබැයි origin එක වෙනස්, ඒ නිසා shop එකේ pages කියවන්න බැහැ, Sec-Fetch-Site කියන්නේ same-origin නෙවෙයි same-site කියලා.",
        responsibilities: ["Shop එක තරම්ම ආරක්ෂිත වෙනවා, නැත්නම් shop එක විශ්වාස කරන්නේ නැහැ"],
        inputs: ["Ana ගේ visit එකක්"],
        outputs: ["Same-site requests"],
        technologies: ["WordPress", "ඕනම web server එකක්"],
        examples: ["same-site එකෙන්"],
        advantages: ["වෙන team එකකට බලාගන්න පුළුවන්"],
        limitations: ["ඒක hack වුණොත් SameSite ආරක්ෂාවක් නෙවෙයි"],
      },
      talksTo: ["Ana’s browser"],
    },
    browser: {
      name: "Ana’s browser",
      kind: "Browser",
      beginner: {
        summary: "හැම කොළයක්ම ගෙනියන බල්ලා.",
        analogy: "ඕනම කෙනෙක්ගෙන් කොළ ගන්න, යාළු බල්ලෙක් වගේ.",
        jobs: ["කොළ ගෙනියනවා", "හැම වෙලේම Ana ගේ පටිය දාගෙන"],
      },
      advanced: {
        summary:
          "Requests යවනවා, cookies දානවා, හැම request එකක්ම ආවේ කොහෙන්ද කියලා server එකට කියනවා.",
        howItWorks:
          "කොයි page එක ඇහුවත්, හැම request එකකටම යන තැනේ cookies හොයලා දානවා. Pages වලට වෙනස් කරන්න බැරි Origin සහ Sec-Fetch-Site ත් දානවා. Form එකකට යවන්න බැරි ඕනම දෙයකට මුලින් server එකෙන් අහනවා.",
        responsibilities: [
          "SameSite ඉඩ දෙන cookies දානවා",
          "Request එක ආවේ කාගෙන්ද කියලා ඇත්ත කියනවා",
          "වෙන origins වල pages වලට උත්තර දෙන්නේ නැහැ",
        ],
        inputs: ["Sites ගොඩක pages"],
        outputs: ["Cookies, Origin, Sec-Fetch-Site එක්ක requests"],
        technologies: ["Chrome", "Edge", "Firefox", "Safari"],
        examples: ["cookie එක දානවා", "cross-site එකෙන්"],
        advantages: ["Page එකකට ඒකේ headers බොරුවට හදන්න බැහැ"],
        limitations: ["Ana ට ඕන මොකක්ද කියලා දන්නේ නැහැ"],
      },
      talksTo: ["Shop", "Shop’s page", "Another site’s page", "Blog’s page"],
    },
    shop: {
      name: "Shop",
      kind: "Web server (shop.example)",
      beginner: {
        summary: "කොළේ ඇත්තටම ලිව්වේ කවුද කියලා හොයාගන්න ඕන කඩේ මාමා.",
        analogy: "ලියුම ඇත්තටම අම්මගෙන්ද කියලා බලන teacher කෙනෙක් වගේ.",
        jobs: ["පටිය බලනවා", "රහස් වචනේ, නැත්නම් ආවේ කොහෙන්ද කියලා අහනවා"],
      },
      advanced: {
        summary: "Server එක. දෙයක් වෙනස් කරන්න කලින් cookie එකට වඩා දේවල් බලනවා.",
        howItWorks:
          "Sign in වෙලා ඉන්නේ කවුද කියලා cookie එක කියනවා. ඇහුවේ shop එකේම page එකද කියලා token එකක්, නැත්නම් Sec-Fetch-Site සහ Origin කියනවා. දෙකම හරි නම් විතරයි දෙයක් වෙනස් කරන්නේ. GET requests වලින් පෙන්නනවා විතරයි.",
        responsibilities: [
          "GET එකකින් මුකුත් වෙනස් කරන්නේ නැහැ",
          "හැම වෙනසකටම token එකක් හෝ ආපු තැන බලනවා",
          "වැදගත්ම දේට ආයෙත් password එක අහනවා",
        ],
        inputs: ["Cookie එකක් එක්ක requests"],
        outputs: ["Tokens තියෙන pages", "විශ්වාස නැති requests වලට 403"],
        technologies: ["Next.js", "Express", "Django", "Rails"],
        examples: ["වචනේ නැහැ: බැහැ", "cross-site: බැහැ"],
        advantages: ["එක තැනක එක check එකකින් හැම route එකක්ම ආරක්ෂා කරන්න පුළුවන්"],
        limitations: ["අමතක වුණ එක route එකක් attack එකකට ඇති"],
      },
      talksTo: ["Ana’s browser"],
    },
  },
  badges: {
    "address-ana": "address: Ana ගේ",
    "address-changed": "address එක මාරුයි!",
    adds: "cookie එක දානවා",
    "adds-again": "ආයෙත් දානවා",
    found: "8f3a = Ana ✓",
    "cant-read": "උත්තරේ පේන්නේ නැහැ",
    "form-arrived": "form: ආවා",
    "asks-first": "මුලින් අහනවා",
    "json-never": "JSON: ගියේ නැහැ",
    "link-changed": "link එකෙන් මාරු වුණා!",
    "only-looked": "බැලුවා විතරයි ✓",
    knows: "දන්නවා: k7Q2",
    "word-ok": "k7Q2 ✓",
    "no-word": "වචනේ නැහැ: බැහැ",
    "from-origin": "same-origin එකෙන්",
    "origin-ok": "same-origin ✓",
    "from-cross": "cross-site එකෙන්",
    "cross-refused": "cross-site: බැහැ",
    "host-ok": "Origin = Host ✓",
    "host-refused": "Origin ≠ Host: බැහැ",
    "api-unchecked": "API route: check නැහැ",
    "no-cookie": "SameSite: cookie නැහැ",
    password: "password එක දෙන්න",
    "wrong-cookie": "cookie: attacker ගේ",
    "wrong-account": "card: attacker ගේ account",
    "from-same": "same-site එකෙන්",
    "same-accepted": "same-site: ගත්තා!",
    "same-refused": "same-site: බැහැ",
  },
  glossary: {
    csrf: {
      term: "Cross-site request forgery (CSRF)",
      definition: "වෙන site එකක් ඔයාගේ browser එකෙන් ඔයාට ඕන නැති request එකක් යවන එක.",
    },
    "state-changing-request": {
      term: "State-changing request",
      definition: "Address එකක් save කරනවා වගේ, server එකේ දෙයක් වෙනස් කරන request එකක්.",
    },
    "ambient-authority": {
      term: "Ambient authority",
      definition: "Browser එක හැම වෙලේම දාන cookie එකක් වගේ, තමන්ම පාවිච්චි වෙන බලයක්.",
    },
    "confused-deputy": {
      term: "Confused deputy",
      definition: "වැඩේ කරන්න බලය තියෙන, ඒක වෙන කෙනෙක්ට පාවිච්චි කරන්න රැවටුණ කෙනෙක්.",
    },
    "simple-request": {
      term: "Simple request",
      definition: "Form එකකට යවන්න පුළුවන් වගේ request එකක්. ඕනම site එකකට යවන්න පුළුවන්.",
    },
    "preflight-request": {
      term: "Preflight request",
      definition: "අමුතු දෙයක් යවන්න කලින් browser එක server එකෙන් අහන ප්‍රශ්නය.",
    },
    "safe-method": {
      term: "Safe method",
      definition: "GET වගේ, කියවනවා විතරක් මිසක් මුකුත් වෙනස් නොකළ යුතු HTTP method එකක්.",
    },
    "csrf-token": {
      term: "CSRF token",
      definition: "Site එකේම forms වල තියෙන, වෙන sites දන්නේ නැති රහස් random value එකක්.",
    },
    "fetch-metadata": {
      term: "Fetch metadata",
      definition: "Request එක ආවේ කාගෙන්ද කියලා browser එක කියන headers, Sec-Fetch-Site වගේ.",
    },
    origin: {
      term: "Origin",
      definition: "Page එකක scheme, host, port එක. ඒක කියන header එකේ නමත් ඒකමයි.",
    },
    "server-action": {
      term: "Server Action",
      definition: "Page එකකින් call කරන, server එකේ run වෙන Next.js function එකක්.",
    },
    "defence-in-depth": {
      term: "Defence in depth",
      definition: "ආරක්ෂාව layers කිහිපයක්, එක වැරැද්දක් මදි වෙන විදිහට.",
    },
    "re-authentication": {
      term: "Re-authentication",
      definition: "වැදගත් දෙයකට කලින් ආයෙත් password එක අහන එක.",
    },
  },
};
