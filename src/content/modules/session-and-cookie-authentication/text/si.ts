import type { ComponentDoc, LocaleText } from "../../types";
import { siSteps } from "./si-steps";

/** The two servers run the same code, so most of their description is the same. */
const server = (name: string, summary: string, talksTo: string[]): ComponentDoc => ({
  name,
  kind: "Web server",
  beginner: {
    summary,
    analogy: "එකම play centre එකේ desks දෙකක් වගේ.",
    jobs: ["ඔයාගේ sticker එකේ අංකය බලනවා", "ඔයා කවුද කියලා හොයලා උදව් කරනවා"],
  },
  advanced: {
    summary:
      "එකම web server එකේ copies දෙකෙන් එකක්. දෙකම cookie එක කියවලා, session එක හොයලා, උත්තර දෙනවා.",
    howItWorks:
      "ඒක Cookie header එකෙන් session id එක අරගෙන, ඒ record එක session store එකෙන් ඉල්ලනවා. එකක් තියෙනවා නම් request එක ඒ user ගේ; නැත්නම් sign in වෙන්න වෙනවා. Copies දෙකම sessions තමන්ගේ memory එකේ තියාගන්නේ නැති නිසා, ඕනම එකකට ඕනම request එකකට උත්තර දෙන්න පුළුවන්.",
    responsibilities: [
      "Sign in වෙද්දී එක පාරක් password එක check කරනවා",
      "Sessions හදනවා, අලුත් කරනවා, මකනවා",
      "හැම request එකකදීම session එක හොයනවා",
    ],
    inputs: ["Cookie එකක් එක්ක හෝ නැතුව එන requests", "Session records"],
    outputs: ["Pages", "Set-Cookie headers", "Sign-in page එකට redirects"],
    technologies: [
      "Express, express-session එක්ක",
      "Spring Session",
      "Django",
      "Rails",
      "ASP.NET Core",
    ],
    examples: ["password ✓", "8f3a = Ana ✓"],
    advantages: ["ඕනම copy එකක් එකතු කරන්න, restart කරන්න, අයින් කරන්න පුළුවන්"],
    limitations: ["හැම request එකකටම lookup එකක් ඕනේ"],
  },
  talksTo,
});

/**
 * Session and Cookie Authentication module, Sinhala. SERVER ONLY.
 * Source: docs/modules/session-and-cookie-authentication.md (approved 2026-12-07).
 */
export const si: LocaleText = {
  chapters: {
    remembering: "ඔයාව මතක තියාගන්නවා",
    where: "Sessions තියෙන තැන",
    safe: "Sessions ආරක්ෂා කරනවා",
  },
  scenarios: {
    "planted-session-id": {
      title: "හොරෙන් දීපු session id එක",
      summary:
        "Attacker තමන් දැනටමත් දන්න session id එකකින් Ana ව sign in කරවනවා. Shop එක ඒ id එකම තියාගන්නවා, ඒ නිසා attacker ත් Ana විදිහට sign in වෙලා.",
    },
    "only-the-cookie": {
      title: "මැකුවේ cookie එක විතරයි",
      summary:
        "Ana sign out වෙනවා, හැබැයි shop එක මකන්නේ එයාගේ browser එකේ එක විතරයි. Session එක තාම තියෙනවා, cookie එකේ copy එකක් තාම වැඩ.",
    },
  },
  steps: siSteps,
  messages: {
    "cart-request": "GET /cart, cookie එකක් නැතුව",
    "please-sign-in": "302: sign in වෙන්න",
    login: "POST /login, password එක එක්ක",
    "find-user": "Ana ගේ account එක හොයනවා",
    "user-row": "හම්බවුණා: user 7 සහ password hash එක",
    "save-session": "Session එක save කරනවා: 8f3a කියන්නේ user 7",
    "login-ok": "Sign in වුණා, cookie 8f3a එක්ක",
    "orders-cookie": "GET /orders, cookie 8f3a එක්ක",
    "find-session": "8f3a කාගේ session එකද?",
    "session-row": "හම්බවුණා: user 7",
    "orders-200": "Orders page එක",
    "signed-cookie": "Sign in වුණා, sign කරපු cookie එකක් එක්ක",
    "orders-signed": "GET /orders, sign කරපු cookie එක එක්ක",
    "orders-token": "GET /orders, token එකක් එක්ක",
    "login-guest": "POST /login, guest cookie 2c71 එක්ක",
    "renew-session": "2c71 මකනවා, 8f3a save කරනවා",
    logout: "POST /logout",
    "delete-session": "Session 8f3a මකනවා",
    "logout-ok": "Sign out වුණා: cookie එක අමතක කරන්න",
    "orders-old": "GET /orders, ආයෙත් දාපු පරණ cookie එක එක්ක",
    "no-session": "මුකුත් හම්බවුණේ නැහැ",
    "home-request": "GET /, attacker ගෙන්",
    "guest-cookie": "Guest session එකක්: 2c71",
    "planted-link": "Attacker ගේ session id එක තියෙන link එකක්",
    "login-planted": "POST /login, හොරෙන් දීපු 2c71 එක්ක",
    "keep-id": "2c71 ම තියාගන්නවා: දැන් ඒක user 7",
    "login-kept": "Sign in වුණා, තාම 2c71",
    "orders-planted": "GET /orders, attacker ගෙන්, 2c71 එක්ක",
    "find-planted": "2c71 කාගේ session එකද?",
    copied: "Cookie එකේ copy එකක්",
    "orders-copied": "GET /orders, attacker ගෙන්, copy එක එක්ක",
  },
  components: {
    browser: {
      name: "Ana’s browser",
      kind: "Browser",
      beginner: {
        summary: "Ana shop එක බලන තැන; sticker එක තියෙන්නේ මෙතන.",
        analogy: "අංකයක් තියෙන sticker එකක් අලවපු අතක් වගේ.",
        jobs: ["Sticker එක පරිස්සම් කරනවා", "Desk එකට යන හැම පාරම ඒක පෙන්නනවා"],
      },
      advanced: {
        summary: "Session cookie එක තියාගෙන, shop එකට යන හැම request එකකටම ඒක එකතු කරනවා.",
        howItWorks:
          "Response එකක Set-Cookie header එකක් තිබුණොත්, browser එක cookie එක ඒකේ නීති එක්ක තියාගන්නවා: මොන site එකටද, මොන paths වලටද, කොච්චර කල්ද. හැම request එකකටම ගැළපෙන cookies එකතු කරනවා. Page එකේ code එකට මේකේ වැඩක් නැහැ.",
        responsibilities: [
          "Cookie එක තියාගන්නවා",
          "නීති ඉඩ දෙන තැන්වලට විතරක් යවනවා",
          "කිව්වම, නැත්නම් expire වුණාම අමතක කරනවා",
        ],
        inputs: ["Set-Cookie headers", "Pages"],
        outputs: ["Cookie header එකක් එක්ක requests"],
        technologies: ["ඕනම browser එකක්"],
        examples: ["cookie: 8f3a", "ඉබේම යනවා"],
        advantages: ["ලියන්න දෙයක් නැහැ: JavaScript නැතුව වැඩ"],
        limitations: ["වෙන site එකක් නිසා යන requests වලටත් cookie එක යවන්න පුළුවන්"],
      },
      talksTo: ["Shop server A", "Shop server B"],
    },
    "server-a": server("Shop server A", "ඔයාට උදව් කරන පළවෙනි desk එක.", [
      "Ana’s browser",
      "Session store",
      "Users DB",
    ]),
    "server-b": server("Shop server B", "සෙනඟ වැඩි වෙලාවට දෙවෙනි desk එක.", [
      "Ana’s browser",
      "Session store",
    ]),
    store: {
      name: "Session store",
      kind: "Cache",
      beginner: {
        summary: "කොයි sticker එක කාගේද කියලා තියෙන පොත.",
        analogy: "හැම අංකයක් ළඟම නමක් තියෙන, බෑග් counter එකේ list එක වගේ.",
        jobs: ["කොයි අංකය කවුද කියලා මතක තියාගන්නවා", "ගෙදර යද්දී අංකය කපනවා"],
      },
      advanced: {
        summary: "Id එකෙන් හොයන, හැම එකකටම expiry එකක් තියෙන, share කරන ඉක්මන් session store එකක්.",
        howItWorks:
          "හැම session එකක්ම එක record එකක්: key එක id එක, value එකේ user කවුද, කවද්ද ඉඳන්ද කියලා තියෙනවා. පාවිච්චි කරන හැම පාරම idle expiry එක පස්සට යනවා; record එකක් expire වුණොත් හෝ මැකුවොත් ඒ session එක හැම server එකකම එවෙලේම ඉවරයි.",
        responsibilities: [
          "Session එකක් ඉක්මනට හොයනවා",
          "පාවිච්චි නොකරන sessions expire කරනවා",
          "කිව්වම sessions මකනවා",
        ],
        inputs: ["Session ids", "අලුත් සහ update කරපු sessions"],
        outputs: ["Session එකේ data, නැත්නම් මුකුත් නැහැ"],
        technologies: ["Redis", "Memcached", "Database table එකක්"],
        examples: ["8f3a → Ana", "8f3a මැකුවා"],
        advantages: ["එක පාරක් මැකුවම හැම server එකකින්ම sign out"],
        limitations: ["ඒක වැටුණොත් කවුරුත් sign in වෙලා නැහැ"],
      },
      talksTo: ["Shop server A", "Shop server B"],
    },
    users: {
      name: "Users DB",
      kind: "Database",
      beginner: {
        summary: "අයගේ නමුයි රහස් වචනයි තියෙන list එක.",
        analogy: "Club එකක සාමාජික පොත වගේ.",
        jobs: ["බැඳුණ හැමෝම දන්නවා", "රහස් වචනේ check කරන්න උදව් කරනවා"],
      },
      advanced: {
        summary: "Accounts සහ password hashes; ඕන වෙන්නේ sign in වෙද්දී විතරයි.",
        howItWorks:
          "Server එක email එකෙන් account එක හොයලා, password එක store කරපු hash එකත් එක්ක check කරනවා. ඊට පස්සේ user කවුද කියලා session එක කියනවා, ඒ නිසා password එක ආයෙ ඕනේ නැහැ.",
        responsibilities: [
          "Accounts තියාගන්නවා",
          "Password එක නෙවෙයි, හැම password එකකම hash එකක් තියාගන්නවා",
        ],
        inputs: ["Email address එකක්"],
        outputs: ["Account එකයි ඒකේ password hash එකයි"],
        technologies: ["PostgreSQL", "MySQL", "Hashes වලට Argon2 හෝ bcrypt"],
        examples: ["user 7"],
        advantages: ["Sign in වුණ user කෙනෙක්ව අඳුනගන්න ඕනේ නැහැ"],
        limitations: ["හෙමින් යන hashes ආරක්ෂාවට හොඳයි, හැබැයි හැම request එකකටම කරන්න හෙමින් වැඩියි"],
      },
      talksTo: ["Shop server A"],
    },
    attacker: {
      name: "Attacker",
      kind: "Attacker",
      beginner: {
        summary: "ඔයා වගේ රඟපාන්න හදන කෙනෙක්.",
        analogy: "ඔයාගේ sticker එකේ copy එකක් අලවගත්තු කෙනෙක් වගේ.",
        jobs: ["ඔයාගේ අංකය හොයාගන්න හදනවා", "තමන්ගේ එකක් වගේ desk එකට පෙන්නනවා"],
      },
      advanced: {
        summary: "හොරෙන් දීලා හෝ copy කරලා, වැඩ කරන session id එකක් දැනගන්න හදනවා.",
        howItWorks:
          "Session id එකක් යවන ඕනම කෙනෙක්ට ඒක වැඩ. ඒ නිසා attacker ට password එක ඕනේ නැහැ: server එක Ana ට සම්බන්ධ කරන id එකක් දන්නවා නම්, server එක ඒක තියාගන්නකම් ඇති.",
        responsibilities: ["Session id එකක් හොයාගන්නවා", "ඒක ඉවර වෙන්න කලින් පාවිච්චි කරනවා"],
        inputs: ["හොරෙන් දීපු හෝ copy කරපු session id එකක්"],
        outputs: ["Ana ගේ වගේ පේන requests"],
        technologies: ["HTTP requests යවන්න පුළුවන් ඕනම දෙයක්"],
        examples: ["copy කළා: 8f3a", "2c71 = Ana · 200 OK"],
        advantages: ["කිසිවක් නැහැ: ආරක්ෂාවන් නවත්තන දේ පෙන්නන්නයි මෙතන ඉන්නේ"],
        limitations: ["Server එකේ id එක අලුත් කළාම හෝ මැකුවම මුකුත් ලැබෙන්නේ නැහැ"],
      },
      talksTo: ["Ana’s browser", "Shop server B"],
    },
  },
  badges: {
    who: "ඔයා කවුද?",
    "who-again": "ආයෙත්, ඔයා කවුද?",
    password: "password ✓",
    saved: "8f3a → Ana",
    cookie: "cookie: 8f3a",
    "by-itself": "ඉබේම යනවා",
    found: "8f3a = Ana ✓",
    "only-here": "8f3a: මෙතන විතරයි",
    unknown: "8f3a? දන්නේ නැහැ",
    signed: "sign කළා: user 7",
    signature: "signature ✓ · lookup නැහැ",
    nothing: "cancel කරන්න දෙයක් නැහැ",
    "looked-up": "session: හොයලා බැලුවා",
    "can-cancel": "එවෙලේම cancel කරන්න පුළුවන්",
    token: "token: මෙතනම බැලුවා",
    guest: "guest: 2c71",
    renewed: "2c71 මැකුවා · 8f3a = Ana",
    limits: "නිකන් මි. 30 · උපරිම පැ. 24",
    deleted: "8f3a මැකුවා",
    "signed-out": "sign out වුණා",
    "became-ana": "2c71 → Ana",
    "planted-works": "2c71 = Ana · 200 OK",
    copied: "copy කළා: 8f3a",
    "still-ana": "8f3a → තාම Ana",
    "copy-works": "8f3a = Ana · 200 OK",
  },
  glossary: {
    stateless: {
      term: "Stateless",
      definition: "හැම request එකක්ම තනියම තියෙන එකක්: කලින් එකෙන් මුකුත් මතක නැහැ.",
    },
    session: {
      term: "Session",
      definition: "එක request එකක ඉඳන් ඊළඟ එකට website එකක් ඔයා ගැන මතක තියාගන්න දේ.",
    },
    "session-id": {
      term: "Session ID",
      definition: "එක session එකක් වෙනුවෙන් තියෙන දිග random අංකයක්.",
    },
    cookie: {
      term: "Cookie",
      definition: "Site එකක් browser එකට දෙන පොඩි text කෑල්ලක්; browser එක හැම පාරම ඒක ආපහු යවනවා.",
    },
    "session-lookup": {
      term: "Session lookup",
      definition: "හැම request එකකදීම id එක කාගේ session එකටද අයිති කියලා හොයන එක.",
    },
    "ambient-authority": {
      term: "Ambient authority",
      definition: "Request එක කවුරු යැව්වත්, ඒත් එක්ක ඉබේම යන අයිතිවාසිකම්.",
    },
    "session-store": {
      term: "Session store",
      definition: "Servers ඔක්කොම share කරන, sessions තියාගන්න තැන.",
    },
    "sticky-session": {
      term: "Sticky session",
      definition: "එකම user ව හැම පාරම එකම server එකට යවන එක.",
    },
    "server-side-session": {
      term: "Server-side session",
      definition: "Data server එකේ තියෙන session එකක්; cookie එකේ තියෙන්නේ id එක විතරයි.",
    },
    "client-side-session": {
      term: "Client-side session",
      definition: "Data cookie එක ඇතුළේම තියෙන session එකක්; වෙනස් කරන්න බැරි වෙන්න sign කරලා.",
    },
    "session-fixation": {
      term: "Session fixation",
      definition: "Attacker දැනටමත් දන්න session id එකකින් කෙනෙක්ව sign in කරවන attack එකක්.",
    },
    "session-renewal": {
      term: "Session renewal",
      definition: "Session id එක අලුත් එකකට මාරු කරන එක, විශේෂයෙන්ම sign in වෙද්දී.",
    },
    "idle-timeout": {
      term: "Idle timeout",
      definition: "ටික වෙලාවක් පාවිච්චි නොකළොත් session එකක් ඉවර කරන එක.",
    },
    "overall-timeout": {
      term: "Overall timeout",
      definition: "කොච්චර පාවිච්චි කළත්, sign in වෙලා නියමිත කාලයකට පස්සේ session එක ඉවර කරන එක.",
    },
  },
};
