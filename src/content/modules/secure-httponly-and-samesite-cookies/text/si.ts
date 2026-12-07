import type { LocaleText } from "../../types";
import { siSteps } from "./si-steps";

/**
 * Secure, HttpOnly and SameSite Cookies module, Sinhala. SERVER ONLY.
 * Source: docs/modules/secure-httponly-and-samesite-cookies.md (approved 2026-12-07).
 */
export const si: LocaleText = {
  chapters: {
    secret: "රහසක් විදිහට තියාගන්නවා",
    asks: "වෙන site එකක් ඉල්ලද්දී",
    belongs: "අයිති තැන",
  },
  scenarios: {
    "script-that-stayed": {
      title: "නැවතුණු script එක",
      summary:
        "නරක script එකකට HttpOnly cookie එක කියවන්න බැහැ. හැබැයි page එක open වෙලා තියෙනකම්, Ana විදිහට වැඩ කරන්න පුළුවන්.",
    },
    "signed-out-after-paying": {
      title: "ගෙවලා sign out වෙනවා",
      summary:
        "Payment site එක Ana ව form එකකින් ආපහු එවනවා. Lax එයාගේ cookie එක තියාගන්නවා, shop එකේ අලුත් එක ඒ වෙනුවට එනවා.",
    },
  },
  steps: siSteps,
  messages: {
    "http-cookie": "සාමාන්‍ය HTTP වලින් GET /orders, cookie එකත් එක්ක",
    "stolen-cookie": "Script එකක් කියවපු cookie එක",
    "bad-page": "Request එකක් යවන්න හදන page එකක්",
    "forced-request": "වෙන site එකක් නිසා POST /account/email, cookie එකත් එක්ක",
    "http-no-cookie": "සාමාන්‍ය HTTP වලින් GET /orders, cookie එක නැතුව",
    "to-https": "301: HTTPS පාවිච්චි කරන්න",
    "https-cookie": "HTTPS වලින් GET /orders, cookie එකත් එක්ක",
    "orders-200": "Orders page එක",
    "empty-copy": "Script එකට කියවන්න පුළුවන් වුණ දේ: මුකුත් නැහැ",
    "orders-cookie": "GET /orders, cookie එකත් එක්ක",
    "blog-request": "Blog එක GET කරනවා, shop එකේ cookie එක නැතුව",
    "blog-page": "Shop එකේ පින්තූරයක් තියෙන blog page එක",
    "picture-cookie": "පින්තූරේ GET කරනවා, cookie එකත් එක්ක",
    picture: "පින්තූරේ",
    "other-request": "වෙන site එකක page එකක් GET කරනවා",
    "other-page": "Shop එකේ පින්තූරයක් තියෙන, වෙන site එකක page එක",
    "picture-no-cookie": "පින්තූරේ GET කරනවා, cookie එක නැතුව",
    "link-page": "Ana ගේ order එකට link එකක් තියෙන page එකක්",
    "order-no-cookie": "Order එක GET කරනවා, cookie එක නැතුව",
    "sign-in-page": "කරුණාකරලා sign in වෙන්න",
    "order-cookie": "Order එක GET කරනවා, cookie එකත් එක්ක",
    "order-200": "Ana ගේ order එක",
    "form-page": "හැංගුණු form එකක් තියෙන page එකක්",
    "form-no-cookie": "POST /account/email, cookie එක නැතුව",
    refused: "401: ප්‍රතික්ෂේප කළා",
    "page-request": "Shop එකේ මුල් page එක GET කරනවා",
    "page-with-chat": "වෙන site එකක chat box එකක් තියෙන shop page එක",
    "chat-no-cookie": "Chat box එක තමන්ගේ site එකට call කරනවා, cookie එක නැතුව",
    "chat-cookie": "Chat box එක තමන්ගේ site එකට call කරනවා, cookie එකත් එක්ක",
    "chat-partitioned": "Chat box එක call කරනවා, මේ shop එකට විතරක් තියෙන cookie එක එක්ක",
    "chat-answer": "Chat box එක",
    "set-domain": "shop.example සහ ඒකේ හැම subdomain එකකටම cookie එකක්",
    "blog-with-cookie": "Blog එක GET කරනවා, shop එකේ cookie එකත් එක්ක",
    "set-host": "__Host- cookie එකක්, පරණ එක මකලා",
    "orders-host-cookie": "GET /orders, __Host- cookie එක එක්ක",
    "email-change": "Script එක යවපු POST /account/email, cookie එකත් එක්ක",
    "email-200": "200: email address එක මාරු කළා",
    pay: "POST /pay: Ana ගෙවනවා",
    "return-form": "Shop එකට ආපහු යන form එකක්",
    "paid-post": "POST /paid, cookie එක නැතුව",
    "guest-cookie": "Sign in වෙන්න, අලුත් guest cookie එකකුත්",
  },
  components: {
    browser: {
      name: "Ana’s browser",
      kind: "Browser",
      beginner: {
        summary: "Sticker එක අලවගෙන, ඒකේ නීති පිළිපදිනවා.",
        analogy: "අත සාක්කුවේ තියන්න ඕන වෙලාව මතක තියෙන ළමයෙක් වගේ.",
        jobs: ["Sticker එක තියාගන්නවා", "කාට හරි පෙන්නන්න කලින් නීති කියවනවා"],
      },
      advanced: {
        summary:
          "හැම cookie එකක්ම ඒකේ attributes එක්ක තියාගෙන, හැම request එකකටම යවනවද නැද්ද තීරණය කරනවා.",
        howItWorks:
          "හැම request එකකදීම cookies බලනවා: host එක ගැළපෙනවද, path එක ගැළපෙනවද? Cookie එක Secure නම්, HTTPS ද? Same-site ද, නැත්නම් SameSite එකෙන් යන්න ඉඩ දෙනවද? හැම check එකක්ම හරි cookies විතරයි යන්නේ. Scripts වලට ලැබෙන්නේ HttpOnly ඒවා නැති list එක.",
        responsibilities: [
          "හැම cookie එකකම attributes තියාගන්නවා",
          "හැම request එකකදීම ඒවා check කරනවා",
          "තමන්ගේ නමේ නීති කඩන cookies ගන්නේ නැහැ",
        ],
        inputs: ["Set-Cookie headers", "ඕනම site එකක pages"],
        outputs: ["Cookies එක්ක හෝ නැතුව requests"],
        technologies: ["Chrome", "Edge", "Firefox", "Safari"],
        examples: ["http: cookie එක මෙතනම", "Strict: cookie එක මෙතනම"],
        advantages: ["Page එකේ code එක නොසැලකිලිමත් වුණත් නීති වැඩ කරනවා"],
        limitations: ["Defaults සහ block කරන දේවල් browser එකෙන් එකට වෙනස්"],
      },
      talksTo: ["Shop", "Shop blog", "Another site", "Café Wi-Fi"],
    },
    wifi: {
      name: "Café Wi-Fi",
      kind: "Network",
      beginner: {
        summary: "ඔයයි desk එකයි අතරේ, අනිත් අයට බලන්න පුළුවන් පාර.",
        analogy: "ළමයි පිරිච්ච class එකක් මැදින් කොළ කෑල්ලක් යවනවා වගේ.",
        jobs: ["ඔයාගේ පණිවිඩ අරන් යනවා", "වහලා නැති ඒවා කියවන්න පුළුවන්"],
      },
      advanced: {
        summary: "අතරමැද ඕනම network එකක්. HTTP නම් ඔක්කොම කියවන්න, වෙනස් කරන්න පුළුවන්; HTTPS නම් බැහැ.",
        howItWorks:
          "හැම packet එකක්ම ඒක හරහා යනවා. සාමාන්‍ය HTTP කියන්නේ cookies එක්කම කියවන්න පුළුවන් text, redirect එකකින් උත්තර දෙන්නත් පුළුවන්. HTTPS මුළු request එකම encrypt කරනවා, ඒ නිසා අනුමාන කරන්න පුළුවන් host එකේ නමයි data ප්‍රමාණෙයි විතරයි.",
        responsibilities: ["Packets ඉස්සරහට යවනවා"],
        inputs: ["Browser එකෙන් එන packets"],
        outputs: ["Shop එකට යන packets"],
        technologies: ["Wi-Fi hotspots", "Company networks", "Internet providers"],
        examples: ["අහගත්තා: 8f3a", "පේන්නේ පටලැවිල්ලක්"],
        advantages: ["Online යන්නේ මේකෙන්"],
        limitations: ["ඒක කාගෙද, කවුද අහගෙන ඉන්නේ කියලා දැනගන්න බැහැ"],
      },
      talksTo: ["Ana’s browser", "Shop"],
    },
    shop: {
      name: "Shop",
      kind: "Web server (shop.example)",
      beginner: {
        summary: "Sticker එක දීලා, ඒකේ නීති ලියපු desk එක.",
        analogy: "Play centre එකේ desk එකේ aunty වගේ.",
        jobs: ["Sticker එකේ නීති ලියනවා", "අංකෙන් ඔයාව අඳුනගන්නවා"],
      },
      advanced: {
        summary: "Session cookie එකයි ඒකේ attributes ටයි දාලා, හැම request එකකදීම ඒක කියවනවා.",
        howItWorks:
          "Attributes යන්නේ එක පාරයි, Set-Cookie එකේ. ඊට පස්සේ browser එක යවන්නේ නමයි value එකයි විතරයි, ඒ නිසා cookie එකක් දැම්මේ කොහොමද කියලා shop එකට පේන්නේ නැහැ. __Host- නමක් වෙනස්: එහෙම නැත්නම් browser එක ඒක තියාගන්නේ නැහැ.",
        responsibilities: [
          "හැම session cookie එකකටම Secure, HttpOnly, SameSite දානවා",
          "Domain දාන්නේ නැහැ",
          "දෙයක් වෙනස් කරන හැම request එකක්ම check කරනවා",
        ],
        inputs: ["Cookie එක එක්ක හෝ නැතුව requests"],
        outputs: ["Pages", "Set-Cookie headers"],
        technologies: ["ඕනම web server එකක් හෝ framework එකක්"],
        examples: ["8f3a = Ana ✓", "form: cookie එක නැතුව"],
        advantages: ["එක config පේළියකින් හැම request එකක්ම ආරක්ෂා වෙනවා"],
        limitations: ["Browser එක නීති පිළිපදිනවා කියලා විශ්වාස කරන්න වෙනවා"],
      },
      talksTo: ["Ana’s browser"],
    },
    blog: {
      name: "Shop blog",
      kind: "Web server (blog.shop.example)",
      beginner: {
        summary: "එකම play centre එකේ තව කාමරයක්.",
        analogy: "Ball pit එක ළඟ තියෙන පොත් කියවන තැන වගේ.",
        jobs: ["Shop එක ගැන කතා කියනවා", "එකම පවුලේ කෙනෙක්"],
      },
      advanced: {
        summary: "Subdomain එකක්: shop එකේම site එක, හැබැයි වෙන origin එකක්.",
        howItWorks:
          "ඒකේ pages වලට shop එකට same-site requests යවන්න පුළුවන්, ඒ නිසා SameSite ඒවා නවත්තන්නේ නැහැ. Shop එකේ cookies ඒකටත් ලැබෙනවද කියන එක Domain මත තීරණය වෙනවා: ඒක නැත්නම් shop එකේම ඉන්නවා.",
        responsibilities: ["Blog එක පෙන්නනවා", "Shop එක තරම්ම ආරක්ෂිත වෙනවා, නැත්නම් වෙන් කරලා තියනවා"],
        inputs: ["Pages ඉල්ලන requests"],
        outputs: ["Shop එකේ පින්තූර සහ links තියෙන pages"],
        technologies: ["WordPress", "ඕනම web server එකක්"],
        examples: ["එකම site එක", "8f3a මෙතනටත්"],
        advantages: ["විශේෂ cookies නැතුව shop එක එක්ක වැඩ"],
        limitations: ["ඒක hack වුණොත් SameSite ආරක්ෂාවක් නෙවෙයි"],
      },
      talksTo: ["Ana’s browser"],
    },
    other: {
      name: "Another site",
      kind: "Web server (other.example)",
      beginner: {
        summary: "වෙන ඕනම තැනක්. හොඳද නරකද කියලා ඔයාගේ sticker එකට කියන්න බැහැ.",
        analogy: "පාරෙන් එහා පැත්තේ ගෙදරක් වගේ.",
        jobs: ["තමන්ගේම pages පෙන්නනවා", "Shop එකට පාර පෙන්නනවා, නැත්නම් රවට්ටන්න හදනවා"],
      },
      advanced: {
        summary:
          "වෙන registrable domain එකක්. ඒකේ links, forms, frames, scripts නිසා cross-site requests යනවා.",
        howItWorks:
          "ඒක කවදාවත් shop එකට කෙළින්ම කතා කරන්නේ නැහැ. ඒකේ page එක Ana ගේ browser එකේ run වෙලා requests යවනවා, browser එක Ana ගේ cookies එකතු කරනවා. ඒකට ඉඩ දෙනවද කියන එක SameSite තීරණය කරනවා. Search engine එකකට, payment page එකකට, attacker කෙනෙක්ට එකම නීතියයි.",
        responsibilities: ["තමන්ගේම pages පෙන්නනවා"],
        inputs: ["Ana ගේ visits"],
        outputs: ["Links, forms, පින්තූර, frames තියෙන pages"],
        technologies: ["ඕනම website එකක්"],
        examples: ["එකම site එක නෙවෙයි", "chat: ඔයා කවුද?"],
        advantages: ["Web එක ජීවත් වෙන්නේ sites අතර links වලින්"],
        limitations: ["හොඳ අදහසක් නරක එකකින් වෙන් කරගන්න browser එකට බැහැ"],
      },
      talksTo: ["Ana’s browser"],
    },
  },
  badges: {
    overheard: "අහගත්තා: 8f3a",
    read: "කියෙව්වා: 8f3a",
    "for-someone": "වෙන කෙනෙක් වෙනුවෙන් ආවා",
    "stays-http": "http: cookie එක මෙතනම",
    "nothing-heard": "අහගන්න දෙයක් නැහැ",
    scramble: "පේන්නේ පටලැවිල්ලක්",
    found: "8f3a = Ana ✓",
    "script-nothing": "script එකට පේන්නේ නැහැ",
    "got-none": "cookie එකක් ලැබුණේ නැහැ",
    "same-site": "එකම site එක",
    "another-site": "එකම site එක නෙවෙයි",
    with: "cookie එකත් එක්ක",
    without: "cookie එක නැතුව",
    "strict-stays": "Strict: cookie එක මෙතනම",
    who: "ඔයා කවුද?",
    "link-with": "link: cookie එකත් එක්ක",
    "form-without": "form: cookie එක නැතුව",
    "chat-who": "chat: ඔයා කවුද?",
    "none-hello": "None: ආයෙත් hello",
    blocked: "මෙතන block",
    "own-jar": "Partitioned: තමන්ගේම jar",
    "gets-too": "8f3a මෙතනටත්",
    "no-cookie": "cookie එකක් නැහැ",
    "only-here": "මෙතනට විතරයි ✓",
    "all-rules": "නීති ඔක්කොම ✓",
    "email-changed": "email මාරුයි · 200 OK",
    "page-closed": "page එක වැහුවා",
    "post-stays": "POST: cookie එක මෙතනම",
    guest: "cookie: guest",
  },
  glossary: {
    "cookie-attribute": {
      term: "Cookie attribute",
      definition: "Server එක cookie එකකට දාන, browser එක පිළිපදින නීතියක්.",
    },
    "secure-cookie": {
      term: "Secure cookie",
      definition: "Browser එක HTTPS වලින් විතරක් යවන cookie එකක්.",
    },
    eavesdropper: {
      term: "Eavesdropper",
      definition: "Network එකේ යන දේවල් අහගෙන ඉන්න කෙනෙක්.",
    },
    "httponly-cookie": {
      term: "HttpOnly cookie",
      definition: "Page එකේ scripts වලට කියවන්න බැරි cookie එකක්.",
    },
    "injected-script": {
      term: "Injected script",
      definition: "Site එකක තමන්ගේම page එකේ run වෙන attacker කෙනෙක්ගේ code එකක් (XSS).",
    },
    site: {
      term: "Site",
      definition: "Scheme එකයි registrable domain එකයි, https සහ shop.example වගේ.",
    },
    "registrable-domain": {
      term: "Registrable domain",
      definition: "එක අයිතිකාරයෙක් register කරන නමේ කොටස: shop.example, shop.co.uk.",
    },
    "samesite-cookie": {
      term: "SameSite cookie",
      definition: "වෙන site එකක් ඉල්ලද්දී යවනවද නැද්ද කියලා SameSite නීතියක් තියෙන cookie එකක්.",
    },
    "cross-site-request": {
      term: "Cross-site request",
      definition: "වෙන site එකක page එකක් නිසා site එකකට යන request එකක්.",
    },
    "top-level-navigation": {
      term: "Top-level navigation",
      definition: "Address bar එක වෙනස් වෙන විදිහට අලුත් page එකකට යන එක.",
    },
    "safe-method": {
      term: "Safe method",
      definition: "GET වගේ, කියවනවා විතරක් මිසක් මුකුත් වෙනස් නොකළ යුතු HTTP method එකක්.",
    },
    "third-party-cookie": {
      term: "Third-party cookie",
      definition: "Address bar එකේ තියෙන site එකේ නෙවෙයි, වෙන site එකක cookie එකක්.",
    },
    "partitioned-cookie": {
      term: "Partitioned cookie",
      definition: "පාවිච්චි කරන හැම site එකකටම වෙනම jar එකක තියාගන්න third-party cookie එකක්.",
    },
    "host-only-cookie": {
      term: "Host-only cookie",
      definition: "Domain නැති cookie එකක්: ආපහු ලැබෙන්නේ ඒක දාපු host එකටම විතරයි.",
    },
    "cookie-prefix": {
      term: "Cookie prefix",
      definition: "Browsers නීති බලාත්මක කරන, cookie නමක මුල් කොටස, __Host- වගේ.",
    },
  },
};
