import type { LocaleText } from "../../types";
import { siSteps } from "./si-steps";

/**
 * Cross-Origin Resource Sharing module, Sinhala. SERVER ONLY.
 * Source: docs/modules/cross-origin-resource-sharing.md (approved 2026-12-08).
 */
export const si: LocaleText = {
  chapters: {
    "why-no": "Browser එක බැහැ කියන්නේ ඇයි",
    asking: "මුලින් අහනවා",
    "real-app": "ඇත්ත app එකක",
  },
  scenarios: {
    "mixed-up-copy": {
      title: "මාරු වුණ copy එක",
      summary:
        "CDN එක උත්තරයක copy එකක් තියාගන්නවා, ඒකේ තියෙන්නේ එක page එකක නම. ඊළඟ page එකට එන්නෙත් ඒක, CORS error එකක් එක්ක.",
    },
    "everyone-may-read": {
      title: "හැමෝටම කියවන්න පුළුවන්",
      summary:
        "Error එකක් නැති කරගන්න API එක ඕනම origin එකකට, cookies එක්ක, ඉඩ දෙනවා. දැන් ඕනම site එකකට Ana ගේ orders කියවන්න පුළුවන්.",
    },
  },
  steps: siSteps,
  messages: {
    "lamp-fetch": "Page එකට lamp එකේ ගාණ ඕනේ",
    "lamp-request": "ගාණ GET කරනවා, shop.example ට",
    "lamp-request-other": "ගාණ GET කරනවා, other.example ට",
    "lamp-plain": "ගාණ, CORS headers නැතුව",
    "lamp-allowed": "ගාණ: shop.example ට කියවන්න පුළුවන්",
    "cors-failed": "Page එකට කියන්නේ මෙච්චරයි",
    "review-fetch": "Page එකට JSON විදිහට review එකක් යවන්න ඕනේ",
    preflight: "Browser එක අහනවා: shop.example ට මේක යවන්න පුළුවන්ද?",
    "preflight-yes": "පුළුවන්, ඊළඟ තත්පර 600ට",
    "review-post": "Review එක POST කරනවා",
    "review-created": "Review එක save වුණා",
    "orders-fetch": "Page එකට Ana ගේ orders ඕනේ",
    "orders-request": "Orders GET කරනවා, cookie එක නැතුව",
    "orders-401": "401: ඔයා කවුද?",
    "orders-fetch-cookie": "Page එකට Ana ගේ orders ඕනේ, cookie එකත් එක්ක",
    "orders-request-cookie": "Orders GET කරනවා, cookie එකත් එක්ක",
    "orders-star": "Orders: හැමෝටම කියවන්න පුළුවන්",
    "orders-allowed": "Orders: shop.example ට කියවන්න පුළුවන්",
    "lamp-500": "500: API එක crash වුණා",
    "own-fetch": "Page එක තමන්ගේම address එකෙන් ඉල්ලනවා",
    "own-request": "shop.example එකෙන් ගාණ GET කරනවා",
    "passed-request": "CDN එක ඒක API එකට යවනවා",
    "lamp-for-shop": "ගාණ: shop.example ට කියවන්න පුළුවන් (cache කරපු)",
    "lamp-for-other": "ගාණ: other.example ට කියවන්න පුළුවන්",
    "orders-other": "වෙන site එකක page එකකට Ana ගේ orders ඕනේ",
    "orders-request-other": "Orders GET කරනවා, other.example ට, cookie එකත් එක්ක",
    "orders-any-name": "Orders: other.example ට කියවන්න පුළුවන්",
  },
  components: {
    "shop-page": {
      name: "Shop’s page",
      kind: "Document (shop.example)",
      beginner: {
        summary: "ලියුම් ලියන Ana.",
        analogy: "දෙයක් ඉල්ලලා, උත්තරේ එනකම් බලාගෙන ඉන්න ළමයෙක් වගේ.",
        jobs: ["දේවල් ඉල්ලනවා", "ලැබෙන්නේ අම්මා දෙන දේ විතරයි"],
      },
      advanced: {
        summary:
          "https://shop.example එකේ page එකක්. API එක ඒ origin එකට ඉඩ දෙනවා නම්, ඒකේ scripts වලට උත්තර කියවන්න පුළුවන්.",
        howItWorks:
          "ඒකේ scripts fetch() call කරනවා. Browser එක request එකට page එකේ origin එක දානවා, page එකට ඒක මාරු කරන්න බැහැ. අවසරය නැත්නම්, script එකට හේතුවක් නැති error එකක් එනවා.",
        responsibilities: ["ඕන වෙලාවට විතරක් cookies ඉල්ලනවා", "Fail වෙන fetch එකක් බලාගන්නවා"],
        inputs: ["Browser එක දෙන උත්තර"],
        outputs: ["API එකට යන requests"],
        technologies: ["fetch()", "React", "TanStack Query"],
        examples: ["ගාණ: 25 ✓", "CORS error"],
        advantages: ["ඒකේ CORS settings මුකුත් ඕනේ නැහැ"],
        limitations: ["තමන්ටම අවසර දෙන්න බැහැ"],
      },
      talksTo: ["Ana’s browser"],
    },
    "other-page": {
      name: "Another site’s page",
      kind: "Document (other.example)",
      beginner: {
        summary: "වෙන කෙනෙක්ගේ ළමයෙක්. හොඳ කෙනෙක් වෙන්නත් පුළුවන්, නැති වෙන්නත් පුළුවන්.",
        analogy: "ඔයාගේ ලියුම කියවන්න ආස, පාරෙන් එහා ගෙදර කොල්ලා වගේ.",
        jobs: ["එයත් දේවල් ඉල්ලනවා", "එයාට නොවන දේ කියවන්න බැහැ"],
      },
      advanced: {
        summary:
          "වෙන ඕනම origin එකක page එකක්. Requests යවන්න පුළුවන්, හැබැයි කියවන්න පුළුවන් API එක ඉඩ දෙන දේ විතරයි.",
        howItWorks:
          "ඒකත් ඒ API එකම, ඒ fetch() එකෙන්ම call කරනවා. වෙනස Origin header එක විතරයි, ඒ නිසා ඉඩ දෙනවද කියලා API එකට තීරණය කරන්න පුළුවන්: partner කෙනෙක්ගේ page එකකට සමහරවිට, නාඳුනන එකකට නැහැ.",
        responsibilities: ["මුකුත් නැහැ: මේක shop එකේ නෙවෙයි"],
        inputs: ["API එක ඒ origin එකට ඉඩ දෙනවා නම්, උත්තර"],
        outputs: ["API එකට යන requests"],
        technologies: ["ඕනම web page එකක්"],
        examples: ["CORS error", "Ana ගේ orders කියවනවා!"],
        advantages: ["අවසර තියෙනවා නම්, partners ලට API එකෙන් දේවල් හදන්න පුළුවන්"],
        limitations: ["අවසර නැත්නම්, යවන්න පුළුවන්, කියවන්න බැහැ"],
      },
      talksTo: ["Ana’s browser"],
    },
    browser: {
      name: "Ana’s browser",
      kind: "Browser",
      beginner: {
        summary: "ලියුම් අරින අම්මා.",
        analogy: "පාර්සලයක් දෙන්න කලින් බලන customs මාමා කෙනෙක් වගේ.",
        jobs: ["හැම ලියුමක්ම අරිනවා", "ඒකේ නම බලනවා", "පාර්සලයකට මුලින් call කරනවා"],
      },
      advanced: {
        summary:
          "හැම request එකක්ම Origin එකත් එක්ක යවනවා, ඕන නම් මුලින් අහනවා, headers ඉඩ දෙනවා නම් විතරක් උත්තරේ page එකට දෙනවා.",
        howItWorks:
          "Page එකේ origin එකයි address එකයි සංසන්දනය කරනවා. වෙනස් නම්, උත්තරේ Access-Control-Allow-Origin තියෙන්න ඕනේ. Form එකකට යවන්න බැරි දේකට, preflight එකකින් මුලින් අහලා, උත්තරේ ටික වෙලාවක් මතක තියාගන්නවා.",
        responsibilities: ["Origin header එක දානවා", "Preflights යවනවා", "අවසර නැති උත්තර තියාගන්නවා"],
        inputs: ["Pages වලින් එන requests", "උත්තර සහ ඒවායේ headers"],
        outputs: ["Preflights සහ requests", "Page එකකට කියවන්න පුළුවන් උත්තර"],
        technologies: ["Chrome", "Edge", "Firefox", "Safari"],
        examples: ["තියාගන්නවා", "මුලින් අහනවා", "එකම origin ✓"],
        advantages: ["Ana මුකුත් නොකරම, හැම site එකකදීම එයාව ආරක්ෂා වෙනවා"],
        limitations: ["මේක කරන්නේ browsers විතරයි: අනිත් programs ඔක්කොම කියවනවා"],
      },
      talksTo: ["Shop’s page", "Another site’s page", "Shop API", "CDN"],
    },
    api: {
      name: "Shop API",
      kind: "Service (api.shop.example)",
      beginner: {
        summary: "ලියුම් කවර වල නම් ලියන, අල්ලපු ගෙදර අය.",
        analogy: "ඔයාව ගන්න එන්න පුළුවන් අයගේ නම් ලියාගන්න school එක වගේ.",
        jobs: ["ලියුම් වලට උත්තර දෙනවා", "කියවන්න පුළුවන් කාටද කියලා ලියනවා"],
      },
      advanced: {
        summary:
          "උත්තර කියවන්න පුළුවන් මොන origins වලටද කියලා තීරණය කරලා, headers වල කියනවා. අහන්නේ කවුද කියලා තාම බලන්න ඕනේ.",
        howItWorks:
          "Request එකේ Origin එක තමන්ගේ list එකේ බලලා, Access-Control-Allow-Origin එකේ ඒකම දානවා. Sign-in නැතුව OPTIONS වලට උත්තර දෙනවා. CORS එකෙන් ඒක ආරක්ෂා වෙන්නේ නැහැ: ඒකට sign-in, permission checks, CSRF protection ඕනේ.",
        responsibilities: [
          "Origins පොඩි list එකක් තියාගන්නවා",
          "Preflights වලට උත්තර දෙනවා",
          "Errors එක්කත් headers යවනවා",
        ],
        inputs: ["Origin එකක් තියෙන requests", "Preflights (OPTIONS)"],
        outputs: ["CORS headers තියෙන උත්තර"],
        technologies: ["Express with cors", "Spring", "Next.js Route Handlers", "API gateway එකක්"],
        examples: ["shop.example ට පුළුවන්", "JSON: පුළුවන්"],
        advantages: ["ඕන pages වලට විතරක් ඉඩ දෙන්න පුළුවන්"],
        limitations: ["Browsers නොවන programs මේකෙන් නවත්තන්න බැහැ"],
      },
      talksTo: ["Ana’s browser", "CDN"],
    },
    cdn: {
      name: "CDN",
      kind: "Cache and reverse proxy",
      beginner: {
        summary: "සමහර වෙලාවට copy එකක් තියාගන්න post office එක.",
        analogy: "ගෙවල් දෙකක් අතර තියෙනකොට, තාප්පේ තියෙන පොඩි දොර වගේ.",
        jobs: ["ලියුම් යවනවා", "ඉක්මන් වෙන්න copies තියාගන්නවා"],
      },
      advanced: {
        summary:
          "API එකට ඉස්සරහින් ඉන්නවා. උත්තර cache කරන්නත්, page එකයි API එකයි එක origin එකකට ගන්නත් පුළුවන්.",
        howItWorks:
          "/api වලින් පටන් ගන්න හැමදේම API එකට යවනවා, ඒ නිසා browser එකට පේන්නේ එක origin එකයි. Origin එකෙන් එකට වෙනස් වෙන උත්තර cache කරනවා නම්, ඒවා වෙන් කරගන්න Vary: Origin ඕනේ.",
        responsibilities: ["Requests ඉස්සරහට යවනවා", "Origin එකකට copy එකක් ගානේ තියාගන්නවා"],
        inputs: ["Browser එකෙන් එන requests"],
        outputs: ["Copies, නැත්නම් API එකේම උත්තර"],
        technologies: ["Cloudflare", "CloudFront", "Fastly", "Vercel"],
        examples: ["/api → API", "එක එක්කෙනාට copy එක"],
        advantages: ["එක origin එකයි: CORS headers නැහැ, preflights නැහැ"],
        limitations: ["තව එක hop එකක්, හදන්න තව එක දෙයක්"],
      },
      talksTo: ["Ana’s browser", "Shop API"],
    },
  },
  badges: {
    "at-shop": "shop.example",
    "at-api": "api.shop.example",
    "at-other": "other.example",
    "two-origins": "origins දෙකක්",
    answered: "උත්තර දුන්නා: 200",
    "keeps-back": "තියාගන්නවා",
    "cors-error": "CORS error",
    "may-read": "shop.example ට පුළුවන්",
    price: "ගාණ: 25 ✓",
    "asks-first": "මුලින් අහනවා",
    "json-yes": "JSON: පුළුවන්",
    "review-saved": "review save වුණා ✓",
    "remembers-yes": "මතකයි: පුළුවන්",
    "asks-again": "ආයෙත් අහනවා",
    who: "මේ කවුද?",
    "not-everyone": "‘හැමෝටම’ මදි",
    named: "shop.example + cookie",
    orders: "Ana ගේ orders ✓",
    crashed: "500: crash වුණා",
    network: "Network: 500",
    "slip-always": "errors එක්කත් අවසර",
    "same-origin": "එකම origin ✓",
    "passes-on": "/api → API",
    "copy-shop": "copy: shop.example ට",
    "copy-each": "එක එක්කෙනාට copy එක",
    "any-name": "ඕනම නමක් + cookie",
    "reads-orders": "Ana ගේ orders කියවනවා!",
    "only-shop": "shop.example විතරයි",
  },
  glossary: {
    origin: {
      term: "Origin",
      definition: "Address එකක scheme, host, port තුන, https://shop.example වගේ.",
    },
    "same-origin-policy": {
      term: "Same-origin policy",
      definition: "Browser එකේ නීතියක්: page එකක scripts වලට කියවන්න පුළුවන් තමන්ගේ origin එකේ උත්තර විතරයි.",
    },
    "cross-origin-request": {
      term: "Cross-origin request",
      definition: "Page එකකින් වෙන origin එකක address එකකට යන request එකක්.",
    },
    "cors-error": {
      term: "CORS error",
      definition: "Browser එක උත්තරයක් කියවන්න දෙන්නේ නැති වෙලාවට page එකට එන දේ.",
    },
    "allow-origin": {
      term: "Access-Control-Allow-Origin",
      definition: "උත්තරේ කියවන්න පුළුවන් මොන origin එකටද කියලා කියන response header එක.",
    },
    preflight: {
      term: "Preflight request",
      definition: "Form එකකට යවන්න බැරි request එකකට කලින් browser එක අහන ප්‍රශ්නේ (OPTIONS).",
    },
    "simple-request": {
      term: "Simple request",
      definition: "Form එකකටත් යවන්න පුළුවන් එකක්, ඒ නිසා browser එක මුලින් අහන්නේ නැහැ.",
    },
    "max-age": {
      term: "Access-Control-Max-Age",
      definition: "Preflight එකක උත්තරේ browser එකට තත්පර කීයක් මතක තියාගන්න පුළුවන්ද කියන එක.",
    },
    "credentialed-request": {
      term: "Credentialed request",
      definition: "Cookies එක්ක යන request එකක්. ඒවාට නීති තවත් තදයි.",
    },
    "opaque-response": {
      term: "Opaque response",
      definition: "no-cors වලින් එන දේ: page එකට ඇතුළ බලන්න බැරි උත්තරයක්.",
    },
    "reverse-proxy": {
      term: "Reverse proxy",
      definition: "අනිත් servers වලට ඉස්සරහින් ඉඳලා, requests හරි එකට යවන server එකක්.",
    },
  },
};
