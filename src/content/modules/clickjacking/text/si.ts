import type { LocaleText } from "../../types";
import { siSteps } from "./si-steps";

/**
 * Clickjacking module, Sinhala. SERVER ONLY.
 * Source: docs/modules/clickjacking.md (approved 2026-12-08).
 */
export const si: LocaleText = {
  chapters: {
    "the-trick": "රැවටිල්ල",
    "not-in-frame": "ඔයාගේ frame එකේ නෙවෙයි",
    "real-app": "ඇත්ත app එකක",
  },
  scenarios: {
    "guards-itself": {
      title: "තමන්වම බලාගන්න ලියුම",
      summary:
        "Frames වලින් එළියට පනින්න shop එක script එකක් දානවා. රවට්ටන page එකේ frame එක scripts වලට ඉඩ දෙන්නේම නැහැ.",
    },
    "no-frame": {
      title: "Frame එකක්වත් නැහැ",
      summary:
        "Windows දෙකකුයි double click එකකුයි: framing headers වලට නවත්තන්න බැරි රැවටිල්ලක්. Shop එක Ana ගෙන් අහන්න ඕනේ.",
    },
  },
  steps: siSteps,
  messages: {
    "open-friend": "Ana යාළුවාගේ page එක open කරනවා",
    "open-trick": "Ana රවට්ටන page එක open කරනවා",
    "frame-tag": "Page එකේ frame එකක්: shop එක මෙතන පෙන්නන්න",
    "frame-request": "Frame එකකට, shop එකේ page එක GET කරනවා",
    "page-open": "Shop එකේ page එක: ඕනම කෙනෙක්ට frame කරන්න පුළුවන්",
    "page-none": "Shop එකේ page එක: කාටවත් frame කරන්න බැහැ",
    "page-friend": "Shop එකේ page එක: තමන්ටයි යාළුවෙක්ටයි frame කරන්න පුළුවන්",
    "click-balloon": "Ana balloon එක click කරනවා",
    "click-order": "Click එක වදින්නේ හැංගිලා තියෙන button එකට",
    "order-post": "Order එක, shop එකේම page එකෙන්",
    "frame-request-plain": "Shop එකේ page එක GET කරනවා, cookie එක නැතුව",
    "page-signed-out": "Sign in නොවුණ කෙනෙක්ට, shop එකේ page එක",
    "order-plain": "Order එක, cookie එක නැතුව",
    "buy-tag": "Page එකේ frame එකක්: Buy button එක මෙතන පෙන්නන්න",
    "buy-request": "Buy button එක GET කරනවා",
    "buy-button": "Buy button එක: හැමෝටම frame කරන්න පුළුවන්",
    "click-buy": "Click එක වදින්නේ හැංගිලා තියෙන Buy button එකට",
    "confirm-request": "Shop එකේම window එකක් open වෙනවා",
    "confirm-page": "Lamp එකක් ඕනෙද? (මේක කාටවත් frame කරන්න බැහැ)",
    "confirm-no": "Ana එපා කියනවා",
    "own-visit": "Shop එකේ page එක වෙනම window එකක open වෙනවා",
    "page-script": "මුරකාරයෙක් විදිහට script එකක් තියෙන, shop එකේ page එක",
    "click-one": "පළවෙනි click එක",
    "order-own": "දෙවෙනි click එක: order එකක්",
  },
  components: {
    browser: {
      name: "Ana’s browser",
      kind: "Browser",
      beginner: {
        summary: "පෑන අල්ලන් ඉන්න Ana ගේ අත.",
        analogy: "පෑනක් වගේ: යටින් තියෙන ඕනම දෙයක ලියනවා.",
        jobs: ["Ana ට pages පෙන්නනවා", "Ana click කරන තැන click කරනවා"],
      },
      advanced: {
        summary:
          "Pages සහ frames පෙන්නනවා, හැම click එකක්ම උඩින්ම තියෙන දේට යවනවා, frame-ancestors අහනවා.",
        howItWorks:
          "Page එකක frame එකක් තියෙනවා නම්, browser එක ඒ page එක ගෙනල්ලා, headers කියවලා, වටේ තියෙන හැම page එකක්ම frame-ancestors එක්ක බලනවා. එකක් හරි ගැළපෙන්නේ නැත්නම් frame එක හිස්. Click එකක් යන්නේ mouse එක යට උඩින්ම තියෙන දේට, ඒක පේන්නේ නැති වුණත්.",
        responsibilities: [
          "Page එකක් frame කරන්න පුළුවන් කාටද කියලා බලනවා",
          "එළියේ page එකයි ඇතුළේ එකයි වෙන් කරනවා",
          "SameSite කියනවා නම් cookies තියාගන්නවා",
        ],
        inputs: ["Pages සහ ඒවායේ headers", "Ana ගේ clicks"],
        outputs: ["Requests", "පිරුණු හෝ හිස් frames"],
        technologies: ["Chrome", "Edge", "Firefox", "Safari"],
        examples: ["lamp එකක් ඕනෙද?", "shop එක: වැඩ ✓"],
        advantages: ["එළියේ page එක මොනවා කළත් header එක බලාත්මක කරනවා"],
        limitations: ["Ana ට ඇත්තටම click කරන්න ඕන වුණේ මොකක්ද කියලා දන්නේ නැහැ"],
      },
      talksTo: ["Trick page", "Friend’s page", "Shop"],
    },
    trick: {
      name: "Trick page",
      kind: "Document (other.example)",
      beginner: {
        summary: "නාඳුනන කෙනාගේ birthday card එක.",
        analogy: "ඇතුළේ වෙන දෙයක් තියෙන, ලස්සනට ඔතපු තෑග්ගක් වගේ.",
        jobs: ["ලස්සනට පේනවා", "යට තියෙන දේ හංගනවා"],
      },
      advanced: {
        summary: "Ana ට හානියක් නැති button එකක් පෙන්නනවා, ඒක උඩින් වෙන කෙනෙක්ගේ page එකක් නොපෙනී තියෙනවා.",
        howItWorks:
          "වෙන site එකක ඇත්ත page එකක් frame කරලා, විනිවිද පේන්න හදනවා. ඒ page එක කියවන්නවත්, buttons ඔබන්නවත් ඒකට බැහැ. ඒ නිසා Ana ගෙන් ඇත්ත click එකක් ඕනේ, click කරන්න හේතුවක් දෙනවා.",
        responsibilities: ["මුකුත් නැහැ: මේක shop එකේ නෙවෙයි"],
        inputs: ["Frame කරන්න පුළුවන් page එකක්"],
        outputs: ["Ana ට ඕන නොවුණ click එකක්"],
        technologies: ["ඕනම web page එකක්"],
        examples: ["balloon එකක් දිනන්න!", "balloon එක විතරයි"],
        advantages: ["අනිත් site එකේ bug එකක් ඕනේ නැහැ"],
        limitations: ["එක header එකකින් නවතිනවා"],
      },
      talksTo: ["Ana’s browser", "Shop, in a frame"],
    },
    friend: {
      name: "Friend’s page",
      kind: "Document (friend.example)",
      beginner: {
        summary: "ජනේලයක් තියෙන scrapbook එක.",
        analogy: "යාළුවාගේ බිත්තියේ එල්ලලා තියෙන පින්තූර රාමුවක් වගේ.",
        jobs: ["Shop එකේ postcard එක පෙන්නනවා", "මුකුත් හංගන්නේ නැහැ"],
      },
      advanced: {
        summary: "Shop එක ඉඩ දෙන නිසා, shop එකේ page එක පේන්නම frame කරනවා.",
        howItWorks:
          "පාවිච්චි කරන්නේ රවට්ටන page එකේ වගේම iframe එකක්. Browser එකට පේන වෙනස origin එක විතරයි, shop එක ඒක frame-ancestors එකට දාලා.",
        responsibilities: ["Frame එක පේන්න තියනවා", "Shop එකේ විශ්වාසය රකිනවා"],
        inputs: ["Shop එකේ page එක"],
        outputs: ["Shop එකත් තියෙන page එකක්"],
        technologies: ["Blogs", "Partner sites", "Dashboards"],
        examples: ["lamp blog එකක්"],
        advantages: ["එතනින් යන්නේ නැතුවම lamp එක බලන්න පුළුවන්"],
        limitations: ["ඒක hack වුණොත්, shop එකේ අයව රවට්ටන්න පුළුවන්"],
      },
      talksTo: ["Ana’s browser", "Shop, in a frame"],
    },
    frame: {
      name: "Shop, in a frame",
      kind: "Frame (iframe)",
      beginner: {
        summary: "යටින් තියෙන ලියුම.",
        analogy: "පිටුවක ජනේලයකට පිටිපස්සෙන් තියෙන postcard එකක් වගේ.",
        jobs: ["වෙන page එකක shop එක පෙන්නනවා", "පෙනුණත් නැතත් click එක ගන්නවා"],
      },
      advanced: {
        summary:
          "තව page එකක් ඇතුළට ගෙනාපු, shop එකේ ඇත්ත page එක. හැමදාම වගේ වැඩ කරනවා, Ana ට පේනවද කියලා දන්නේ නැහැ.",
        howItWorks:
          "Server එකක්, scripts, සමහරවිට sign in වුණ කෙනෙක් ඉන්න page එකක්. ඒකේ requests එන්නේ shop එකේම origin එකෙන්, ඒ නිසා CSRF checks ඔක්කොම pass. පෙන්නනවද නැද්ද තීරණය වෙන්නේ ඒකත් එක්ක ආපු headers වලින් විතරයි.",
        responsibilities: ["එක click එකකින් වැදගත් දෙයක් කරන්නේ නැහැ"],
        inputs: ["Shop එකේ page එක", "Clicks"],
        outputs: ["Shop එකට යන ඇත්ත requests"],
        technologies: ["iframe", "Payment buttons", "Maps", "Video players"],
        examples: ["shop එක පේනවා", "හිස්"],
        advantages: ["ප්‍රයෝජනවත්: එක site එකක service එක තව එකක් ඇතුළේ"],
        limitations: ["පේන විදිහ තීරණය කරන්නේ එළියේ page එක"],
      },
      talksTo: ["Trick page", "Friend’s page", "Shop"],
    },
    shop: {
      name: "Shop",
      kind: "Web server (shop.example)",
      beginner: {
        summary: "ලියුම් ලැබෙන, magic කොළ ගන්න කෙනා.",
        analogy: "ඇත්ත signature එකක් දැක්කම විශ්වාස කරන කඩේ මාමා කෙනෙක් වගේ.",
        jobs: ["Pages යවනවා", "Frame කරන්න පුළුවන් කාටද කියනවා", "Orders ගන්නවා"],
      },
      advanced: {
        summary: "Frame කරන්න පුළුවන් කාටද කියන header එකත් එක්ක page එක යවනවා, orders ගන්නවා.",
        howItWorks:
          "හැම HTML page එකක් එක්කම frame-ancestors යවනවා, cookie එකට SameSite දානවා. Order එකක් ආවම, Ana දැක්කේ මොකක්ද කියලා ඒකට පේන්නේ නැහැ, ඒ නිසා වැදගත් දේවල් වලට ආයෙත් අහනවා.",
        responsibilities: [
          "හැම page එකකම frame-ancestors යවනවා",
          "Cookies වලට SameSite දානවා",
          "වැදගත් දේවල් ආයෙත් අහනවා",
        ],
        inputs: ["Pages ඉල්ලන requests", "Orders"],
        outputs: ["Headers තියෙන pages"],
        technologies: ["Next.js", "Express with Helmet", "nginx", "CDN එකක්"],
        examples: ["frame කරන්න බැහැ", "මමයි යාළුවායි"],
        advantages: ["එක header එකකින් හැම button එකක්ම ආරක්ෂා වෙනවා"],
        limitations: ["රවට්ටපු click එකයි ඇත්ත එකයි වෙන් කරගන්න බැහැ"],
      },
      talksTo: ["Shop, in a frame", "Ana’s browser"],
    },
  },
  badges: {
    "lamp-blog": "lamp blog එකක්",
    "shows-shop": "shop එක පේනවා",
    "me-too": "මටත් පුළුවන්!",
    balloon: "balloon එකක් දිනන්න!",
    invisible: "මාව පේන්නේ නැහැ",
    "clicked-order": "click වුණේ: Order",
    ordered: "lamp එක order වුණා!",
    "cookie-ok": "cookie: Ana ✓",
    "token-ok": "token ✓",
    "own-page": "අපේම page එක ✓",
    nobody: "frame කරන්න බැහැ",
    "stays-empty": "හිස්",
    "just-balloon": "balloon එක විතරයි",
    "me-and-friend": "මමයි යාළුවායි",
    forgotten: "header එක අමතකයි",
    "not-signed-in": "sign in වෙලා නැහැ",
    who: "මේ කවුද?",
    buy: "Buy button එක",
    asks: "lamp එකක් ඕනෙද?",
    "no-order": "order එකක් නැහැ",
    "every-page": "හැම page එකකම ✓",
    works: "shop එක: වැඩ ✓",
    "script-guards": "මුරට script එකක්",
    "scripts-off": "scripts: off",
    "double-click": "double-click කරන්න!",
    behind: "shop එක: පිටිපස්සේ",
    gone: "ගියා!",
    "asks-ana": "Ana ගෙන් අහනවා",
  },
  glossary: {
    frame: {
      term: "Frame (iframe)",
      definition: "තව page එකක් පෙන්නන, page එකක තියෙන ජනේලයක්.",
    },
    clickjacking: {
      term: "Clickjacking",
      definition: "පේන දේ නෙවෙයි, වෙන දෙයක් click කරන්න කෙනෙක්ව රවට්ටන එක.",
    },
    "csrf-token": {
      term: "CSRF token",
      definition: "Form එක ඇත්තටම site එකේම එකක් කියලා පෙන්නන, ඒකේ තියෙන රහසක්.",
    },
    "frame-ancestors": {
      term: "frame-ancestors",
      definition: "මේ page එක frame එකක පෙන්නන්න පුළුවන් මොන pages වලටද කියන, CSP එකේ කොටස.",
    },
    ancestor: {
      term: "Ancestor",
      definition: "Frame එකක් වටේ තියෙන හැම page එකක්ම: ඒක තියෙන එක, ඒක වටේ තියෙන එක, ඒ වගේ.",
    },
    "x-frame-options": {
      term: "X-Frame-Options",
      definition:
        "Framing වලට එරෙහි පරණ header එක. කියන්න පුළුවන්: කාටවත් බැහැ, නැත්නම් මගේම origin එකට විතරයි.",
    },
    "same-site": {
      term: "SameSite",
      definition: "වෙන site එකක් සම්බන්ධ වෙද්දී cookie එක යනවද නැද්ද කියන නීතිය.",
    },
    "top-level-window": {
      term: "Top-level window",
      definition: "උඩින් address එක පේන, වෙනම tab එකක් හෝ window එකක්. Frame එකක අනිත් පැත්ත.",
    },
    "frame-busting": {
      term: "Frame busting",
      definition: "Page එක frame එකකින් එළියට ගන්න හදන script එකක්. ලේසියෙන් off කරන්න පුළුවන්.",
    },
    sandbox: {
      term: "Sandbox",
      definition: "Frame එකක page එකෙන් scripts වගේ අයිති අයින් කරන, frame එකේ setting එකක්.",
    },
    doubleclickjacking: {
      term: "DoubleClickjacking",
      definition: "Windows දෙකක රැවටිල්ලක්: පළවෙනි click එකෙන් එකක් වැහෙනවා, දෙවෙනි එක අනිත් එකට වදිනවා.",
    },
  },
};
