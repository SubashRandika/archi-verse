import type { LocaleText } from "../../types";
import { siSteps } from "./si-steps";

/**
 * Timeout Handling module, Sinhala. SERVER ONLY. Friendly spoken style; technical terms and the
 * parts' names stay in English (docs/CONVENTIONS.md → Writing module text).
 * Source: docs/modules/timeout-handling.md (approved 2026-12-25).
 */
export const si: LocaleText = {
  chapters: {
    "how-long": "කොච්චර වෙලා ඉන්නවද",
    "fit-together": "එකට ගැළපෙන සීමා",
    "runs-out": "වෙලාව ඉවර වුණාම",
  },
  scenarios: {
    "door-shut": {
      title: "කලින්ම වැහුණ දොර",
      summary: "නිශ්ශබ්ද connection එකක් ආයෙත් ගන්නකොටම වැහෙනවා, Kai ට error එකක් පේනවා.",
    },
    "slow-day": {
      title: "හැමදේම ටිකක් හෙමින් වුණ දවස",
      summary: "Shop එක වෙනදට වඩා වැඩ කරනවා, ඒත් හැම උත්තරයක්ම පරක්කුයි.",
    },
  },
  steps: siSteps,
  messages: {
    buy: "Kettle එක ගන්න",
    find: "මගේ පරණ order එක හොයන්න",
    gone: "Kai ගිහින්",
    "ask-stock": "Kettles කීයක් ඉතුරුද?",
    pay: "Order 42 ට සල්ලි ගන්න",
    "ask-42": "Order 42 ට මොකද වුණේ?",
    "save-order": "Order 42 ලියාගන්න",
    search: "හැම order එකක්ම බලන ලොකු search එකක්",
    cancel: "හොයන එක නවත්තන්න",
    "ok-stock": "හතක් ඉතුරුයි",
    "ok-saved": "ලියාගත්තා",
    "ok-paid": "ගෙව්වා",
    "ok-42": "Order 42 ගෙවලා",
    "ok-bought": "Kettle එක දැන් Kai ගේ",
    "a-bit": "උත්තරේ කෑල්ලක්",
    sorry: "සමාවෙන්න, පස්සේ try කරන්න",
    "gateway-timeout": "වෙලාව ඉවරයි, මෙන්න හේතුව",
    "still-checking": "අපි බලනවා",
    accepted: "ලැබුණා. කොහොමද යන්නේ කියලා මෙතනින් අහන්න",
    "bad-gateway": "Proxy එකට උත්තරයක් ගන්න බැරි වුණා",
  },
  components: {
    page: {
      name: "Kai’s page",
      kind: "Web page",
      beginner: {
        summary: "බඩගිනි වෙලා, pizza කඩේට call එකක් ගත්තු Kai.",
        analogy: "කී පාරක් ring වෙනකම් ඉන්නවද කියලා තීරණය කරන කෙනෙක් වගේ.",
        jobs: ["වැඩියෙන්ම බලාගෙන ඉන්නවා", "මොකද වෙන්නේ කියලා Kai ට කියනවා"],
      },
      advanced: {
        summary:
          "Shop එකේ page එක. මේක එළියෙන්ම තියෙන නිසා වැඩියෙන්ම ඉන්නේ මේක. මොකද වෙන්නේ කියලා Kai ට කියන්න පුළුවන් මේකට විතරයි.",
        howItWorks:
          "කාල සීමාවක් එක්ක order එක යවනවා. වෙලාව ඉවර වුණොත් අනුමාන කරන්නේ නැහැ: බලනවා කියලා කියලා, ආයෙත් අහනවා.",
        responsibilities: ["දිගම සීමාව තියාගන්න", "Kai ඉන්නකම් වෙන දේ කියන්න"],
        inputs: ["Kai ගේ taps", "Shop එකෙන් එන උත්තර"],
        outputs: ["හැම එකකටම සීමාවක් තියෙන requests"],
        technologies: ["Any modern browser"],
        examples: ["1 s: වැඩේ වෙනවා…", "අපි බලනවා…"],
        advantages: ["නවත්තන්න Kai ට ඉඩ දෙන්න පුළුවන්"],
        limitations: ["Server එක හෙමින්ද කැඩිලද කියලා කියන්න බැහැ"],
      },
      talksTo: ["Proxy"],
    },
    proxy: {
      name: "Proxy",
      kind: "Shop API එකට ඉස්සරහින්",
      beginner: {
        summary: "ඔයා වෙනුවෙන් phone එක අල්ලගෙන ඉන්න තාත්තා.",
        analogy: "ඔයා වෙනුවෙන් අහලා, උත්තරේ ආපහු කියන කෙනෙක් වගේ.",
        jobs: ["Requests එහාට යවනවා", "උත්තරයක් ආවේ නැත්නම් ඒක කියනවා"],
      },
      advanced: {
        summary:
          "Requests Shop API එකට යවනවා, ඒක වැරදුණොත් 504 හෝ 502 කියලා උත්තර දෙනවා. කවුරුත් තෝරලා නැතත්, මේකට තමන්ගේම කාල සීමා තියෙනවා.",
        howItWorks:
          "Shop API එකට තියෙන connections ඇරලා තියාගෙන, ආයෙත් පාවිච්චි කරනවා. උත්තරයකට ගොඩක් වෙලා ගියොත්, ඉන්න එක නවත්තලා තමන්ම උත්තර දෙනවා.",
        responsibilities: ["Requests එහාට යවන්න", "නිශ්ශබ්ද connections Shop API එකට කලින් වහන්න"],
        inputs: ["Kai’s page එකෙන් එන requests"],
        outputs: ["Shop API එකට requests", "504 සහ 502 errors"],
        technologies: ["nginx", "A load balancer", "A CDN"],
        examples: ["මගේ සීමාව: 8 s", "502 ✗"],
        advantages: ["මුළු site එකටම සීමා දාන්න එක තැනක්"],
        limitations: ["ඒකේ default සීමා ඔයා නොහිතපු ඒවා වෙන්න පුළුවන්"],
      },
      talksTo: ["Kai’s page", "Shop API"],
    },
    api: {
      name: "Shop API",
      kind: "Web server",
      beginner: {
        summary: "ඔයාගේ order එක අරන්, kitchen එකට කෑගහලා කියන කෙනා.",
        analogy: "ඔරලෝසුව දිහා බලාගෙන ඉන්න waiter කෙනෙක් වගේ.",
        jobs: ["අනිත් අයගෙන් උදව් ඉල්ලනවා", "හැම එකකටම කොච්චර වෙලා ඉන්නවද කියලා තීරණය කරනවා"],
      },
      advanced: {
        summary:
          "වැඩේ කරන්නේ මේක. අනිත් services වලට කතා කරලා, time budget එකෙන් හැම එකකටම කොච්චර දෙනවද කියලා තීරණය කරනවා.",
        howItWorks:
          "Order එකක් ආවම deadline එකක් හදාගෙන, හැම call එකකටම ඉතුරු ටික විතරක් දෙනවා. Kai ගියොත් වැඩෙත් නවත්තනවා.",
        responsibilities: ["Time budget එක බෙදන්න", "කවුරුත් බලාගෙන නැති වැඩ නවත්තන්න"],
        inputs: ["Proxy එක හරහා එන orders"],
        outputs: ["අනිත් services වලට calls", "වෙලාවට උත්තරයක්"],
        technologies: ["Node.js", "Any web server"],
        examples: ["ඔක්කොමටම තත්පර 8යි", "පරණ වැඩියි: මගහරිමු"],
        advantages: ["පරක්කු ඇයි කියලා දන්නවා, ඒක කියන්නත් පුළුවන්"],
        limitations: ["ඒක අහන services තරම් විතරයි වේගවත්"],
      },
      talksTo: ["Proxy", "Stock service", "Payments", "Shop database"],
    },
    stock: {
      name: "Stock service",
      kind: "Web service",
      beginner: {
        summary: "Cheese ඉතුරුද කියලා බලන කෙනා.",
        analogy: "සාමාන්‍යයෙන් ඉක්මන්, ඒත් හැම වෙලේම නැති යාළුවෙක් වගේ.",
        jobs: ["ඉතුරු ගාණ ගණන් කරනවා"],
      },
      advanced: {
        summary:
          "Kettles කීයක් ඉතුරුද කියලා කියනවා. සාමාන්‍යයෙන් ඉක්මන්, ඒත් ඉඳහිට නැහැ. ඒ නිසා ඒකේ සීමාව හදන්න ඕනේ ඇත්ත වෙලාවල් වලින්.",
        howItWorks:
          "ගොඩක් උත්තර වලට 120 ms විතර යනවා. ටිකකට දස ගුණයක් යනවා, ඒ ඇයි කියලා අහන කෙනාට පේන්නේ නැහැ.",
        responsibilities: ["ඉතුරු ගාණ කියන්න"],
        inputs: ["Shop API එකෙන් එන ප්‍රශ්න"],
        outputs: ["ගාණක්"],
        technologies: ["Any web service"],
        examples: ["සාමාන්‍යයෙන් 0.12 s", "හිරවෙලා ✗"],
        advantages: ["බය නැතුව ආයෙත් අහන්න පුළුවන්"],
        limitations: ["ඒක හිරවුණාම, අහන අයත් හිරවෙන්න පුළුවන්"],
      },
      talksTo: ["Shop API"],
    },
    payments: {
      name: "Payments",
      kind: "Web service",
      beginner: {
        summary: "සල්ලි ගන්න තැන ඉන්න කෙනා.",
        analogy: "ඔයා ගියාට පස්සෙත් bill එක ගහන්න පුළුවන් cashier කෙනෙක් වගේ.",
        jobs: ["සල්ලි ගන්නවා", "ගෙවපු ඒවා මතක තියාගන්නවා"],
      },
      advanced: {
        summary:
          "සල්ලි ගන්නවා. හැමෝම බලාගෙන ඉන්න එක නැවැත්තුවට පස්සෙත් මේක ඉවර කරන්න පුළුවන්. ඉතින් මෙතන timeout එකක් කියන්නේ “දන්නේ නැහැ”, “නැහැ” නෙවෙයි.",
        howItWorks:
          "හැම ගෙවීමකටම ID එකක් තියෙනවා. ඉතින් මොකද වුණේ කියලා Shop API එකට පස්සේ අහන්න පුළුවන්, ආයෙත් try කළත් දෙපාරක් ගෙවෙන්නේ නැහැ.",
        responsibilities: ["හැම ගෙවීමක්ම එක පාරක් ගන්න", "පස්සේ ඒ ගැන අහන දේට උත්තර දෙන්න"],
        inputs: ["හැම එකකටම ID එකක් තියෙන ගෙවීම්"],
        outputs: ["ගෙව්වද නැද්ද කියන එක"],
        technologies: ["A payment provider’s API"],
        examples: ["ගෙව්වා ✓", "42? ගෙව්වා, එක පාරයි ✓"],
        advantages: ["මොකද වුණේ කියලා අහන්න පුළුවන්"],
        limitations: ["ගොඩක් වෙලාවට හෙමින්, shop එකට පාලනය කරන්න බැහැ"],
      },
      talksTo: ["Shop API"],
    },
    db: {
      name: "Shop database",
      kind: "Database එක",
      beginner: {
        summary: "හැමෝගෙම orders තියෙන ලොකු පොත.",
        analogy: "නවත්තන්න කියනකම් දිගටම හොයන කෙනෙක් වගේ.",
        jobs: ["Orders තියාගන්නවා", "පරණ ඒවා හොයලා දෙනවා"],
      },
      advanced: {
        summary:
          "Orders තියාගන්නවා. සීමාවක් නැත්නම්, කවුරුවත් cancel කළේ නැත්නම්, query එකක් ඉවර වෙනකම්ම දිගටම කරනවා.",
        howItWorks:
          "අහපු කෙනා ගිහින් කියලා මේක දන්නේ නැහැ. Statement timeout එකක්, කවුරු ඇහුවත්, ගොඩක් වෙලා යන query එකක් නවත්තනවා.",
        responsibilities: ["Orders තියාගන්න", "නවත්තන්න කිව්වම නවත්තන්න"],
        inputs: ["Shop API එකෙන් එන queries"],
        outputs: ["Orders"],
        technologies: ["PostgreSQL", "Any SQL database"],
        examples: ["තාම හොයනවා…", "නැවැත්තුවා ✓"],
        advantages: ["තමන්ගේම සීමා දාගන්න පුළුවන්"],
        limitations: ["PostgreSQL වල default එකෙන් සීමාවක් නැහැ"],
      },
      talksTo: ["Shop API"],
    },
  },
  badges: {
    buying: "ගන්නවා…",
    stuck: "හිරවෙලා ✗",
    fifty: "50ක් සීමාවක් නැතුව ✗",
    enough: "තත්පර 2යි, ඒ ඇති",
    sorry: "පස්සේ එන්න, සමාවෙන්න",
    nobody: "කවුරුත් නැහැ",
    connect: "connect: 1 s වෙනකම්",
    thinking: "හිතනවා…",
    "first-answer": "මුල් උත්තරේ: 4 s",
    halfway: "මැදදී නැවතුණා",
    silence: "නිශ්ශබ්දව: 2 s වෙනකම්",
    "all-of-it": "ඔක්කොමටම: 6 s",
    usually: "සාමාන්‍යයෙන් 0.12 s",
    "too-short": "0.16 s: කෙටි වැඩියි ✗",
    "too-long": "30 s: දිග වැඩියි",
    "just-right": "1.2 s: හරියටම හරි ✓",
    fourteen: "තත්පර 14ක්…",
    eight: "ඔක්කොමටම තත්පර 8යි",
    left: "තව තත්පර 3.5යි",
    "eight-answer": "තත්පර 8න් උත්තරයක්",
    "gave-up": "අතහැරියා, හේතුව නැහැ ✗",
    "still-waiting": "තාම බලාගෙන…",
    "limit-10": "මගේ සීමාව: 10 s",
    "limit-8": "මගේ සීමාව: 8 s",
    "limit-6": "මගේ සීමාව: 6 s",
    slow: "Payments හෙමින්",
    "know-why": "දැන් හේතුව දන්නවා ✓",
    "never-mind": "එපා, කමක් නැහැ",
    "still-searching": "තාම හොයනවා…",
    busy: "කාටවත් නැති වැඩ ✗",
    "kai-gone": "Kai ගියා: නවත්තන්න",
    stopped: "නැවැත්තුවා ✓",
    "no-answer": "වෙලාවට උත්තර නැහැ",
    paid: "ගෙව්වා ✓",
    checking: "අපි බලනවා…",
    "paid-once": "42? ගෙව්වා, එක පාරයි ✓",
    yours: "දැන් ඔයාගේ ✓",
    pressed: "0.1 s: එබුවා",
    "one-second": "1 s: වැඩේ වෙනවා…",
    "five-seconds": "5 s: තාම. නවත්තමුද?",
    paying: "order 42: ගෙවනවා",
    accepted: "202: භාරගත්තා",
    "let-know": "අපි කියන්නම් ✓",
    kept: "ආයෙත් ගන්න තියාගත්තා",
    shutting: "5 s නිශ්ශබ්දයි: වහනවා",
    "bad-gateway": "502 ✗",
    "just-once": "එක පාරක් error එකක් ✗",
    "quiet-fine": "65 s වෙනකම් ඇරලා",
    "i-shut": "60 s ගියා: මම වහනවා",
    "no-surprises": "ආයෙත් errors නැහැ ✓",
    slower: "අද ටිකක් හෙමින්",
    "one-gave-up": "1 s: අතහැරියා ✗",
    "busy-late": "වැඩ, ඒත් පරක්කුයි ✗",
    "too-old": "පරණ වැඩියි: මගහරිමු",
    "two-in-three": "තුනෙන් දෙකක් වෙලාවට ✓",
  },
  glossary: {
    timeout: {
      term: "Timeout",
      definition: "අතහරින්න කලින්, දෙයක් එනකම් කොච්චර වෙලා ඉන්නවද කියන සීමාව.",
    },
    "connect-timeout": {
      term: "Connect timeout",
      definition: "අනිත් පැත්තෙන් උත්තර දෙන්න පටන් ගන්නකම්ම ඉන්න වෙලාව.",
    },
    "idle-timeout": {
      term: "Idle timeout",
      definition: "කවුරුහරි වහන්න කලින්, connection එකක් නිශ්ශබ්දව තියෙන්න පුළුවන් වෙලාව.",
    },
    percentile: {
      term: "Percentile",
      definition: "වෙලාවල් විස්තර කරන විදිහක්: p99 එක 700 ms නම්, උත්තර 100න් 99ක් ඒ තරම්වත් වේගවත්.",
    },
    "false-timeout": {
      term: "False timeout",
      definition: "එන්න තිබ්බ, හොඳ උත්තරයක් අතහරින එක.",
    },
    deadline: {
      term: "Deadline",
      definition: "දෙයක් ඉවර වෙන්න ඕනේ මොහොත.",
    },
    "time-budget": {
      term: "Time budget",
      definition: "මුළු වැඩේටම තියෙන වෙලාව. ඒකේ හැම කොටසක්ම ඒක බෙදාගන්න ඕනේ.",
    },
    "gateway-timeout": {
      term: "504 Gateway Timeout",
      definition: "පිටිපස්සේ ඉන්න server එක වෙලාවට උත්තර දුන්නේ නැහැ කියලා මැද server එකක් කියන එක.",
    },
    "statement-timeout": {
      term: "Statement timeout",
      definition: "එක query එකක් කොච්චර වෙලා දුවන්න පුළුවන්ද කියලා database එකේම තියෙන සීමාව.",
    },
    "unknown-outcome": {
      term: "Unknown outcome",
      definition: "උත්තරයක් ආවේ නැති නිසා, දෙයක් වුණාද නැද්ද කියලා නොදන්න එක.",
    },
    accepted: {
      term: "202 Accepted",
      definition: "Request එක ලැබුණා, ඒත් තාම ඉවර නැහැ කියන උත්තරයක්.",
    },
    "keep-alive": {
      term: "Keep-alive",
      definition: "ඊළඟ request එකටත් ගන්න, උත්තරයකට පස්සේ connection එක ඇරලා තියන එක.",
    },
    "bad-gateway": {
      term: "502 Bad Gateway",
      definition: "පිටිපස්සේ ඉන්න එකෙන් හරි උත්තරයක් ආවේ නැහැ කියලා මැද server එකක් කියන එක.",
    },
    goodput: {
      term: "Goodput",
      definition: "කරපු වැඩ ඔක්කොම නෙවෙයි, කාටහරි ප්‍රයෝජනවත් වුණ වැඩ විතරක්.",
    },
    "load-shedding": {
      term: "Load shedding",
      definition: "ඉතුරු ඒවා වෙලාවට කරන්න, සමහර වැඩ හිතලම අතහරින එක.",
    },
  },
};
