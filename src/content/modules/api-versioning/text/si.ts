import type { ComponentDoc, LocaleText } from "../../types";
import { siSteps } from "./si-steps";

/** API Versioning module, Sinhala. SERVER ONLY. Technical terms stay in English. */

/** Mobile app 2.0 and 1.0: the same app, a new and an old install. */
const app = (current: boolean): ComponentDoc => ({
  name: current ? "Mobile app 2.0" : "Mobile app 1.0",
  kind: "Client",
  beginner: {
    summary: current
      ? "මිනිස්සුන්ගේ phones වල තියෙන කඩේ app එකේ අලුත්ම version එක."
      : "Update නොකරපු phones වල තාම තියෙන කඩේ app එකේ පරණ version එකක්.",
    analogy: current
      ? "මේ අවුරුද්දේ print කරපු catalogue එක වගේ."
      : "කාගෙහරි කුස්සියේ මේසේ තාම තියෙන ගිය අවුරුද්දේ catalogue එක වගේ.",
    jobs: ["Shopper ට එයාගේ orders පෙන්නනවා", "ඒවා කඩෙන් ඉල්ලනවා"],
  },
  advanced: {
    summary: current
      ? "Current release එක: අලුත් price හැඩය කියවනවා, තමන්ගේ version එක යවනවා, minimum supported version එක check කරනවා."
      : "Server එකෙන් වෙනස් කරන්න බැරි release එකක්: ඒකට තේරෙන්නේ ship කරපු වෙලාවේ API එක තිබ්බ විදිහ විතරයි.",
    howItWorks:
      "ඒක update වෙන්නේ user අලුත් release එකක් install කළොත් විතරයි, ඒ නිසා එතකම් ඒකේ code එක ship කරපු විදිහටමයි. හැම API උත්තරයක්ම තාමත් ඒකට තේරෙන්න ඕනේ.",
    responsibilities: [
      "API එකට call කරලා උත්තර පෙන්නන එක",
      "Tolerant විදිහට කියවන එක",
      "තමන්ගේ version එක යවලා minimum supported version එකට ගරු කරන එක",
    ],
    inputs: ["API උත්තර"],
    outputs: ["App version එකත් එක්ක requests"],
    technologies: ["iOS", "Android", "React Native"],
    examples: current ? ["2.0 ≥ minimum 1.5 · හරි"] : ["1.0 · app traffic 12%"],
    advantages: ["Install කළාට පස්සේ ඉක්මනින් වැඩ කරනවා"],
    limitations: current
      ? ["දවසක ඒකත් පරණ app එක වෙනවා"]
      : ["ඕනෑම breaking change එකකින් කැඩෙනවා", "හදන්න පුළුවන් user update කළොත් විතරයි"],
  },
  talksTo: ["API gateway"],
});

/** Orders and Orders v1: the current deployment and the old one. */
const orders = (old: boolean): ComponentDoc => ({
  name: old ? "Orders v1" : "Orders",
  kind: "Backend service",
  beginner: {
    summary: old
      ? "තාමත් මිල පරණ විදිහට ලියන පරණ order උදව්කාරයා."
      : "මිල අලුත් විදිහට ලියන කඩේ order උදව්කාරයා.",
    analogy: old
      ? "පරණ tickets තියෙන අයට ඇරලා තියන පරණ counter එක වගේ."
      : "කඩේ ප්‍රධාන counter එක වගේ.",
    jobs: ["Orders හොයනවා", "උත්තරේ ලියනවා"],
  },
  advanced: {
    summary: old
      ? "Retire කරනකම් v1 වෙනුවෙන් run කරලා තියන පරණ deployment එකක්."
      : "Orders API එකේ current implementation එක.",
    howItWorks: old
      ? "Gateway එක v1 requests ඒකට route කරනවා. ඒක run වෙනකම් current version එකට එන හැම security patch එකක්ම bug fix එකක්ම ඒකටත් ඕනේ."
      : "ඒක උත්තර දෙන්නේ current හැඩයට; පරණ හැඩ හැදෙන්නේ වෙනම deployments වලින් (URL versioning) හෝ edge එකේ transforms වලින්.",
    responsibilities: ["Orders store කරලා ආපහු දෙන එක"],
    inputs: ["Gateway එක route කරපු requests"],
    outputs: [old ? "v1 හැඩයේ orders" : "Current හැඩයේ orders"],
    technologies: ["ඕනෑම backend service එකක්", "පිටිපස්සේ database එකක්"],
    examples: old ? ["total $96.11 · bug එක තාම තියෙනවා"] : ["total $96.12"],
    advantages: old ? ["පරණ clients වෙනසක් නැතුව වැඩ කරනවා"] : ["වෙනස් කරන්න තියෙන්නේ එක තැනයි"],
    limitations: old
      ? ["Run කරන්න, patch කරන්න, monitor කරන්න තව deployment එකක්"]
      : ["හැම breaking change එකකටම පරණ clients ගැන plan එකක් ඕනේ"],
  },
  talksTo: ["API gateway"],
});

export const si: LocaleText = {
  chapters: {
    breaking: "Client එකක් කඩන දේ",
    strategies: "Version කරන විදි",
    retiring: "Version එකක් retire කරන හැටි",
  },
  scenarios: {
    "fix-v2-only": {
      title: "v2 ට විතරක් ගිය fix එක",
      summary:
        "Bug එකක් current deployment එකේ fix කළා, ඒත් පරණ එකේ නැහැ, ඒ නිසා පරණ app එකේ users ට තාමත් ඒක වදිනවා.",
    },
    "sunset-day": {
      title: "Sunset දවස",
      summary:
        "Version 1 retire කරනවා. Check නොකරන app එකක් හිස් screen එකක් පෙන්නනවා; minimum version එක check කරන app එකක් user ගෙන් update කරන්න කියලා ඉල්ලනවා.",
    },
  },
  steps: siSteps,
  messages: {
    "get-order": "Order 1042 ඉල්ලනවා",
    "load-order": "Gateway එක Orders ගෙන් අහනවා",
    "order-row": "Order එක, current හැඩයට",
    "order-v1": "Order එක: price එක number එකක්",
    "order-added": "අලුත් field එකක් එක්ක order එක, estimatedDelivery",
    "order-v2": "Order එක: දැන් price එක object එකක්",
    "v1-get": "/v1 එකෙන් order එක ඉල්ලනවා",
    "v2-get": "/v2 එකෙන් order එක ඉල්ලනවා",
    "v1-row": "පරණ code එකෙන් order එක",
    "header-get-old": "එකම URL, Api-Version: 2025-01-15",
    "header-get-new": "එකම URL, Api-Version: 2026-06-01",
    "order-v1-vary": "v1 උත්තරේ, Vary: Api-Version එක්ක",
    "order-v2-vary": "v2 උත්තරේ, Vary: Api-Version එක්ක",
    "order-transformed": "Current උත්තරේ, v1 හැඩයට transform කරලා",
    "deprecated-response": "Deprecation සහ Sunset තියෙන v1 උත්තරයක්",
    "order-new-status": "App එක තාම නොදන්න status එකක් තියෙන order එකක්",
    "config-get": "App එක අහනවා: මම ඇති තරම් අලුත්ද?",
    "config-get-old": "පරණ app එක අහනවා: මම ඇති තරම් අලුත්ද?",
    "app-config": "Minimum supported version: 1.5",
    "v2-total": "/v2 එකෙන් order total එක ඉල්ලනවා",
    "v1-total": "/v1 එකෙන් order total එක ඉල්ලනවා",
    "total-row": "හරි total එක (bug එක fix කළා)",
    "total-row-bug": "වැරදි total එක (පරණ bug එක)",
    "total-right": "Total $96.12",
    "total-wrong": "Total $96.11: පරණ bug එක",
    "gone-410": "410 Gone: version 1 retire කළා",
  },
  components: {
    web: {
      name: "Web app",
      kind: "Client",
      beginner: {
        summary: "Browser එකක තියෙන කඩේ website එක.",
        analogy: "Restaurant බිත්තියේ menu එක වගේ: කෝකියා වෙනස් කරපු ගමන් වෙනස් වෙනවා.",
        jobs: ["Shopper ට එයාගේ orders පෙන්නනවා"],
      },
      advanced: {
        summary:
          "API එකත් එක්කම deploy වෙනවා, ඒ නිසා එකපාරටම අලුත් version එකට යනවා. තාමත් tolerant විදිහට කියවන්න ඕනේ.",
        howItWorks:
          "හැම page load එකකම අලුත්ම build එක ගන්නවා, ඒ නිසා පරණ copies ගොඩක් වෙලා පාවිච්චි වෙන්නේ නැහැ. දවස් ගාණක් ඇරලා තියෙන tab එකක් විතරයි ව්‍යතිරේකය.",
        responsibilities: [
          "API එකට call කරලා උත්තර පෙන්නන එක",
          "නොදන්න enum values fallback එකකින් handle කරන එක",
        ],
        inputs: ["API උත්තර"],
        outputs: ["Requests"],
        technologies: ["React", "Next.js", "fetch"],
        examples: ["නොදන්න status → fallback"],
        advantages: ["හැමවෙලේම අලුත්ම version එකේ"],
        limitations: ["ඇරලා තියෙන tabs ටික වෙලාවක් ඊයේ code එක run කරන්න පුළුවන්"],
      },
      talksTo: ["API gateway"],
    },
    "app-new": app(true),
    "app-old": app(false),
    gateway: {
      name: "API gateway",
      kind: "Edge component",
      beginner: {
        summary: "කඩේ ඉස්සරහ දොර: ඔයාට උත්තරේ ඕනේ කොහොමද කියලා බලලා හරි තැනට යවනවා.",
        analogy: "ඔයාගේ භාෂාව කතා කරන counter එක මොකක්ද කියලා දන්න receptionist කෙනෙක් වගේ.",
        jobs: ["ඔයා ඇහුවේ මොන version එකද කියලා බලනවා", "හරි counter එකට යවනවා"],
      },
      advanced: {
        summary:
          "Version එක කියවනවා (path, header හෝ query), versions අතර උත්තර transform කරනවා, හරි deployment එකට route කරනවා, Deprecation සහ Sunset headers එකතු කරනවා, හැම request එකකම version එක log කරනවා.",
        howItWorks:
          "Version ඉල්ලපු version එක කියවනවා (නැත්නම් default එක දානවා), Route deployment එක තෝරනවා, Transform ආපහු එනකොට පරණ versions වලට උත්තරේ හැඩය වෙනස් කරනවා.",
        responsibilities: [
          "Version එක කියවලා default එකක් දාන එක",
          "Version එක අනුව route හෝ transform කරන එක",
          "Deprecation දැනුම් දීලා පාවිච්චිය මනින එක",
        ],
        inputs: ["Path, header හෝ query එකේ version එකක් තියෙන requests"],
        outputs: ["හැම client එකක්ම ඉල්ලපු හැඩයට උත්තර"],
        technologies: ["Kong", "Apigee", "Azure API Management", "AWS API Gateway", "NGINX"],
        examples: ["run කරන්න deployments 2", "deployment 1 · transforms × 1"],
        advantages: ["Version rules වලට එක තැනක්", "Version එකකට පාවිච්චි ගණන්"],
        limitations: ["Transforms core එකත් එක්ක යාවත්කාලීන වෙන්න ඕනේ", "හැම request එකකටම තව hop එකක්"],
      },
      talksTo: ["Web app", "Mobile app 2.0", "Mobile app 1.0", "Orders", "Orders v1"],
    },
    orders: orders(false),
    "orders-v1": orders(true),
  },
  badges: {
    "deployed-today": "අද deploy කළා",
    "old-share": "1.0 · app traffic 12%",
    "ignores-field": "අලුත් field අතාරිනවා · හරි",
    "price-ok": "$89.00 · හරි",
    "price-nan": "price: NaN",
    "two-deployments": "run කරන්න deployments 2",
    "same-url": "එකම URL · Vary: Api-Version",
    "one-deployment": "deployment 1 · transforms × 1",
    "price-fixed": "price: 89.00 · හරි",
    "v1-traffic": "v1 traffic 12% · sunset Jun 30",
    fallback: "නොදන්න status → fallback",
    "min-ok": "2.0 ≥ minimum 1.5 · හරි",
    "fix-shipped": "fix ship කළා",
    "total-right": "total $96.12",
    "total-wrong": "total $96.11 · bug තාම තියෙනවා",
    "v2-only": "fix ship කළා · v2 ට විතරයි",
    "after-sunset": "Jun 30 න් පස්සේ · v1 → 410",
    "empty-screen": "410 Gone · හිස් screen",
    "please-update": "minimum එකට අඩුයි · update කරන්න",
  },
  glossary: {
    "client-version": {
      term: "Client version",
      definition: "User run කරන app එකේ build එක; පරණ ඒවා මාස ගාණක් පාවිච්චි වෙනවා.",
    },
    contract: {
      term: "Contract",
      definition: "API එකක් ඒකේ requests සහ උත්තර ගැන field එකින් field එක දෙන පොරොන්දුව.",
    },
    "additive-change": {
      term: "Additive change",
      definition: "දෙයක් එකතු කරන (field එකක්, endpoint එකක්), කිසිම client කෙනෙක් නොකඩන change එකක්.",
    },
    "tolerant-reader": {
      term: "Tolerant reader",
      definition: "ඕනේ දේ විතරක් කියවලා නොදන්න දේ අතාරින client එකක්.",
    },
    "breaking-change": {
      term: "Breaking change",
      definition:
        "දැනට තියෙන client එකකට handle කරන්න බැරි change එකක්, field එකක් අයින් කරන එක හෝ ඒකේ type එක වෙනස් කරන එක වගේ.",
    },
    "url-versioning": {
      term: "URL versioning",
      definition: "Version එක path එකට දාන එක, /v1/orders සහ /v2/orders වගේ.",
    },
    "major-version": {
      term: "Major version",
      definition: "Breaking changes එක්ක විතරක් වෙනස් වෙන version number එකක්: v1, v2.",
    },
    "header-versioning": {
      term: "Header versioning",
      definition: "වෙනස් නොවෙන URL එකක, version එක request header එකක (හෝ query එකේ) යවන එක.",
    },
    "date-based-version": {
      term: "Date-based version",
      definition: "Release දවසෙන් නම් කරපු version එකක්, 2026-03-10 වගේ.",
    },
    vary: {
      term: "Vary",
      definition: "මේ උත්තරේ තෝරපු request headers list කරන response header එකක්.",
    },
    "version-transform": {
      term: "Version transform",
      definition: "Current උත්තරේ පරණ version එකක හැඩයට හරවන code.",
    },
    deprecation: {
      term: "Deprecation",
      definition: "දෙයක් අයින් වෙනවා කියලා දැනුම් දෙන එක; දැනට තාම වැඩ.",
    },
    sunset: {
      term: "Sunset",
      definition: "Deprecate කරපු version එකක් උත්තර දෙන එක නවත්තයි කියලා බලාපොරොත්තු වෙන දවස.",
    },
    "minimum-supported-version": {
      term: "Minimum supported version",
      definition: "තාම ඉඩ දෙන පරණම app version එක; ඊට පරණ ඒවාට update කරන්න කියනවා.",
    },
    "open-enum": {
      term: "Open enum",
      definition: "වැඩි වෙන්න පුළුවන් values set එකක්, ඒ නිසා clients ලට අලුත් ඒවාට fallback එකක් ඕනේ.",
    },
    "contract-test": {
      term: "Contract test",
      definition: "Client එකක බලාපොරොත්තු API එකේ contract එකට එරෙහිව check කරන test එකක්.",
    },
  },
};
